var Iu=0,$l=1,Lu=2;var ec=1,Du=2,qn=3,cn=0,vn=1,Rt=2,Li=0,ns=1,tc=2,nc=3,ic=4,Nu=5,ea=100,Uu=101,Fu=102,Ou=103,Bu=104,ku=200,zu=201,Gu=202,Vu=203,Hu=204,Wu=205,ju=206,Xu=207,qu=208,Yu=209,Ku=210,Ju=211,Zu=212,Qu=213,$u=214,Co=0,Po=1,Io=2,is=3,Lo=4,Do=5,No=6,Uo=7,ed=0,td=1,nd=2,di=0,id=1,rd=2,ad=3,sd=4,od=5,ld=6,cd=7,Vl="attached",hd="detached",rc=300,ta=301,cr=302,Fo=303,Oo=304,rs=306,Mn=1e3,mn=1001,Or=1002,gn=1003,Bo=1004;var hr=1005;var jt=1006,na=1007;var hn=1008;var Yn=1009,ac=1010,sc=1011,ia=1012,ko=1013,pi=1014,un=1015,Di=1016,zo=1017,Go=1018,ra=1020,oc=35902,ud=1021,dd=1022,dn=1023,as=1026,ss=1027,Vo=1028,Ho=1029,pd=1030,lc=1031;var cc=1033,Wo=33776,jo=33777,Xo=33778,qo=33779,hc=35840,uc=35841,dc=35842,pc=35843,fc=36196,mc=37492,gc=37496,_c=37808,vc=37809,bc=37810,xc=37811,yc=37812,Mc=37813,Sc=37814,wc=37815,Tc=37816,Ac=37817,Ec=37818,Rc=37819,Cc=37820,Pc=37821,Yo=36492,Ic=36494,Lc=36495,fd=36283,Dc=36284,Nc=36285,Uc=36286;var ji=2300,Xi=2301,Ws=2302,Hi=2400,Wi=2401,Ra=2402,md=2500,gd=2501,Fc=0,os=1,aa=2;var _d=3201;var vd=0,bd=1,ur="",zt="srgb",Yt="srgb-linear",Ca="linear",At="srgb";var Vi=7680;var xd=512,yd=513,Md=514,Oc=515,Sd=516,wd=517,Td=518,Ad=519,js=35044,dr=35048;var Bc="300 es",Ti=2e3,Pa=2001;var zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,Ur=Math.PI/180,qi=180/Math.PI;function yn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Qt[255&r]+Qt[r>>8&255]+Qt[r>>16&255]+Qt[r>>24&255]+"-"+Qt[255&e]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[63&t|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[255&n]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function it(r,e,t){return Math.max(e,Math.min(t,r))}function Hl(r,e){return(r%e+e)%e}function Ta(r,e,t){return(1-t)*r+t*e}function Pn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Tt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Zt={DEG2RAD:Ur,RAD2DEG:qi,generateUUID:yn,clamp:it,euclideanModulo:Hl,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Ta,damp:function(r,e,t,n){return Ta(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Hl(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Hh=r);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Ur},radToDeg:function(r){return r*qi},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),d=s((e-n)/2),p=a((n-e)/2),f=s((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Tt,denormalize:Pn},fe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*i+e.x,this.y=a*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=a[s+0],p=a[s+1],f=a[s+2],b=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=b);if(u!==b||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*b,v=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let T=Math.sqrt(_),E=Math.atan2(T,g*v);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let x=o*v;if(l=l*m+d*x,c=c*m+p*x,h=h*m+f*x,u=u*m+b*x,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,s){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[s],d=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),p=l(i/2),f=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+i*c-a*l,this._y=i*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*i-o*n),h=2*(o*t-a*i),u=2*(a*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hl.copy(this).projectOnVector(e),this.sub(hl)}reflect(e){return this.sub(hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new R,Wh=new Ft,nt=class r{constructor(e,t,n,i,a,s,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,l,c)}set(e,t,n,i,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],b=i[0],m=i[3],g=i[6],v=i[1],_=i[4],x=i[7],T=i[2],E=i[5],C=i[8];return a[0]=s*b+o*v+l*T,a[3]=s*m+o*_+l*E,a[6]=s*g+o*x+l*C,a[1]=c*b+h*v+u*T,a[4]=c*m+h*_+u*E,a[7]=c*g+h*x+u*C,a[2]=d*b+p*v+f*T,a[5]=d*m+p*_+f*E,a[8]=d*g+p*x+f*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+i*a*c-i*s*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/f;return e[0]=u*b,e[1]=(i*c-h*n)*b,e[2]=(o*n-i*s)*b,e[3]=d*b,e[4]=(h*t-i*l)*b,e[5]=(i*a-o*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(s*t-n*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-i*c,i*l,-i*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new nt;function kc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Br(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ed(){let r=Br("canvas");return r.style.display="block",r}var jh={};function Yi(r){r in jh||(jh[r]=!0,console.warn(r))}function Rd(r,e,t){return new Promise(function(n,i){setTimeout(function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}function Cd(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pd(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Xh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let r={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(i,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===At&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===At&&(i.r=Fr(i.r),i.g=Fr(i.g),i.b=Fr(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,s){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Yi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Yi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Yt]:{primaries:e,whitePoint:n,transfer:Ca,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),r}var ft=Op();function oi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Fr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Mr,Xs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=Br("canvas")),Mr.width=e.width,Mr.height=e.height;let i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=255*oi(a[s]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*oi(t[n]/255)):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bp=0,kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(dl(i[s].image)):a.push(dl(i[s]))}else a=dl(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function dl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,pl=new R,Wt=class r extends zn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,a=1006,s=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=yn(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=rc,Wt.DEFAULT_ANISOTROPY=1;var ot=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,T=(g+1)/2,E=(h+d)/4,C=(u+b)/4,U=(f+m)/4;return _>x&&_>T?_<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(_),i=E/n,a=C/n):x>T?x<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(x),n=E/i,a=U/i):T<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(T),n=C/a,i=U/a),this.set(n,i,a,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qs=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let i={width:e,height:t,depth:n.depth},a=new Wt(i);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends qs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ki=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,En):En.fromBufferAttribute(a,s),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox)),fs.applyMatrix4(e.matrixWorld),this.union(fs)}let i=e.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),ms.subVectors(this.max,ga),Sr.subVectors(e.a,ga),wr.subVectors(e.b,ga),Tr.subVectors(e.c,ga),bi.subVectors(wr,Sr),xi.subVectors(Tr,wr),Bi.subVectors(Sr,Tr);let t=[0,-bi.z,bi.y,0,-xi.z,xi.y,0,-Bi.z,Bi.y,bi.z,0,-bi.x,xi.z,0,-xi.x,Bi.z,0,-Bi.x,-bi.y,bi.x,0,-xi.y,xi.x,0,-Bi.y,Bi.x,0];return!!fl(t,Sr,wr,Tr,ms)&&(t=[1,0,0,0,1,0,0,0,1],!!fl(t,Sr,wr,Tr,ms)&&(gs.crossVectors(bi,xi),t=[gs.x,gs.y,gs.z],fl(t,Sr,wr,Tr,ms)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(En).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new R,new R,new R,new R,new R,new R,new R,new R],En=new R,fs=new an,Sr=new R,wr=new R,Tr=new R,bi=new R,xi=new R,Bi=new R,ga=new R,ms=new R,gs=new R,ki=new R;function fl(r,e,t,n,i){for(let a=0,s=r.length-3;a<=s;a+=3){ki.fromArray(r,a);let o=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zp=new an,_a=new R,ml=new R,Kt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zp.setFromPoints(e).getCenter(n);let i=0;for(let a=0,s=e.length;a<s;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(_a,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(ml)),this.expandByPoint(_a.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$n=new R,gl=new R,_s=new R,yi=new R,_l=new R,vs=new R,vl=new R,Ji=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gl.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(gl);let a=.5*e.distanceTo(t),s=-this.direction.dot(_s),o=yi.dot(this.direction),l=-yi.dot(_s),c=yi.lengthSq(),h=Math.abs(1-s*s),u,d,p,f;if(h>0)if(u=s*l-o,d=s*o-l,f=a*h,u>=0)if(d>=-f)if(d<=f){let b=1/h;u*=b,d*=b,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gl).addScaledVector(_s,d),p}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),i=$n.dot($n)-n*n,a=e.radius*e.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||a>i?null:((a>n||isNaN(n))&&(n=a),(s<i||isNaN(i))&&(i=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,a){_l.subVectors(t,e),vs.subVectors(n,e),vl.crossVectors(_l,vs);let s,o=this.direction.dot(vl);if(o>0){if(i)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}yi.subVectors(this.origin,e);let l=s*this.direction.dot(vs.crossVectors(yi,vs));if(l<0)return null;let c=s*this.direction.dot(_l.cross(yi));if(c<0||l+c>o)return null;let h=-s*yi.dot(vl);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class r{constructor(e,t,n,i,a,s,o,l,c,h,u,d,p,f,b,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,l,c,h,u,d,p,f,b,m)}set(e,t,n,i,a,s,o,l,c,h,u,d,p,f,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ar.setFromMatrixColumn(e,0).length(),a=1/Ar.setFromMatrixColumn(e,1).length(),s=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,f=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=f+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,b=c*u;t[0]=d+b*o,t[4]=f*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=b+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,b=c*u;t[0]=d-b*o,t[4]=-s*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=b-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,f=o*h,b=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,f=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=f*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-b*u}else if(e.order==="XZY"){let d=s*l,p=s*c,f=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=s*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gp,e,Vp)}lookAt(e,t,n){let i=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Mi.crossVectors(n,pn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Mi.crossVectors(n,pn)),Mi.normalize(),bs.crossVectors(pn,Mi),i[0]=Mi.x,i[4]=bs.x,i[8]=pn.x,i[1]=Mi.y,i[5]=bs.y,i[9]=pn.y,i[2]=Mi.z,i[6]=bs.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],b=n[6],m=n[10],g=n[14],v=n[3],_=n[7],x=n[11],T=n[15],E=i[0],C=i[4],U=i[8],I=i[12],F=i[1],H=i[5],z=i[9],W=i[13],G=i[2],ee=i[6],q=i[10],he=i[14],ae=i[3],oe=i[7],ge=i[11],X=i[15];return a[0]=s*E+o*F+l*G+c*ae,a[4]=s*C+o*H+l*ee+c*oe,a[8]=s*U+o*z+l*q+c*ge,a[12]=s*I+o*W+l*he+c*X,a[1]=h*E+u*F+d*G+p*ae,a[5]=h*C+u*H+d*ee+p*oe,a[9]=h*U+u*z+d*q+p*ge,a[13]=h*I+u*W+d*he+p*X,a[2]=f*E+b*F+m*G+g*ae,a[6]=f*C+b*H+m*ee+g*oe,a[10]=f*U+b*z+m*q+g*ge,a[14]=f*I+b*W+m*he+g*X,a[3]=v*E+_*F+x*G+T*ae,a[7]=v*C+_*H+x*ee+T*oe,a[11]=v*U+_*z+x*q+T*ge,a[15]=v*I+_*W+x*he+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-i*c*u-a*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-i*s*p+i*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+n*s*p+a*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*s*u-n*s*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],b=e[13],m=e[14],g=e[15],v=u*m*c-b*d*c+b*l*p-o*m*p-u*l*g+o*d*g,_=f*d*c-h*m*c-f*l*p+s*m*p+h*l*g-s*d*g,x=h*b*c-f*u*c+f*o*p-s*b*p-h*o*g+s*u*g,T=f*u*l-h*b*l-f*o*d+s*b*d+h*o*m-s*u*m,E=t*v+n*_+i*x+a*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=v*C,e[1]=(b*d*a-u*m*a-b*i*p+n*m*p+u*i*g-n*d*g)*C,e[2]=(o*m*a-b*l*a+b*i*c-n*m*c-o*i*g+n*l*g)*C,e[3]=(u*l*a-o*d*a-u*i*c+n*d*c+o*i*p-n*l*p)*C,e[4]=_*C,e[5]=(h*m*a-f*d*a+f*i*p-t*m*p-h*i*g+t*d*g)*C,e[6]=(f*l*a-s*m*a-f*i*c+t*m*c+s*i*g-t*l*g)*C,e[7]=(s*d*a-h*l*a+h*i*c-t*d*c-s*i*p+t*l*p)*C,e[8]=x*C,e[9]=(f*u*a-h*b*a-f*n*p+t*b*p+h*n*g-t*u*g)*C,e[10]=(s*b*a-f*o*a+f*n*c-t*b*c-s*n*g+t*o*g)*C,e[11]=(h*o*a-s*u*a-h*n*c+t*u*c+s*n*p-t*o*p)*C,e[12]=T*C,e[13]=(h*b*i-f*u*i+f*n*d-t*b*d-h*n*m+t*u*m)*C,e[14]=(f*o*i-s*b*i-f*n*l+t*b*l+s*n*m-t*o*m)*C,e[15]=(s*u*i-h*o*i+h*n*l-t*u*l-s*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,s){return this.set(1,n,a,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,f=a*u,b=s*h,m=s*u,g=o*u,v=l*c,_=l*h,x=l*u,T=n.x,E=n.y,C=n.z;return i[0]=(1-(b+g))*T,i[1]=(p+x)*T,i[2]=(f-_)*T,i[3]=0,i[4]=(p-x)*E,i[5]=(1-(d+g))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(f+_)*C,i[9]=(m-v)*C,i[10]=(1-(d+b))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,a=Ar.set(i[0],i[1],i[2]).length(),s=Ar.set(i[4],i[5],i[6]).length(),o=Ar.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Rn.copy(this);let l=1/a,c=1/s,h=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,i,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===Ti)p=-(s+a)/(s-a),f=-2*s*a/(s-a);else{if(o!==Pa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),f=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(s-a),d=(t+e)*c,p=(n+i)*h,f,b;if(o===Ti)f=(s+a)*u,b=-2*u;else{if(o!==Pa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=a*u,b=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=b,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new R,Rn=new Le,Gp=new R(0,0,0),Vp=new R(1,1,1),Mi=new R,bs=new R,pn=new R,Yh=new Le,Kh=new Ft,In=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Hp=0,Jh=new R,Er=new Ft,ei=new Le,xs=new R,va=new R,Wp=new R,jp=new Ft,Zh=new R(1,0,0),Qh=new R(0,1,0),$h=new R(0,0,1),eu={type:"added"},Xp={type:"removed"},Rr={type:"childadded",child:null},bl={type:"childremoved",child:null},It=class r extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new In,n=new Ft,i=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new nt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Qh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Qh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xs.copy(e):xs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(va,xs,this.up):ei.lookAt(xs,va,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};It.DEFAULT_UP=new R(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new R,ti=new R,xl=new R,ni=new R,Cr=new R,Pr=new R,tu=new R,yl=new R,Ml=new R,Sl=new R,wl=new ot,Tl=new ot,Al=new ot,ri=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Cn.subVectors(e,t),i.cross(Cn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Cn.subVectors(i,t),ti.subVectors(n,t),xl.subVectors(e,t);let s=Cn.dot(Cn),o=Cn.dot(ti),l=Cn.dot(xl),c=ti.dot(ti),h=ti.dot(xl),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(s*h-o*l)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ni)!==null&&ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,i,a,s,o,l){return this.getBarycoord(e,t,n,i,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ni.x),l.addScaledVector(s,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(e,t,n,i,a,s){return wl.setScalar(0),Tl.setScalar(0),Al.setScalar(0),wl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),Al.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(wl,a.x),s.addScaledVector(Tl,a.y),s.addScaledVector(Al,a.z),s}static isFrontFacing(e,t,n,i){return Cn.subVectors(n,t),ti.subVectors(e,t),Cn.cross(ti).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),.5*Cn.cross(ti).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,s,o;Cr.subVectors(i,n),Pr.subVectors(a,n),yl.subVectors(e,n);let l=Cr.dot(yl),c=Pr.dot(yl);if(l<=0&&c<=0)return t.copy(n);Ml.subVectors(e,i);let h=Cr.dot(Ml),u=Pr.dot(Ml);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(Cr,s);Sl.subVectors(e,a);let p=Cr.dot(Sl),f=Pr.dot(Sl);if(f>=0&&p<=f)return t.copy(a);let b=p*c-l*f;if(b<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Pr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return tu.subVectors(a,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(tu,o);let g=1/(m+b+d);return s=b*g,o=d*g,t.copy(n).addScaledVector(Cr,s).addScaledVector(Pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},ys={h:0,s:0,l:0};function El(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=Hl(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=El(s,a,e+1/3),this.g=El(s,a,e),this.b=El(s,a,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=zt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ft.workingToColorSpace($t.copy(this),e),65536*Math.round(it(255*$t.r,0,255))+256*Math.round(it(255*$t.g,0,255))+Math.round(it(255*$t.b,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,a=$t.b,s=Math.max(n,i,a),o=Math.min(n,i,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=zt){ft.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(ys);let n=Ta(Si.h,ys.h,t),i=Ta(Si.s,ys.s,t),a=Ta(Si.l,ys.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new He;He.NAMES=Id;var qp=0,on=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=i(e.textures),s=i(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pg=Yp();function Yp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:s,offsetTable:o}}var Ot=new R,Ms=new fe,Kp=0,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=js,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ms.fromBufferAttribute(this,t),Ms.applyMatrix3(e),this.setXY(t,Ms.x,Ms.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),a=Tt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==js&&(e.usage=this.usage),e}};var La=class extends tt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Da=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Na=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jp=0,xn=new Le,Rl=new It,Ir=new R,fn=new an,ba=new an,Ht=new R,st=class r extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kc(e)?Na:Da)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new nt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,a=e.length;i<a;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];fn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(fn.min,ba.min),fn.expandByPoint(Ht),Ht.addVectors(fn.max,ba.max),fn.expandByPoint(Ht)):(fn.expandByPoint(ba.min),fn.expandByPoint(ba.max))}fn.getCenter(n);let i=0;for(let a=0,s=e.count;a<s;a++)Ht.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),Ht.add(Ir)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new R,l[U]=new R;let c=new R,h=new R,u=new R,d=new fe,p=new fe,f=new fe,b=new R,m=new R;function g(U,I,F){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),d.fromBufferAttribute(a,U),p.fromBufferAttribute(a,I),f.fromBufferAttribute(a,F),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let H=1/(p.x*f.y-f.x*p.y);isFinite(H)&&(b.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(H),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(H),o[U].add(b),o[I].add(b),o[F].add(b),l[U].add(m),l[I].add(m),l[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let U=0,I=v.length;U<I;++U){let F=v[U],H=F.start;for(let z=H,W=H+F.count;z<W;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new R,x=new R,T=new R,E=new R;function C(U){T.fromBufferAttribute(i,U),E.copy(T);let I=o[U];_.copy(I),_.sub(T.multiplyScalar(T.dot(I))).normalize(),x.crossVectors(E,I);let F=x.dot(l[U])<0?-1:1;s.setXYZW(U,_.x,_.y,_.z,F)}for(let U=0,I=v.length;U<I;++U){let F=v[U],H=F.start;for(let z=H,W=H+F.count;z<W;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new R,a=new R,s=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,m),h.subVectors(s,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let b=0,m=l.length;b<m;b++){p=o.isInterleavedBufferAttribute?l[b]*o.data.stride+o.offset:l[b]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new Le,zi=new Ji,Ss=new Kt,iu=new R,ws=new R,Ts=new R,As=new R,Cl=new R,Es=new R,ru=new R,Rs=new R,_t=class extends It{constructor(e=new st,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){Es.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Cl.fromBufferAttribute(u,e),s?Es.addScaledVector(Cl,h):Es.addScaledVector(Cl.sub(t),h))}t.add(Es)}return t}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(a),zi.copy(e.ray).recast(e.near),Ss.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Ss,iu)===null||zi.origin.distanceToSquared(iu)>(e.far-e.near)**2))return;nu.copy(a).invert(),zi.copy(e.ray).applyMatrix4(nu),n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,zi)}}_computeIntersections(e,t,n){let i,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,b=d.length;f<b;f++){let m=d[f],g=s[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)i=Cs(this,g,e,n,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);f<b;f+=3)i=Cs(this,s,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(s))for(let f=0,b=d.length;f<b;f++){let m=d[f],g=s[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)i=Cs(this,g,e,n,c,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);f<b;f+=3)i=Cs(this,s,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Cs(r,e,t,n,i,a,s,o,l,c){r.getVertexPosition(o,ws),r.getVertexPosition(l,Ts),r.getVertexPosition(c,As);let h=(function(u,d,p,f,b,m,g,v){let _;if(_=d.side===1?f.intersectTriangle(g,m,b,!0,v):f.intersectTriangle(b,m,g,d.side===0,v),_===null)return null;Rs.copy(v),Rs.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(Rs);return x<p.near||x>p.far?null:{distance:x,point:Rs.clone(),object:u}})(r,e,t,n,ws,Ts,As,ru);if(h){let u=new R;ri.getBarycoord(ru,ws,Ts,As,u),i&&(h.uv=ri.getInterpolatedAttribute(i,o,l,c,u,new fe)),a&&(h.uv1=ri.getInterpolatedAttribute(a,o,l,c,u,new fe)),s&&(h.normal=ri.getInterpolatedAttribute(s,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};ri.getNormal(ws,Ts,As,d.normal),h.face=d,h.barycoord=u}return h}var Zi=class r extends st{constructor(e=1,t=1,n=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function f(b,m,g,v,_,x,T,E,C,U,I){let F=x/C,H=T/U,z=x/2,W=T/2,G=E/2,ee=C+1,q=U+1,he=0,ae=0,oe=new R;for(let ge=0;ge<q;ge++){let X=ge*H-W;for(let te=0;te<ee;te++){let de=te*F-z;oe[b]=de*v,oe[m]=X*_,oe[g]=G,c.push(oe.x,oe.y,oe.z),oe[b]=0,oe[m]=0,oe[g]=E>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(te/C),u.push(1-ge/U),he+=1}}for(let ge=0;ge<U;ge++)for(let X=0;X<C;X++){let te=d+X+ee*ge,de=d+X+ee*(ge+1),$=d+(X+1)+ee*(ge+1),ie=d+(X+1)+ee*ge;l.push(te,de,ie),l.push(de,$,ie),ae+=6}o.addGroup(p,ae,I),p+=ae,d+=he}f("z","y","x",-1,-1,n,t,e,s,a,0),f("z","y","x",1,-1,n,t,-e,s,a,1),f("x","z","y",1,1,e,n,t,i,s,2),f("x","z","y",1,-1,e,n,-t,i,s,3),f("x","y","z",1,-1,e,t,n,i,a,4),f("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(r){let e={};for(let t=0;t<r.length;t++){let n=pr(r[t]);for(let i in n)e[i]=n[i]}return e}function zc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Ld={clone:pr,merge:tn},Nt=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new R,au=new fe,su=new fe,Bt=class extends Gr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*qi*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ur*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*qi*Math.atan(Math.tan(.5*Ur*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,au,su),t.subVectors(su,au)}setViewOffset(e,t,n,i,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ur*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*i/l,t-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lr=-90,Ys=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Lr,1,e,t);i.layers=this.layers,this.add(i);let a=new Bt(Lr,1,e,t);a.layers=this.layers,this.add(a);let s=new Bt(Lr,1,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Lr,1,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Lr,1,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Lr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Pa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ua=class extends Wt{constructor(e=[],t=301,n,i,a,s,o,l,c,h){super(e,t,n,i,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ks=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ua(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zi(5,5,5),a=new Nt({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new _t(i,a),o=t.minFilter;return t.minFilter===hn&&(t.minFilter=jt),new Ys(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(a)}},en=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ai=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=js,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new R,Wr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),a=Tt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var fg=new R,mg=new R,gg=new R,_g=new fe,vg=new fe,bg=new Le,xg=new R,yg=new R,Mg=new R,Sg=new fe,wg=new fe,Tg=new fe;var Ag=new R,Eg=new R;var ou=new R,lu=new ot,cu=new ot,Qp=new R,hu=new Le,Ps=new R,Pl=new Kt,uu=new Le,Il=new Ji,Fa=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vl,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ps),this.boundingBox.expandByPoint(Ps)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ps),this.boundingSphere.expandByPoint(Ps)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pl.copy(this.boundingSphere),Pl.applyMatrix4(i),e.ray.intersectsSphere(Pl)!==!1&&(uu.copy(i).invert(),Il.copy(e.ray).applyMatrix4(uu),this.boundingBox!==null&&Il.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;lu.fromBufferAttribute(i.attributes.skinIndex,e),cu.fromBufferAttribute(i.attributes.skinWeight,e),ou.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=cu.getComponent(a);if(s!==0){let o=lu.getComponent(a);hu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qp.copy(ou).applyMatrix4(hu),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends Wt{constructor(e=null,t=1,n=1,i,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,i,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},du=new Le,$p=new Le,Oa=class r{constructor(e=[],t=[]){this.uuid=yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:$p;du.multiplyMatrices(o,t[a]),du.toArray(n,16*a)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qi(t,e,e,dn,un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let a=e.bones[n],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new jr),this.bones.push(s),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){let s=t[i];e.bones.push(s.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Gn=class extends tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Le,pu=new Le,Is=[],fu=new an,ef=new Le,xa=new _t,ya=new Kt,$i=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ef)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),fu.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),ya.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=i[a+s]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Dr),pu.multiplyMatrices(n,Dr),xa.matrixWorld=pu,xa.raycast(e,Is);for(let s=0,o=Is.length;s<o;s++){let l=Is[s];l.instanceId=a,l.object=this,t.push(l)}Is.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(i*this.count),i,this.count,Vo,un));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=i*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ll=new R,tf=new R,nf=new nt,On=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ll.subVectors(n,t).cross(tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nf.getNormalMatrix(e),i=this.coplanarPoint(Ll).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Kt,rf=new fe(.5,.5),Ls=new R,Ei=class{constructor(e=new On,t=new On,n=new On,i=new On,a=new On,s=new On){this.planes=[e,t,n,i,a,s]}set(e,t,n,i,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,a=i[0],s=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],b=i[10],m=i[11],g=i[12],v=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-a,d-c,m-p,x-g).normalize(),n[1].setComponents(l+a,d+c,m+p,x+g).normalize(),n[2].setComponents(l+s,d+h,m+f,x+v).normalize(),n[3].setComponents(l-s,d-h,m-f,x-v).normalize(),n[4].setComponents(l-o,d-u,m-b,x-_).normalize(),t===Ti)n[5].setComponents(l+o,d+u,m+b,x+_).normalize();else{if(t!==Pa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,b,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=rf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ls.x=i.normal.x>0?e.max.x:e.min.x,Ls.y=i.normal.y>0?e.max.y:e.min.y,Ls.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Un=new Le,Fn=new Ei,Js=class r{constructor(){this.coordinateSystem=Ti}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,this.coordinateSystem),Fn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,this.coordinateSystem),Fn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,this.coordinateSystem),Fn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,this.coordinateSystem),Fn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,this.coordinateSystem),Fn.containsPoint(e))return!0}return!1}clone(){return new r}};var Wl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Rg=new Le,Cg=new He(1,1,1),Pg=new Ei,Ig=new Js,Lg=new an,Dg=new Kt,Ng=new R,Ug=new R,Fg=new R,Og=new Wl,Bg=new _t;var Ri=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zs=new R,Qs=new R,mu=new Le,Ma=new Ji,Ds=new Kt,Dl=new R,gu=new R,er=class extends It{constructor(e=new st,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Zs.fromBufferAttribute(t,i-1),Qs.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zs.distanceTo(Qs);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(i),Ds.radius+=a,e.ray.intersectsSphere(Ds)===!1)return;mu.copy(i).invert(),Ma.copy(e.ray).applyMatrix4(mu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let f=d,b=p-1;f<b;f+=c){let m=h.getX(f),g=h.getX(f+1),v=Ns(this,e,Ma,l,m,g,f);v&&t.push(v)}if(this.isLineLoop){let f=h.getX(p-1),b=h.getX(d),m=Ns(this,e,Ma,l,f,b,p-1);m&&t.push(m)}}else{let d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let f=d,b=p-1;f<b;f+=c){let m=Ns(this,e,Ma,l,f,f+1,f);m&&t.push(m)}if(this.isLineLoop){let f=Ns(this,e,Ma,l,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function Ns(r,e,t,n,i,a,s){let o=r.geometry.attributes.position;if(Zs.fromBufferAttribute(o,i),Qs.fromBufferAttribute(o,a),t.distanceSqToSegment(Zs,Qs,Dl,gu)>n)return;Dl.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Dl);return l<e.near||l>e.far?void 0:{distance:l,point:gu.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}var _u=new R,vu=new R,tr=class extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)_u.fromBufferAttribute(t,i),vu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_u.distanceTo(vu);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ba=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ci=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bu=new Le,jl=new Ji,Us=new Kt,Fs=new R,li=class extends It{constructor(e=new st,t=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(i),Us.radius+=a,e.ray.intersectsSphere(Us)===!1)return;bu.copy(i).invert(),jl.copy(e.ray).applyMatrix4(bu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);u<d;u++){let p=c.getX(u);Fs.fromBufferAttribute(h,p),xu(Fs,p,l,i,e,t,this)}else for(let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);u<d;u++)Fs.fromBufferAttribute(h,u),xu(Fs,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function xu(r,e,t,n,i,a,s){let o=jl.distanceSqToPoint(r);if(o<t){let l=new R;jl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var nr=class extends Wt{constructor(e,t,n=1014,i,a,s,o=1003,l=1003,c,h=1026,u=1){if(h!==as&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$s=class r extends st{constructor(e=1,t=1,n=4,i=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=2*n+a,b=i+1,m=new R,g=new R;for(let v=0;v<=f;v++){let _=0,x=0,T=0,E=0;if(v<=n){let I=v/n,F=I*Math.PI/2;x=-h-e*Math.cos(F),T=e*Math.sin(F),E=-e*Math.cos(F),_=I*u}else if(v<=n+a){let I=(v-n)/a;x=I*t-h,T=e,E=0,_=u+I*d}else{let I=(v-n-a)/n,F=I*Math.PI/2;x=h+e*Math.sin(F),T=e*Math.cos(F),E=e*Math.sin(F),_=u+d+I*u}let C=Math.max(0,Math.min(1,_/p)),U=0;v===0?U=.5/i:v===f&&(U=-.5/i);for(let I=0;I<=i;I++){let F=I/i,H=F*Math.PI*2,z=Math.sin(H),W=Math.cos(H);g.x=-T*W,g.y=x,g.z=T*z,o.push(g.x,g.y,g.z),m.set(-T*W,E,T*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(F+U,C)}if(v>0){let I=(v-1)*b;for(let F=0;F<i;F++){let H=I+F,z=I+F+1,W=v*b+F,G=v*b+F+1;s.push(H,z,W),s.push(z,G,W)}}}this.setIndex(s),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},eo=class r extends st{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new R,h=new fe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ka=class r extends st{constructor(e=1,t=1,n=1,i=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),a=Math.floor(a);let h=[],u=[],d=[],p=[],f=0,b=[],m=n/2,g=0;function v(_){let x=f,T=new fe,E=new R,C=0,U=_===!0?e:t,I=_===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let F=f;for(let H=0;H<=i;H++){let z=H/i*l+o,W=Math.cos(z),G=Math.sin(z);E.x=U*G,E.y=m*I,E.z=U*W,u.push(E.x,E.y,E.z),d.push(0,I,0),T.x=.5*W+.5,T.y=.5*G*I+.5,p.push(T.x,T.y),f++}for(let H=0;H<i;H++){let z=x+H,W=F+H;_===!0?h.push(W,W+1,z):h.push(W+1,W,z),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}(function(){let _=new R,x=new R,T=0,E=(t-e)/n;for(let C=0;C<=a;C++){let U=[],I=C/a,F=I*(t-e)+e;for(let H=0;H<=i;H++){let z=H/i,W=z*l+o,G=Math.sin(W),ee=Math.cos(W);x.x=F*G,x.y=-I*n+m,x.z=F*ee,u.push(x.x,x.y,x.z),_.set(G,E,ee).normalize(),d.push(_.x,_.y,_.z),p.push(z,1-I),U.push(f++)}b.push(U)}for(let C=0;C<i;C++)for(let U=0;U<a;U++){let I=b[U][C],F=b[U+1][C],H=b[U+1][C+1],z=b[U][C+1];(e>0||U!==0)&&(h.push(I,F,z),T+=3),(t>0||U!==a-1)&&(h.push(F,H,z),T+=3)}c.addGroup(g,T,0),g+=T})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class r extends ka{constructor(e=1,t=1,n=32,i=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,i,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pi=class r extends st{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],s=[];function o(p,f,b,m){let g=m+1,v=[];for(let _=0;_<=g;_++){v[_]=[];let x=p.clone().lerp(b,_/g),T=f.clone().lerp(b,_/g),E=g-_;for(let C=0;C<=E;C++)v[_][C]=C===0&&_===g?x:x.clone().lerp(T,C/E)}for(let _=0;_<g;_++)for(let x=0;x<2*(g-_)-1;x++){let T=Math.floor(x/2);x%2==0?(l(v[_][T+1]),l(v[_+1][T]),l(v[_][T])):(l(v[_][T+1]),l(v[_+1][T+1]),l(v[_+1][T]))}}function l(p){a.push(p.x,p.y,p.z)}function c(p,f){let b=3*p;f.x=e[b+0],f.y=e[b+1],f.z=e[b+2]}function h(p,f,b,m){m<0&&p.x===1&&(s[f]=p.x-1),b.x===0&&b.z===0&&(s[f]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new R,b=new R,m=new R;for(let g=0;g<t.length;g+=3)c(t[g+0],f),c(t[g+1],b),c(t[g+2],m),o(f,b,m,p)})(i),(function(p){let f=new R;for(let b=0;b<a.length;b+=3)f.x=a[b+0],f.y=a[b+1],f.z=a[b+2],f.normalize().multiplyScalar(p),a[b+0]=f.x,a[b+1]=f.y,a[b+2]=f.z})(n),(function(){let p=new R;for(let f=0;f<a.length;f+=3){p.x=a[f+0],p.y=a[f+1],p.z=a[f+2];let b=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;s.push(b,1-m)}(function(){let f=new R,b=new R,m=new R,g=new R,v=new fe,_=new fe,x=new fe;for(let T=0,E=0;T<a.length;T+=9,E+=6){f.set(a[T+0],a[T+1],a[T+2]),b.set(a[T+3],a[T+4],a[T+5]),m.set(a[T+6],a[T+7],a[T+8]),v.set(s[E+0],s[E+1]),_.set(s[E+2],s[E+3]),x.set(s[E+4],s[E+5]),g.copy(f).add(b).add(m).divideScalar(3);let C=u(g);h(v,E+0,f,C),h(_,E+2,b,C),h(x,E+4,m,C)}})(),(function(){for(let f=0;f<s.length;f+=6){let b=s[f+0],m=s[f+2],g=s[f+4],v=Math.max(b,m,g),_=Math.min(b,m,g);v>.9&&_<.1&&(b<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),g<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(a.slice(),3)),this.setAttribute("uv",new je(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},no=class r extends Pi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Os=new R,Bs=new R,Nl=new R,ks=new ri,io=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(Ur*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:b,b:m,c:g}=ks;if(b.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ks.getNormal(Nl),u[0]=`${Math.round(b.x*i)},${Math.round(b.y*i)},${Math.round(b.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let _=(v+1)%3,x=u[v],T=u[_],E=ks[h[v]],C=ks[h[_]],U=`${x}_${T}`,I=`${T}_${x}`;I in d&&d[I]?(Nl.dot(d[I].normal)<=a&&(p.push(E.x,E.y,E.z),p.push(C.x,C.y,C.z)),d[I]=null):U in d||(d[U]={index0:c[v],index1:c[_],normal:Nl.clone()})}}for(let f in d)if(d[f]){let{index0:b,index1:m}=d[f];Os.fromBufferAttribute(o,b),Bs.fromBufferAttribute(o,m),p.push(Os.x,Os.y,Os.z),p.push(Bs.x,Bs.y,Bs.z)}this.setAttribute("position",new je(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-s,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===s)return i/(a-1);let h=n[i];return(i+(s-h)/(n[i+1]-h))/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let s=this.getPoint(i),o=this.getPoint(a),l=t||(s.isVector2?new fe:new R);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],a=[],s=[],o=new R,l=new Le;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new R)}a[0]=new R,s[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),s[0].crossVectors(i[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(it(i[p-1].dot(i[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,f))}s[p].crossVectors(i[p],a[p])}if(t===!0){let p=Math.acos(it(a[0].dot(a[e]),-1,1));p/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),s[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xr=class extends _n{constructor(e=0,t=0,n=1,i=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let n=t,i=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(a=s?0:i),this.aClockwise!==!0||s||(a===i?a=-i:a-=i);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ro=class extends Xr{constructor(e,t,n,i,a,s){super(e,t,n,n,i,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Gc(){let r=0,e=0,t=0,n=0;function i(a,s,o,l){r=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){i(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,i(s,o,d,p)},calc:function(a){let s=a*a;return r+e*a+t*s+n*(s*a)}}}var zs=new R,Ul=new Gc,Fl=new Gc,Ol=new Gc,ao=class extends _n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,a=i.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=i[(c-1)%a]:(zs.subVectors(i[0],i[1]).add(i[0]),o=zs);let u=i[c%a],d=i[(c+1)%a];if(this.closed||c+2<a?l=i[(c+2)%a]:(zs.subVectors(i[a-1],i[a-2]).add(i[a-1]),l=zs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);b<1e-4&&(b=1),f<1e-4&&(f=b),m<1e-4&&(m=b),Ul.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,b,m),Fl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,b,m),Ol.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,b,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Fl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ol.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Ul.calc(h),Fl.calc(h),Ol.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(r,e,t,n,i){let a=.5*(n-e),s=.5*(i-t),o=r*r;return(2*t-2*n+a+s)*(r*o)+(-3*t+3*n-2*a-s)*o+a*r+t}function Aa(r,e,t,n){return(function(i,a){let s=1-i;return s*s*a})(r,e)+(function(i,a){return 2*(1-i)*i*a})(r,t)+(function(i,a){return i*i*a})(r,n)}function Ea(r,e,t,n,i){return(function(a,s){let o=1-a;return o*o*o*s})(r,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(r,t)+(function(a,s){return 3*(1-a)*a*a*s})(r,n)+(function(a,s){return a*a*a*s})(r,i)}var za=class extends _n{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ea(e,i.x,a.x,s.x,o.x),Ea(e,i.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends _n{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ea(e,i.x,a.x,s.x,o.x),Ea(e,i.y,a.y,s.y,o.y),Ea(e,i.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends _n{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends _n{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends _n{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Aa(e,i.x,a.x,s.x),Aa(e,i.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends _n{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Aa(e,i.x,a.x,s.x),Aa(e,i.y,a.y,s.y),Aa(e,i.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,a=(i.length-1)*e,s=Math.floor(a),o=a-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(yu(o,l.x,c.x,h.x,u.x),yu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},lo=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:ao,CubicBezierCurve:za,CubicBezierCurve3:so,EllipseCurve:Xr,LineCurve:Ga,LineCurve3:oo,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ha,SplineCurve:Wa}),co=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let s=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let s=a[i],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new lo[i.type]().fromJSON(i))}return this}},ja=class extends co{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new Va(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,s){let o=new za(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,s),this}absarc(e,t,n,i,a,s){return this.absellipse(e,t,n,n,i,a,s),this}ellipse(e,t,n,i,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,a,s,o,l),this}absellipse(e,t,n,i,a,s,o,l){let c=new Xr(e,t,n,i,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xa=class extends ja{constructor(e){super(e),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ja().fromJSON(i))}return this}};function af(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,a=Mu(r,0,i,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=(function(h,u,d,p){let f=[];for(let b=0,m=u.length;b<m;b++){let g=Mu(h,u[b]*p,b<m-1?u[b+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),f.push(pf(g))}f.sort(hf);for(let b=0;b<f.length;b++)d=uf(f[b],d);return d})(r,e,a,t)),r.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],f=r[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return qa(a,s,t,o,l,c,0),s}function Mu(r,e,t,n,i){let a;if(i===(function(s,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(s[d]-s[u])*(s[u+1]+s[d+1]),d=u;return h})(r,e,t,n)>0)for(let s=e;s<t;s+=n)a=Su(s/n|0,r[s],r[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Su(s/n|0,r[s],r[s+1],a);return a&&qr(a,a.next)&&(Ka(a),a=a.next),a}function ir(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!qr(n,n.next)&&Dt(n.prev,n,n.next)!==0)n=n.next;else{if(Ka(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function qa(r,e,t,n,i,a,s){if(!r)return;!s&&a&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=Xl(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,b=1;do{let m,g=p;p=null;let v=null;for(f=0;g;){f++;let _=g,x=0;for(let E=0;E<b&&(x++,_=_.nextZ,_);E++);let T=b;for(;x>0||T>0&&_;)x!==0&&(T===0||!_||g.z<=_.z)?(m=g,g=g.nextZ,x--):(m=_,_=_.nextZ,T--),v?v.nextZ=m:p=m,m.prevZ=v,v=m;g=_}v.nextZ=null,b*=2}while(f>1)})(d)})(r,n,i,a);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(a?of(r,n,i,a):sf(r))e.push(l.i,r.i,c.i),Ka(r),r=c.next,o=c.next;else if((r=c)===o){s?s===1?qa(r=lf(ir(r),e),e,t,n,i,a,2):s===2&&cf(r,e,t,n,i,a):qa(ir(r),e,t,n,i,a,1);break}}}function sf(r){let e=r.prev,t=r,n=r.next;if(Dt(e,t,n)>=0)return!1;let i=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,a,s),u=Math.min(o,l,c),d=Math.max(i,a,s),p=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&wa(i,o,a,l,s,c,f.x,f.y)&&Dt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function of(r,e,t,n){let i=r.prev,a=r,s=r.next;if(Dt(i,a,s)>=0)return!1;let o=i.x,l=a.x,c=s.x,h=i.y,u=a.y,d=s.y,p=Math.min(o,l,c),f=Math.min(h,u,d),b=Math.max(o,l,c),m=Math.max(h,u,d),g=Xl(p,f,e,t,n),v=Xl(b,m,e,t,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=g&&x&&x.z<=v;){if(_.x>=p&&_.x<=b&&_.y>=f&&_.y<=m&&_!==i&&_!==s&&wa(o,h,l,u,c,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=b&&x.y>=f&&x.y<=m&&x!==i&&x!==s&&wa(o,h,l,u,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=b&&_.y>=f&&_.y<=m&&_!==i&&_!==s&&wa(o,h,l,u,c,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=b&&x.y>=f&&x.y<=m&&x!==i&&x!==s&&wa(o,h,l,u,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function lf(r,e){let t=r;do{let n=t.prev,i=t.next.next;!qr(n,i)&&Nd(n,t,t.next,i)&&Ya(n,i)&&Ya(i,n)&&(e.push(n.i,t.i,i.i),Ka(t),Ka(t.next),t=r=i),t=t.next}while(t!==r);return ir(t)}function cf(r,e,t,n,i,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ff(s,o)){let l=Ud(s,o);return s=ir(s,s.next),l=ir(l,l.next),qa(s,e,t,n,i,a,0),void qa(l,e,t,n,i,a,0)}o=o.next}s=s.next}while(s!==r)}function hf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function uf(r,e){let t=(function(i,a){let s=a,o=i.x,l=i.y,c,h=-1/0;if(qr(i,s))return s;do{if(qr(i,s.next))return s.next;if(l<=s.y&&l>=s.next.y&&s.next.y!==s.y){let b=s.x+(l-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(b<=o&&b>h&&(h=b,c=s.x<s.next.x?s:s.next,b===o))return c}s=s.next}while(s!==a);if(!c)return null;let u=c,d=c.x,p=c.y,f=1/0;s=c;do{if(o>=s.x&&s.x>=d&&o!==s.x&&Dd(l<p?o:h,l,d,p,l<p?h:o,l,s.x,s.y)){let b=Math.abs(l-s.y)/(o-s.x);Ya(s,i)&&(b<f||b===f&&(s.x>c.x||s.x===c.x&&df(c,s)))&&(c=s,f=b)}s=s.next}while(s!==u);return c})(r,e);if(!t)return e;let n=Ud(t,r);return ir(n,n.next),ir(t,t.next)}function df(r,e){return Dt(r.prev,r,e.prev)<0&&Dt(e.next,r,r.next)<0}function Xl(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function pf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Dd(r,e,t,n,i,a,s,o){return(i-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(i-s)*(n-o)}function wa(r,e,t,n,i,a,s,o){return!(r===s&&e===o)&&Dd(r,e,t,n,i,a,s,o)}function ff(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Nd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Ya(r,e)&&Ya(e,r)&&(function(t,n){let i=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&s<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==t);return a})(r,e)&&(Dt(r.prev,r,e.prev)||Dt(r,e.prev,e))||qr(r,e)&&Dt(r.prev,r,r.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function qr(r,e){return r.x===e.x&&r.y===e.y}function Nd(r,e,t,n){let i=Vs(Dt(r,e,t)),a=Vs(Dt(r,e,n)),s=Vs(Dt(t,n,r)),o=Vs(Dt(t,n,e));return i!==a&&s!==o||!(i!==0||!Gs(r,t,e))||!(a!==0||!Gs(r,n,e))||!(s!==0||!Gs(t,r,n))||!(o!==0||!Gs(t,e,n))}function Gs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Vs(r){return r>0?1:r<0?-1:0}function Ya(r,e){return Dt(r.prev,r,r.next)<0?Dt(r,e,r.next)>=0&&Dt(r,r.prev,e)>=0:Dt(r,e,r.prev)<0||Dt(r,r.next,e)<0}function Ud(r,e){let t=ql(r.i,r.x,r.y),n=ql(e.i,e.x,e.y),i=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Su(r,e,t,n){let i=ql(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ka(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ql(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Yl=class{static triangulate(e,t,n=2){return af(e,t,n)}},Bn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];wu(e),Tu(n,e);let s=e.length;t.forEach(wu);for(let l=0;l<t.length;l++)i.push(s),s+=t[l].length,Tu(n,t[l]);let o=Yl.triangulate(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function wu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Tu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ho=class r extends st{constructor(e=new Xa([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mf,_,x,T,E,C,U=!1;g&&(_=g.getSpacedPoints(h),U=!0,d=!1,x=g.computeFrenetFrames(h,!1),T=new R,E=new R,C=new R),d||(m=0,p=0,f=0,b=0);let I=o.extractPoints(c),F=I.shape,H=I.holes;if(!Bn.isClockWise(F)){F=F.reverse();for(let N=0,y=H.length;N<y;N++){let w=H[N];Bn.isClockWise(w)&&(H[N]=w.reverse())}}function z(N){let y=10000000000000001e-36,w=N[0];for(let P=1;P<=N.length;P++){let D=P%N.length,O=N[D],V=O.x-w.x,k=O.y-w.y,K=V*V+k*k,pe=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(w.x),Math.abs(w.y));K<=y*pe*pe?(N.splice(D,1),P--):w=O}}z(F),H.forEach(z);let W=H.length,G=F;for(let N=0;N<W;N++){let y=H[N];F=F.concat(y)}function ee(N,y,w){return y||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(y,w)}let q=F.length;function he(N,y,w){let P,D,O,V=N.x-y.x,k=N.y-y.y,K=w.x-N.x,pe=w.y-N.y,ne=V*V+k*k,le=V*pe-k*K;if(Math.abs(le)>Number.EPSILON){let Me=Math.sqrt(ne),be=Math.sqrt(K*K+pe*pe),Ae=y.x-k/Me,Ne=y.y+V/Me,Ie=((w.x-pe/be-Ae)*pe-(w.y+K/be-Ne)*K)/(V*pe-k*K);P=Ae+V*Ie-N.x,D=Ne+k*Ie-N.y;let xe=P*P+D*D;if(xe<=2)return new fe(P,D);O=Math.sqrt(xe/2)}else{let Me=!1;V>Number.EPSILON?K>Number.EPSILON&&(Me=!0):V<-Number.EPSILON?K<-Number.EPSILON&&(Me=!0):Math.sign(k)===Math.sign(pe)&&(Me=!0),Me?(P=-k,D=V,O=Math.sqrt(ne)):(P=V,D=k,O=Math.sqrt(ne/2))}return new fe(P/O,D/O)}let ae=[];for(let N=0,y=G.length,w=y-1,P=N+1;N<y;N++,w++,P++)w===y&&(w=0),P===y&&(P=0),ae[N]=he(G[N],G[w],G[P]);let oe=[],ge,X,te=ae.concat();for(let N=0,y=W;N<y;N++){let w=H[N];ge=[];for(let P=0,D=w.length,O=D-1,V=P+1;P<D;P++,O++,V++)O===D&&(O=0),V===D&&(V=0),ge[P]=he(w[P],w[O],w[V]);oe.push(ge),te=te.concat(ge)}if(m===0)X=Bn.triangulateShape(G,H);else{let N=[],y=[];for(let w=0;w<m;w++){let P=w/m,D=p*Math.cos(P*Math.PI/2),O=f*Math.sin(P*Math.PI/2)+b;for(let V=0,k=G.length;V<k;V++){let K=ee(G[V],ae[V],O);Q(K.x,K.y,-D),P===0&&N.push(K)}for(let V=0,k=W;V<k;V++){let K=H[V];ge=oe[V];let pe=[];for(let ne=0,le=K.length;ne<le;ne++){let Me=ee(K[ne],ge[ne],O);Q(Me.x,Me.y,-D),P===0&&pe.push(Me)}P===0&&y.push(pe)}}X=Bn.triangulateShape(N,y)}let de=X.length,$=f+b;for(let N=0;N<q;N++){let y=d?ee(F[N],te[N],$):F[N];U?(E.copy(x.normals[0]).multiplyScalar(y.x),T.copy(x.binormals[0]).multiplyScalar(y.y),C.copy(_[0]).add(E).add(T),Q(C.x,C.y,C.z)):Q(y.x,y.y,0)}for(let N=1;N<=h;N++)for(let y=0;y<q;y++){let w=d?ee(F[y],te[y],$):F[y];U?(E.copy(x.normals[N]).multiplyScalar(w.x),T.copy(x.binormals[N]).multiplyScalar(w.y),C.copy(_[N]).add(E).add(T),Q(C.x,C.y,C.z)):Q(w.x,w.y,u/h*N)}for(let N=m-1;N>=0;N--){let y=N/m,w=p*Math.cos(y*Math.PI/2),P=f*Math.sin(y*Math.PI/2)+b;for(let D=0,O=G.length;D<O;D++){let V=ee(G[D],ae[D],P);Q(V.x,V.y,u+w)}for(let D=0,O=H.length;D<O;D++){let V=H[D];ge=oe[D];for(let k=0,K=V.length;k<K;k++){let pe=ee(V[k],ge[k],P);U?Q(pe.x,pe.y+_[h-1].y,_[h-1].x+w):Q(pe.x,pe.y,u+w)}}}function ie(N,y){let w=N.length;for(;--w>=0;){let P=w,D=w-1;D<0&&(D=N.length-1);for(let O=0,V=h+2*m;O<V;O++){let k=q*O,K=q*(O+1);S(y+P+k,y+D+k,y+D+K,y+P+K)}}}function Q(N,y,w){l.push(N),l.push(y),l.push(w)}function Ee(N,y,w){M(N),M(y),M(w);let P=i.length/3,D=v.generateTopUV(n,i,P-3,P-2,P-1);L(D[0]),L(D[1]),L(D[2])}function S(N,y,w,P){M(N),M(y),M(P),M(y),M(w),M(P);let D=i.length/3,O=v.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);L(O[0]),L(O[1]),L(O[3]),L(O[1]),L(O[2]),L(O[3])}function M(N){i.push(l[3*N+0]),i.push(l[3*N+1]),i.push(l[3*N+2])}function L(N){a.push(N.x),a.push(N.y)}(function(){let N=i.length/3;if(d){let y=0,w=q*y;for(let P=0;P<de;P++){let D=X[P];Ee(D[2]+w,D[1]+w,D[0]+w)}y=h+2*m,w=q*y;for(let P=0;P<de;P++){let D=X[P];Ee(D[0]+w,D[1]+w,D[2]+w)}}else{for(let y=0;y<de;y++){let w=X[y];Ee(w[2],w[1],w[0])}for(let y=0;y<de;y++){let w=X[y];Ee(w[0]+q*h,w[1]+q*h,w[2]+q*h)}}n.addGroup(N,i.length/3-N,0)})(),(function(){let N=i.length/3,y=0;ie(G,y),y+=G.length;for(let w=0,P=H.length;w<P;w++){let D=H[w];ie(D,y),y+=D.length}n.addGroup(N,i.length/3-N,1)})()}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new lo[i.type]().fromJSON(i)),new r(n,e.options)}},mf={generateTopUV:function(r,e,t,n,i){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new fe(a,s),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(r,e,t,n,i,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],b=e[3*a],m=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new fe(s,1-l),new fe(c,1-u),new fe(d,1-f),new fe(b,1-g)]:[new fe(o,1-l),new fe(h,1-u),new fe(p,1-f),new fe(m,1-g)]}},Yr=class r extends Pi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},uo=class r extends st{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=it(i,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new R,d=new fe,p=new R,f=new R,b=new R,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,b.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),l.push(p.x,p.y,p.z),b.copy(f)}for(let v=0;v<=t;v++){let _=n+v*h*i,x=Math.sin(_),T=Math.cos(_);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*x,u.y=e[E].y,u.z=e[E].x*T,s.push(u.x,u.y,u.z),d.x=v/t,d.y=E/(e.length-1),o.push(d.x,d.y);let C=l[3*E+0]*x,U=l[3*E+1],I=l[3*E+0]*T;c.push(C,U,I)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,T=x,E=x+e.length,C=x+e.length+1,U=x+1;a.push(T,E,U),a.push(C,U,E)}this.setIndex(a),this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},po=class r extends Pi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ii=class r extends st{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],b=[],m=[];for(let g=0;g<h;g++){let v=g*d-s;for(let _=0;_<c;_++){let x=_*u-a;f.push(x,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let _=v+c*g,x=v+c*(g+1),T=v+1+c*(g+1),E=v+1+c*g;p.push(_,x,E),p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(b,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},fo=class r extends st{constructor(e=.5,t=1,n=32,i=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new R,f=new fe;for(let b=0;b<=i;b++){for(let m=0;m<=n;m++){let g=a+m/n*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let b=0;b<i;b++){let m=b*(n+1);for(let g=0;g<n;g++){let v=g+m,_=v,x=v+n+1,T=v+n+2,E=v+1;o.push(_,x,E),o.push(x,T,E)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},mo=class r extends st{constructor(e=new Xa([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Bn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let v=f[m];Bn.isClockWise(v)===!0&&(f[m]=v.reverse())}let b=Bn.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let v=f[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];i.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let m=0,g=b.length;m<g;m++){let v=b[m],_=v[0]+u,x=v[1]+u,T=v[2]+u;n.push(_,x,T),l+=3}}this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,a=t.length;i<a;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,a=e.shapes.length;i<a;i++){let s=t[e.shapes[i]];n.push(s)}return new r(n,e.curveSegments)}},Kr=class r extends st{constructor(e=1,t=32,n=16,i=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new R,d=new R,p=[],f=[],b=[],m=[];for(let g=0;g<=n;g++){let v=[],_=g/n,x=0;g===0&&s===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(i+E*a)*Math.sin(s+_*o),u.y=e*Math.cos(s+_*o),u.z=e*Math.sin(i+E*a)*Math.sin(s+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(E+x,1-_),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=h[g][v+1],x=h[g][v],T=h[g+1][v],E=h[g+1][v+1];(g!==0||s>0)&&p.push(_,x,E),(g!==n-1||l<Math.PI)&&p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(b,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},go=class r extends Pi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},_o=class r extends st{constructor(e=1,t=.4,n=12,i=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let b=f/i*a,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let b=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,g=(i+1)*(p-1)+f,v=(i+1)*p+f;s.push(b,m,v),s.push(m,g,v)}this.setIndex(s),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},vo=class r extends st{constructor(e=1,t=.4,n=64,i=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:a,q:s},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new R,d=new R,p=new R,f=new R,b=new R,m=new R,g=new R;for(let _=0;_<=n;++_){let x=_/n*a*Math.PI*2;v(x,a,s,e,p),v(x+.01,a,s,e,f),m.subVectors(f,p),g.addVectors(f,p),b.crossVectors(m,g),g.crossVectors(b,m),b.normalize(),g.normalize();for(let T=0;T<=i;++T){let E=T/i*Math.PI*2,C=-t*Math.cos(E),U=t*Math.sin(E);u.x=p.x+(C*g.x+U*b.x),u.y=p.y+(C*g.y+U*b.y),u.z=p.z+(C*g.z+U*b.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(T/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let T=(i+1)*(_-1)+(x-1),E=(i+1)*_+(x-1),C=(i+1)*_+x,U=(i+1)*(_-1)+x;o.push(T,E,U),o.push(E,C,U)}function v(_,x,T,E,C){let U=Math.cos(_),I=Math.sin(_),F=T/x*_,H=Math.cos(F);C.x=E*(2+H)*.5*U,C.y=E*(2+H)*I*.5,C.z=E*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},bo=class r extends st{constructor(e=new Ha(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new R,l=new R,c=new fe,h=new R,u=[],d=[],p=[],f=[];function b(m){h=e.getPointAt(m/t,h);let g=s.normals[m],v=s.binormals[m];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,T=Math.sin(x),E=-Math.cos(x);l.x=E*g.x+T*v.x,l.y=E*g.y+T*v.y,l.z=E*g.z+T*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)b(m);b(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=i;g++)c.x=m/t,c.y=g/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=i;g++){let v=(i+1)*(m-1)+(g-1),_=(i+1)*m+(g-1),x=(i+1)*m+g,T=(i+1)*(m-1)+g;f.push(v,_,T),f.push(_,x,T)}})()})(),this.setIndex(f),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new lo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},xo=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new R,a=new R;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let b=0;b<3;b++){let m=o.getX(p+b),g=o.getX(p+(b+1)%3);i.fromBufferAttribute(s,m),a.fromBufferAttribute(s,g),Au(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Au(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new je(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Au(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var kg=Object.freeze({__proto__:null,BoxGeometry:Zi,CapsuleGeometry:$s,CircleGeometry:eo,ConeGeometry:to,CylinderGeometry:ka,DodecahedronGeometry:no,EdgesGeometry:io,ExtrudeGeometry:ho,IcosahedronGeometry:Yr,LatheGeometry:uo,OctahedronGeometry:po,PlaneGeometry:Ii,PolyhedronGeometry:Pi,RingGeometry:fo,ShapeGeometry:mo,SphereGeometry:Kr,TetrahedronGeometry:go,TorusGeometry:_o,TorusKnotGeometry:vo,TubeGeometry:bo,WireframeGeometry:xo});var Vn=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends Vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yo=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mo=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hs(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function gf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function _f(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function Eu(r,e,t){let n=r.length,i=new r.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)i[s++]=r[o+l]}return i}function Fd(r,e,t,n){let i=1,a=r[0];for(;a!==void 0&&a[n]===void 0;)a=r[i++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=r[i++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=r[i++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=r[i++];while(a!==void 0)}var ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];e:{t:{let s;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break t}s=t.length;break n}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break t}s=n,n=0;break n}break e}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let s=0;s!==i;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},So=class extends ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hi,endingEnd:Hi}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,s=e+1,o=i[a],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case Wi:a=e,o=2*t-n;break;case Ra:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wi:s=e,l=2*n-t;break;case Ra:s=1,l=n+i[1]-i[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),b=f*f,m=b*f,g=-d*m+2*d*b-d*f,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*f+1,_=(-1-p)*m+(1.5+p)*b+.5*f,x=p*m-p*b;for(let T=0;T!==o;++T)a[T]=g*s[h+T]+v*s[c+T]+_*s[l+T]+x*s[u+T];return a}},rr=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},wo=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ji:t=this.InterpolantFactoryMethodDiscrete;break;case Xi:t=this.InterpolantFactoryMethodLinear;break;case Ws:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ji;case this.InterpolantFactoryMethodLinear:return Xi;case this.InterpolantFactoryMethodSmooth:return Ws}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,a=0,s=i-1;for(;a!==i&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(i!==void 0&&gf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ws,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};sn.prototype.ValueTypeName="",sn.prototype.TimeBufferType=Float32Array,sn.prototype.ValueBufferType=Float32Array,sn.prototype.DefaultInterpolation=Xi;var ai=class extends sn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool",ai.prototype.ValueBufferType=Array,ai.prototype.DefaultInterpolation=ji,ai.prototype.InterpolantFactoryMethodLinear=void 0,ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Ja.prototype.ValueTypeName="color";var Hn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Hn.prototype.ValueTypeName="number";var Jr=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ft.slerpFlat(a,0,s,c-o,s,c,l);return a}},Wn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Jr(this.times,this.values,this.getValueSize(),e)}};Wn.prototype.ValueTypeName="quaternion",Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends sn{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string",si.prototype.ValueBufferType=Array,si.prototype.DefaultInterpolation=ji,si.prototype.InterpolantFactoryMethodLinear=void 0,si.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};jn.prototype.ValueTypeName="vector";var ar=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(vf(n[s]).scale(i));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,s=n.length;a!==s;++a)t.push(sn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=_f(l);l=Eu(l,1,h),c=Eu(c,1,h),i||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Hn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let s=[];for(let o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return s}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let b=[],m=[];Fd(d,b,m,p),b.length!==0&&f.push(new h(u,b,m))}},i=[],a=e.name||"default",s=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let b=[],m=[];for(let g=0;g!==u[p].morphTargets.length;++g){let v=u[p];b.push(v.time),m.push(v.morphTarget===f?1:0)}i.push(new Hn(".morphTargetInfluence["+f+"]",b,m))}l=d.length*s}else{let d=".bones["+t[h].name+"]";n(jn,d+".position",u,"pos",i),n(Wn,d+".quaternion",u,"rot",i),n(jn,d+".scale",u,"scl",i)}}return i.length===0?null:new this(a,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hn;case"vector":case"vector2":case"vector3":case"vector4":return jn;case"color":return Ja;case"quaternion":return Wn;case"bool":case"boolean":return ai;case"string":return si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];Fd(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var kn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},To=class{constructor(e,t,n){let i=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Od=new To,Xn=class{constructor(e){this.manager=e!==void 0?e:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ii={},Kl=class extends Error{constructor(e,t){super(e),this.response=t}},Zr=class extends Xn{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=kn.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(ii[e]!==void 0)return void ii[e].push({onLoad:t,onProgress:n,onError:i});ii[e]=[],ii[e].push({onLoad:t,onProgress:n,onError:i});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ii[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,b=0,m=new ReadableStream({start(g){(function v(){u.read().then(({done:_,value:x})=>{if(_)g.close();else{b+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:f,loaded:b,total:p});for(let E=0,C=h.length;E<C;E++){let U=h[E];U.onProgress&&U.onProgress(T)}g.enqueue(x),v()}},_=>{g.error(_)})})()}});return new Response(m)}throw new Kl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{kn.add(`file:${e}`,c);let h=ii[e];delete ii[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete ii[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Nr=new WeakMap,Qr=class extends Xn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=kn.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=Nr.get(s);u===void 0&&(u=[],Nr.set(s,u)),u.push({onLoad:t,onError:i})}return s}let o=Br("img");function l(){h(),t&&t(this);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Nr.delete(this),a.manager.itemEnd(e)}function c(u){h(),i&&i(u),kn.remove(`image:${e}`);let d=Nr.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}Nr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),kn.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}};var sr=class extends Xn{constructor(e){super(e)}load(e,t,n,i){let a=new Wt,s=new Qr(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}},or=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Za=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bl=new Le,Ru=new R,Cu=new R,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),Bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jl=class extends Qa{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*qi*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&i===t.aspect&&a===t.far||(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$a=class extends or{constructor(e,t,n=0,i=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Jl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pu=new Le,Sa=new R,kl=new R,Zl=class extends Qa{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sa),kl.copy(n.position),kl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(kl),n.updateMatrixWorld(),i.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu)}},es=class extends or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hi=class extends Gr{constructor(e=-1,t=1,n=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,s=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ql=class extends Qa{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zl=new WeakMap,ts=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=kn.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{if(zl.has(s)!==!0)return t&&t(c),a.manager.itemEnd(e),c;i&&i(zl.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)}):(setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return kn.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){i&&i(c),zl.set(l,c),kn.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});kn.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}};var zg=new Le,Gg=new Le,Vg=new Le;var Ao=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Hg=new R,Wg=new Ft,jg=new R,Xg=new R,qg=new R;var Yg=new R,Kg=new Ft,Jg=new R,Zg=new R;var Eo=class{constructor(e,t,n){let i,a,s;switch(this.binding=e,this.valueSize=n,t){case"quaternion":i=this._slerp,a=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,a=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,a=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=a,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,a=e*i+i,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==i;++o)n[a+o]=n[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(n,a,0,o,i)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,a=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-a,t)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let a=n,s=i;a!==s;++a)t[a]=t[i+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,a){if(i>=.5)for(let s=0;s!==a;++s)e[t+s]=e[n+s]}_slerp(e,t,n,i){Ft.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,a){let s=this._workIndex*a;Ft.multiplyQuaternionsFlat(e,s,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,s,i)}_lerp(e,t,n,i,a){let s=1-i;for(let o=0;o!==a;++o){let l=t+o;e[l]=e[l]*s+e[n+o]*i}}_lerpAdditive(e,t,n,i,a){for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]+e[n+s]*i}}},Vc="\\[\\]\\.:\\/",bf=new RegExp("["+Vc+"]","g"),Gl="[^"+Vc+"]",xf="[^"+Vc.replace("\\.","")+"]",yf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Gl)+/(WCOD+)?/.source.replace("WCOD",xf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl)+"$"),Mf=["material","materials","bones","map"],Et=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(e){let t=yf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);Mf.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[i];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=class{constructor(r,e,t){let n=t||Et.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray],Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ro=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let a=t.tracks,s=a.length,o=new Array(s),l={endingStart:Hi,endingEnd:Hi};for(let c=0;c!==s;++c){let h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,a=e._clip.duration,s=a/i,o=i/a;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,a=i.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+n,c[0]=e/s,c[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled)return void this._updateWeight(e);let a=this._startTime;if(a!==null){let l=(e-a)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===gd)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulate(i,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,a=this._loopCount,s=n===2202;if(e===0)return a===-1||!s||1&~a?i:t-i;if(n===2200){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else{if(!(i<0)){this.time=i;break e}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,a+=Math.abs(o);let l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=a,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(s&&!(1&~a))return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Wi,i.endingEnd=Wi):(i.endingStart=e?this.zeroSlopeAtStart?Wi:Hi:Ra,i.endingEnd=t?this.zeroSlopeAtEnd?Wi:Hi:Ra)}_scheduleFading(e,t,n){let i=this._mixer,a=i.time,s=this._weightInterpolant;s===null&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=n,this}},Sf=new Float32Array(1),$r=class extends zn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,a=i.length,s=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==a;++u){let d=i[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,s[u]=f;else{if(f=s[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;f=new Eo(Et.create(n,p,b),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),s[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,a=this._actionsByClip[i];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let a=t[n];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let a=t[n];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,a=this._actionsByClip,s=a[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),s.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,s=this._actionsByClip,o=s[a],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete s[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let a=t[n];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,a=this._bindings,s=i[t];s===void 0&&(s={},i[t]=s),s[n]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,a=n.path,s=this._bindingsByRootAndName,o=s[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[a],Object.keys(o).length===0&&delete s[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,a=t[i];e._cacheIndex=i,t[i]=e,a._cacheIndex=n,t[n]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rr(new Float32Array(2),new Float32Array(2),1,Sf),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,a=t[i];e.__cacheIndex=i,t[i]=e,a.__cacheIndex=n,t[n]=a}clipAction(e,t,n){let i=t||this._root,a=i.uuid,s=typeof e=="string"?ar.findByName(i,e):e,o=s!==null?s.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=s!==null?s.blendMode:md),l!==void 0){let u=l.actionByRoot[a];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;let h=new Ro(this,s,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(e,t){let n=t||this._root,i=n.uuid,a=typeof e=="string"?ar.findByName(n,e):e,s=a?a.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,a=Math.sign(e),s=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,a,s);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,a=i[n];if(a!==void 0){let s=a.knownActions;for(let o=0,l=s.length;o!==l;++o){let c=s[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let s=n[a].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let i=this._bindingsByRootAndName[t];if(i!==void 0)for(let a in i){let s=i[a];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Qg=new Le;var $g=new fe;var e0=new R,t0=new R;var n0=new R;var i0=new R,r0=new Le,a0=new Le;var s0=new R,o0=new He,l0=new He;var c0=new R,h0=new R,u0=new R;var d0=new R,p0=new Gr;var f0=new an;var m0=new R;function Hc(r,e,t,n){let i=(function(a){switch(a){case Yn:case ac:return{byteLength:1,components:1};case ia:case sc:case Di:return{byteLength:2,components:1};case zo:case Go:return{byteLength:2,components:4};case pi:case ko:case un:return{byteLength:4,components:1};case oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(n);switch(t){case 1021:return r*e;case Vo:case Ho:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case dn:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"178"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="178");function op(){let r=null,e=!1,t=null,n=null;function i(a,s){t(a,s),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Tf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(s,h),r.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(r.bindBuffer(o,a),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var rt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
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
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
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
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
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
	#include <morphinstance_vertex>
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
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
}`},Re={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Kn={basic:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:tn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:tn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:tn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:tn([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:tn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:tn([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:tn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:tn([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:tn([Re.common,Re.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:tn([Re.lights,Re.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Kn.physical={uniforms:tn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ko={r:0,b:0,g:0},fr=new In,Af=new Le;function Ef(r,e,t,n,i,a,s){let o=new He(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function b(m,g){m.getRGB(Ko,zc(r)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,b(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,b(o,h)},render:function(m){let g=!1,v=f(m);v===null?b(o,h):v&&v.isColor&&(b(v,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let v=f(g);v&&(v.isCubeTexture||v.mapping===rs)?(c===void 0&&(c=new _t(new Zi(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:pr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,x,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),fr.copy(g.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Af.makeRotationFromEuler(fr)),c.material.toneMapped=ft.getTransfer(v.colorSpace)!==At,u===v&&d===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _t(new Ii(2,2),new Nt({name:"BackgroundMaterial",uniforms:pr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ft.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function Rf(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),a=i,s=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let v=[],_=[],x=[];for(let T=0;T<t;T++)v[T]=0,_[T]=0,x[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:_,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let v=0,_=g.length;v<_;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let _=a.newAttributes,x=a.enabledAttributes,T=a.attributeDivisors;_[g]=1,x[g]===0&&(r.enableVertexAttribArray(g),x[g]=1),T[g]!==v&&(r.vertexAttribDivisor(g,v),T[g]=v)}function p(){let g=a.newAttributes,v=a.enabledAttributes;for(let _=0,x=v.length;_<x;_++)v[_]!==g[_]&&(r.disableVertexAttribArray(_),v[_]=0)}function f(g,v,_,x,T,E,C){C===!0?r.vertexAttribIPointer(g,v,_,T,E):r.vertexAttribPointer(g,v,_,x,T,E)}function b(){m(),s=!0,a!==i&&(a=i,o(a.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,v,_,x,T){let E=!1,C=(function(U,I,F){let H=F.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let W=z[I.id];W===void 0&&(W={},z[I.id]=W);let G=W[H];return G===void 0&&(G=c(r.createVertexArray()),W[H]=G),G})(x,_,v);a!==C&&(a=C,o(a.object)),E=(function(U,I,F,H){let z=a.attributes,W=I.attributes,G=0,ee=F.getAttributes();for(let q in ee)if(ee[q].location>=0){let he=z[q],ae=W[q];if(ae===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(ae=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(ae=U.instanceColor)),he===void 0||he.attribute!==ae||ae&&he.data!==ae.data)return!0;G++}return a.attributesNum!==G||a.index!==H})(g,x,_,T),E&&(function(U,I,F,H){let z={},W=I.attributes,G=0,ee=F.getAttributes();for(let q in ee)if(ee[q].location>=0){let he=W[q];he===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(he=U.instanceColor));let ae={};ae.attribute=he,he&&he.data&&(ae.data=he.data),z[q]=ae,G++}a.attributes=z,a.attributesNum=G,a.index=H})(g,x,_,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(E||s)&&(s=!1,(function(U,I,F,H){h();let z=H.attributes,W=F.getAttributes(),G=I.defaultAttributeValues;for(let ee in W){let q=W[ee];if(q.location>=0){let he=z[ee];if(he===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(he=U.instanceColor)),he!==void 0){let ae=he.normalized,oe=he.itemSize,ge=e.get(he);if(ge===void 0)continue;let X=ge.buffer,te=ge.type,de=ge.bytesPerElement,$=te===r.INT||te===r.UNSIGNED_INT||he.gpuType===ko;if(he.isInterleavedBufferAttribute){let ie=he.data,Q=ie.stride,Ee=he.offset;if(ie.isInstancedInterleavedBuffer){for(let S=0;S<q.locationSize;S++)d(q.location+S,ie.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let S=0;S<q.locationSize;S++)u(q.location+S);r.bindBuffer(r.ARRAY_BUFFER,X);for(let S=0;S<q.locationSize;S++)f(q.location+S,oe/q.locationSize,te,ae,Q*de,(Ee+oe/q.locationSize*S)*de,$)}else{if(he.isInstancedBufferAttribute){for(let ie=0;ie<q.locationSize;ie++)d(q.location+ie,he.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ie=0;ie<q.locationSize;ie++)u(q.location+ie);r.bindBuffer(r.ARRAY_BUFFER,X);for(let ie=0;ie<q.locationSize;ie++)f(q.location+ie,oe/q.locationSize,te,ae,oe*de,oe/q.locationSize*ie*de,$)}}else if(G!==void 0){let ae=G[ee];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(q.location,ae);break;case 3:r.vertexAttrib3fv(q.location,ae);break;case 4:r.vertexAttrib4fv(q.location,ae);break;default:r.vertexAttrib1fv(q.location,ae)}}}}p()})(g,v,_,x),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:b,resetDefaultState:m,dispose:function(){b();for(let g in n){let v=n[g];for(let _ in v){let x=v[_];for(let T in x)l(x[T].object),delete x[T];delete v[_]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let v=n[g.id];for(let _ in v){let x=v[_];for(let T in x)l(x[T].object),delete x[T];delete v[_]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let v in n){let _=n[v];if(_[g.id]===void 0)continue;let x=_[g.id];for(let T in x)l(x[T].object),delete x[T];delete _[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Cf(r,e,t){let n;function i(a,s,o){o!==0&&(r.drawArraysInstanced(n,a,s,o),t.update(s,n,o))}this.setMode=function(a){n=a},this.render=function(a,s){r.drawArrays(n,a,s),t.update(s,n,1)},this.renderInstances=i,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)i(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,n,1)}}}function Pf(r,e,t,n){let i;function a(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(d){return d===dn||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Yn&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==un&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function If(r){let e=this,t=null,n=0,i=!1,a=!1,s=new On,o=new nt,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,b=null;if(f!==0){if(b=l.value,p!==!0||b===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(b===null||b.length<m)&&(b=new Float32Array(m));for(let v=0,_=d;v!==f;++v,_+=4)s.copy(h[v]).applyMatrix4(g,o),s.normal.toArray(b,_),b[_+3]=s.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,b}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,b=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||a&&!b)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=a?0:n,v=4*g,_=m.clippingState||null;l.value=_,_=c(p,u,v,d);for(let x=0;x!==v;++x)_[x]=t[x];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function Lf(r){let e=new WeakMap;function t(i,a){return a===Fo?i.mapping=ta:a===Oo&&(i.mapping=cr),i}function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===Fo||a===Oo){if(e.has(i))return t(e.get(i).texture,i.mapping);{let s=i.image;if(s&&s.height>0){let o=new Ks(s.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Bd=[.125,.215,.35,.446,.526,.582],ls=20,Wc=new hi,kd=new He,jc=null,Xc=0,qc=0,Yc=!1,gr=(1+Math.sqrt(5))/2,sa=1/gr,zd=[new R(-gr,sa,0),new R(gr,sa,0),new R(-sa,0,gr),new R(sa,0,gr),new R(0,gr,-sa),new R(0,gr,sa),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Df=new R,Qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,a={}){let{size:s=256,position:o=Df}=a;jc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jc,Xc,qc),this._renderer.xr.enabled=Yc,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ta||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Di,format:dn,colorSpace:Yt,depthBuffer:!1},i=Gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+Bd.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>s-4?f=Bd[d-s+4-1]:d===0&&(f=0),c.push(f);let b=1/(p-2),m=-b,g=1+b,v=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,x=6,T=3,E=2,C=1,U=new Float32Array(T*x*_),I=new Float32Array(E*x*_),F=new Float32Array(C*x*_);for(let z=0;z<_;z++){let W=z%3*2/3-1,G=z>2?0:-1,ee=[W,G,0,W+2/3,G,0,W+2/3,G+1,0,W,G,0,W+2/3,G+1,0,W,G+1,0];U.set(ee,T*x*z),I.set(v,E*x*z);let q=[z,z,z,z,z,z];F.set(q,C*x*z)}let H=new st;H.setAttribute("position",new tt(U,T)),H.setAttribute("uv",new tt(I,E)),H.setAttribute("faceIndex",new tt(F,C)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(ls),h=new R(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})})(a,e,t)}return i}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Wc)}_sceneToCubeUV(e,t,n,i,a){let s=new Bt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(kd),c.toneMapping=di,c.autoClear=!1;let d=new Jt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),p=new _t(new Zi,d),f=!1,b=e.background;b?b.isColor&&(d.color.copy(b),e.background=null,f=!0):(d.color.copy(kd),f=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+l[m],a.y,a.z)):g===1?(s.up.set(0,0,o[m]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+l[m],a.z)):(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+l[m]));let v=this._cubeSize;Jo(i,g*v,m>2?v:0,v,v),c.setRenderTarget(i),f&&c.render(p,s),c.render(e,s)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ta||e.mapping===cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let a=i?this._cubemapMaterial:this._equirectMaterial,s=new _t(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Jo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,Wc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=zd[(i-a-1)%zd.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,i,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",a),this._halfBlur(s,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new _t(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,f=a/p,b=isFinite(a)?1+Math.floor(3*f):ls;b>ls&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${b} samples when the maximum is set to 20`);let m=[],g=0;for(let x=0;x<ls;++x){let T=x/f,E=Math.exp(-T*T/2);m.push(E),x===0?g+=E:x<b&&(g+=2*E)}for(let x=0;x<m.length;x++)m[x]=m[x]/g;u.envMap.value=e.texture,u.samples.value=b,u.weights.value=m,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let _=this._sizeLods[i];Jo(t,3*_*(i>v-4?i-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Wc)}};function Gd(r,e,t){let n=new rn(r,e,t);return n.texture.mapping=rs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Vd(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Hd(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function Nf(r){let e=new WeakMap,t=null;function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,s=a===Fo||a===Oo,o=a===ta||a===cr;if(s||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Qo(r)),l=s?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Qo(r)),l=s?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Uf(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ff(r,e,t,n){let i={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete i[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let b=h.array;d=h.version;for(let m=0,g=b.length;m<g;m+=3){let v=b[m+0],_=b[m+1],x=b[m+2];c.push(v,_,_,x,x,v)}}else{if(u===void 0)return;{let b=u.array;d=u.version;for(let m=0,g=b.length/3-1;m<g;m+=3){let v=m+0,_=m+1,x=m+2;c.push(v,_,_,x,x,v)}}}let p=new(kc(c)?Na:Da)(c,1);p.version=d;let f=a.get(l);f&&e.remove(f),a.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",s),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Of(r,e,t){let n,i,a;function s(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*a,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,a=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*a),t.update(l,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function Bf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function kf(r,e,t){let n=new WeakMap,i=new ot;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){let U=function(){E.dispose(),n.delete(s),s.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,b=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),f===!0&&(v=3);let _=s.attributes.position.count*v,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*x*4*h),E=new Ki(T,_,x,h);E.type=un,E.needsUpdate=!0;let C=4*v;for(let I=0;I<h;I++){let F=b[I],H=m[I],z=g[I],W=_*x*4*I;for(let G=0;G<F.count;G++){let ee=G*C;d===!0&&(i.fromBufferAttribute(F,G),T[W+ee+0]=i.x,T[W+ee+1]=i.y,T[W+ee+2]=i.z,T[W+ee+3]=0),p===!0&&(i.fromBufferAttribute(H,G),T[W+ee+4]=i.x,T[W+ee+5]=i.y,T[W+ee+6]=i.z,T[W+ee+7]=0),f===!0&&(i.fromBufferAttribute(z,G),T[W+ee+8]=i.x,T[W+ee+9]=i.y,T[W+ee+10]=i.z,T[W+ee+11]=z.itemSize===4?i.w:1)}}u={count:h,texture:E,size:new fe(_,x)},n.set(s,u),s.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function zf(r,e,t,n){let i=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),i.get(s)!==o&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),i.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var lp=new Wt,Wd=new nr(1,1),cp=new Ki,hp=new zr,up=new Ua,jd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),Kd=new Float32Array(4);function la(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,a=jd[i];if(a===void 0&&(a=new Float32Array(i),jd[i]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function Gt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Vt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function el(r,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Vf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2fv(this.addr,e),Vt(t,e)}}function Hf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;r.uniform3fv(this.addr,e),Vt(t,e)}}function Wf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4fv(this.addr,e),Vt(t,e)}}function jf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Kd.set(n),r.uniformMatrix2fv(this.addr,!1,Kd),Vt(t,n)}}function Xf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Yd.set(n),r.uniformMatrix3fv(this.addr,!1,Yd),Vt(t,n)}}function qf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;qd.set(n),r.uniformMatrix4fv(this.addr,!1,qd),Vt(t,n)}}function Yf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Kf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2iv(this.addr,e),Vt(t,e)}}function Jf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3iv(this.addr,e),Vt(t,e)}}function Zf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4iv(this.addr,e),Vt(t,e)}}function Qf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function $f(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2uiv(this.addr,e),Vt(t,e)}}function em(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3uiv(this.addr,e),Vt(t,e)}}function tm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4uiv(this.addr,e),Vt(t,e)}}function nm(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),a;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Wd.compareFunction=Oc,a=Wd):a=lp,t.setTexture2D(e||a,i)}function im(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||hp,i)}function rm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||up,i)}function am(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||cp,i)}function sm(r,e){r.uniform1fv(this.addr,e)}function om(r,e){let t=la(e,this.size,2);r.uniform2fv(this.addr,t)}function lm(r,e){let t=la(e,this.size,3);r.uniform3fv(this.addr,t)}function cm(r,e){let t=la(e,this.size,4);r.uniform4fv(this.addr,t)}function hm(r,e){let t=la(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function um(r,e){let t=la(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function dm(r,e){let t=la(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function pm(r,e){r.uniform1iv(this.addr,e)}function fm(r,e){r.uniform2iv(this.addr,e)}function mm(r,e){r.uniform3iv(this.addr,e)}function gm(r,e){r.uniform4iv(this.addr,e)}function _m(r,e){r.uniform1uiv(this.addr,e)}function vm(r,e){r.uniform2uiv(this.addr,e)}function bm(r,e){r.uniform3uiv(this.addr,e)}function xm(r,e){r.uniform4uiv(this.addr,e)}function ym(r,e,t){let n=this.cache,i=e.length,a=el(t,i);Gt(n,a)||(r.uniform1iv(this.addr,a),Vt(n,a));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||lp,a[s])}function Mm(r,e,t){let n=this.cache,i=e.length,a=el(t,i);Gt(n,a)||(r.uniform1iv(this.addr,a),Vt(n,a));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||hp,a[s])}function Sm(r,e,t){let n=this.cache,i=e.length,a=el(t,i);Gt(n,a)||(r.uniform1iv(this.addr,a),Vt(n,a));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||up,a[s])}function wm(r,e,t){let n=this.cache,i=e.length,a=el(t,i);Gt(n,a)||(r.uniform1iv(this.addr,a),Vt(n,a));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||cp,a[s])}var Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Gf;case 35664:return Vf;case 35665:return Hf;case 35666:return Wf;case 35674:return jf;case 35675:return Xf;case 35676:return qf;case 5124:case 35670:return Yf;case 35667:case 35671:return Kf;case 35668:case 35672:return Jf;case 35669:case 35673:return Zf;case 5125:return Qf;case 36294:return $f;case 36295:return em;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}})(t.type)}},Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return sm;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return fm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return bm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return wm}})(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(e,t[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Jd(r,e){r.seq.push(e),r.map[e.id]=e}function Tm(r,e,t){let n=r.name,i=n.length;for(Kc.lastIndex=0;;){let a=Kc.exec(n),s=Kc.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===i){Jd(t,c===void 0?new Jc(o,r,e):new Zc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Qc(o),Jd(t,h)),t=h}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let a=e.getActiveUniform(t,i);Tm(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,i){let a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,a=e.length;i!==a;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function Zd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Am=0,Qd=new nt;function $d(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),s)}return i}function Em(r,e){let t=(function(n){ft._getMatrix(Qd,ft.workingColorSpace,n);let i=`mat3( ${Qd.elements.map(a=>a.toFixed(4))} )`;switch(ft.getTransfer(n)){case Ca:return[i,"LinearTransferOETF"];case At:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rm(r,e){let t;switch(e){case id:t="Linear";break;case rd:t="Reinhard";break;case ad:t="Cineon";break;case sd:t="ACESFilmic";break;case ld:t="AgX";break;case cd:t="Neutral";break;case od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zo=new R;function Cm(){return ft.getLuminanceCoefficients(Zo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Zo.x.toFixed(4)}, ${Zo.y.toFixed(4)}, ${Zo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cs(r){return r!==""}function ep(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(r){return r.replace(Pm,Lm)}var Im=new Map;function Lm(r,e){let t=rt[e];if(t===void 0){let n=Im.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return $c(t)}var Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(r){return r.replace(Dm,Nm)}function Nm(r,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function ip(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Um(r,e,t,n){let i=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(H){let z="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===ec?z="SHADOWMAP_TYPE_PCF":H.shadowMapType===Du?z="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===qn&&(z="SHADOWMAP_TYPE_VSM"),z})(t),c=(function(H){let z="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case ta:case cr:z="ENVMAP_TYPE_CUBE";break;case rs:z="ENVMAP_TYPE_CUBE_UV"}return z})(t),h=(function(H){let z="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===cr&&(z="ENVMAP_MODE_REFRACTION"),z})(t),u=(function(H){let z="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case ed:z="ENVMAP_BLENDING_MULTIPLY";break;case td:z="ENVMAP_BLENDING_MIX";break;case nd:z="ENVMAP_BLENDING_ADD"}return z})(t),d=(function(H){let z=H.envMapCubeUVHeight;if(z===null)return null;let W=Math.log2(z)-2,G=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:G,maxMip:W}})(t),p=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)})(t),f=(function(H){let z=[];for(let W in H){let G=H[W];G!==!1&&z.push("#define "+W+" "+G)}return z.join(`
`)})(a),b=i.createProgram(),m,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(cs).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(cs).join(`
`),g.length>0&&(g+=`
`)):(m=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),g=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?rt.tonemapping_pars_fragment:"",t.toneMapping!==di?Rm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Em("linearToOutputTexel",t.outputColorSpace),Cm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),s=$c(s),s=ep(s,t),s=tp(s,t),o=$c(o),o=ep(o,t),o=tp(o,t),s=np(s),o=np(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=v+m+s,x=v+g+o,T=Zd(i,i.VERTEX_SHADER,_),E=Zd(i,i.FRAGMENT_SHADER,x);function C(H){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(b).trim(),W=i.getShaderInfoLog(T).trim(),G=i.getShaderInfoLog(E).trim(),ee=!0,q=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(ee=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,T,E);else{let he=$d(i,T,"vertex"),ae=$d(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+z+`
`+he+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):W!==""&&G!==""||(q=!1);q&&(H.diagnostics={runnable:ee,programLog:z,vertexShader:{log:W,prefix:m},fragmentShader:{log:G,prefix:g}})}i.deleteShader(T),i.deleteShader(E),U=new oa(i,b),I=(function(z,W){let G={},ee=z.getProgramParameter(W,z.ACTIVE_ATTRIBUTES);for(let q=0;q<ee;q++){let he=z.getActiveAttrib(W,q),ae=he.name,oe=1;he.type===z.FLOAT_MAT2&&(oe=2),he.type===z.FLOAT_MAT3&&(oe=3),he.type===z.FLOAT_MAT4&&(oe=4),G[ae]={type:he.type,location:z.getAttribLocation(W,ae),locationSize:oe}}return G})(i,b)}let U,I;i.attachShader(b,T),i.attachShader(b,E),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b),this.getUniforms=function(){return U===void 0&&C(this),U},this.getAttributes=function(){return I===void 0&&C(this),I};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(b,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Am++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=E,this}var Fm=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=Fm++,this.code=e,this.usedTimes=0}};function Om(r,e,t,n,i,a,s){let o=new Ia,l=new eh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,v,_,x){let T=_.fog,E=x.geometry,C=m.isMeshStandardMaterial?_.environment:null,U=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),I=U&&U.mapping===rs?U.image.height:null,F=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let H=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,z=H!==void 0?H.length:0,W,G,ee,q,he=0;if(E.morphAttributes.position!==void 0&&(he=1),E.morphAttributes.normal!==void 0&&(he=2),E.morphAttributes.color!==void 0&&(he=3),F){let lt=Kn[F];W=lt.vertexShader,G=lt.fragmentShader}else W=m.vertexShader,G=m.fragmentShader,l.update(m),ee=l.getVertexShaderID(m),q=l.getFragmentShaderID(m);let ae=r.getRenderTarget(),oe=r.state.buffers.depth.getReversed(),ge=x.isInstancedMesh===!0,X=x.isBatchedMesh===!0,te=!!m.map,de=!!m.matcap,$=!!U,ie=!!m.aoMap,Q=!!m.lightMap,Ee=!!m.bumpMap,S=!!m.normalMap,M=!!m.displacementMap,L=!!m.emissiveMap,N=!!m.metalnessMap,y=!!m.roughnessMap,w=m.anisotropy>0,P=m.clearcoat>0,D=m.dispersion>0,O=m.iridescence>0,V=m.sheen>0,k=m.transmission>0,K=w&&!!m.anisotropyMap,pe=P&&!!m.clearcoatMap,ne=P&&!!m.clearcoatNormalMap,le=P&&!!m.clearcoatRoughnessMap,Me=O&&!!m.iridescenceMap,be=O&&!!m.iridescenceThicknessMap,Ae=V&&!!m.sheenColorMap,Ne=V&&!!m.sheenRoughnessMap,Ie=!!m.specularMap,xe=!!m.specularColorMap,Te=!!m.specularIntensityMap,Ue=k&&!!m.transmissionMap,Xe=k&&!!m.thicknessMap,we=!!m.gradientMap,qe=!!m.alphaMap,Ze=m.alphaTest>0,ce=!!m.alphaHash,Fe=!!m.extensions,ze=di;m.toneMapped&&(ae!==null&&ae.isXRRenderTarget!==!0||(ze=r.toneMapping));let B={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:W,fragmentShader:G,defines:m.defines,customVertexShaderID:ee,customFragmentShaderID:q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:X,batchingColor:X&&x._colorsTexture!==null,instancing:ge,instancingColor:ge&&x.instanceColor!==null,instancingMorph:ge&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?r.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Yt,alphaToCoverage:!!m.alphaToCoverage,map:te,matcap:de,envMap:$,envMapMode:$&&U.mapping,envMapCubeUVHeight:I,aoMap:ie,lightMap:Q,bumpMap:Ee,normalMap:S,displacementMap:d&&M,emissiveMap:L,normalMapObjectSpace:S&&m.normalMapType===bd,normalMapTangentSpace:S&&m.normalMapType===vd,metalnessMap:N,roughnessMap:y,anisotropy:w,anisotropyMap:K,clearcoat:P,clearcoatMap:pe,clearcoatNormalMap:ne,clearcoatRoughnessMap:le,dispersion:D,iridescence:O,iridescenceMap:Me,iridescenceThicknessMap:be,sheen:V,sheenColorMap:Ae,sheenRoughnessMap:Ne,specularMap:Ie,specularColorMap:xe,specularIntensityMap:Te,transmission:k,transmissionMap:Ue,thicknessMap:Xe,gradientMap:we,opaque:m.transparent===!1&&m.blending===ns&&m.alphaToCoverage===!1,alphaMap:qe,alphaTest:Ze,alphaHash:ce,combine:m.combine,mapUv:te&&b(m.map.channel),aoMapUv:ie&&b(m.aoMap.channel),lightMapUv:Q&&b(m.lightMap.channel),bumpMapUv:Ee&&b(m.bumpMap.channel),normalMapUv:S&&b(m.normalMap.channel),displacementMapUv:M&&b(m.displacementMap.channel),emissiveMapUv:L&&b(m.emissiveMap.channel),metalnessMapUv:N&&b(m.metalnessMap.channel),roughnessMapUv:y&&b(m.roughnessMap.channel),anisotropyMapUv:K&&b(m.anisotropyMap.channel),clearcoatMapUv:pe&&b(m.clearcoatMap.channel),clearcoatNormalMapUv:ne&&b(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&b(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&b(m.iridescenceMap.channel),iridescenceThicknessMapUv:be&&b(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&b(m.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&b(m.sheenRoughnessMap.channel),specularMapUv:Ie&&b(m.specularMap.channel),specularColorMapUv:xe&&b(m.specularColorMap.channel),specularIntensityMapUv:Te&&b(m.specularIntensityMap.channel),transmissionMapUv:Ue&&b(m.transmissionMap.channel),thicknessMapUv:Xe&&b(m.thicknessMap.channel),alphaMapUv:qe&&b(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(S||w),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!E.attributes.uv&&(te||qe),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:oe,skinning:x.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:he,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:ze,decodeVideoTexture:te&&m.map.isVideoTexture===!0&&ft.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&ft.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Rt,flipSided:m.side===vn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Fe&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&m.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)g.push(v),g.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(g,m),(function(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],v;if(g){let _=Kn[g];v=Ld.clone(_.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,g){let v;for(let _=0,x=h.length;_<x;_++){let T=h[_];if(T.cacheKey===g){v=T,++v.usedTimes;break}}return v===void 0&&(v=new Um(r,g,m,a),h.push(v)),v},releaseProgram:function(m){if(--m.usedTimes===0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Bm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function km(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function rp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ap(){let r=[],e=0,t=[],n=[],i=[];function a(s,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},r[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=r.length;s<o;s++){let l=r[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||km),n.length>1&&n.sort(o||rp),i.length>1&&i.sort(o||rp)}}}function zm(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new ap,r.set(e,[i])):t>=n.length?(i=new ap,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Gm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new He};break;case"SpotLight":t={position:new R,direction:new R,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var Vm=0;function Hm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Wm(r){let e=new Gm,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new R);let i=new R,a=new Le,s=new Le;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,d=0,p=0,f=0,b=0,m=0,g=0,v=0,_=0,x=0,T=0;o.sort(Hm);for(let C=0,U=o.length;C<U;C++){let I=o[C],F=I.color,H=I.intensity,z=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=F.r*H,c+=F.g*H,h+=F.b*H;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],H);T++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,q=t.get(I);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,n.directionalShadow[u]=q,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=I.shadow.matrix,m++}n.directional[u]=G,u++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(F).multiplyScalar(H),G.distance=z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[p]=G;let ee=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,ee.updateMatrices(I),I.castShadow&&x++),n.spotLightMatrix[p]=ee.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,n.spotShadow[p]=q,n.spotShadowMap[p]=W,v++}p++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(F).multiplyScalar(H),G.halfWidth.set(.5*I.width,0,0),G.halfHeight.set(0,.5*I.height,0),n.rectArea[f]=G,f++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let ee=I.shadow,q=t.get(I);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,q.shadowCameraNear=ee.camera.near,q.shadowCameraFar=ee.camera.far,n.pointShadow[d]=q,n.pointShadowMap[d]=W,n.pointShadowMatrix[d]=I.shadow.matrix,g++}n.point[d]=G,d++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(H),G.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[b]=G,b++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===f&&E.hemiLength===b&&E.numDirectionalShadows===m&&E.numPointShadows===g&&E.numSpotShadows===v&&E.numSpotMaps===_&&E.numLightProbes===T||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=b,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+_-x,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=T,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=f,E.hemiLength=b,E.numDirectionalShadows=m,E.numPointShadows=g,E.numSpotShadows=v,E.numSpotMaps=_,E.numLightProbes=T,n.version=Vm++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let b=0,m=o.length;b<m;b++){let g=o[b];if(g.isDirectionalLight){let v=n.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),c++}else if(g.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),s.identity(),a.copy(g.matrixWorld),a.premultiply(f),s.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(f),p++}}},state:n}}function sp(r){let e=new Wm(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){i.camera=a,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){n.push(a)}}}function jm(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),a;return i===void 0?(a=new sp(r),e.set(t,[a])):n>=i.length?(a=new sp(r),i.push(a)):a=i[n],a},dispose:function(){e=new WeakMap}}}function Xm(r,e,t){let n=new Ei,i=new fe,a=new fe,s=new ot,o=new yo({depthPacking:_d}),l=new Mo,c={},h=t.maxTextureSize,u={[cn]:vn,[vn]:cn,[Rt]:Rt},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new st;f.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _t(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let g=this.type;function v(E,C){let U=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new rn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(C,null,U,d,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(C,null,U,p,b,null)}function _(E,C,U,I){let F=null,H=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(H!==void 0)F=H;else if(F=U.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let z=F.uuid,W=C.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let ee=G[W];ee===void 0&&(ee=F.clone(),G[W]=ee,C.addEventListener("dispose",T)),F=ee}return F.visible=C.visible,F.wireframe=C.wireframe,F.side=I===qn?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,U.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(r.properties.get(F).light=U),F}function x(E,C,U,I,F){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let z=e.update(E),W=E.material;if(Array.isArray(W)){let G=z.groups;for(let ee=0,q=G.length;ee<q;ee++){let he=G[ee],ae=W[he.materialIndex];if(ae&&ae.visible){let oe=_(E,ae,I,F);E.onBeforeShadow(r,E,C,U,z,oe,he),r.renderBufferDirect(U,null,z,oe,E,he),E.onAfterShadow(r,E,C,U,z,oe,he)}}}else if(W.visible){let G=_(E,W,I,F);E.onBeforeShadow(r,E,C,U,z,G,null),r.renderBufferDirect(U,null,z,G,E,null),E.onAfterShadow(r,E,C,U,z,G,null)}}let H=E.children;for(let z=0,W=H.length;z<W;z++)x(H[z],C,U,I,F)}function T(E){E.target.removeEventListener("dispose",T);for(let C in c){let U=c[C],I=E.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}this.render=function(E,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let I=r.getRenderTarget(),F=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Li),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let W=g!==qn&&this.type===qn,G=g===qn&&this.type!==qn;for(let ee=0,q=E.length;ee<q;ee++){let he=E[ee],ae=he.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;i.copy(ae.mapSize);let oe=ae.getFrameExtents();if(i.multiply(oe),a.copy(ae.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/oe.x),i.x=a.x*oe.x,ae.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/oe.y),i.y=a.y*oe.y,ae.mapSize.y=a.y)),ae.map===null||W===!0||G===!0){let X=this.type!==qn?{minFilter:gn,magFilter:gn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new rn(i.x,i.y,X),ae.map.texture.name=he.name+".shadowMap",ae.camera.updateProjectionMatrix()}r.setRenderTarget(ae.map),r.clear();let ge=ae.getViewportCount();for(let X=0;X<ge;X++){let te=ae.getViewport(X);s.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),z.viewport(s),ae.updateMatrices(he,X),n=ae.getFrustum(),x(C,U,ae.camera,he,this.type)}ae.isPointLightShadow!==!0&&this.type===qn&&v(ae,U),ae.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(I,F,H)}}var qm={[Co]:Po,[Io]:No,[Lo]:Uo,[is]:Do,[Po]:Co,[No]:Io,[Uo]:Lo,[Do]:is};function Ym(r,e){let t=new function(){let y=!1,w=new ot,P=null,D=new ot(0,0,0,0);return{setMask:function(O){P===O||y||(r.colorMask(O,O,O,O),P=O)},setLocked:function(O){y=O},setClear:function(O,V,k,K,pe){pe===!0&&(O*=K,V*=K,k*=K),w.set(O,V,k,K),D.equals(w)===!1&&(r.clearColor(O,V,k,K),D.copy(w))},reset:function(){y=!1,P=null,D.set(-1,0,0,0)}}},n=new function(){let y=!1,w=!1,P=null,D=null,O=null;return{setReversed:function(V){if(w!==V){let k=e.get("EXT_clip_control");V?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),w=V;let K=O;O=null,this.setClear(K)}},getReversed:function(){return w},setTest:function(V){V?$(r.DEPTH_TEST):ie(r.DEPTH_TEST)},setMask:function(V){P===V||y||(r.depthMask(V),P=V)},setFunc:function(V){if(w&&(V=qm[V]),D!==V){switch(V){case Co:r.depthFunc(r.NEVER);break;case Po:r.depthFunc(r.ALWAYS);break;case Io:r.depthFunc(r.LESS);break;case is:r.depthFunc(r.LEQUAL);break;case Lo:r.depthFunc(r.EQUAL);break;case Do:r.depthFunc(r.GEQUAL);break;case No:r.depthFunc(r.GREATER);break;case Uo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}D=V}},setLocked:function(V){y=V},setClear:function(V){O!==V&&(w&&(V=1-V),r.clearDepth(V),O=V)},reset:function(){y=!1,P=null,D=null,O=null,w=!1}}},i=new function(){let y=!1,w=null,P=null,D=null,O=null,V=null,k=null,K=null,pe=null;return{setTest:function(ne){y||(ne?$(r.STENCIL_TEST):ie(r.STENCIL_TEST))},setMask:function(ne){w===ne||y||(r.stencilMask(ne),w=ne)},setFunc:function(ne,le,Me){P===ne&&D===le&&O===Me||(r.stencilFunc(ne,le,Me),P=ne,D=le,O=Me)},setOp:function(ne,le,Me){V===ne&&k===le&&K===Me||(r.stencilOp(ne,le,Me),V=ne,k=le,K=Me)},setLocked:function(ne){y=ne},setClear:function(ne){pe!==ne&&(r.clearStencil(ne),pe=ne)},reset:function(){y=!1,w=null,P=null,D=null,O=null,V=null,k=null,K=null,pe=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,b=null,m=null,g=null,v=null,_=null,x=new He(0,0,0),T=0,E=!1,C=null,U=null,I=null,F=null,H=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,ee=r.getParameter(r.VERSION);ee.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ee)[1]),W=G>=1):ee.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),W=G>=2);let q=null,he={},ae=r.getParameter(r.SCISSOR_BOX),oe=r.getParameter(r.VIEWPORT),ge=new ot().fromArray(ae),X=new ot().fromArray(oe);function te(y,w,P,D){let O=new Uint8Array(4),V=r.createTexture();r.bindTexture(y,V),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let k=0;k<P;k++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(w,0,r.RGBA,1,1,D,0,r.RGBA,r.UNSIGNED_BYTE,O):r.texImage2D(w+k,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,O);return V}let de={};function $(y){o[y]!==!0&&(r.enable(y),o[y]=!0)}function ie(y){o[y]!==!1&&(r.disable(y),o[y]=!1)}de[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),de[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),de[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),$(r.DEPTH_TEST),n.setFunc(is),M(!1),L($l),$(r.CULL_FACE),S(Li);let Q={[ea]:r.FUNC_ADD,[Uu]:r.FUNC_SUBTRACT,[Fu]:r.FUNC_REVERSE_SUBTRACT};Q[Ou]=r.MIN,Q[Bu]=r.MAX;let Ee={[ku]:r.ZERO,[zu]:r.ONE,[Gu]:r.SRC_COLOR,[Hu]:r.SRC_ALPHA,[Ku]:r.SRC_ALPHA_SATURATE,[qu]:r.DST_COLOR,[ju]:r.DST_ALPHA,[Vu]:r.ONE_MINUS_SRC_COLOR,[Wu]:r.ONE_MINUS_SRC_ALPHA,[Yu]:r.ONE_MINUS_DST_COLOR,[Xu]:r.ONE_MINUS_DST_ALPHA,[Ju]:r.CONSTANT_COLOR,[Zu]:r.ONE_MINUS_CONSTANT_COLOR,[Qu]:r.CONSTANT_ALPHA,[$u]:r.ONE_MINUS_CONSTANT_ALPHA};function S(y,w,P,D,O,V,k,K,pe,ne){if(y!==Li){if(d===!1&&($(r.BLEND),d=!0),y===Nu)O=O||w,V=V||P,k=k||D,w===f&&O===g||(r.blendEquationSeparate(Q[w],Q[O]),f=w,g=O),P===b&&D===m&&V===v&&k===_||(r.blendFuncSeparate(Ee[P],Ee[D],Ee[V],Ee[k]),b=P,m=D,v=V,_=k),K.equals(x)!==!1&&pe===T||(r.blendColor(K.r,K.g,K.b,pe),x.copy(K),T=pe),p=y,E=!1;else if(y!==p||ne!==E){if(f===ea&&g===ea||(r.blendEquation(r.FUNC_ADD),f=ea,g=ea),ne)switch(y){case ns:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tc:r.blendFunc(r.ONE,r.ONE);break;case nc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ic:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case ns:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}b=null,m=null,v=null,_=null,x.set(0,0,0),T=0,p=y,E=ne}}else d===!0&&(ie(r.BLEND),d=!1)}function M(y){C!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),C=y)}function L(y){y!==Iu?($(r.CULL_FACE),y!==U&&(y===$l?r.cullFace(r.BACK):y===Lu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ie(r.CULL_FACE),U=y}function N(y,w,P){y?($(r.POLYGON_OFFSET_FILL),F===w&&H===P||(r.polygonOffset(w,P),F=w,H=P)):ie(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:$,disable:ie,bindFramebuffer:function(y,w){return l[y]!==w&&(r.bindFramebuffer(y,w),l[y]=w,y===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=w),y===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=w),!0)},drawBuffers:function(y,w){let P=h,D=!1;if(y){P=c.get(w),P===void 0&&(P=[],c.set(w,P));let O=y.textures;if(P.length!==O.length||P[0]!==r.COLOR_ATTACHMENT0){for(let V=0,k=O.length;V<k;V++)P[V]=r.COLOR_ATTACHMENT0+V;P.length=O.length,D=!0}}else P[0]!==r.BACK&&(P[0]=r.BACK,D=!0);D&&r.drawBuffers(P)},useProgram:function(y){return u!==y&&(r.useProgram(y),u=y,!0)},setBlending:S,setMaterial:function(y,w){y.side===Rt?ie(r.CULL_FACE):$(r.CULL_FACE);let P=y.side===vn;w&&(P=!P),M(P),y.blending===ns&&y.transparent===!1?S(Li):S(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),n.setFunc(y.depthFunc),n.setTest(y.depthTest),n.setMask(y.depthWrite),t.setMask(y.colorWrite);let D=y.stencilWrite;i.setTest(D),D&&(i.setMask(y.stencilWriteMask),i.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),i.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),N(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?$(r.SAMPLE_ALPHA_TO_COVERAGE):ie(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:M,setCullFace:L,setLineWidth:function(y){y!==I&&(W&&r.lineWidth(y),I=y)},setPolygonOffset:N,setScissorTest:function(y){y?$(r.SCISSOR_TEST):ie(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+z-1),q!==y&&(r.activeTexture(y),q=y)},bindTexture:function(y,w,P){P===void 0&&(P=q===null?r.TEXTURE0+z-1:q);let D=he[P];D===void 0&&(D={type:void 0,texture:void 0},he[P]=D),D.type===y&&D.texture===w||(q!==P&&(r.activeTexture(P),q=P),r.bindTexture(y,w||de[y]),D.type=y,D.texture=w)},unbindTexture:function(){let y=he[q];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,w){let P=s.get(w);P===void 0&&(P=new WeakMap,s.set(w,P));let D=P.get(y);D===void 0&&(D=r.getUniformBlockIndex(w,y.name),P.set(y,D))},uniformBlockBinding:function(y,w){let P=s.get(w).get(y);a.get(w)!==P&&(r.uniformBlockBinding(w,P,y.__bindingPointIndex),a.set(w,P))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){ge.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),ge.copy(y))},viewport:function(y){X.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),X.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},q=null,he={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,b=null,m=null,g=null,v=null,_=null,x=new He(0,0,0),T=0,E=!1,C=null,U=null,I=null,F=null,H=null,ge.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Km(r,e,t,n,i,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,M){return p?new OffscreenCanvas(S,M):Br("canvas")}function b(S,M,L){let N=1,y=Ee(S);if((y.width>L||y.height>L)&&(N=L/Math.max(y.width,y.height)),N<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let w=Math.floor(N*y.width),P=Math.floor(N*y.height);u===void 0&&(u=f(w,P));let D=M?f(w,P):u;return D.width=w,D.height=P,D.getContext("2d").drawImage(S,0,0,w,P),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+w+"x"+P+")."),D}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),S}return S}function m(S){return S.generateMipmaps}function g(S){r.generateMipmap(S)}function v(S){return S.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?r.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(S,M,L,N,y=!1){if(S!==null){if(r[S]!==void 0)return r[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let w=M;if(M===r.RED&&(L===r.FLOAT&&(w=r.R32F),L===r.HALF_FLOAT&&(w=r.R16F),L===r.UNSIGNED_BYTE&&(w=r.R8)),M===r.RED_INTEGER&&(L===r.UNSIGNED_BYTE&&(w=r.R8UI),L===r.UNSIGNED_SHORT&&(w=r.R16UI),L===r.UNSIGNED_INT&&(w=r.R32UI),L===r.BYTE&&(w=r.R8I),L===r.SHORT&&(w=r.R16I),L===r.INT&&(w=r.R32I)),M===r.RG&&(L===r.FLOAT&&(w=r.RG32F),L===r.HALF_FLOAT&&(w=r.RG16F),L===r.UNSIGNED_BYTE&&(w=r.RG8)),M===r.RG_INTEGER&&(L===r.UNSIGNED_BYTE&&(w=r.RG8UI),L===r.UNSIGNED_SHORT&&(w=r.RG16UI),L===r.UNSIGNED_INT&&(w=r.RG32UI),L===r.BYTE&&(w=r.RG8I),L===r.SHORT&&(w=r.RG16I),L===r.INT&&(w=r.RG32I)),M===r.RGB_INTEGER&&(L===r.UNSIGNED_BYTE&&(w=r.RGB8UI),L===r.UNSIGNED_SHORT&&(w=r.RGB16UI),L===r.UNSIGNED_INT&&(w=r.RGB32UI),L===r.BYTE&&(w=r.RGB8I),L===r.SHORT&&(w=r.RGB16I),L===r.INT&&(w=r.RGB32I)),M===r.RGBA_INTEGER&&(L===r.UNSIGNED_BYTE&&(w=r.RGBA8UI),L===r.UNSIGNED_SHORT&&(w=r.RGBA16UI),L===r.UNSIGNED_INT&&(w=r.RGBA32UI),L===r.BYTE&&(w=r.RGBA8I),L===r.SHORT&&(w=r.RGBA16I),L===r.INT&&(w=r.RGBA32I)),M===r.RGB&&L===r.UNSIGNED_INT_5_9_9_9_REV&&(w=r.RGB9_E5),M===r.RGBA){let P=y?Ca:ft.getTransfer(N);L===r.FLOAT&&(w=r.RGBA32F),L===r.HALF_FLOAT&&(w=r.RGBA16F),L===r.UNSIGNED_BYTE&&(w=P===At?r.SRGB8_ALPHA8:r.RGBA8),L===r.UNSIGNED_SHORT_4_4_4_4&&(w=r.RGBA4),L===r.UNSIGNED_SHORT_5_5_5_1&&(w=r.RGB5_A1)}return w!==r.R16F&&w!==r.R32F&&w!==r.RG16F&&w!==r.RG32F&&w!==r.RGBA16F&&w!==r.RGBA32F||e.get("EXT_color_buffer_float"),w}function x(S,M){let L;return S?M===null||M===pi||M===ra?L=r.DEPTH24_STENCIL8:M===un?L=r.DEPTH32F_STENCIL8:M===ia&&(L=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pi||M===ra?L=r.DEPTH_COMPONENT24:M===un?L=r.DEPTH_COMPONENT32F:M===ia&&(L=r.DEPTH_COMPONENT16),L}function T(S,M){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==gn&&S.minFilter!==jt?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function E(S){let M=S.target;M.removeEventListener("dispose",E),(function(L){let N=n.get(L);if(N.__webglInit===void 0)return;let y=L.source,w=d.get(y);if(w){let P=w[N.__cacheKey];P.usedTimes--,P.usedTimes===0&&U(L),Object.keys(w).length===0&&d.delete(y)}n.remove(L)})(M),M.isVideoTexture&&h.delete(M)}function C(S){let M=S.target;M.removeEventListener("dispose",C),(function(L){let N=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(N.__webglFramebuffer[w]))for(let P=0;P<N.__webglFramebuffer[w].length;P++)r.deleteFramebuffer(N.__webglFramebuffer[w][P]);else r.deleteFramebuffer(N.__webglFramebuffer[w]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[w])}else{if(Array.isArray(N.__webglFramebuffer))for(let w=0;w<N.__webglFramebuffer.length;w++)r.deleteFramebuffer(N.__webglFramebuffer[w]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let w=0;w<N.__webglColorRenderbuffer.length;w++)N.__webglColorRenderbuffer[w]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[w]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let y=L.textures;for(let w=0,P=y.length;w<P;w++){let D=n.get(y[w]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),s.memory.textures--),n.remove(y[w])}n.remove(L)})(M)}function U(S){let M=n.get(S);r.deleteTexture(M.__webglTexture);let L=S.source;delete d.get(L)[M.__cacheKey],s.memory.textures--}let I=0;function F(S,M){let L=n.get(S);if(S.isVideoTexture&&(function(N){let y=s.render.frame;h.get(N)!==y&&(h.set(N,y),N.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version){let N=S.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void he(L,S,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,L.__webglTexture,r.TEXTURE0+M)}let H={[Mn]:r.REPEAT,[mn]:r.CLAMP_TO_EDGE,[Or]:r.MIRRORED_REPEAT},z={[gn]:r.NEAREST,[Bo]:r.NEAREST_MIPMAP_NEAREST,[hr]:r.NEAREST_MIPMAP_LINEAR,[jt]:r.LINEAR,[na]:r.LINEAR_MIPMAP_NEAREST,[hn]:r.LINEAR_MIPMAP_LINEAR},W={[xd]:r.NEVER,[Ad]:r.ALWAYS,[yd]:r.LESS,[Oc]:r.LEQUAL,[Md]:r.EQUAL,[Td]:r.GEQUAL,[Sd]:r.GREATER,[wd]:r.NOTEQUAL};function G(S,M){if(M.type!==un||e.has("OES_texture_float_linear")!==!1||M.magFilter!==jt&&M.magFilter!==na&&M.magFilter!==hr&&M.magFilter!==hn&&M.minFilter!==jt&&M.minFilter!==na&&M.minFilter!==hr&&M.minFilter!==hn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(S,r.TEXTURE_WRAP_S,H[M.wrapS]),r.texParameteri(S,r.TEXTURE_WRAP_T,H[M.wrapT]),S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY||r.texParameteri(S,r.TEXTURE_WRAP_R,H[M.wrapR]),r.texParameteri(S,r.TEXTURE_MAG_FILTER,z[M.magFilter]),r.texParameteri(S,r.TEXTURE_MIN_FILTER,z[M.minFilter]),M.compareFunction&&(r.texParameteri(S,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(S,r.TEXTURE_COMPARE_FUNC,W[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn||M.minFilter!==hr&&M.minFilter!==hn||M.type===un&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");r.texParameterf(S,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ee(S,M){let L=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",E));let N=M.source,y=d.get(N);y===void 0&&(y={},d.set(N,y));let w=(function(P){let D=[];return D.push(P.wrapS),D.push(P.wrapT),D.push(P.wrapR||0),D.push(P.magFilter),D.push(P.minFilter),D.push(P.anisotropy),D.push(P.internalFormat),D.push(P.format),D.push(P.type),D.push(P.generateMipmaps),D.push(P.premultiplyAlpha),D.push(P.flipY),D.push(P.unpackAlignment),D.push(P.colorSpace),D.join()})(M);if(w!==S.__cacheKey){y[w]===void 0&&(y[w]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,L=!0),y[w].usedTimes++;let P=y[S.__cacheKey];P!==void 0&&(y[S.__cacheKey].usedTimes--,P.usedTimes===0&&U(M)),S.__cacheKey=w,S.__webglTexture=y[w].texture}return L}function q(S,M,L){return Math.floor(Math.floor(S/L)/M)}function he(S,M,L){let N=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(N=r.TEXTURE_3D);let y=ee(S,M),w=M.source;t.bindTexture(N,S.__webglTexture,r.TEXTURE0+L);let P=n.get(w);if(w.version!==P.__version||y===!0){t.activeTexture(r.TEXTURE0+L);let D=ft.getPrimaries(ft.workingColorSpace),O=M.colorSpace===ur?null:ft.getPrimaries(M.colorSpace),V=M.colorSpace===ur||D===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let k=b(M.image,!1,i.maxTextureSize);k=Q(M,k);let K=a.convert(M.format,M.colorSpace),pe=a.convert(M.type),ne,le=_(M.internalFormat,K,pe,M.colorSpace,M.isVideoTexture);G(N,M);let Me=M.mipmaps,be=M.isVideoTexture!==!0,Ae=P.__version===void 0||y===!0,Ne=w.dataReady,Ie=T(M,k);if(M.isDepthTexture)le=x(M.format===ss,M.type),Ae&&(be?t.texStorage2D(r.TEXTURE_2D,1,le,k.width,k.height):t.texImage2D(r.TEXTURE_2D,0,le,k.width,k.height,0,K,pe,null));else if(M.isDataTexture)if(Me.length>0){be&&Ae&&t.texStorage2D(r.TEXTURE_2D,Ie,le,Me[0].width,Me[0].height);for(let xe=0,Te=Me.length;xe<Te;xe++)ne=Me[xe],be?Ne&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,ne.width,ne.height,K,pe,ne.data):t.texImage2D(r.TEXTURE_2D,xe,le,ne.width,ne.height,0,K,pe,ne.data);M.generateMipmaps=!1}else be?(Ae&&t.texStorage2D(r.TEXTURE_2D,Ie,le,k.width,k.height),Ne&&(function(xe,Te,Ue,Xe){let we=xe.updateRanges;if(we.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te.width,Te.height,Ue,Xe,Te.data);else{we.sort((ze,B)=>ze.start-B.start);let qe=0;for(let ze=1;ze<we.length;ze++){let B=we[qe],lt=we[ze],Se=B.start+B.count,Ce=q(lt.start,Te.width,4),Ye=q(B.start,Te.width,4);lt.start<=Se+1&&Ce===Ye&&q(lt.start+lt.count-1,Te.width,4)===Ce?B.count=Math.max(B.count,lt.start+lt.count-B.start):(++qe,we[qe]=lt)}we.length=qe+1;let Ze=r.getParameter(r.UNPACK_ROW_LENGTH),ce=r.getParameter(r.UNPACK_SKIP_PIXELS),Fe=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Te.width);for(let ze=0,B=we.length;ze<B;ze++){let lt=we[ze],Se=Math.floor(lt.start/4),Ce=Math.ceil(lt.count/4),Ye=Se%Te.width,bt=Math.floor(Se/Te.width),Ke=Ce;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,bt),t.texSubImage2D(r.TEXTURE_2D,0,Ye,bt,Ke,1,Ue,Xe,Te.data)}xe.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ze),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),r.pixelStorei(r.UNPACK_SKIP_ROWS,Fe)}})(M,k,K,pe)):t.texImage2D(r.TEXTURE_2D,0,le,k.width,k.height,0,K,pe,k.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){be&&Ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,le,Me[0].width,Me[0].height,k.depth);for(let xe=0,Te=Me.length;xe<Te;xe++)if(ne=Me[xe],M.format!==dn)if(K!==null)if(be){if(Ne)if(M.layerUpdates.size>0){let Ue=Hc(ne.width,ne.height,M.format,M.type);for(let Xe of M.layerUpdates){let we=ne.data.subarray(Xe*Ue/ne.data.BYTES_PER_ELEMENT,(Xe+1)*Ue/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,Xe,ne.width,ne.height,1,K,we)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,k.depth,K,ne.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xe,le,ne.width,ne.height,k.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ne&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,k.depth,K,pe,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,xe,le,ne.width,ne.height,k.depth,0,K,pe,ne.data)}else{be&&Ae&&t.texStorage2D(r.TEXTURE_2D,Ie,le,Me[0].width,Me[0].height);for(let xe=0,Te=Me.length;xe<Te;xe++)ne=Me[xe],M.format!==dn?K!==null?be?Ne&&t.compressedTexSubImage2D(r.TEXTURE_2D,xe,0,0,ne.width,ne.height,K,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,xe,le,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ne&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,ne.width,ne.height,K,pe,ne.data):t.texImage2D(r.TEXTURE_2D,xe,le,ne.width,ne.height,0,K,pe,ne.data)}else if(M.isDataArrayTexture)if(be){if(Ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,le,k.width,k.height,k.depth),Ne)if(M.layerUpdates.size>0){let xe=Hc(k.width,k.height,M.format,M.type);for(let Te of M.layerUpdates){let Ue=k.data.subarray(Te*xe/k.data.BYTES_PER_ELEMENT,(Te+1)*xe/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Te,k.width,k.height,1,K,pe,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,K,pe,k.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,le,k.width,k.height,k.depth,0,K,pe,k.data);else if(M.isData3DTexture)be?(Ae&&t.texStorage3D(r.TEXTURE_3D,Ie,le,k.width,k.height,k.depth),Ne&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,K,pe,k.data)):t.texImage3D(r.TEXTURE_3D,0,le,k.width,k.height,k.depth,0,K,pe,k.data);else if(M.isFramebufferTexture){if(Ae)if(be)t.texStorage2D(r.TEXTURE_2D,Ie,le,k.width,k.height);else{let xe=k.width,Te=k.height;for(let Ue=0;Ue<Ie;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,le,xe,Te,0,K,pe,null),xe>>=1,Te>>=1}}else if(Me.length>0){if(be&&Ae){let xe=Ee(Me[0]);t.texStorage2D(r.TEXTURE_2D,Ie,le,xe.width,xe.height)}for(let xe=0,Te=Me.length;xe<Te;xe++)ne=Me[xe],be?Ne&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,K,pe,ne):t.texImage2D(r.TEXTURE_2D,xe,le,K,pe,ne);M.generateMipmaps=!1}else if(be){if(Ae){let xe=Ee(k);t.texStorage2D(r.TEXTURE_2D,Ie,le,xe.width,xe.height)}Ne&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,K,pe,k)}else t.texImage2D(r.TEXTURE_2D,0,le,K,pe,k);m(M)&&g(N),P.__version=w.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function ae(S,M,L,N,y,w){let P=a.convert(L.format,L.colorSpace),D=a.convert(L.type),O=_(L.internalFormat,P,D,L.colorSpace),V=n.get(M),k=n.get(L);if(k.__renderTarget=M,!V.__hasExternalTextures){let K=Math.max(1,M.width>>w),pe=Math.max(1,M.height>>w);y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?t.texImage3D(y,w,O,K,pe,M.depth,0,P,D,null):t.texImage2D(y,w,O,K,pe,0,P,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,S),ie(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,y,k.__webglTexture,0,$(M)):(y===r.TEXTURE_2D||y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,y,k.__webglTexture,w),t.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(S,M,L){if(r.bindRenderbuffer(r.RENDERBUFFER,S),M.depthBuffer){let N=M.depthTexture,y=N&&N.isDepthTexture?N.type:null,w=x(M.stencilBuffer,y),P=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=$(M);ie(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,D,w,M.width,M.height):L?r.renderbufferStorageMultisample(r.RENDERBUFFER,D,w,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,w,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,P,r.RENDERBUFFER,S)}else{let N=M.textures;for(let y=0;y<N.length;y++){let w=N[y],P=a.convert(w.format,w.colorSpace),D=a.convert(w.type),O=_(w.internalFormat,P,D,w.colorSpace),V=$(M);L&&ie(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,V,O,M.width,M.height):ie(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,V,O,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,O,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,S),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(M.depthTexture);L.__renderTarget=M,L.__webglTexture&&M.depthTexture.image.width===M.width&&M.depthTexture.image.height===M.height||(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);let N=L.__webglTexture,y=$(M);if(M.depthTexture.format===as)ie(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,N,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,N,0);else{if(M.depthTexture.format!==ss)throw new Error("Unknown depthTexture format");ie(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,N,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,N,0)}}function X(S){let M=n.get(S),L=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){let N=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),N){let y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,N.removeEventListener("dispose",y)};N.addEventListener("dispose",y),M.__depthDisposeCallback=y}M.__boundDepthTexture=N}if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let N=S.texture.mipmaps;N&&N.length>0?ge(M.__webglFramebuffer[0],S):ge(M.__webglFramebuffer,S)}else if(L){M.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[N]),M.__webglDepthbuffer[N]===void 0)M.__webglDepthbuffer[N]=r.createRenderbuffer(),oe(M.__webglDepthbuffer[N],S,!1);else{let y=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=M.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}else{let N=S.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),oe(M.__webglDepthbuffer,S,!1);else{let y=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let te=[],de=[];function $(S){return Math.min(i.maxSamples,S.samples)}function ie(S){let M=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Q(S,M){let L=S.colorSpace,N=S.format,y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||L!==Yt&&L!==ur&&(ft.getTransfer(L)===At?N===dn&&y===Yn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),M}function Ee(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=I;return S>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+i.maxTextures),I+=1,S},this.resetTextureUnits=function(){I=0},this.setTexture2D=F,this.setTexture2DArray=function(S,M){let L=n.get(S);S.version>0&&L.__version!==S.version?he(L,S,M):t.bindTexture(r.TEXTURE_2D_ARRAY,L.__webglTexture,r.TEXTURE0+M)},this.setTexture3D=function(S,M){let L=n.get(S);S.version>0&&L.__version!==S.version?he(L,S,M):t.bindTexture(r.TEXTURE_3D,L.__webglTexture,r.TEXTURE0+M)},this.setTextureCube=function(S,M){let L=n.get(S);S.version>0&&L.__version!==S.version?(function(N,y,w){if(y.image.length!==6)return;let P=ee(N,y),D=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+w);let O=n.get(D);if(D.version!==O.__version||P===!0){t.activeTexture(r.TEXTURE0+w);let V=ft.getPrimaries(ft.workingColorSpace),k=y.colorSpace===ur?null:ft.getPrimaries(y.colorSpace),K=y.colorSpace===ur||V===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pe=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,le=[];for(let we=0;we<6;we++)le[we]=pe||ne?ne?y.image[we].image:y.image[we]:b(y.image[we],!0,i.maxCubemapSize),le[we]=Q(y,le[we]);let Me=le[0],be=a.convert(y.format,y.colorSpace),Ae=a.convert(y.type),Ne=_(y.internalFormat,be,Ae,y.colorSpace),Ie=y.isVideoTexture!==!0,xe=O.__version===void 0||P===!0,Te=D.dataReady,Ue,Xe=T(y,Me);if(G(r.TEXTURE_CUBE_MAP,y),pe){Ie&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,Ne,Me.width,Me.height);for(let we=0;we<6;we++){Ue=le[we].mipmaps;for(let qe=0;qe<Ue.length;qe++){let Ze=Ue[qe];y.format!==dn?be!==null?Ie?Te&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,0,0,Ze.width,Ze.height,be,Ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,Ne,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,0,0,Ze.width,Ze.height,be,Ae,Ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,Ne,Ze.width,Ze.height,0,be,Ae,Ze.data)}}}else{if(Ue=y.mipmaps,Ie&&xe){Ue.length>0&&Xe++;let we=Ee(le[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,Ne,we.width,we.height)}for(let we=0;we<6;we++)if(ne){Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le[we].width,le[we].height,be,Ae,le[we].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,le[we].width,le[we].height,0,be,Ae,le[we].data);for(let qe=0;qe<Ue.length;qe++){let Ze=Ue[qe].image[we].image;Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,0,0,Ze.width,Ze.height,be,Ae,Ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,Ne,Ze.width,Ze.height,0,be,Ae,Ze.data)}}else{Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,be,Ae,le[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,be,Ae,le[we]);for(let qe=0;qe<Ue.length;qe++){let Ze=Ue[qe];Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,0,0,be,Ae,Ze.image[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,Ne,be,Ae,Ze.image[we])}}}m(y)&&g(r.TEXTURE_CUBE_MAP),O.__version=D.version,y.onUpdate&&y.onUpdate(y)}N.__version=y.version})(L,S,M):t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+M)},this.rebindTextures=function(S,M,L){let N=n.get(S);M!==void 0&&ae(N.__webglFramebuffer,S,S.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),L!==void 0&&X(S)},this.setupRenderTarget=function(S){let M=S.texture,L=n.get(S),N=n.get(M);S.addEventListener("dispose",C);let y=S.textures,w=S.isWebGLCubeRenderTarget===!0,P=y.length>1;if(P||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=M.version,s.memory.textures++),w){L.__webglFramebuffer=[];for(let D=0;D<6;D++)if(M.mipmaps&&M.mipmaps.length>0){L.__webglFramebuffer[D]=[];for(let O=0;O<M.mipmaps.length;O++)L.__webglFramebuffer[D][O]=r.createFramebuffer()}else L.__webglFramebuffer[D]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){L.__webglFramebuffer=[];for(let D=0;D<M.mipmaps.length;D++)L.__webglFramebuffer[D]=r.createFramebuffer()}else L.__webglFramebuffer=r.createFramebuffer();if(P)for(let D=0,O=y.length;D<O;D++){let V=n.get(y[D]);V.__webglTexture===void 0&&(V.__webglTexture=r.createTexture(),s.memory.textures++)}if(S.samples>0&&ie(S)===!1){L.__webglMultisampledFramebuffer=r.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let D=0;D<y.length;D++){let O=y[D];L.__webglColorRenderbuffer[D]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,L.__webglColorRenderbuffer[D]);let V=a.convert(O.format,O.colorSpace),k=a.convert(O.type),K=_(O.internalFormat,V,k,O.colorSpace,S.isXRRenderTarget===!0),pe=$(S);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,K,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,L.__webglColorRenderbuffer[D])}r.bindRenderbuffer(r.RENDERBUFFER,null),S.depthBuffer&&(L.__webglDepthRenderbuffer=r.createRenderbuffer(),oe(L.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(w){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),G(r.TEXTURE_CUBE_MAP,M);for(let D=0;D<6;D++)if(M.mipmaps&&M.mipmaps.length>0)for(let O=0;O<M.mipmaps.length;O++)ae(L.__webglFramebuffer[D][O],S,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,O);else ae(L.__webglFramebuffer[D],S,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(M)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(P){for(let D=0,O=y.length;D<O;D++){let V=y[D],k=n.get(V);t.bindTexture(r.TEXTURE_2D,k.__webglTexture),G(r.TEXTURE_2D,V),ae(L.__webglFramebuffer,S,V,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,0),m(V)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(D=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(D,N.__webglTexture),G(D,M),M.mipmaps&&M.mipmaps.length>0)for(let O=0;O<M.mipmaps.length;O++)ae(L.__webglFramebuffer[O],S,M,r.COLOR_ATTACHMENT0,D,O);else ae(L.__webglFramebuffer,S,M,r.COLOR_ATTACHMENT0,D,0);m(M)&&g(D),t.unbindTexture()}S.depthBuffer&&X(S)},this.updateRenderTargetMipmap=function(S){let M=S.textures;for(let L=0,N=M.length;L<N;L++){let y=M[L];if(m(y)){let w=v(S),P=n.get(y).__webglTexture;t.bindTexture(w,P),g(w),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(ie(S)===!1){let M=S.textures,L=S.width,N=S.height,y=r.COLOR_BUFFER_BIT,w=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=n.get(S),D=M.length>1;if(D)for(let V=0;V<M.length;V++)t.bindFramebuffer(r.FRAMEBUFFER,P.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer);let O=S.texture.mipmaps;O&&O.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let V=0;V<M.length;V++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(y|=r.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(y|=r.STENCIL_BUFFER_BIT)),D){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,P.__webglColorRenderbuffer[V]);let k=n.get(M[V]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,k,0)}r.blitFramebuffer(0,0,L,N,0,0,L,N,y,r.NEAREST),l===!0&&(te.length=0,de.length=0,te.push(r.COLOR_ATTACHMENT0+V),S.depthBuffer&&S.resolveDepthBuffer===!1&&(te.push(w),de.push(w),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,de)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),D)for(let V=0;V<M.length;V++){t.bindFramebuffer(r.FRAMEBUFFER,P.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,P.__webglColorRenderbuffer[V]);let k=n.get(M[V]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.TEXTURE_2D,k,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let M=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ie}function Jm(r,e){return{convert:function(t,n=ur){let i,a=ft.getTransfer(n);if(t===Yn)return r.UNSIGNED_BYTE;if(t===zo)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Go)return r.UNSIGNED_SHORT_5_5_5_1;if(t===oc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===ac)return r.BYTE;if(t===sc)return r.SHORT;if(t===ia)return r.UNSIGNED_SHORT;if(t===ko)return r.INT;if(t===pi)return r.UNSIGNED_INT;if(t===un)return r.FLOAT;if(t===Di)return r.HALF_FLOAT;if(t===ud)return r.ALPHA;if(t===dd)return r.RGB;if(t===dn)return r.RGBA;if(t===as)return r.DEPTH_COMPONENT;if(t===ss)return r.DEPTH_STENCIL;if(t===Vo)return r.RED;if(t===Ho)return r.RED_INTEGER;if(t===pd)return r.RG;if(t===lc)return r.RG_INTEGER;if(t===cc)return r.RGBA_INTEGER;if(t===Wo||t===jo||t===Xo||t===qo)if(a===At){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Wo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===jo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Xo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===qo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Wo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===jo)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Xo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===qo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===hc||t===uc||t===dc||t===pc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===hc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===uc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===dc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===pc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===fc||t===mc||t===gc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===fc||t===mc)return a===At?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===gc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===_c||t===vc||t===bc||t===xc||t===yc||t===Mc||t===Sc||t===wc||t===Tc||t===Ac||t===Ec||t===Rc||t===Cc||t===Pc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===_c)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===vc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===bc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===xc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===yc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Mc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Sc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===wc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Tc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ac)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ec)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Rc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Cc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Pc)return a===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Yo||t===Ic||t===Lc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Yo)return a===At?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Ic)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Lc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===fd||t===Dc||t===Nc||t===Uc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Yo)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Dc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Nc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Uc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ra?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Wt;e.properties.get(i).__webglTexture=t.texture,t.depthNear===n.depthNear&&t.depthFar===n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends zn{constructor(e,t){super();let n=this,i=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,b=new nh,m=t.getContextAttributes(),g=null,v=null,_=[],x=[],T=new fe,E=null,C=new Bt;C.viewport=new ot;let U=new Bt;U.viewport=new ot;let I=[C,U],F=new Ao,H=null,z=null;function W(X){let te=x.indexOf(X.inputSource);if(te===-1)return;let de=_[te];de!==void 0&&(de.update(X.inputSource,X.frame,c||s),de.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ee);for(let X=0;X<_.length;X++){let te=x[X];te!==null&&(x[X]=null,_[X].disconnect(te))}H=null,z=null,b.reset(),e.setRenderTarget(g),p=null,d=null,u=null,i=null,v=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function ee(X){for(let te=0;te<X.removed.length;te++){let de=X.removed[te],$=x.indexOf(de);$>=0&&(x[$]=null,_[$].disconnect(de))}for(let te=0;te<X.added.length;te++){let de=X.added[te],$=x.indexOf(de);if($===-1){for(let Q=0;Q<_.length;Q++){if(Q>=x.length){x.push(de),$=Q;break}if(x[Q]===null){x[Q]=de,$=Q;break}}if($===-1)break}let ie=_[$];ie&&ie.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=_[X];return te===void 0&&(te=new Vr,_[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=_[X];return te===void 0&&(te=new Vr,_[X]=te),te.getGripSpace()},this.getHand=function(X){let te=_[X];return te===void 0&&(te=new Vr,_[X]=te),te.getHandSpace()},this.setFramebufferScaleFactor=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ee),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,de=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?ss:as,de=m.stencil?ra:pi);let ie={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:a};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new rn(d.textureWidth,d.textureHeight,{format:dn,type:Yn,depthTexture:new nr(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new rn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};let q=new R,he=new R;function ae(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let te=X.near,de=X.far;b.texture!==null&&(b.depthNear>0&&(te=b.depthNear),b.depthFar>0&&(de=b.depthFar)),F.near=U.near=C.near=te,F.far=U.far=C.far=de,H===F.near&&z===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,z=F.far),C.layers.mask=2|X.layers.mask,U.layers.mask=4|X.layers.mask,F.layers.mask=C.layers.mask|U.layers.mask;let $=X.parent,ie=F.cameras;ae(F,$);for(let Q=0;Q<ie.length;Q++)ae(ie[Q],$);ie.length===2?(function(Q,Ee,S){q.setFromMatrixPosition(Ee.matrixWorld),he.setFromMatrixPosition(S.matrixWorld);let M=q.distanceTo(he),L=Ee.projectionMatrix.elements,N=S.projectionMatrix.elements,y=L[14]/(L[10]-1),w=L[14]/(L[10]+1),P=(L[9]+1)/L[5],D=(L[9]-1)/L[5],O=(L[8]-1)/L[0],V=(N[8]+1)/N[0],k=y*O,K=y*V,pe=M/(-O+V),ne=pe*-O;if(Ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ne),Q.translateZ(pe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),L[10]===-1)Q.projectionMatrix.copy(Ee.projectionMatrix),Q.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{let le=y+pe,Me=w+pe,be=k-ne,Ae=K+(M-ne),Ne=P*w/Me*le,Ie=D*w/Me*le;Q.projectionMatrix.makePerspective(be,Ae,Ne,Ie,le,Me),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}})(F,C,U):F.projectionMatrix.copy(C.projectionMatrix),(function(Q,Ee,S){S===null?Q.matrix.copy(Ee.matrixWorld):(Q.matrix.copy(S.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Ee.projectionMatrix),Q.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=2*qi*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)})(X,F,$)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(F)};let oe=null,ge=new op;ge.setAnimationLoop(function(X,te){if(h=te.getViewerPose(c||s),f=te,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let $=!1;de.length!==F.cameras.length&&(F.cameras.length=0,$=!0);for(let Q=0;Q<de.length;Q++){let Ee=de[Q],S=null;if(p!==null)S=p.getViewport(Ee);else{let L=u.getViewSubImage(d,Ee);S=L.viewport,Q===0&&(e.setRenderTargetTextures(v,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(v))}let M=I[Q];M===void 0&&(M=new Bt,M.layers.enable(Q),M.viewport=new ot,I[Q]=M),M.matrix.fromArray(Ee.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.projectionMatrix.fromArray(Ee.projectionMatrix),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),M.viewport.set(S.x,S.y,S.width,S.height),Q===0&&(F.matrix.copy(M.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),$===!0&&F.cameras.push(M)}let ie=i.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let Q=u.getDepthInformation(de[0]);Q&&Q.isValid&&Q.texture&&b.init(e,Q,i.renderState)}}for(let de=0;de<_.length;de++){let $=x[de],ie=_[de];$!==null&&ie!==void 0&&ie.update($,te,c||s)}oe&&oe(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),f=null}),this.setAnimationLoop=function(X){oe=X},this.dispose=function(){}}},mr=new In,Zm=new Le;function Qm(r,e){function t(i,a){i.matrixAutoUpdate===!0&&i.updateMatrix(),a.value.copy(i.matrix)}function n(i,a){i.opacity.value=a.opacity,a.color&&i.diffuse.value.copy(a.color),a.emissive&&i.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(i.map.value=a.map,t(a.map,i.mapTransform)),a.alphaMap&&(i.alphaMap.value=a.alphaMap,t(a.alphaMap,i.alphaMapTransform)),a.bumpMap&&(i.bumpMap.value=a.bumpMap,t(a.bumpMap,i.bumpMapTransform),i.bumpScale.value=a.bumpScale,a.side===vn&&(i.bumpScale.value*=-1)),a.normalMap&&(i.normalMap.value=a.normalMap,t(a.normalMap,i.normalMapTransform),i.normalScale.value.copy(a.normalScale),a.side===vn&&i.normalScale.value.negate()),a.displacementMap&&(i.displacementMap.value=a.displacementMap,t(a.displacementMap,i.displacementMapTransform),i.displacementScale.value=a.displacementScale,i.displacementBias.value=a.displacementBias),a.emissiveMap&&(i.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,i.emissiveMapTransform)),a.specularMap&&(i.specularMap.value=a.specularMap,t(a.specularMap,i.specularMapTransform)),a.alphaTest>0&&(i.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(i.envMap.value=o,mr.copy(l),mr.x*=-1,mr.y*=-1,mr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),i.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(mr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=a.reflectivity,i.ior.value=a.ior,i.refractionRatio.value=a.refractionRatio),a.lightMap&&(i.lightMap.value=a.lightMap,i.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,i.lightMapTransform)),a.aoMap&&(i.aoMap.value=a.aoMap,i.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,a){a.color.getRGB(i.fogColor.value,zc(r)),a.isFog?(i.fogNear.value=a.near,i.fogFar.value=a.far):a.isFogExp2&&(i.fogDensity.value=a.density)},refreshMaterialUniforms:function(i,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(i,a):a.isMeshToonMaterial?(n(i,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,a)):a.isMeshPhongMaterial?(n(i,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,a)):a.isMeshStandardMaterial?(n(i,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===vn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,a,l)):a.isMeshMatcapMaterial?(n(i,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,a)):a.isMeshDepthMaterial?n(i,a):a.isMeshDistanceMaterial?(n(i,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,a)):a.isMeshNormalMaterial?n(i,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,a):a.isShadowMaterial?(i.color.value.copy(a.color),i.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function $m(r,e,t,n){let i={},a={},s=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let b=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof b=="number"||typeof b=="boolean"?b:b.clone(),!0;{let g=f[m];if(typeof b=="number"||typeof b=="boolean"){if(g!==b)return f[m]=b,!0}else if(g.equals(b)===!1)return g.copy(b),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let g=m.uniforms,v=0,_=16;for(let T=0,E=g.length;T<E;T++){let C=Array.isArray(g[T])?g[T]:[g[T]];for(let U=0,I=C.length;U<I;U++){let F=C[U],H=Array.isArray(F.value)?F.value:[F.value];for(let z=0,W=H.length;z<W;z++){let G=c(H[z]),ee=v%_,q=ee%G.boundary,he=ee+q;v+=q,he!==0&&_-he<G.storage&&(v+=_-he),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=G.storage}}}let x=v%_;x>0&&(v+=_-x),m.__size=v,m.__cache={}})(u),p=(function(m){let g=(function(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let v=r.createBuffer(),_=m.__size,x=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,v),v})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let b=e.render.frame;a[u.id]!==b&&((function(m){let g=i[m.id],v=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let x=0,T=v.length;x<T;x++){let E=Array.isArray(v[x])?v[x]:[v[x]];for(let C=0,U=E.length;C<U;C++){let I=E[C];if(l(I,x,C,_)===!0){let F=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],z=0;for(let W=0;W<H.length;W++){let G=H[W],ee=c(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,F+z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,z),z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),a[u.id]=b)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);s=[],i={},a={}}}}var $o=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let f=new Uint32Array(4),b=new Int32Array(4),m=null,g=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=zt;let E=0,C=0,U=null,I=-1,F=null,H=new ot,z=new ot,W=null,G=new He(0),ee=0,q=t.width,he=t.height,ae=1,oe=null,ge=null,X=new ot(0,0,q,he),te=new ot(0,0,q,he),de=!1,$=new Ei,ie=!1,Q=!1,Ee=new Le,S=new Le,M=new R,L=new ot,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},y=!1;function w(){return U===null?ae:1}let P,D,O,V,k,K,pe,ne,le,Me,be,Ae,Ne,Ie,xe,Te,Ue,Xe,we,qe,Ze,ce,Fe,ze,B=n;function lt(A,j){return t.getContext(A,j)}try{let A={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"178"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),B===null){let j="webgl2";if(B=lt(j,A),B===null)throw lt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Se(){P=new Uf(B),P.init(),ce=new Jm(B,P),D=new Pf(B,P,e,ce),O=new Ym(B,P),D.reverseDepthBuffer&&d&&O.buffers.depth.setReversed(!0),V=new Bf(B),k=new Bm,K=new Km(B,P,O,k,D,ce,V),pe=new Lf(x),ne=new Nf(x),le=new Tf(B),Fe=new Rf(B,le),Me=new Ff(B,le,V,Fe),be=new zf(B,Me,le,V),we=new kf(B,D,K),Te=new If(k),Ae=new Om(x,pe,ne,P,D,Fe,Te),Ne=new Qm(x,k),Ie=new zm,xe=new jm(P),Xe=new Ef(x,pe,ne,O,be,p,l),Ue=new Xm(x,be,D),ze=new $m(B,V,D,O),qe=new Cf(B,P,V),Ze=new Of(B,P,V),V.programs=Ae.programs,x.capabilities=D,x.extensions=P,x.properties=k,x.renderLists=Ie,x.shadowMap=Ue,x.state=O,x.info=V}Se();let Ce=new ih(x,B);function Ye(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=V.autoReset,j=Ue.enabled,Z=Ue.autoUpdate,re=Ue.needsUpdate,Y=Ue.type;Se(),V.autoReset=A,Ue.enabled=j,Ue.autoUpdate=Z,Ue.needsUpdate=re,Ue.type=Y}function Ke(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){let j=A.target;j.removeEventListener("dispose",Qe),(function(Z){(function(re){let Y=k.get(re).programs;Y!==void 0&&(Y.forEach(function(se){Ae.releaseProgram(se)}),re.isShaderMaterial&&Ae.releaseShaderCache(re))})(Z),k.remove(Z)})(j)}function Ge(A,j,Z){A.transparent===!0&&A.side===Rt&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,ue(A,j,Z),A.side=cn,A.needsUpdate=!0,ue(A,j,Z),A.side=Rt):ue(A,j,Z)}this.xr=Ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=P.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=P.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A!==void 0&&(ae=A,this.setSize(q,he,!1))},this.getSize=function(A){return A.set(q,he)},this.setSize=function(A,j,Z=!0){Ce.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(q=A,he=j,t.width=Math.floor(A*ae),t.height=Math.floor(j*ae),Z===!0&&(t.style.width=A+"px",t.style.height=j+"px"),this.setViewport(0,0,A,j))},this.getDrawingBufferSize=function(A){return A.set(q*ae,he*ae).floor()},this.setDrawingBufferSize=function(A,j,Z){q=A,he=j,ae=Z,t.width=Math.floor(A*Z),t.height=Math.floor(j*Z),this.setViewport(0,0,A,j)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(X)},this.setViewport=function(A,j,Z,re){A.isVector4?X.set(A.x,A.y,A.z,A.w):X.set(A,j,Z,re),O.viewport(H.copy(X).multiplyScalar(ae).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,j,Z,re){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,j,Z,re),O.scissor(z.copy(te).multiplyScalar(ae).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){O.setScissorTest(de=A)},this.setOpaqueSort=function(A){oe=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,Z=!0){let re=0;if(A){let Y=!1;if(U!==null){let se=U.texture.format;Y=se===cc||se===lc||se===Ho}if(Y){let se=U.texture.type,_e=se===Yn||se===pi||se===ia||se===ra||se===zo||se===Go,ve=Xe.getClearColor(),ye=Xe.getClearAlpha(),Be=ve.r,Oe=ve.g,We=ve.b;_e?(f[0]=Be,f[1]=Oe,f[2]=We,f[3]=ye,B.clearBufferuiv(B.COLOR,0,f)):(b[0]=Be,b[1]=Oe,b[2]=We,b[3]=ye,B.clearBufferiv(B.COLOR,0,b))}else re|=B.COLOR_BUFFER_BIT}j&&(re|=B.DEPTH_BUFFER_BIT),Z&&(re|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),Xe.dispose(),Ie.dispose(),xe.dispose(),k.dispose(),pe.dispose(),ne.dispose(),be.dispose(),Fe.dispose(),ze.dispose(),Ae.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ke),Ce.removeEventListener("sessionend",ut),dt.stop()},this.renderBufferDirect=function(A,j,Z,re,Y,se){j===null&&(j=N);let _e=Y.isMesh&&Y.matrixWorld.determinant()<0,ve=(function(Ve,Lt,qt,at,et){Lt.isScene!==!0&&(Lt=N),K.resetTextureUnits();let wn=Lt.fog,al=at.isMeshStandardMaterial?Lt.environment:null,ps=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Yt,_i=(at.isMeshStandardMaterial?ne:pe).get(at.envMap||al),Dn=at.vertexColors===!0&&!!qt.attributes.color&&qt.attributes.color.itemSize===4,xr=!!qt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Zn=!!qt.morphAttributes.position,sl=!!qt.morphAttributes.normal,yr=!!qt.morphAttributes.color,kh=di;at.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(kh=x.toneMapping));let zh=qt.morphAttributes.position||qt.morphAttributes.normal||qt.morphAttributes.color,Np=zh!==void 0?zh.length:0,pt=k.get(at),Up=g.state.lights;if(ie===!0&&(Q===!0||Ve!==F)){let bn=Ve===F&&at.id===I;Te.setState(at,Ve,bn)}let Tn=!1;at.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==Up.state.version||pt.outputColorSpace!==ps||et.isBatchedMesh&&pt.batching===!1?Tn=!0:et.isBatchedMesh||pt.batching!==!0?et.isBatchedMesh&&pt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&pt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&pt.instancing===!1?Tn=!0:et.isInstancedMesh||pt.instancing!==!0?et.isSkinnedMesh&&pt.skinning===!1?Tn=!0:et.isSkinnedMesh||pt.skinning!==!0?et.isInstancedMesh&&pt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&pt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&pt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&pt.instancingMorph===!1&&et.morphTexture!==null||pt.envMap!==_i||at.fog===!0&&pt.fog!==wn?Tn=!0:pt.numClippingPlanes===void 0||pt.numClippingPlanes===Te.numPlanes&&pt.numIntersection===Te.numIntersection?(pt.vertexAlphas!==Dn||pt.vertexTangents!==xr||pt.morphTargets!==Zn||pt.morphNormals!==sl||pt.morphColors!==yr||pt.toneMapping!==kh||pt.morphTargetsCount!==Np)&&(Tn=!0):Tn=!0:Tn=!0:Tn=!0:Tn=!0:(Tn=!0,pt.__version=at.version);let Oi=pt.currentProgram;Tn===!0&&(Oi=ue(at,Lt,et));let Gh=!1,ma=!1,ol=!1,Ut=Oi.getUniforms(),vi=pt.uniforms;if(O.useProgram(Oi.program)&&(Gh=!0,ma=!0,ol=!0),at.id!==I&&(I=at.id,ma=!0),Gh||F!==Ve){O.buffers.depth.getReversed()?(Ee.copy(Ve.projectionMatrix),Cd(Ee),Pd(Ee),Ut.setValue(B,"projectionMatrix",Ee)):Ut.setValue(B,"projectionMatrix",Ve.projectionMatrix),Ut.setValue(B,"viewMatrix",Ve.matrixWorldInverse);let bn=Ut.map.cameraPosition;bn!==void 0&&bn.setValue(B,M.setFromMatrixPosition(Ve.matrixWorld)),D.logarithmicDepthBuffer&&Ut.setValue(B,"logDepthBufFC",2/(Math.log(Ve.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ut.setValue(B,"isOrthographic",Ve.isOrthographicCamera===!0),F!==Ve&&(F=Ve,ma=!0,ol=!0)}if(et.isSkinnedMesh){Ut.setOptional(B,et,"bindMatrix"),Ut.setOptional(B,et,"bindMatrixInverse");let bn=et.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ut.setValue(B,"boneTexture",bn.boneTexture,K))}et.isBatchedMesh&&(Ut.setOptional(B,et,"batchingTexture"),Ut.setValue(B,"batchingTexture",et._matricesTexture,K),Ut.setOptional(B,et,"batchingIdTexture"),Ut.setValue(B,"batchingIdTexture",et._indirectTexture,K),Ut.setOptional(B,et,"batchingColorTexture"),et._colorsTexture!==null&&Ut.setValue(B,"batchingColorTexture",et._colorsTexture,K));let ll=qt.morphAttributes;ll.position===void 0&&ll.normal===void 0&&ll.color===void 0||we.update(et,qt,Oi),(ma||pt.receiveShadow!==et.receiveShadow)&&(pt.receiveShadow=et.receiveShadow,Ut.setValue(B,"receiveShadow",et.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(vi.envMap.value=_i,vi.flipEnvMap.value=_i.isCubeTexture&&_i.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Lt.environment!==null&&(vi.envMapIntensity.value=Lt.environmentIntensity),ma&&(Ut.setValue(B,"toneMappingExposure",x.toneMappingExposure),pt.needsLights&&(An=ol,(Nn=vi).ambientLightColor.needsUpdate=An,Nn.lightProbe.needsUpdate=An,Nn.directionalLights.needsUpdate=An,Nn.directionalLightShadows.needsUpdate=An,Nn.pointLights.needsUpdate=An,Nn.pointLightShadows.needsUpdate=An,Nn.spotLights.needsUpdate=An,Nn.spotLightShadows.needsUpdate=An,Nn.rectAreaLights.needsUpdate=An,Nn.hemisphereLights.needsUpdate=An),wn&&at.fog===!0&&Ne.refreshFogUniforms(vi,wn),Ne.refreshMaterialUniforms(vi,at,ae,he,g.state.transmissionRenderTarget[Ve.id]),oa.upload(B,me(pt),vi,K));var Nn,An;if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(oa.upload(B,me(pt),vi,K),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ut.setValue(B,"center",et.center),Ut.setValue(B,"modelViewMatrix",et.modelViewMatrix),Ut.setValue(B,"normalMatrix",et.normalMatrix),Ut.setValue(B,"modelMatrix",et.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let bn=at.uniformsGroups;for(let cl=0,Fp=bn.length;cl<Fp;cl++){let Vh=bn[cl];ze.update(Vh,Oi),ze.bind(Vh,Oi)}}return Oi})(A,j,Z,re,Y);O.setMaterial(re,_e);let ye=Z.index,Be=1;if(re.wireframe===!0){if(ye=Me.getWireframeAttribute(Z),ye===void 0)return;Be=2}let Oe=Z.drawRange,We=Z.attributes.position,Je=Oe.start*Be,gt=(Oe.start+Oe.count)*Be;se!==null&&(Je=Math.max(Je,se.start*Be),gt=Math.min(gt,(se.start+se.count)*Be)),ye!==null?(Je=Math.max(Je,0),gt=Math.min(gt,ye.count)):We!=null&&(Je=Math.max(Je,0),gt=Math.min(gt,We.count));let Mt=gt-Je;if(Mt<0||Mt===1/0)return;let Pt;Fe.setup(Y,re,ve,Z,ye);let St=qe;if(ye!==null&&(Pt=le.get(ye),St=Ze,St.setIndex(Pt)),Y.isMesh)re.wireframe===!0?(O.setLineWidth(re.wireframeLinewidth*w()),St.setMode(B.LINES)):St.setMode(B.TRIANGLES);else if(Y.isLine){let Ve=re.linewidth;Ve===void 0&&(Ve=1),O.setLineWidth(Ve*w()),Y.isLineSegments?St.setMode(B.LINES):Y.isLineLoop?St.setMode(B.LINE_LOOP):St.setMode(B.LINE_STRIP)}else Y.isPoints?St.setMode(B.POINTS):Y.isSprite&&St.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Yi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))St.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ve=Y._multiDrawStarts,Lt=Y._multiDrawCounts,qt=Y._multiDrawCount,at=ye?le.get(ye).bytesPerElement:1,et=k.get(re).currentProgram.getUniforms();for(let wn=0;wn<qt;wn++)et.setValue(B,"_gl_DrawID",wn),St.render(Ve[wn]/at,Lt[wn])}else if(Y.isInstancedMesh)St.renderInstances(Je,Mt,Y.count);else if(Z.isInstancedBufferGeometry){let Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Lt=Math.min(Z.instanceCount,Ve);St.renderInstances(Je,Mt,Lt)}else St.render(Je,Mt)},this.compile=function(A,j,Z=null){Z===null&&(Z=A),g=xe.get(Z),g.init(j),_.push(g),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();let re=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let se=Y.material;if(se)if(Array.isArray(se))for(let _e=0;_e<se.length;_e++){let ve=se[_e];Ge(ve,Z,Y),re.add(ve)}else Ge(se,Z,Y),re.add(se)}),g=_.pop(),re},this.compileAsync=function(A,j,Z=null){let re=this.compile(A,j,Z);return new Promise(Y=>{function se(){re.forEach(function(_e){k.get(_e).currentProgram.isReady()&&re.delete(_e)}),re.size!==0?setTimeout(se,10):Y(A)}P.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ht=null;function ke(){dt.stop()}function ut(){dt.start()}let dt=new op;function xt(A,j,Z,re){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){re&&L.setFromMatrixPosition(A.matrixWorld).applyMatrix4(S);let se=be.update(A),_e=A.material;_e.visible&&m.push(A,se,_e,Z,L.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){let se=be.update(A),_e=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),L.copy(A.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),L.copy(se.boundingSphere.center)),L.applyMatrix4(A.matrixWorld).applyMatrix4(S)),Array.isArray(_e)){let ve=se.groups;for(let ye=0,Be=ve.length;ye<Be;ye++){let Oe=ve[ye],We=_e[Oe.materialIndex];We&&We.visible&&m.push(A,se,We,Z,L.z,Oe)}}else _e.visible&&m.push(A,se,_e,Z,L.z,null)}}let Y=A.children;for(let se=0,_e=Y.length;se<_e;se++)xt(Y[se],j,Z,re)}function yt(A,j,Z,re){let Y=A.opaque,se=A.transmissive,_e=A.transparent;g.setupLightsView(Z),ie===!0&&Te.setGlobalState(x.clippingPlanes,Z),re&&O.viewport(H.copy(re)),Y.length>0&&Ct(Y,j,Z),se.length>0&&Ct(se,j,Z),_e.length>0&&Ct(_e,j,Z),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function mt(A,j,Z,re){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[re.id]===void 0&&(g.state.transmissionRenderTarget[re.id]=new rn(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?Di:Yn,minFilter:hn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Y=g.state.transmissionRenderTarget[re.id],se=re.viewport||H;Y.setSize(se.z*x.transmissionResolutionScale,se.w*x.transmissionResolutionScale);let _e=x.getRenderTarget(),ve=x.getActiveCubeFace(),ye=x.getActiveMipmapLevel();x.setRenderTarget(Y),x.getClearColor(G),ee=x.getClearAlpha(),ee<1&&x.setClearColor(16777215,.5),x.clear(),y&&Xe.render(Z);let Be=x.toneMapping;x.toneMapping=di;let Oe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),g.setupLightsView(re),ie===!0&&Te.setGlobalState(x.clippingPlanes,re),Ct(A,Z,re),K.updateMultisampleRenderTarget(Y),K.updateRenderTargetMipmap(Y),P.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Je=0,gt=j.length;Je<gt;Je++){let Mt=j[Je],Pt=Mt.object,St=Mt.geometry,Ve=Mt.material,Lt=Mt.group;if(Ve.side===Rt&&Pt.layers.test(re.layers)){let qt=Ve.side;Ve.side=vn,Ve.needsUpdate=!0,J(Pt,Z,re,St,Ve,Lt),Ve.side=qt,Ve.needsUpdate=!0,We=!0}}We===!0&&(K.updateMultisampleRenderTarget(Y),K.updateRenderTargetMipmap(Y))}x.setRenderTarget(_e,ve,ye),x.setClearColor(G,ee),Oe!==void 0&&(re.viewport=Oe),x.toneMapping=Be}function Ct(A,j,Z){let re=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,se=A.length;Y<se;Y++){let _e=A[Y],ve=_e.object,ye=_e.geometry,Be=_e.group,Oe=_e.material;Oe.allowOverride===!0&&re!==null&&(Oe=re),ve.layers.test(Z.layers)&&J(ve,j,Z,ye,Oe,Be)}}function J(A,j,Z,re,Y,se){A.onBeforeRender(x,j,Z,re,Y,se),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(x,j,Z,re,A,se),Y.transparent===!0&&Y.side===Rt&&Y.forceSinglePass===!1?(Y.side=vn,Y.needsUpdate=!0,x.renderBufferDirect(Z,j,re,Y,A,se),Y.side=cn,Y.needsUpdate=!0,x.renderBufferDirect(Z,j,re,Y,A,se),Y.side=Rt):x.renderBufferDirect(Z,j,re,Y,A,se),A.onAfterRender(x,j,Z,re,Y,se)}function ue(A,j,Z){j.isScene!==!0&&(j=N);let re=k.get(A),Y=g.state.lights,se=g.state.shadowsArray,_e=Y.state.version,ve=Ae.getParameters(A,Y.state,se,j,Z),ye=Ae.getProgramCacheKey(ve),Be=re.programs;re.environment=A.isMeshStandardMaterial?j.environment:null,re.fog=j.fog,re.envMap=(A.isMeshStandardMaterial?ne:pe).get(A.envMap||re.environment),re.envMapRotation=re.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Qe),Be=new Map,re.programs=Be);let Oe=Be.get(ye);if(Oe!==void 0){if(re.currentProgram===Oe&&re.lightsStateVersion===_e)return De(A,ve),Oe}else ve.uniforms=Ae.getUniforms(A),A.onBeforeCompile(ve,x),Oe=Ae.acquireProgram(ve,ye),Be.set(ye,Oe),re.uniforms=ve.uniforms;let We=re.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(We.clippingPlanes=Te.uniform),De(A,ve),re.needsLights=(function(Je){return Je.isMeshLambertMaterial||Je.isMeshToonMaterial||Je.isMeshPhongMaterial||Je.isMeshStandardMaterial||Je.isShadowMaterial||Je.isShaderMaterial&&Je.lights===!0})(A),re.lightsStateVersion=_e,re.needsLights&&(We.ambientLightColor.value=Y.state.ambient,We.lightProbe.value=Y.state.probe,We.directionalLights.value=Y.state.directional,We.directionalLightShadows.value=Y.state.directionalShadow,We.spotLights.value=Y.state.spot,We.spotLightShadows.value=Y.state.spotShadow,We.rectAreaLights.value=Y.state.rectArea,We.ltc_1.value=Y.state.rectAreaLTC1,We.ltc_2.value=Y.state.rectAreaLTC2,We.pointLights.value=Y.state.point,We.pointLightShadows.value=Y.state.pointShadow,We.hemisphereLights.value=Y.state.hemi,We.directionalShadowMap.value=Y.state.directionalShadowMap,We.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,We.spotShadowMap.value=Y.state.spotShadowMap,We.spotLightMatrix.value=Y.state.spotLightMatrix,We.spotLightMap.value=Y.state.spotLightMap,We.pointShadowMap.value=Y.state.pointShadowMap,We.pointShadowMatrix.value=Y.state.pointShadowMatrix),re.currentProgram=Oe,re.uniformsList=null,Oe}function me(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=oa.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function De(A,j){let Z=k.get(A);Z.outputColorSpace=j.outputColorSpace,Z.batching=j.batching,Z.batchingColor=j.batchingColor,Z.instancing=j.instancing,Z.instancingColor=j.instancingColor,Z.instancingMorph=j.instancingMorph,Z.skinning=j.skinning,Z.morphTargets=j.morphTargets,Z.morphNormals=j.morphNormals,Z.morphColors=j.morphColors,Z.morphTargetsCount=j.morphTargetsCount,Z.numClippingPlanes=j.numClippingPlanes,Z.numIntersection=j.numClipIntersection,Z.vertexAlphas=j.vertexAlphas,Z.vertexTangents=j.vertexTangents,Z.toneMapping=j.toneMapping}dt.setAnimationLoop(function(A){ht&&ht(A)}),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(A){ht=A,Ce.setAnimationLoop(A),A===null?dt.stop():dt.start()},Ce.addEventListener("sessionstart",ke),Ce.addEventListener("sessionend",ut),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(j),j=Ce.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,j,U),g=xe.get(A,_.length),g.init(j),_.push(g),S.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$.setFromProjectionMatrix(S),Q=this.localClippingEnabled,ie=Te.init(this.clippingPlanes,Q),m=Ie.get(A,v.length),m.init(),v.push(m),Ce.enabled===!0&&Ce.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&xt(se,j,-1/0,x.sortObjects)}xt(A,j,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(oe,ge),y=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,y&&Xe.addToRenderList(m,A),this.info.render.frame++,ie===!0&&Te.beginShadows();let Z=g.state.shadowsArray;Ue.render(Z,A,j),ie===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,Y=m.transmissive;if(g.setupLights(),j.isArrayCamera){let se=j.cameras;if(Y.length>0)for(let _e=0,ve=se.length;_e<ve;_e++)mt(re,Y,A,se[_e]);y&&Xe.render(A);for(let _e=0,ve=se.length;_e<ve;_e++){let ye=se[_e];yt(m,A,ye,ye.viewport)}}else Y.length>0&&mt(re,Y,A,j),y&&Xe.render(A),yt(m,A,j);U!==null&&C===0&&(K.updateMultisampleRenderTarget(U),K.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(x,A,j),Fe.resetDefaultState(),I=-1,F=null,_.pop(),_.length>0?(g=_[_.length-1],ie===!0&&Te.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,v.pop(),m=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,j,Z){let re=k.get(A);re.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),k.get(A.texture).__webglTexture=j,k.get(A.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:Z,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){let Z=k.get(A);Z.__webglFramebuffer=j,Z.__useDefaultFramebuffer=j===void 0};let Pe=B.createFramebuffer();this.setRenderTarget=function(A,j=0,Z=0){U=A,E=j,C=Z;let re=!0,Y=null,se=!1,_e=!1;if(A){let ve=k.get(A);if(ve.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(B.FRAMEBUFFER,null),re=!1;else if(ve.__webglFramebuffer===void 0)K.setupRenderTarget(A);else if(ve.__hasExternalTextures)K.rebindTextures(A,k.get(A.texture).__webglTexture,k.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Oe=A.depthTexture;if(ve.__boundDepthTexture!==Oe){if(Oe!==null&&k.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(A)}}let ye=A.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(_e=!0);let Be=k.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Y=Array.isArray(Be[j])?Be[j][Z]:Be[j],se=!0):Y=A.samples>0&&K.useMultisampledRTT(A)===!1?k.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[Z]:Be,H.copy(A.viewport),z.copy(A.scissor),W=A.scissorTest}else H.copy(X).multiplyScalar(ae).floor(),z.copy(te).multiplyScalar(ae).floor(),W=de;if(Z!==0&&(Y=Pe),O.bindFramebuffer(B.FRAMEBUFFER,Y)&&re&&O.drawBuffers(A,Y),O.viewport(H),O.scissor(z),O.setScissorTest(W),se){let ve=k.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve.__webglTexture,Z)}else if(_e){let ve=k.get(A.texture),ye=j;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,Z,ye)}else if(A!==null&&Z!==0){let ve=k.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,Z)}I=-1},this.readRenderTargetPixels=function(A,j,Z,re,Y,se,_e,ve=0){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(ye=ye[_e]),ye){O.bindFramebuffer(B.FRAMEBUFFER,ye);try{let Be=A.textures[ve],Oe=Be.format,We=Be.type;if(!D.textureFormatReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(We))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=A.width-re&&Z>=0&&Z<=A.height-Y&&(A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve),B.readPixels(j,Z,re,Y,ce.convert(Oe),ce.convert(We),se))}finally{let Be=U!==null?k.get(U).__webglFramebuffer:null;O.bindFramebuffer(B.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,j,Z,re,Y,se,_e,ve=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(ye=ye[_e]),ye){if(j>=0&&j<=A.width-re&&Z>=0&&Z<=A.height-Y){O.bindFramebuffer(B.FRAMEBUFFER,ye);let Be=A.textures[ve],Oe=Be.format,We=Be.type;if(!D.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,se.byteLength,B.STREAM_READ),A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve),B.readPixels(j,Z,re,Y,ce.convert(Oe),ce.convert(We),0);let gt=U!==null?k.get(U).__webglFramebuffer:null;O.bindFramebuffer(B.FRAMEBUFFER,gt);let Mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Rd(B,Mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,se),B.deleteBuffer(Je),B.deleteSync(Mt),se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,j=null,Z=0){let re=Math.pow(2,-Z),Y=Math.floor(A.image.width*re),se=Math.floor(A.image.height*re),_e=j!==null?j.x:0,ve=j!==null?j.y:0;K.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,_e,ve,Y,se),O.unbindTexture()};let $e=B.createFramebuffer(),vt=B.createFramebuffer();this.copyTextureToTexture=function(A,j,Z=null,re=null,Y=0,se=null){let _e,ve,ye,Be,Oe,We,Je,gt,Mt;se===null&&(Y!==0?(Yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=Y,Y=0):se=0);let Pt=A.isCompressedTexture?A.mipmaps[se]:A.image;if(Z!==null)_e=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,ye=Z.isBox3?Z.max.z-Z.min.z:1,Be=Z.min.x,Oe=Z.min.y,We=Z.isBox3?Z.min.z:0;else{let Dn=Math.pow(2,-Y);_e=Math.floor(Pt.width*Dn),ve=Math.floor(Pt.height*Dn),ye=A.isDataArrayTexture?Pt.depth:A.isData3DTexture?Math.floor(Pt.depth*Dn):1,Be=0,Oe=0,We=0}re!==null?(Je=re.x,gt=re.y,Mt=re.z):(Je=0,gt=0,Mt=0);let St=ce.convert(j.format),Ve=ce.convert(j.type),Lt;j.isData3DTexture?(K.setTexture3D(j,0),Lt=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(K.setTexture2DArray(j,0),Lt=B.TEXTURE_2D_ARRAY):(K.setTexture2D(j,0),Lt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);let qt=B.getParameter(B.UNPACK_ROW_LENGTH),at=B.getParameter(B.UNPACK_IMAGE_HEIGHT),et=B.getParameter(B.UNPACK_SKIP_PIXELS),wn=B.getParameter(B.UNPACK_SKIP_ROWS),al=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),B.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,We);let ps=A.isDataArrayTexture||A.isData3DTexture,_i=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){let Dn=k.get(A),xr=k.get(j),Zn=k.get(Dn.__renderTarget),sl=k.get(xr.__renderTarget);O.bindFramebuffer(B.READ_FRAMEBUFFER,Zn.__webglFramebuffer),O.bindFramebuffer(B.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let yr=0;yr<ye;yr++)ps&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,k.get(A).__webglTexture,Y,We+yr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,k.get(j).__webglTexture,se,Mt+yr)),B.blitFramebuffer(Be,Oe,_e,ve,Je,gt,_e,ve,B.DEPTH_BUFFER_BIT,B.NEAREST);O.bindFramebuffer(B.READ_FRAMEBUFFER,null),O.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||k.has(A)){let Dn=k.get(A),xr=k.get(j);O.bindFramebuffer(B.READ_FRAMEBUFFER,$e),O.bindFramebuffer(B.DRAW_FRAMEBUFFER,vt);for(let Zn=0;Zn<ye;Zn++)ps?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dn.__webglTexture,Y,We+Zn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dn.__webglTexture,Y),_i?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xr.__webglTexture,se,Mt+Zn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xr.__webglTexture,se),Y!==0?B.blitFramebuffer(Be,Oe,_e,ve,Je,gt,_e,ve,B.COLOR_BUFFER_BIT,B.NEAREST):_i?B.copyTexSubImage3D(Lt,se,Je,gt,Mt+Zn,Be,Oe,_e,ve):B.copyTexSubImage2D(Lt,se,Je,gt,Be,Oe,_e,ve);O.bindFramebuffer(B.READ_FRAMEBUFFER,null),O.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _i?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Lt,se,Je,gt,Mt,_e,ve,ye,St,Ve,Pt.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,se,Je,gt,Mt,_e,ve,ye,St,Pt.data):B.texSubImage3D(Lt,se,Je,gt,Mt,_e,ve,ye,St,Ve,Pt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,se,Je,gt,_e,ve,St,Ve,Pt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,se,Je,gt,Pt.width,Pt.height,St,Pt.data):B.texSubImage2D(B.TEXTURE_2D,se,Je,gt,_e,ve,St,Ve,Pt);B.pixelStorei(B.UNPACK_ROW_LENGTH,qt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at),B.pixelStorei(B.UNPACK_SKIP_PIXELS,et),B.pixelStorei(B.UNPACK_SKIP_ROWS,wn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,al),se===0&&j.generateMipmaps&&B.generateMipmap(Lt),O.unbindTexture()},this.copyTextureToTexture3D=function(A,j,Z=null,re=null,Y=0){return Yi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,j,Z,re,Y)},this.initRenderTarget=function(A){k.get(A).__webglFramebuffer===void 0&&K.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?K.setTextureCube(A,0):A.isData3DTexture?K.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?K.setTexture2DArray(A,0):K.setTexture2D(A,0),O.unbindTexture()},this.resetState=function(){E=0,C=0,U=null,O.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var dp=R;function pp(r,e,t,n,i,a,s,o,l){let c=o.matches||navigator.hardwareConcurrency<6,h=c?1:2,u=0,d=-1e6,p=0,f=-1,b=new dp(1e4,1e4,1e4),m=new Ft,g=s.reflector.value,v=s.drip.value,_=new _t(new Kr(1,6,4),new Jt({color:16770748,transparent:!0,opacity:.51,depthWrite:!1}));_.userData.anim=!0,_.visible=!1,n.add(_);function x(){let I=[320,576,960][h],F=t.domElement.width/t.domElement.height;i.setSize(F<1?Math.ceil(I*.75*F):I,F<1?Math.ceil(I*.75):Math.ceil(I/F)),p++}let T=0;function E(I){I>.09||I<.002||h===0||!g.w||(T++,!(T<18)&&(u=Math.max(0,u+(I>(c?.0345:.023)?1:-.33)),u>10&&(h--,u=0,T=0,x())))}function C(I,F){let H=I/r.period*r.drips.length,z=Math.floor(H),W=(H-z)*(r.period/r.rate/r.drips.length),[G,ee,q,he,ae,oe]=r.drips[z],ge=oe-q,X=W-Math.sqrt(2*ge/9.81);if(v.set(G,ee,q,l.matches?-2:X),_.visible=!l.matches&&F>.5&&X<0,_.visible){_.scale.set(.009,.009,.011+.027*W);let te=4.905*W*W/ge;_.position.set(he+(G-he)*te,ae+(ee-ae)*te,oe-4.905*W*W)}}function U(I,F,H){let z=e.position,W=performance.now(),G=H.floor(z.x,z.y)-1.6,ee=Number.isFinite(G)?G:r.reflect,q=z.z-ee,he=Zt.smoothstep(F,0,.75)*(1-Zt.smoothstep(q,7,15)),ae=r.mile?Zt.smoothstep(z.y,-136,-132)*(1-Zt.smoothstep(z.x,-14,-11)):0;if(g.w=(1-ae)*he,g.w>0){let oe=z.distanceToSquared(b)>4e-6||Math.abs(m.dot(e.quaternion))<.99999998;if(f!==p||oe&&W-d>=[62,29,0][h]){let ge=e.getWorldDirection(new dp);ge.z*=-1,a.copy(e),a.position.z=2*ee-z.z,a.up.set(0,0,-1),a.lookAt(a.position.clone().add(ge)),a.fov=Math.min(125,a.fov+10),a.updateProjectionMatrix(),a.updateMatrixWorld(),s.mirrorVP.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),s.pass.value=1,s.mirror.value=null;let X=[];for(let te of n.children){let de=te.userData;te.visible&&(de.ground||de.anim||de.remote&&(h===0||de.uv||de.t>34e4))&&(te.visible=!1,X.push(te))}t.setClearColor(8753058,1),t.setRenderTarget(i),t.render(n,a),t.setClearColor(0,0);for(let te of X)te.visible=!0;s.mirror.value=i.texture,s.pass.value=0,b.copy(z),m.copy(e.quaternion),g.set(a.position.x,a.position.y,a.position.z,g.w),d=W,f=p}}C(I,F)}return{size:x,draw:U,cost:E}}function ah(r,e){if(e===Fc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===aa||e===os){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===aa)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=r.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var tl=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Ah(t)})}load(e,t,n,i){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=ui.extractUrlBase(e);s=ui.resolveURL(c,this.path)}else s=ui.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Zr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vp){try{s[ct.KHR_BINARY_GLTF]=new Eh(e)}catch(u){i&&i(u);return}a=JSON.parse(s[ct.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nh(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:s[u]=new hh;break;case ct.KHR_DRACO_MESH_COMPRESSION:s[u]=new Rh(a,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:s[u]=new Ch;break;case ct.KHR_MESH_QUANTIZATION:s[u]=new Ph;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}};function eg(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ch=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new es(h),c.distance=u;break;case"spot":c=new $a(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hh=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,n){let i=[];e.color=new He(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Yt),e.opacity=s[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,zt))}return Promise.all(i)}},uh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(o,o)}return Promise.all(a)}},ph=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},mh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,zt)),s.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},gh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},_h=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(o[0],o[1],o[2],Yt),Promise.all(a)}},vh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(o[0],o[1],o[2],Yt),s.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,zt)),Promise.all(a)}},xh=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(a)}},yh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Mh=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Sh=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=i.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wh=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=i.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Th=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Ah=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Sn.TRIANGLES&&c.mode!==Sn.TRIANGLE_STRIP&&c.mode!==Sn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let b=new Le,m=new R,g=new Ft,v=new R(1,1,1),_=new $i(f.geometry,f.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,b.compose(m,g,v));for(let x in l)if(x==="_COLOR_0"){let T=l[x];_.instanceColor=new Gn(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&f.geometry.setAttribute(x,l[x]);It.prototype.copy.call(_,f),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},vp="glTF",hs=12,fp={JSON:1313821514,BIN:5130562},Eh=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,hs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-hs,a=new DataView(e,hs),s=0;for(;s<i;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===fp.JSON){let c=new Uint8Array(e,hs+s,o);this.content=n.decode(c)}else if(l===fp.BIN){let c=hs+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=Lh[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=Lh[h]||h.toLowerCase();if(s[h]!==void 0){let d=n.accessors[e.attributes[h]],p=ca[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let b=p.attributes[f],m=l[f];m!==void 0&&(b.normalized=m)}u(p)},o,c,Yt,d)})})}},Ch=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ph=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},nl=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let s=0;s!==i;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,b=f-c,m=-2*p+3*d,g=p-d,v=1-m,_=g-d+u;for(let x=0;x!==o;x++){let T=s[b+x+o],E=s[b+x+l]*h,C=s[f+x+o],U=s[f+x]*h;a[x]=v*T+_*E+m*C+g*U}return a}},tg=new Ft,Ih=class extends nl{interpolate_(e,t,n,i){let a=super.interpolate_(e,t,n,i);return tg.fromArray(a).normalize().toArray(a),a}},Sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mp={9728:gn,9729:jt,9984:Bo,9985:na,9986:hr,9987:hn},gp={33071:mn,33648:Or,10497:Mn},sh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ng={CUBICSPLINE:void 0,LINEAR:Xi,STEP:ji},oh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ig(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),r.DefaultMaterial}function vr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rg(r,e,t){let n=!1,i=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(r);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;s.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),a&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function ag(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sg(r){let e,t=r.extensions&&r.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=r.indices+":"+lh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+lh(r.targets[n]);return e}function lh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Dh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function og(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lg=new Le,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,a=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&s<98?this.textureLoader=new sr(this.options.manager):this.textureLoader=new ts(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:n,userData:{}};return vr(a,o,i),fi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){let s=t[i].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let i=0,a=e.length;i<a;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,s){n.load(ui.resolveURL(t.uri,i.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=sh[i.type],o=ca[i.componentType],l=i.normalized===!0,c=new o(i.count*s);return Promise.resolve(new tt(c,s,l))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=sh[i.type],c=ca[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,b,m;if(p&&p!==u){let g=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=t.cache.get(v);_||(b=new c(o,g*p,i.count*p/h),_=new Hr(b,p/h),t.cache.add(v,_)),m=new Wr(_,l,d%p/h,f)}else o===null?b=new c(i.count*l):b=new c(o,d,i.count*l),m=new tt(b,l,f);if(i.sparse!==void 0){let g=sh.SCALAR,v=ca[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,T=new v(s[1],_,i.sparse.count*g),E=new c(s[2],x,i.sparse.count*l);o!==null&&(m=new tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,U=T.length;C<U;C++){let I=T[C];if(m.setX(I,E[C*l]),l>=2&&m.setY(I,E[C*l+1]),l>=3&&m.setZ(I,E[C*l+2]),l>=4&&m.setW(I,E[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let i=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(a.samplers||{})[s.sampler]||{};return h.magFilter=mp[d.magFilter]||jt,h.minFilter=mp[d.minFilter]||hn,h.wrapS=gp[d.wrapS]||Mn,h.wrapT=gp[d.wrapT]||Mn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let s=i.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(b){let m=new Wt(b);m.needsUpdate=!0,d(m)}),t.load(ui.resolveURL(u,a.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),fi(u,s),u.userData.mimeType=s.mimeType||og(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return i!==void 0&&(s.colorSpace=i),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ci,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ri,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||a||s){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Vn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let u=i[ct.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,zt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Rt);let h=a.alphaMode||oh.OPAQUE;if(h===oh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===oh.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Jt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new fe(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==Jt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Jt){let u=a.emissiveFactor;o.emissive=new He().setRGB(u[0],u[1],u[2],Yt)}return a.emissiveTexture!==void 0&&s!==Jt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,zt)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),fi(u,a),t.associations.set(u,{materials:e}),a.extensions&&vr(i,u,a),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function a(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return _p(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=sg(c),u=i[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=_p(new st,c,t),i[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,i=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?ig(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let b=h[p],m=s[p],g,v=c[p];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0)g=a.isSkinnedMesh===!0?new Fa(b,v):new _t(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Sn.TRIANGLE_STRIP?g.geometry=ah(g.geometry,os):m.mode===Sn.TRIANGLE_FAN&&(g.geometry=ah(g.geometry,aa));else if(m.mode===Sn.LINES)g=new tr(b,v);else if(m.mode===Sn.LINE_STRIP)g=new er(b,v);else if(m.mode===Sn.LINE_LOOP)g=new Ba(b,v);else if(m.mode===Sn.POINTS)g=new li(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&ag(g,a),g.name=t.createUniqueName(a.name||"mesh_"+e),fi(g,a),m.extensions&&vr(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return a.extensions&&vr(i,u[0],a),u[0];let d=new en;a.extensions&&vr(i,d,a),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Zt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let a=i.pop(),s=i,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let d=new Le;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Oa(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],b=p.target,m=b.node,g=i.parameters!==void 0?i.parameters[f.input]:f.input,v=i.parameters!==void 0?i.parameters[f.output]:f.output;b.node!==void 0&&(s.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(f),h.push(b))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],b=u[3],m=u[4],g=[];for(let v=0,_=d.length;v<_;v++){let x=d[v],T=p[v],E=f[v],C=b[v],U=m[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let I=n._createAnimationTracks(x,T,E,C,U);if(I)for(let F=0;F<I.length;F++)g.push(I[F])}return new ar(a,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),s})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)s.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,lg)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?i.createUniqueName(a.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(i.getDependency("camera",a.camera).then(function(c){return i._getNodeRef(i.cameraCache,a.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new jr:c.length>1?h=new en:c.length===1?h=c[0]:h=new It,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),fi(h,a),a.extensions&&vr(n,h,a),a.matrix!==void 0){let u=new Le;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,a=new en;n.name&&(a.name=i.createUniqueName(n.name)),fi(a,n),n.extensions&&vr(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(i.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof on||d instanceof Wt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(a),a})}_createAnimationTracks(e,t,n,i,a){let s=[],o=e.name?e.name:e.uuid,l=[];Ni[a.path]===Ni.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ni[a.path]){case Ni.weights:c=Hn;break;case Ni.rotation:c=Wn;break;case Ni.position:case Ni.scale:c=jn;break;default:switch(n.itemSize){case 1:c=Hn;break;case 2:case 3:default:c=jn;break}break}let h=i.interpolation!==void 0?ng[i.interpolation]:Xi,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+Ni[a.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),s.push(f)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wn?Ih:nl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cg(r,e,t){let n=e.attributes,i=new an;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){let h=Dh(ca[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new R,l=new R;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let b=Dh(ca[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let s=new Kt;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=s}function _p(r,e,t){let n=e.attributes,i=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){r.setAttribute(o,l)})}for(let s in n){let o=Lh[s]||s.toLowerCase();o in r.attributes||i.push(a(n[s],o))}if(e.indices!==void 0&&!r.index){let s=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(s)}return ft.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),fi(r,e),cg(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?rg(r,e.targets,t):r})}var mi=(function(){"use strict";var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:r,a,s=WebAssembly.instantiate(o(i),{}).then(function(g){a=g.instance,a.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),_=0;_<g.length;++_){var x=g.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var T=0,_=0;_<g.length;++_)v[T++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,T)}function l(g,v,_,x,T,E){var C=a.exports.sbrk,U=_+3&-4,I=C(U*x),F=C(T.length),H=new Uint8Array(a.exports.memory.buffer);H.set(T,F);var z=g(I,_,x,F,T.length);if(z==0&&E&&E(I,U,x),v.set(H.subarray(I,I+_*x)),C(I-C(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function f(g){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),T=0;T<g;++T)u[T]=p(x);URL.revokeObjectURL(x)}function b(g,v,_,x,T){for(var E=u[0],C=1;C<u.length;++C)u[C].pending<E.pending&&(E=u[C]);return new Promise(function(U,I){var F=new Uint8Array(_),H=d++;E.pending+=g,E.requests[H]={resolve:U,reject:I},E.object.postMessage({id:H,count:g,size:v,source:F,mode:x,filter:T},[F.buffer])})}function m(g){s.then(function(){var v=g.data;try{var _=new Uint8Array(v.count*v.size);l(a.exports[v.mode],_,v.count,v.size,v.source,a.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(x){self.postMessage({id:v.id,count:v.count,action:"reject",value:x})}})}return{ready:s,supported:!0,useWorkers:function(g){f(g)},decodeVertexBuffer:function(g,v,_,x,T){l(a.exports.meshopt_decodeVertexBuffer,g,v,_,x,a.exports[c[T]])},decodeIndexBuffer:function(g,v,_,x){l(a.exports.meshopt_decodeIndexBuffer,g,v,_,x)},decodeIndexSequence:function(g,v,_,x){l(a.exports.meshopt_decodeIndexSequence,g,v,_,x)},decodeGltfBuffer:function(g,v,_,x,T,E){l(a.exports[h[T]],g,v,_,x,a.exports[c[E]])},decodeGltfBufferAsync:function(g,v,_,x,T){return u.length>0?b(g,v,_,h[x],c[T]):s.then(function(){var E=new Uint8Array(g*v);return l(a.exports[h[x]],E,g,v,_,a.exports[c[T]]),E})}}})();async function hg(r){let e=0;function t(){let c=new DataView(r.buffer).getUint32(e,!0);e+=4;let h=JSON.parse(new TextDecoder().decode(r.subarray(e,e+c)));return e+=c,h}let n=t(),i=t(),a=new TextEncoder().encode(JSON.stringify(n)),s=a.length+3&-4,o=n.buffers[0].byteLength,l=new Uint8Array(28+s+o);return new Uint32Array(l.buffer,0,5).set([1179937895,2,l.length,s,1313821514]),l.fill(32,20,20+s),l.set(a,20),new Uint32Array(l.buffer,20+s,2).set([o,5130562]),await mi.ready,i.forEach(([c,h,u,d,p],f)=>{let b=r.subarray(e,e+c);e+=c;let m=n.bufferViews[f].byteOffset+28+s,g=b;if(h&&(g=new Uint8Array(u*d),mi.decodeGltfBuffer(g,u,d,b,h)),!p){l.set(g,m);return}let[v,_,x]=p,T={i1:Int8Array,u1:Uint8Array,i2:Int16Array,i4:Int32Array}[v];g.byteOffset%T.BYTES_PER_ELEMENT&&(g=g.slice());let E=new T(g.buffer,g.byteOffset,g.length/T.BYTES_PER_ELEMENT),C=new Float32Array(l.buffer,m,u*_);for(let U=0,I=0,F=0;U<u;U++,F+=d/T.BYTES_PER_ELEMENT)for(let H=0;H<_;H++)C[I++]=E[F+H]/x}),l.buffer}async function bp(r,e,t){let n=new tl,i={},a=[],s={assets:{Rick:{meshes:0,tris:0}}},o=new en;r.add(o),o.rotation.x=Math.PI/2;let l=()=>hg(t(new Uint32Array(t(4).slice().buffer)[0]).slice()).then(oe=>n.parseAsync(oe,"")),[c,h,u]=await Promise.all([l(),l(),l()]),d=[],p={},f=[],b=null,m=-1;function g(oe){let ge=null,X=null,te=[];if(oe.traverse(S=>{S.name==="Marta__rig"&&(X=S),S.userData.cacheL&&(ge=S),S.isSkinnedMesh&&S.userData.weaveL&&S.userData.name.endsWith("Turn")&&te.push(S)}),!ge)return;if(!X||te.length!==2)throw Error("Incomplete Marta cloth");let de=Int8Array.from(atob(ge.userData.cacheL),S=>S.charCodeAt(0));if(de.length!==151368)throw Error("Marta sample count");let $=new Float64Array(168),ie=new Le,Q=new R,Ee=ge.parent;f.push(S=>{let M=(S%1800+1800)%1800*.5,L=Math.floor(M),N=M-L;if(b){let[w,P,D,O]=e.backPanel;m=S>=w&&S<w+P?(S-w)*O*3:-1}ie.copy(Ee.matrixWorld).invert().multiply(X.matrixWorld);let y=ie.elements;for(let w=0;w<168;w+=3){let P=(w>=84?75684:0)+L*84+w%84,D=.0021*(de[P]+N*(de[P+84]-de[P])),O=.0021*(de[P+1]+N*(de[P+85]-de[P+1])),V=.0021*(de[P+2]+N*(de[P+86]-de[P+2]));$[w]=D*y[0]+O*y[4]+V*y[8],$[w+1]=D*y[1]+O*y[5]+V*y[9],$[w+2]=D*y[2]+O*y[6]+V*y[10]}}),oe.traverse(S=>{if(!S.isSkinnedMesh||!S.userData.weaveL)return;let M=Uint8Array.from(atob(S.userData.weaveL),P=>P.charCodeAt(0)),L=S.geometry.attributes.position.count,N=S.userData.name.startsWith("Marta__rear")?84:0;if(M.length!==2*L||S.parent!==Ee)throw Error("Cloth basis changed");let y=new Uint16Array(L*4),w=new Float32Array(L*4);for(let P=0;P<L;P++){let D=M[2*P]/14,O=M[2*P+1]/6;for(let V=0;V<4;V++){let k=Math.floor(D)+(V&1),K=Math.floor(O)+(V>>1);k<7&&K<4&&(y[4*P+V]=N+(k+K*7)*3,w[4*P+V]=(1-Math.abs(k-D))*(1-Math.abs(K-O)))}}S.offsetL=P=>{if(N===84&&m>=0){let D=ie.elements,O=1/e.backPanel[4],V=e.backPanel[2];for(let k=0;k<L;k++){let K=m+(M[2*k+1]*V+M[2*k])*3,pe=b[K]*O,ne=b[K+1]*O,le=b[K+2]*O;P[k*3]+=pe*D[0]+ne*D[4]+le*D[8],P[k*3+1]+=pe*D[1]+ne*D[5]+le*D[9],P[k*3+2]+=pe*D[2]+ne*D[6]+le*D[10]}}for(let D=0;D<L;D++)for(let O=4*D;O<4*D+4;O++){let V=w[O];if(!V)continue;let k=y[O];P[D*3]+=$[k]*V,P[D*3+1]+=$[k+1]*V,P[D*3+2]+=$[k+2]*V}}});for(let S of te){let M=S.geometry,L=M.attributes.position.count,N=new st,y=new tt(new Float32Array(3*L),3).setUsage(dr);N.setAttribute("position",y),N.setAttribute("uv",M.attributes.uv),N.setIndex(M.index),M.attributes.color&&N.setAttribute("color",M.attributes.color);let w=new _t(N,S.material);w.userData=S.userData,w.name=S.name,w.frustumCulled=!1,w.morphTargetDictionary=S.morphTargetDictionary,w.morphTargetInfluences=S.morphTargetInfluences,Ee.remove(S),Ee.add(w);let{bones:P,boneInverses:D}=S.skeleton,O=P.map(()=>new Le),{skinIndex:V,skinWeight:k}=M.attributes,K=new R,pe=new R;f.push(()=>{S.bindMatrixInverse.copy(Ee.matrixWorld).invert();for(let ne=0;ne<P.length;ne++)O[ne].multiplyMatrices(P[ne].matrixWorld,D[ne]);for(let ne=0;ne<L;ne++){_t.prototype.getVertexPosition.call(S,ne,K),K.applyMatrix4(S.bindMatrix),Q.set(0,0,0);for(let le=0;le<4;le++){let Me=k.getComponent(ne,le);Me&&Q.addScaledVector(pe.copy(K).applyMatrix4(O[V.getComponent(ne,le)]),Me)}Q.applyMatrix4(S.bindMatrixInverse).toArray(y.array,3*ne)}S.offsetL(y.array),y.needsUpdate=!0,N.computeVertexNormals()})}}function v(oe){g(oe);let ge=[];oe.traverse(X=>{X.isSkinnedMesh&&e.returns[X.userData.name]&&ge.push(X)});for(let X of ge){let P=function(ce,Fe){let ze=N[ce]*S+N[Fe],B=N[Fe]*S+N[ce];if(!y.delete(B)){if(y.has(ze))throw Error("Repeated edge "+te);y.set(ze,[ce,Fe])}},Ne=function(ce,Fe,ze,B){let lt=3*N[ce];be[lt]+=Fe,be[lt+1]+=ze,be[lt+2]+=B},Ze=function(){for(let ce=0;ce<Ie.length;ce++)Te[ce].multiplyMatrices(Ie[ce].matrixWorld,xe[ce]);for(let ce=0;ce<S;ce++){_t.prototype.getVertexPosition.call(X,ce,we),we.applyMatrix4(X.bindMatrix),Me.set(0,0,0);for(let Fe=0;Fe<4;Fe++){let ze=Xe.getComponent(ce,Fe);ze!==0&&Me.addScaledVector(qe.copy(we).applyMatrix4(Te[Ue.getComponent(ce,Fe)]),ze)}Me.applyMatrix4(X.bindMatrixInverse).toArray(O,ce*3)}},te=X.userData.name,de=e.returns[te],$=de.m,ie=X.geometry,{position:Q,uv:Ee}=ie.attributes,S=Q.count,M=ie.index.array;if(!X.bindMatrix.equals(new Le)||!X.matrix.equals(new Le)||X.children.length)throw Error("Nontrivial garment bind "+te);let L=new Map,N=new Int32Array(S),y=new Map;for(let ce=0;ce<S;ce++){let Fe=[Q.getX(ce),Q.getY(ce),Q.getZ(ce)].join(",");L.has(Fe)||L.set(Fe,L.size),N[ce]=L.get(Fe)}if(L.size!==de.n||M.length!==de.triangles*3)throw Error("Unmatched pattern "+te+" "+L.size+" / "+de.n);let w=Array.from(M);for(let ce=0;ce<M.length;ce+=3){let Fe=M[ce],ze=M[ce+1],B=M[ce+2];P(Fe,ze),P(ze,B),P(B,Fe),w.push(S+B,S+ze,S+Fe)}for(let[ce,Fe]of y.values())w.push(Fe,ce,ce+S,Fe,ce+S,Fe+S);let D=new st,O=new Float32Array(6*S),V=new Float32Array(6*S),k=new Float32Array(4*S);for(let ce=0;ce<S;ce++)k[ce*2]=Ee.getX(ce),k[ce*2+1]=Ee.getY(ce);k.copyWithin(S*2,0,S*2),D.setAttribute("uv",new tt(k,2)),D.setIndex(w);for(let[ce,Fe]of[["position",O],["normal",V]])D.setAttribute(ce,new tt(Fe,3).setUsage(dr));let K=X.material.clone();K.flatShading=!["Marta__cape","Marta__cowl"].includes(te),K.side=cn,K.shadowSide=Rt;let pe=K;if(!K.flatShading&&y.size){let ce=K.clone();ce.flatShading=!0,D.addGroup(0,M.length*2,0),D.addGroup(M.length*2,y.size*6,1),pe=[K,ce]}let ne=new _t(D,pe);ne.morphTargetDictionary=X.morphTargetDictionary,ne.morphTargetInfluences=X.morphTargetInfluences,ne.userData=X.userData,ne.name=X.name,ne.frustumCulled=!1;let le=X.parent;le.remove(X),le.add(ne);let Me=new R,be=new Float32Array(L.size*3),Ae=K.flatShading?null:new Float32Array(be.length),{bones:Ie,boneInverses:xe}=X.skeleton,Te=Ie.map(()=>new Le),{skinIndex:Ue,skinWeight:Xe}=ie.attributes,we=new R,qe=new R;d.push(()=>{be.fill(0),Ae&&Ae.fill(0),X.bindMatrixInverse.copy(le.matrixWorld).invert(),Ze(),X.offsetL&&X.offsetL(O);for(let ce=0;ce<M.length;ce+=3){let Fe=M[ce]*3,ze=M[ce+1]*3,B=M[ce+2]*3,lt=O[ze]-O[Fe],Se=O[ze+1]-O[Fe+1],Ce=O[ze+2]-O[Fe+2],Ye=O[B]-O[Fe],bt=O[B+1]-O[Fe+1],Ke=O[B+2]-O[Fe+2],Qe=Se*Ke-Ce*bt,Ge=Ce*Ye-lt*Ke,ht=lt*bt-Se*Ye;if(Ne(M[ce],Qe,Ge,ht),Ne(M[ce+1],Qe,Ge,ht),Ne(M[ce+2],Qe,Ge,ht),Ae)for(let ke=ce;ke<ce+3;ke++){let ut=N[M[ke]]*3,dt=M[ke]*3,xt=M[ce+(ke-ce+1)%3]*3,yt=M[ce+(ke-ce+2)%3]*3,mt=0,Ct=0;for(let ue=0;ue<3;ue++)mt+=(O[xt+ue]-O[dt+ue])**2,Ct+=(O[yt+ue]-O[dt+ue])**2;let J=Math.pow(1/Math.max(1e-20,mt*Ct),.6);Ae[ut]+=Qe*J,Ae[ut+1]+=Ge*J,Ae[ut+2]+=ht*J}}for(let ce=0;ce<be.length;ce+=3){let Fe=1/Math.max(1e-16,Math.sqrt(be[ce]**2+be[ce+1]**2+be[ce+2]**2));if(be[ce]*=Fe,be[ce+1]*=Fe,be[ce+2]*=Fe,Ae){let ze=1/Math.max(1e-16,Math.sqrt(Ae[ce]**2+Ae[ce+1]**2+Ae[ce+2]**2));Ae[ce]*=ze,Ae[ce+1]*=ze,Ae[ce+2]*=ze}}for(let ce=0;ce<S;ce++){let Fe=3*ce,ze=Fe+S*3,B=3*N[ce];for(let lt=0;lt<3;lt++){let Se=be[B+lt],Ce=Ae?Ae[B+lt]:Se;V[Fe+lt]=Ce,V[ze+lt]=-Ce,O[ze+lt]=O[Fe+lt]-$*Se}}D.attributes.position.needsUpdate=!0,D.attributes.normal.needsUpdate=!0}),p[te]={m:$,outer:M.length/3,rim:y.size*2,triangles:w.length/3}}if(d.length!==Object.keys(e.returns).length)throw Error("Incomplete garment "+d.length)}let _=-1,x={value:new R},T=`
 uniform vec3 martaShed;
 float stubble(vec2 uv,vec2 axis,float period,float len,float width){
   vec2 p=vec2(dot(uv,axis),dot(uv,vec2(-axis.y,axis.x)))/period;
   float h=fract(dot(floor(p),vec2(.3841,.7793)));
   vec2 d=abs(fract(p+vec2(-.45,.82)*h)-.5)*period/vec2(len,width);
   return clamp((1.-d.x*d.x-d.y)*2.7,0.,1.);
 }
 `,E=`
 #include <map_fragment>
 if(dot(martaShed,vec3(1.))>0.){
   vec2 clothUV=vec2(vMapUv.x,1.-vMapUv.y);
   float amount=0.;
   amount=max(amount,martaShed[0]*stubble(clothUV,vec2(0.9249090599,0.3801884151),2.090000,0.460000,0.032000));
   amount=max(amount,martaShed[1]*stubble(clothUV,vec2(0.6894984330,-0.7242871744),2.870000,0.550000,0.037000));
   amount=max(amount,martaShed[2]*stubble(clothUV,vec2(0.3901516843,0.9207505977),2.360000,0.390000,0.031000));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.795,.46,.14),amount);
 }
 `;function C(oe){if(x.value.set(1-Zt.smoothstep(oe,322,370),1-Zt.smoothstep(oe,345,410),1-Zt.smoothstep(oe,390,530)).multiplyScalar(Zt.smoothstep(oe,190,214)),oe!==_){for(let ge of f)ge(oe);for(let ge of d)ge();_=oe}}for(let[oe,ge]of[["Marta",c],["Rick",h]]){let X=i[oe]=ge.scene;o.add(X),oe==="Marta"&&v(X),X.traverse(de=>{if(de.isMesh){de.geometry.attributes.normal||de.geometry.computeVertexNormals();for(let $ of[].concat(de.material))$.side=Rt}});let te=new $r(X);for(let de of ge.animations)te.clipAction(de).play();a.push(te)}let U={value:0},I=u.scene;i.RickFX=I,o.add(I),I.traverse(oe=>{if(oe.isMesh){if(oe.frustumCulled=!1,oe.name==="Rick__shoulder00"||oe.name.startsWith("Rick__palm")||oe.name.startsWith("Rick__spill")||oe.parent?.name==="Rick__spill"){for(let ge of[].concat(oe.material))ge.flatShading=!0,ge.side=cn,ge.shadowSide=Rt,ge.needsUpdate=!0;oe.castShadow=!0,oe.receiveShadow=!0;return}if(!/^Rick__dust[0-3]$/.test(oe.name))throw Error(oe.name);oe.material=new Nt({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthTest:!0,uniforms:{tick:U,phase:{value:oe.userData.phase},tau:{value:oe.userData.tau}},vertexShader:`
       varying vec3 pos;varying vec3 eye;varying vec3 radii;
       void main(){
         pos=position;
         eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
         radii=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
         gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
       }`,fragmentShader:`
       varying vec3 pos;varying vec3 eye;varying vec3 radii;
       uniform float tick,phase,tau;
       void main(){
         vec3 d=normalize(pos-eye);
         vec3 closest=pos-dot(d,pos)*d;
         float h=max(0.,1.-dot(closest,closest));
         float g=smoothstep(185.+phase,192.+phase,tick)*(1.-.956*smoothstep(197.+phase,226.+phase,tick)-.044*smoothstep(223.,315.,tick));
         float depth=tau*max(g,0.)*h*h*sqrt(h)*length(radii*d)/max(max(radii.x,radii.y),radii.z);
         // Warm sun scattered by the dry, translucent husks.
         vec3 ray=normalize(radii*d);
         float forward=pow(max(dot(ray,normalize(vec3(-.63,.64,.44))),0.),3.);
         float opacity=1.-exp(-depth);
         gl_FragColor=vec4(vec3(2.46,2.03,1.39)*(1.+.32*forward)*opacity,opacity);
       }`})}});let F=new $r(I);for(let oe of u.animations)F.clipAction(oe).play();a.push(F);let H=await(async()=>{let oe=i.Rick,ge=oe.getObjectByName("Rick__split"),X=ge.geometry,te=X.attributes.position,de=X.index.array;if(te.count!==12156||de.length!==65460||!X.morphTargetsRelative)throw Error("Rick M base");for(let Se=0;Se<30;Se++){let Ce=oe.getObjectByName("Rick__spray"+String(Se).padStart(2,"0")),Ye=Ce.geometry.attributes.position;if(Ye.count===12)continue;let bt=1/0;for(let Ge=0;Ge<Ye.count/12;Ge++){let ht=.56*Math.sin(17*Ge+8*Se),ke=Math.cos(ht),ut=Math.sin(ht),dt=.032*Math.sin(Se+3*Ge);for(let xt=0;xt<3;xt++){let yt=12*Ge+4*xt,mt=[.38,.62,1][Ge%3]*[1.75,1,.61][xt],Ct=0,J=0,ue=0;for(let me=yt;me<yt+4;me++)Ct+=Ye.getX(me)*.25,J-=Ye.getZ(me)*.25,ue+=Ye.getY(me)*.25;for(let me=yt;me<yt+4;me++){let De=Ct+(Ye.getX(me)-Ct)*mt,Pe=J+dt+(-Ye.getZ(me)-J)*mt,$e=ue+(Ye.getY(me)-ue)*mt*1.56;bt=Math.min(bt,$e),Ye.setXYZ(me,ke*De-ut*Pe,$e,-ut*De-ke*Pe)}}}for(let Ge=0;Ge<Ye.count;Ge++)Ye.setY(Ge,Ye.getY(Ge)-bt);Ye.needsUpdate=!0,Ce.geometry.computeVertexNormals(),Ce.geometry.computeBoundingSphere();let Ke=Ce.material,Qe=Ke.clone();Qe.color.setRGB(.48,.286,.094),Qe.emissive.setRGB(.19,.105,.03),Qe.side=cn,Qe.shadowSide=Rt,Qe.onBeforeCompile=Ke.onBeforeCompile,Qe.customProgramCacheKey=Ke.customProgramCacheKey,Ce.material=Qe}let $=t(101298);e.backPanel&&(b=new Int16Array(t(e.backPanel[1]*e.backPanel[3]*6).slice().buffer));let ie=new Uint16Array(12300),Q=$.subarray(0,1538),Ee=[];for(let Se=0;Se<21820;Se++)$[1538+(Se>>3)]&128>>(Se&7)&&Ee.push(Se);for(let Se=0,Ce=4266;Se<ie.length;Se++)Q[Se>>3]&128>>(Se&7)&&(ie[Se]=Ee[$[Ce]+256*$[Ce+11686]],Ce++);let S=[],M=[],L=[],N=[],y=[],w=[],P=[];for(let Se=0;Se<ie.length;Se++){let Ye=function(){return Ce=Math.imul(1664525,Ce)+1013904223>>>0,Ce/4294967296},vt=function(A,j,Z,re,Y){let se=Ct*dt*A-J*j,_e=J*dt*A+Ct*j,ve=xt*A+Z;L.push(se,ve,-_e),N.push(re*De),P.push(1.31*se-.4*_e+.91*ve+Pe,.4*se+1.31*_e+.33*ve+Pe);let ye=(.2+.78*Pe*Pe)*Y;y.push(ye,ye*(.62+.15*Pe),ye*(.24+.22*Pe))};if(!(Q[Se>>3]&128>>(Se&7)))continue;let Ce=Se+20261219;Ye(),Ye(),Ye();let bt=Math.sqrt(Ye()),Ke=Ye(),Qe=[1-bt,bt*(1-Ke),bt*Ke],Ge=-5.5,ht=0,ke=0;for(let A=0;A<3;A++){let j=de[3*ie[Se]+A];S.push(j),M.push(Qe[A]),Ge+=Qe[A]*te.getX(j),ht-=Qe[A]*te.getZ(j),ke+=Qe[A]*te.getY(j)}let ut=Math.atan2(ht,Ge)+.75+.6*Math.sin(3*Ge+2*ht)+2.6*(Ye()-.5)+Math.PI*(Ye()<.46),dt=.19+.38*Ye(),xt=.018+.165*Ye()**2,yt=(.006+.011*Ye())*.237,mt=.062*(Ye()-.5),Ct=Math.cos(ut),J=Math.sin(ut),ue=A=>Math.min(1,Math.max(0,A)),me=Math.hypot((.993*Ge-.116*ht)/1.22,(.116*Ge+.993*ht)/.75),De=ue((1.8-me)*2.4)*ue((me-.52)*3)*ue((ke-3.32)*3.6)*(.22+.27*Ye()),Pe=Ye(),$e=L.length/3;vt(-.08,0,0,-.04,.63),vt(.39,mt+yt,.012,.43,1),vt(.39,mt-.5*yt,.012+.866*yt,.43,1),vt(.39,mt-.5*yt,.012-.866*yt,.43,1),vt(1,0,0,1,1.05);for(let A of[0,2,1,0,3,2,0,1,3,4,1,2,4,2,3,4,3,1])w.push($e+A)}let D=oe.getObjectByName("Rick__fringe").geometry;if(D.attributes.position.count!==18110)throw Error("Rick fringe");let O=Array.from(D.index.array).filter(Se=>Se<17480);if(D.index.count-O.length!==2268)throw Error("Rick toe");D.setIndex(O),s.assets.Rick.tris-=756;let V=$.subarray(27644,30372),k=$.subarray(30372,74012),K=$.subarray(74012,95832),pe=$.subarray(95832),ne=(Se,Ce)=>Se[Ce>>3]&128>>(Ce&7);s.assets.Rick.tris-=de.length/3;let le=0;function Me(Se,Ce){let Ye=le++;if(!ne(pe,Ye))return;let bt=20261219+Ye,Ke=()=>(bt=Math.imul(1664525,bt)+1013904223>>>0,bt/4294967296);Ke(),Ke(),Ke();let Qe=Math.sqrt(Ke()),Ge=Ke();S.push(de[3*Se],de[3*Se+1],de[3*Se+2]),Ce===2?M.push(0,0,0):M.push(1-Qe,Qe*(1-Ge),Qe*Ge);let ht=6.283185307*Ke(),ke=(Ke()-.5)*1.7+(Ce?.43:1.04),ut=.23+.39*Ke(),dt=(.0024+.0039*Ke())*(Ce?1.34:1),xt=.023*(Ke()-.5);Ce===3?(ke=.1+.39*(ke+.42)/1.7,ut*=.87,dt*=1.11):Ce!==2&&!ne(V,Se)&&(ke=.18+.72*(ke-.43),ut*=1.35,dt*=1.19);let yt=.89+.99*Ke(),mt=-1.26+1.14*Ke(),Ct=.054+.162*Ke(),J=1.41*(Ke()-.5),ue=.25+.21*Ke(),me=.002+6e-4*Ke();Ce===2?(ht=Math.atan2(-.575-mt,1.285-yt)+J,ut=ue,ke=Math.asin(Ct/ut)):yt=mt=me=0;let De=Math.cos(ht),Pe=Math.sin(ht),$e=Math.cos(ke),vt=Math.sin(ke),A=L.length/3,j=Ke();function Z(re,Y,se,_e){let ve=ut*(re-(Ce>=2?0:.44));L.push(yt+De*($e*ve-vt*se)-Pe*Y,me+vt*ve+$e*se,-mt-Pe*($e*ve-vt*se)-De*Y),N.push(0),P.push(j+re*ut,j+Y);let ye=(.13+.86*j*j)*_e;y.push(ye,ye*(.53+.27*j),ye*(.18+.3*j))}Z(0,0,0,.57),Z(.46,xt+dt,0,.93),Z(.46,xt-.5*dt,.866*dt,1),Z(.46,xt-.5*dt,-.866*dt,.79),Z(1,0,0,1);for(let re of[0,2,1,0,3,2,0,1,3,4,1,2,4,2,3,4,3,1])w.push(A+re)}for(let Se=0;Se<k.length;Se++)for(let Ce=0;Ce<k[Se];Ce++)Me(Se%21820,Se>=21820?1:0);for(let Se=0;Se<3200;Se++)Me(0,2);for(let Se=0;Se<K.length;Se++)for(let Ce=0;Ce<K[Se];Ce++)Me(Se,3);let be=new st,Ae=new tt(new Float32Array(L.length),3);be.setAttribute("position",Ae.setUsage(dr)),be.setAttribute("color",new La(y.map(Se=>Math.round(255*Se)),3,!0)),be.setAttribute("uv",new je(P,2)),be.setIndex(w.slice(0,70116));let Ne=new Vn({name:"Rick__awn",vertexColors:!0,flatShading:!0,roughness:1,color:new He(.94,.84,.6),emissive:new He(.002,.001,3e-4),shadowSide:Rt});Ne.onBeforeCompile=Se=>{Se.vertexShader=Se.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vColor.rgb *= mix(.75,1.,smoothstep(2.46,3.94,position.y));`),Se.fragmentShader=Se.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= clamp(vColor.rgb,vec3(.002,.001,.0001),vec3(1.,.98,.9));")},Ne.customProgramCacheKey=()=>"rick-awn-N3";let Ie=new _t(be,Ne);Ie.name="Rick__awn",Ie.castShadow=Ie.receiveShadow=!0,be.boundingSphere=new Kt(new R(4.6,2.4,0),6.8),ge.parent.add(Ie);let xe=new st;for(let Se of["position","uv","color"])xe.setAttribute(Se,be.getAttribute(Se));xe.setIndex(w.slice(70116)),xe.boundingSphere=be.boundingSphere,ge.geometry=xe,ge.material=Ne;let Te=new Uint16Array(S),Ue=new Float32Array(M),Xe=new Float32Array(L),we=new Float32Array(N),qe=Ae.array,Ze=te.array,ce=new Float32Array(Ze.length),Fe=X.morphAttributes.position,ze=new Float64Array(Fe.length).fill(NaN),B=-1;function lt(Se){let Ce=Se%1800,Ye=Ce>=182&&Ce<187?Ce-182:0,bt=Math.floor(Ye),Ke=[0,1,.88,.49,.17,0],Qe=Ke[bt]+(Ye-bt)*(Ke[bt+1]-Ke[bt]),Ge=ge.morphTargetInfluences,ht=Qe!==B;for(let ke=0;ke<Ge.length;ke++)Ge[ke]!==ze[ke]&&(ze[ke]=Ge[ke],ht=!0);if(ht){B=Qe,ce.set(Ze);for(let ke=0;ke<Ge.length;ke++)if(Ge[ke]){let ut=Fe[ke].array,dt=Ge[ke];for(let xt=0;xt<ce.length;xt++)ce[xt]+=dt*ut[xt]}for(let ke=0,ut=0;ke<Te.length;ke+=3){let dt=3*Te[ke],xt=3*Te[ke+1],yt=3*Te[ke+2],mt=Ue[ke],Ct=Ue[ke+1],J=Ue[ke+2],ue=mt*ce[dt]+Ct*ce[xt]+J*ce[yt],me=mt*ce[dt+1]+Ct*ce[xt+1]+J*ce[yt+1],De=mt*ce[dt+2]+Ct*ce[xt+2]+J*ce[yt+2];for(let Pe=0;Pe<5;Pe++,ut+=3)qe[ut]=ue+Xe[ut],qe[ut+1]=me+Xe[ut+1]+Qe*we[ut/3],qe[ut+2]=De+Xe[ut+2]}Ae.needsUpdate=!0}}lt(0);{let bt=function(Ke){for(let Qe=0;Qe<qe.length;Qe+=15){let Ge=0,ht=0,ke=0;for(let me=Qe;me<Qe+15;me+=3)Ge+=qe[me],ht-=qe[me+2],ke+=qe[me+1];if(Ge/=5,ht/=5,ke/=5,!Ke){Se[Ye(Ge,ht,ke)]++;continue}let ut=Math.imul(Qe/15,2654435761)+20261219,dt=()=>(ut=Math.imul(ut,1664525)+1013904223>>>0)/4294967296,xt=dt(),yt=dt(),mt=yt<.078,Ct=Math.exp(-(((Ge-2.81)/.53)**2+((ke-.35)/.22)**2+((ht+1.36)/.43)**2)),J=Math.max(0,Math.min(1,(2.45-ke)*1.25)),ue=(1-.93*Ct)*(1+J*(.47*Math.sin(5*Ge-4*ht+5*ke+Math.sin(7*ht))-.26))*(.058+2.13*xt**2.9)*(.71+.29*Math.sin(6*Ge+4*ht+1.9*ke+1.4*Math.sin(4*ht-3*ke)))*(mt?.66:1);for(let me=0;me<5;me++){let De=Qe+3*me,Pe=qe[De],$e=-qe[De+2],vt=qe[De+1],A=Ye(Pe,$e,vt),j=Math.abs(Pe-5.5)>Math.abs($e)?Pe<5.5?-1:1:$e<0?-64:64,Z=Se[A]+.6*Se[A+j]+.4*Se[A+4096],re=212*ue*(.065+.935/(1+(Z/31)**2.65))*[.45,.95,1.17,.82,2.32][me];Ce[De]=Math.min(255,Math.round(re)),Ce[De+1]=Math.min(255,Math.round(re*.77*(mt?.92:.69+.21*yt))),Ce[De+2]=Math.min(255,Math.round(re*.56*(mt?1.36:.43+.47*yt)))}}},Se=new Float32Array(262144),Ce=be.attributes.color.array,Ye=(Ke,Qe,Ge)=>Math.floor(5*Ke+5)+64*Math.floor(5*Qe+30)+4096*Math.floor(5*Ge+5);bt(!1);for(let Ke of[1,64,4096,1,64,4096]){let Qe=Se.slice();for(let Ge=Ke;Ge<Se.length-Ke;Ge++)Se[Ge]=(2*Qe[Ge]+Qe[Ge-Ke]+Qe[Ge+Ke])*.25}bt(!0),be.attributes.color.needsUpdate=!0}return s.assets.Rick.meshes++,s.assets.Rick.tris+=w.length/3,lt})(),z=new lr(16768441,2.5);z.position.set(5,-4,9),r.add(z,new Za(16774382,16762266,1.95));let W=new Vn({color:12762550,roughness:1,side:Rt}),G=W.clone();G.flatShading=!0;let ee=-1,q=[];o.traverse(oe=>{oe.isMesh&&(oe.frustumCulled=!1,q.push([oe,oe.material]))});let he;o.traverse(oe=>{oe.isSkinnedMesh&&(he=oe.skeleton.bones)});let ae=(oe,ge)=>{let X=oe+118;if(ee!==ge){for(let[te,de]of q)te.visible=!te.name.startsWith("Rick__dust"),te.material=ge?te.geometry.attributes.normal?W:G:de;ee=ge}U.value=X;for(let te of a)te.setTime(X/30);H(X),o.updateMatrixWorld(!0),C(X)};return ae.bones=he,ae}var Jn=R,gi=Math.PI/180,ug=r=>document.querySelector(r),Ln=(r,e,t)=>Math.min(Math.max(r,e),t);function xp(r,e,t,n,i,a,s,o,l,c){let{walk:h,air:u}=r,d=t(e.length),p=u.width*u.height,f=new Int16Array(t(p*2).slice().buffer),b=t(p);function m($,ie,Q){let Ee=Math.round((ie-$.origin[0])*$.scale),S=Math.round((Q-$.origin[1])*$.scale);return Ee<0||S<0||Ee>=$.width||S>=$.height?-1:S*$.width+Ee}let g=($,ie)=>{let Q=m(h,$,ie);return Q<0||e[Q]===-32768?NaN:e[Q]/1e3+1.6};function v($,ie){let Q=m(u,$,ie);return Q<0||!b[Q]?1/0:f[Q]/100}let _=new Jn,x=new Jn,T=new fe,E=0,C=0,U=0,I=null,F=0,H=0,z=document.createElement("button");z.id="clock",document.body.append(z);function W($){z.setAttribute("aria-label",$?"Pause":"Play"),z.innerHTML='<svg viewBox="0 0 20 20"><path d="'+($?"M4 3h4v14H4zm8 0h4v14h-4z":"M5 2l12 8-12 8z")+'"/></svg>'}W(c),z.onclick=()=>W(l());let G=ug("aside"),ee=document.createElement("i"),q=document.createElement("div");G.className="stick",G.append(ee),q.id="lift",q.hidden=!0,document.body.append(q),G.setAttribute("aria-label","Move"),G.setAttribute("role","group");function he($){let ie=G.getBoundingClientRect();T.set($.clientX-ie.x-ie.width/2,$.clientY-ie.y-ie.height/2).divideScalar(33).clampLength(0,1),ee.style.transform="translate("+T.x*32+"px,"+T.y*32+"px)"}G.onpointerdown=$=>{G.setPointerCapture($.pointerId),he($)},G.onpointermove=$=>{G.hasPointerCapture($.pointerId)&&he($)},G.onlostpointercapture=()=>{T.set(0,0),ee.style.transform=""};for(let $ of[1,-1]){let ie=document.createElement("button");ie.setAttribute("aria-label",$>0?"Rise":"Descend"),ie.textContent=$>0?"\u2191":"\u2193",q.append(ie),ie.onpointerdown=Q=>{ie.setPointerCapture(Q.pointerId),H=$},ie.onlostpointercapture=()=>H=0}let ae=()=>{x.set(0,0,0),T.set(0,0),H=F=0,i.clear(),ee.style.transform=""};addEventListener("blur",ae);function oe($,ie,Q,Ee){let S=1/0,M;for(let L=0;L<$.height;L++){let N=$.origin[1]+L/$.scale,y=(N-Ee)**2;if(!(y>S))for(let w=0;w<$.width;w++){let P=$.origin[0]+w/$.scale,D=y+(P-Q)**2;D<S&&ie(L*$.width+w)&&(S=D,M=[P,N])}}return M}function ge($){let ie=E;if(E=$,ae(),G.hidden=!E||!s.matches,q.hidden=E!==2||!s.matches,ie===E)return;let Q=n.position.clone(),Ee=n.getWorldDirection(new Jn);if(ie||(C=Math.atan2(Ee.x,Ee.y)/gi,U=Math.asin(Ee.z)/gi),E===1){let[S,M]=ie===2?oe(h,L=>d[L]>=24&&(!r.joined||Q.z>21||e[L]<2e4)&&(Q.z<v(Q.x,Q.y)||!r.mile||h.origin[1]+Math.floor(L/h.width)/h.scale<-137||h.origin[1]+Math.floor(L/h.width)/h.scale>-123),Q.x,Q.y):h.start;_.set(S,M,g(S,M)),ie===2?U=Ln(U,-15,23):[C,U]=h.angle}else if(E===2)if(ie===1){let S=v(_.x,_.y);_.z=Math.min(u.top-.5,Math.max(_.z+4.4,S)),(!isFinite(S)||S>u.top||S>g(_.x,_.y)+3)&&(_.z=g(_.x,_.y)+.36),r.fly&&Math.hypot(_.x-h.start[0],_.y-h.start[1])<.45&&(_.set(...r.fly),C=r.fly[3],U=r.fly[4])}else if(r.fly)_.set(...r.fly),C=r.fly[3],U=r.fly[4];else{let S=new Jn(...r.target),M=Q.clone().sub(S).normalize(),L=S.addScaledVector(M,Math.min(u.width,u.height)*.55/u.scale),[N,y]=oe(u,P=>b[P]>=100&&f[P]/100<u.top-2,L.x,L.y);_.set(N,y,Math.max(v(N,y)+1,u.top-2));let w=new Jn(...r.target).sub(_);U=Ln(Math.atan2(w.z,Math.hypot(w.x,w.y))/gi,-74,-12),C=Math.atan2(w.x,w.y)/gi}I=a.matches?null:{start:Q,rot:n.quaternion.clone(),fov:n.fov,offset:n.view?{...n.view}:null,t:0,prev:ie,dur:!E||!ie?1.5:1.08},o()}function X($,ie){C-=$*.16,U=Ln(U+ie*.16,-89.999,89.999),o()}function te($){if(I){I.t+=$/I.dur,I.t>=1&&(I=null),o();return}if(!E)return;let ie=E===2,Q=(V,k)=>Number(i.has(V))-Number(i.has(k)),Ee=Q("w","s")-T.y,S=Q("d","a")+T.x,M=H+Q("e","q")+Q(" ","shift"),L=ie?7.4:r.joined&&_.z>20?1.8:h.speed||2.9,N=C*gi,y=ie?U*gi:0,w=new Jn(Math.sin(N)*Math.cos(y),Math.cos(N)*Math.cos(y),Math.sin(y)),P=new Jn(S*Math.cos(N),-S*Math.sin(N),ie?M:0).addScaledVector(w,Ee).clampLength(0,1).multiplyScalar(L);if(ie&&F&&(P.addScaledVector(w,F),F*=Math.exp(-9*$),Math.abs(F)<.01&&(F=0)),x.lerp(P,1-Math.exp(-$*(P.lengthSq()?9:14))),x.lengthSq()<15e-5){x.set(0,0,0);return}let D=Math.ceil(x.length()*$/.082),O=x.clone().multiplyScalar($/D);for(let V=0;V<D;V++){let k=_.x,K=_.y,pe=ie?u:h,ne=(Ne,Ie)=>(ie?b:d)[m(pe,Ne,Ie)]*.01||0,le=O.x,Me=O.y,be=ne(k,K);if(be<.95){let Ne=new fe(ne(k+.2,K)-ne(k-.2,K),ne(k,K+.2)-ne(k,K-.2)).normalize(),Ie=Math.min(0,Ne.x*le+Ne.y*Me)*(1-Math.min(1,be/.95));le-=Ie*Ne.x,Me-=Ie*Ne.y}let Ae=(Ne,Ie)=>{let xe=k+Ne,Te=K+Ie,Ue=g(xe,Te);if(ie){if(!ne(xe,Te))return!1;let Xe=v(xe,Te),we=Number.isFinite(Ue)&&_.z>=Ue-.65&&_.z<Ue+1.05;if(_.z<Xe-.12&&!we)return!1;_.set(xe,Te,Math.max(_.z,we?Ue-.5:Xe))}else{if(!isFinite(Ue)||Math.abs(Ue-_.z)>.52)return!1;_.set(xe,Te,Ue)}return!0};if(Ae(le,Me)||(Math.abs(le)>Math.abs(Me)?Ae(le,0)||Ae(0,Me):Ae(0,Me)||Ae(le,0)),ie){let Ne=v(_.x,_.y),Ie=u.top,xe=g(_.x,_.y);_.z<Ne-.12&&isFinite(xe)&&(Ne=xe-.5,Ie=xe+.85);let Te=O.z*Ln((O.z>0?Ie-_.z:_.z-Ne)/1.4,.05,1);_.z=Ln(_.z+Te,Ne,Ie)}}o()}function de(){if(E&&(n.position.copy(_),n.fov=n.aspect<1?79:62,n.lookAt(_.clone().add(new Jn(Math.sin(C*gi),Math.cos(C*gi),Math.tan(U*gi))))),!I)return+!!E;let{start:$,rot:ie,t:Q,fov:Ee,offset:S,prev:M}=I,L=Q*Q*(3-2*Q),N=n.position.clone();n.position.lerpVectors($,N,L);let y=V=>(V=Ln(V,0,1),V*V*(3-2*V)),w=V=>new Jn(0,0,-1).applyQuaternion(V),P=(V,k,K,pe)=>{let ne=Math.atan2(V.x,V.y),le=Math.atan2(k.x,k.y)-ne,Me=ne+Math.atan2(Math.sin(le),Math.cos(le))*K;n.lookAt(n.position.clone().add(new Jn(Math.sin(Me),Math.cos(Me),Math.tan(Ln(pe,-1.563,1.563)))))},D=V=>Math.asin(Ln(V.z,-1,1)),O=1;if(!M||!E){let V=M?N:$,k=M?$:N,K=M?1-L:L,pe=w(M?n.quaternion:ie),ne=w(M?ie:n.quaternion),le=Ln(K/.69,0,1),Me=le*(2-le);n.position.lerpVectors(V,k,Me);let be=Math.max(u.top+3,V.z*.63),Ae=V.z*(1-K)*(1-K)+2*be*K*(1-K)+k.z*K*K;n.position.z=Ae;let Ne=Ln((K-.53)/.47,0,1),Ie=D(pe)+(-1.41-D(pe))*y(K/.59),xe=y((K-.18)/.61),Te=y(Ne*Ne);P(pe,ne,xe,Ie+(D(ne)-Ie)*Te),O=y((K-.33)/.45)}else if($.distanceTo(N)>6){let V=Math.min(u.top,Math.max($.z,N.z+7,Math.hypot($.x-N.x,$.y-N.y)>2?u.top:0)),k=y((L-.29)/.42);n.position.lerpVectors($,N,k),n.position.z=L<.5?$.z+(V-$.z)*(1-(1-L*2)**2):V+(N.z-V)*((L-.5)*2)**2;let K=w(ie),pe=w(n.quaternion);P(K,pe,L,D(K)*(1-L)+D(pe)*L-1.18*Math.sin(Math.PI*L))}else n.quaternion.slerp(ie,1-L);return n.fov=Ee+(n.fov-Ee)*L,S&&(n.view.offsetX=n.view.offsetX*L+S.offsetX*(1-L),n.view.offsetY=n.view.offsetY*L+S.offsetY*(1-L)),O}return{select:ge,turn:X,step:te,view:de,sync:W,floor:g,lower:v,pos:_,scroll:$=>F=Ln(F+$,-24,24),place($,ie,Q,Ee,S){I=null,ae(),_.set($,ie,S??g($,ie)),C=Q,U=Ee,o()},get moving(){return!!I},get mode(){return E},get angles(){return[C,U]}}}var us=`
attribute vec3 lightBake;
attribute vec3 joints;
attribute vec2 lift;
uniform vec4 bones[28];
varying vec3 P,baked,Ns;
vec4 mult(vec4 a,vec4 b){return vec4(a.w*b.xyz+b.w*a.xyz+cross(a.xyz,b.xyz),a.w*b.w-dot(a.xyz,b.xyz));}
vec3 turn(vec4 r,vec3 p){return p+2.*cross(r.xyz,cross(r.xyz,p)+r.w*p);}
void main(){
 int a=int(joints.x)*2,b=int(joints.y)*2;
 vec4 q=bones[a],r=bones[b];
 vec4 d=mult(vec4(bones[a+1].xyz,0.),q),e=mult(vec4(bones[b+1].xyz,0.),r);
 float w=joints.z,u=(1.-w)*sign(dot(q,r));
 vec4 real=w*q+u*r,dual=w*d+u*e;
 vec3 delta=mult(dual,real*vec4(-1.,-1.,-1.,1.)).xyz/dot(real,real);
 real=normalize(real);
 P=turn(real,position+vec3(lift.x,0.,lift.y)*bones[1].w)+delta;
 Ns=turn(real,normal);baked=lightBake*lightBake*1.3;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,il=`
precision highp sampler3D;
uniform sampler3D curve;
varying vec3 P,baked,Ns;
void main(){
 vec3 V=normalize(cameraPosition-P);
 vec3 N=dot(Ns,Ns)<.2?normalize(cross(dFdx(P),dFdy(P))):normalize(Ns);
 if(dot(N,V)<0.)N=-N;
 vec3 sun=normalize(vec3(.917,-.246,.313));
 vec3 radiance=baked*(vec3(.42,.52,.79)*(.76+.44*N.z)+vec3(.54,.39,.28)*max(0.,dot(N,sun)));
 radiance+=.03*pow(1.-max(dot(N,V),0.),3.);
 vec3 u=clamp((log2(max(radiance,vec3(0.))+.000030517578125)+15.)/21.,0.,1.);
 gl_FragColor=vec4(texture(curve,(.5+47.*u)/48.).rgb,1.);
}`,yp=us.replace("bones[28]","bones[96]").replace("varying vec3 P,baked,Ns;",`
attribute float materialID,occlusion;
flat varying float id;
varying vec3 P,Ns,dye;
varying vec2 st;
varying float ao;`).replace("baked=lightBake*lightBake*1.3;","id=materialID;st=uv;ao=occlusion;dye=lightBake*lightBake*1.5;");function Mp(r,e){let t=r.bones[1],n=r.rig[0],i=new Int16Array(e(n*t*12).slice().buffer),a=new Float32Array(n*t*8),s=new Float32Array(r.order.length*8);for(let o=0,l=0;o<i.length;o+=6,l+=8){let c=1;for(let h=0;h<6;h++){o>=t*6&&(i[o+h]+=i[o+h-t*6]);let u=i[o+h]*r.scale[h];a[l+h+(h>2?1:0)]=u,h<3&&(c-=u*u)}a[l+3]=Math.sqrt(Math.max(c,0))}return r.sample=a,o=>{for(let l=0;l<r.order.length;l++){let c=(o*t+r.order[l])*8;s.set(a.subarray(c,c+8),8*l)}return s}}function Sp(r,e,t,n){let i=0,a=(f,b)=>{let m=i;return i+=f.BYTES_PER_ELEMENT*b,new f(t.slice(m,i).buffer)},s=f=>a(Float32Array,f),o=f=>a(Uint8Array,f),l=f=>a(Uint16Array,f),c=f=>a(Int16Array,f),h=[],u=e.period,d={},p=new Jt({side:Rt,vertexColors:!0});for(let f of e.motion){let{n:b,indices:m,kind:g}=f,v=new st,_=(C,U,I=3,F=!1)=>v.setAttribute(C,new tt(U,I,F));if(g==="smoke"){let C=s(b*4),U=s(4),I=c(b*f.samples*4),F=new Yr(1.09,1);F.setAttribute("rho",new Gn(Float32Array.from({length:b},(G,ee)=>f.density[ee%f.density.length]),1));let H=new Nt({transparent:!0,depthWrite:!1,side:cn,vertexShader:`attribute float rho;
     varying vec3 point,eye;
     varying float gain;
     void main(){
      point=position;float r=max(.0001,instanceMatrix[0].x);
      eye=(cameraPosition-instanceMatrix[3].xyz)/r;
      gain=r*rho;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
     }`,fragmentShader:`varying vec3 point,eye;
     varying float gain;
     void main(){
      vec3 ray=normalize(point-eye);
      vec3 p=point-dot(point,ray)*ray;
      float a=1.-exp(-gain*pow(max(0.,1.-dot(p,p)),3.1));
      gl_FragColor=vec4(.814,.794,.758,a);
     }`}),z=new $i(F,H,b),W=new Le;z.name="Draught",z.frustumCulled=!1,z.instanceMatrix.setUsage(dr),z.userData.anim=!0,r.add(z),h.push(G=>{let ee=G/9,q=Math.floor(ee),he=ee-q;for(let ae=0;ae<b;ae++){let oe=(ae*f.samples+q)*4,ge=te=>C[ae*4+te]+U[te]*(I[oe+te]*(1-he)+I[oe+te+4]*he),X=n.inside.value<.01&&(e.lane||Math.abs(C[ae*4])>16.7||C[ae*4+1]<(e.deck?-17.6:-9.2)||C[ae*4+1]>17.5)?0:ge(3);z.setMatrixAt(ae,W.makeScale(X,X,X).setPosition(ge(0),ge(1),ge(2)))}z.instanceMatrix.needsUpdate=!0});continue}if(g==="actor"){let C=b?new _t(v,p):new en;if(C.name=f.name,C.frustumCulled=!1,b&&(_("position",s(b*3)),_("color",o(b*3),3,!0),v.setIndex(new tt(l(m),1)),f.keys)){v.morphTargetsRelative=!0,v.morphAttributes.position=[];for(let I=0;I<f.keys;I++){let F=s(3),H=c(b*3);v.morphAttributes.position.push(new tt(Float32Array.from(H,(z,W)=>z*F[W%3]),3))}C.updateMorphTargets()}f.translation&&C.position.fromArray(f.translation),f.rotation&&C.quaternion.fromArray(f.rotation),f.scale&&C.scale.fromArray(f.scale);let U=d[f.group]??=new en;U.parent||(U.rotation.x=Math.PI/2,U.userData.anim=!0,e.lane&&f.group==="Loft"&&(U.rotateOnWorldAxis(new R(0,0,1),Math.PI/2),U.position.set(-12.32,16.68,-1.84)),(e.deck&&f.group==="Wash"||!e.deck&&f.group==="Loft")&&(U.userData.remote=!0),r.add(U)),d[f.group+f.key]=C,(f.parent==null?U:d[f.group+f.parent]).add(C);for(let[I,F,H]of f.channels){let z=s(F),W=s(H*F),G=I==="rotation"?new Jr(z,W,H):new rr(z,W,H);h.push(ee=>{let q=G.evaluate(ee);if(I==="weights")for(let he=0;he<H;he++)C.morphTargetInfluences[he]=q[he];else(I==="translation"?C.position:I==="rotation"?C.quaternion:C.scale).fromArray(q)})}continue}let x=s(b*3),T=x.slice();_("position",T),_("lightBake",o(b*3),3,!0);let E;if(g==="bird"){_("normal",a(Int8Array,b*3),3,!0),v.setIndex(new tt(l(m),1));let C=o(b*2),U=o(b),I=c(b*2),F=new Float32Array(b*3);for(let q=0;q<b;q++)F.set([C[q*2],C[q*2+1],U[q]/255],3*q);_("joints",F),_("lift",Float32Array.from(I,q=>q/5e6),2);let H=s(u*7),z=f.bones*8,W=c(u*z),G=new Float32Array(z);for(let q=z;q<W.length;q++)W[q]+=W[q-z];let ee=us.replace("bones[28]","bones["+f.bones*2+"]").replace("gl_Position=","P=(modelMatrix*vec4(P,1.)).xyz;Ns=mat3(modelMatrix)*Ns;gl_Position=");E=new _t(v,new Nt({vertexShader:ee,fragmentShader:il,uniforms:{curve:n.curve,bones:{value:G}},side:Rt})),h.push(q=>{E.position.fromArray(H,q*7),E.quaternion.fromArray(H,q*7+3);for(let he=0;he<z;he++)G[he]=W[q*z+he]*f.scale[he%8]})}else{v.setIndex(new tt(l(m),1)),E=new _t(v,new Nt({side:Rt,uniforms:n,vertexShader:`
    attribute vec3 lightBake;
    varying vec3 P,tint;
    void main(){P=position;tint=lightBake;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`
     varying vec3 P,tint;
     uniform sampler2D dawn;
     void main(){
      vec3 N=normalize(cross(dFdx(P),dFdy(P))),V=normalize(cameraPosition-P);
      vec3 col=tint*(.74+.24*N.z+.25*max(0.,dot(N,normalize(vec3(-.55,-.62,.5)))));
      #ifdef WATER
      if(tint.b-tint.r>.15){
       vec3 R=reflect(-V,N);vec3 sky=textureLod(dawn,vec2(.5+atan(R.x,R.y)/6.283,max(0.,asin(R.z)*.63662)),0.).rgb;
       col=mix(col*.51,sky,.24+.44*pow(1.-abs(dot(N,V)),2.))+.24*abs(N.x);
      }
      #endif
      gl_FragColor=vec4(col,1.);
     }`,defines:g==="rain"?{WATER:1}:{}}));let C=f.keys,U=l(C*u),I=s(C),F=c(b*3*C);h.push(H=>{T.set(x);for(let z=0;z<C;z++){let W=U[H*C+z]*I[z]/65535;if(W)for(let G=0;G<3;G++){let ee=(z*3+G)*b;for(let q=G;q<T.length;q+=3)T[q]+=W*F[ee++]}}v.attributes.position.needsUpdate=!0})}E.frustumCulled=!1,E.userData.anim=!0,r.add(E)}if(e.world==="Edinburgh"){let f=s(u*3);h.push(b=>n.weather.value.fromArray(f,b*3))}if(e.lane){let f=r.children.find(_=>_.userData===e.chunks[1]).geometry.attributes.position,b=[];for(let _=0;_<f.count;_++){let x=f.getX(_),T=f.getY(_),E=f.getZ(_);x>-.52&&x<-.425&&T>34.61&&T<36.79&&E>2.62&&E<2.735&&b.push([_,x,T,E])}let m=new st,g=new tt(new Float32Array(450),3);m.setAttribute("position",g);let v=new li(m,new Ci({size:.013,color:16768424,transparent:!0,opacity:.28,depthWrite:!1}));v.frustumCulled=!1,v.userData={remote:!0,anim:!0},r.add(v),h.push(_=>{let x=_/u*2*Math.PI;for(let[T,E,C,U]of b){let I=Math.sin(26*x+5*C)+.51*Math.sin(53*x+8*C),F=.012*Math.sin((C-34.6)*1.428)*I;f.setXYZ(T,E+F,C,U+.7*F)}f.needsUpdate=!0;for(let T=0;T<g.count;T++){let E=12+T*17.577%37,C=x*(T%4+1)+T;g.setXYZ(T,Math.min(7,Math.max(0,(E-33)*.62))+1.55*Math.sin(77*T)+.38*Math.sin(C),E+.52*Math.cos(C),2.35+1.54*Math.cos(T*62)+.54*Math.sin(C+x))}g.needsUpdate=!0})}if(i!==t.length)throw Error("Incomplete tracks");return f=>{for(let b of h)b(f)}}var ha=r=>document.querySelector(r);function Uh(r,e,t,n){let i=new Ai,[a,s,o]=r.bones||[1,n.length,1],l=new st,c=new tt(new Float32Array(s*6),3),h=e&&new Int16Array(e.buffer,e.byteOffset,e.byteLength/2);l.setAttribute("position",c);let u=new tr(l,new Ri({color:t,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.94})),d=new li(l,new Nt({depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`
 void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=5.;}`,fragmentShader:`
 void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.923,.804,1.-smoothstep(.28,.5,d));}`}));u.frustumCulled=d.frustumCulled=!1,d.renderOrder=2,i.add(u,d);let p=new R,f=new Ft,b=-1;return(m,g,v,_)=>{if(_&&(i.position.copy(_.position),i.quaternion.copy(_.quaternion)),n)n.forEach((x,T)=>{p.setFromMatrixPosition(x.matrixWorld),c.setXYZ(T*2,p.x,p.y,p.z),p.set(0,r.tailLengths[T],0).applyMatrix4(x.matrixWorld),c.setXYZ(T*2+1,p.x,p.y,p.z)}),c.needsUpdate=!0;else if(r.flight){for(let x=0;x<s*6;x+=3){let T=(v*s+Math.floor(x/6))*8;f.fromArray(r.sample,T),p.fromArray(h,x).multiplyScalar(o).applyQuaternion(f),c.setXYZ(x/3,p.x+r.sample[T+4],p.y+r.sample[T+5],p.z+r.sample[T+6])}c.needsUpdate=!0}else v=v%a;if(!n&&!r.flight&&v!==b){b=v;for(let x=0;x<s*6;x++)c.array[x]=h[v*6*s+x]*o+r.target[x%3];c.needsUpdate=!0}m.autoClear=!1,m.render(i,g),m.autoClear=!0}}function wp(r,e,t,n,i,a){if(!r.views)return;let s=ha("header"),o=ha("#views");if(s.hidden=!1,r.views.forEach((u,d)=>{let p=document.createElement("button");o.append(p),r.follow&&u==="Rig"&&(p.style.display="inline-block"),p.textContent=u,p.setAttribute("aria-pressed",d===0),p.onclick=()=>{for(let f of o.children)f.setAttribute("aria-pressed",f===p);e(u)}}),ha("#reset").onclick=t,!r.rig&&!r.flying)return;let l=ha("input"),c=ha("#play");ha("footer").hidden=!1,l.max=(r.rig||r.flying)[0]-1,l.value=r.frame,l.oninput=()=>{n(+l.value),h(!1)},l.onkeydown=u=>u.stopPropagation(),c.onclick=()=>h(i());function h(u){c.setAttribute("aria-label",u?"Pause":"Play"),c.innerHTML=u?'<svg viewBox="0 0 20 20"><path d="M4 3h4v14H4zm8 0h4v14h-4z"/></svg>':'<svg viewBox="0 0 20 20"><path d="M5 2l12 8-12 8z"/></svg>'}return h(a),{set:h,frame:u=>l.value=u}}function Tp(r,e,t){let n=e?" vec3 sun=":t?" vec3 pigment=":" vec4 tint=",i=e?"0.,.78":t?"id,ao":"id,baked.x";return`
 uniform float display;
 vec3 studyColor(vec3 N,vec3 V,float part,float ao){
  vec3 up=normalize(vec3(.22,-.17,.96));
  vec3 right=normalize(cross(V,up));
  vec3 sun=normalize(up+.5*V-.68*right);
  float d=max(0.,dot(N,sun));
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  vec3 light=(vec3(.32,.332,.36)+.084*N.z+d*vec3(.52,.49,.45))*(.56+.59*ao);
  vec3 pigment=vec3(.85,.836,.80);
  if(display==2.){
   vec3 inks[9]=vec3[9](vec3(.66,.79,.81),vec3(.79,.47,.37),vec3(.81,.72,.52),vec3(.37,.59,.63),vec3(.65,.55,.69),vec3(.5,.64,.49),vec3(.91,.61,.4),vec3(.51,.59,.76),vec3(.94,.82,.69));
   pigment=inks[int(mod(part*5.+2.,9.))];
  }
  vec3 result=pigment*light+vec3(.13,.14,.16)*edge+.075*pow(max(0.,dot(N,normalize(V+sun))),15.);
  return result;
 }
 `+r.replace(n,` if(display>.5&&display<2.5){gl_FragColor=vec4(studyColor(N,V,${i}),1.);return;}
 `+n)}async function Ap(r,[e,t,n]){let i=await new Qr().loadAsync(r+"atlas.webp"),a=document.createElement("canvas");a.width=a.height=e;let s=a.getContext("2d",{willReadFrequently:!0}),o=new Uint8Array(e*e*4*t);for(let c=0;c<t;c++)s.drawImage(i,c%n*e,Math.floor(c/n)*e,e,e,0,0,e,e),o.set(s.getImageData(0,0,e,e).data,c*e*e*4);let l=new Ki(o,e,e,t);return l.generateMipmaps=!0,l.minFilter=hn,l.magFilter=jt,l.anisotropy=4,l.wrapS=l.wrapT=Mn,l.needsUpdate=!0,l}function rl(r,e,t,n,i,a){let s=new hi(-i,i,i,-i,.01,5*i);s.position.set(-42.17524418,-23.52705259,12.95092949).setLength(2.5*i).add(n),s.up.set(0,0,1),s.lookAt(n),s.updateMatrixWorld();let o=a?1024:2048,l=new rn(o,o,{depthTexture:new nr(o,o,pi)});r.overrideMaterial=new Jt({side:Rt,colorWrite:!1}),e.setRenderTarget(l),e.render(r,s),e.setRenderTarget(null),r.overrideMaterial.dispose(),r.overrideMaterial=null,t.solar={value:new Le().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)},t.depth={value:l.depthTexture},t.bias={value:i/o}}var Ep=`
attribute float materialID,occlusion;
attribute vec3 lightBake;
flat varying float id;
varying vec3 P,Ns,dye;
varying vec2 st;
varying float ao;
void main(){
 id=materialID;P=position;Ns=normal;st=uv;dye=lightBake*lightBake*1.5;ao=occlusion;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Rp=`
precision highp sampler2DArray;
precision highp sampler3D;
uniform sampler2DArray atlas;
uniform sampler2D depth,lime,stone,plaster;
uniform float limeID,yard,inside,solid,flying,hero,living,extension;
uniform vec4 stoneIDs;
uniform sampler3D curve;
uniform mat4 solar;
uniform float bias;
flat varying float id;
varying vec3 P,Ns,dye;
varying vec2 st;
varying float ao;
void main(){
 if(id>65000.){if((living>.5&&inside>.01)||(inside>.5&&P.y>32.29))discard;gl_FragColor=vec4(26.,24.,25.,255.)/255.;return;}
 vec3 V=normalize(cameraPosition-P),L=normalize(vec3(-42.17524418,-23.52705259,12.95092949));
 vec3 N=dot(Ns,Ns)<.05?normalize(cross(dFdx(P),dFdy(P))):normalize(Ns);
 if(dot(V,N)<0.)N=-N;
 vec3 pigment=dye;
 if(id>.5&&solid<.5){
  bool plastered=id==limeID;
  // End walls in the town export use white vertex colour and stretched UVs.
  bool endWall=living>.5&&plastered&&abs(N.z)<.22&&dye.r>.83&&abs(dye.r-dye.b)<.036;
  vec2 limeUV=st;
  if(endWall){
   limeUV=vec2((abs(N.x)>.7?P.y:P.x)*.075,.022+.39*abs(fract(P.z*.133)-.5));
   pigment*=vec3(.827,.644,.50);
  }
  vec3 color=plastered?texture2D(plaster,vec2(limeUV.x,1.-limeUV.y)).rgb:texture(atlas,vec3(st,id-1.)).rgb;
  pigment*=pow(color,vec3(2.2));
  if(plastered||any(equal(vec4(id),stoneIDs))){
   vec3 axis=abs(N.z)>.76?vec3(1,0,0):normalize(vec3(N.y,-N.x,0.));
   vec3 across=cross(axis,N);
   vec2 uv=vec2(dot(P,axis),dot(P,across))/(plastered?.62:.56);
   vec3 grain=(plastered?texture2D(lime,uv):texture2D(stone,uv)).xyz-.5;
   N=normalize(N+1.68*(grain.x*axis+grain.y*across));
   pigment*=1.+grain.z*1.14;
  }
 }
 vec3 q=(solar*vec4(P+N*bias*1.9,1.)).xyz*.5+.5;
 vec2 texel=1./vec2(textureSize(depth,0));
 float direct=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)direct+=step(q.z-.00018,texture2D(depth,q.xy+vec2(float(x),float(y))*texel*.72).x);
 if(flying>.5||any(greaterThan(abs(q-.5),vec3(.499))))direct=1.;
 vec3 key=vec3(1.,.548,.205)*(7.25/9.)*direct*max(0.,dot(N,L));
 vec3 hemi=mix(vec3(.68,.357,.17),vec3(.77,.817,.92),N.z*.5+.5)*.685;
 vec3 ambient=(hemi+vec3(.24,.13,.07))*(.42+.84*ao);
 if(yard>.5&&id<.5&&P.x>.4&&P.x<10.5&&abs(P.y)<4.4&&P.z<4.3)ambient+=vec3(.85,.61,.36);
 if(yard>.5&&inside>.5&&P.z>.08&&P.z<15.){
  float shade=1.-clamp(dot(N,L)*direct,0.,1.);
  ambient*=mix(vec3(1.),vec3(.78,.86,1.02),shade);
  if(id==limeID)pigment*=clamp(.78+1.6*dot(pigment,vec3(.28,.58,.14)),.68,1.21);
 }
 vec3 col=pigment*(key+ambient)/3.141593;
 if(living>.5&&id==limeID){
  float hi=smoothstep(.5,1.7,dot(col,vec3(.26,.62,.12)));
  col*=1.-.35*hi;
 }
 if(yard>.5&&id<.5&&P.x>.4&&P.x<10.5&&abs(P.y)<4.4&&P.z<4.3)col+=vec3(.017,.009,.004);
 if(hero>.5){
  col+=pigment*vec3(.27,.32,.44)*(.68+.36*N.z)*(.38+.7*ao);
  col+=vec3(.006,.008,.015)*(.5+.9*ao)+vec3(.023,.029,.04)*pow(1.-clamp(dot(N,V),0.,1.),3.);
 }
 if(flying>.5){
  col=col*vec3(1.92,2.1,2.35)+vec3(.006,.007,.009)*(.75+.65*ao);
  col+=vec3(.036,.03,.024)*pow(1.-clamp(dot(V,N),0.,1.),3.);
 }
 col+=key*.009*pow(max(0.,dot(normalize(L+V),N)),24.);
 vec3 u=clamp((log2(max(col,vec3(0.))+.000030517578125)+15.)/21.,0.,1.);
 col=texture(curve,(.5+47.*u)/48.).rgb;
 col=clamp((col-.42)*1.09+.42,0.,1.);
 if(living>.5){
  float d=length(cameraPosition-P);
  float air=1.-exp(-max(d-67.,0.)*.00142);
  col=mix(col,vec3(.914,.816,.683),air*inside);
  if(extension>.5)col=mix(vec3(15.,14.,15.)/255.,col,smoothstep(0.,.89,inside));
 }
 gl_FragColor=vec4(col,1.);
}`;var Cp=`
attribute float materialID;
attribute vec3 lightBake;
flat varying float id;
varying vec3 P,baked,Ns;
varying vec2 st;
void main(){
 id=materialID;P=position;st=uv;Ns=normal;baked=lightBake;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Pp=`
uniform sampler2D dawn;
vec3 sky(vec3 dir){
 vec3 d=normalize(dir);
 vec2 st=vec2(.5+atan(d.x,d.y)/6.2831853,asin(clamp(d.z,0.,1.))*.63661977);
 return textureLod(dawn,st,0.).rgb;
}
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
}
float fb(vec2 p){return .51*noise2(p)+.31*noise2(p*2.6)+.18*noise2(p*6.8);}
`,Ip=Pp+`
precision highp sampler3D;
uniform sampler3D curve;
uniform sampler2D palette,mirror,rock,brick,spray,tuft,under,granite,relief,rough,asphalt,setts,flags;
uniform vec4 emitters[16];
uniform mat4 mirrorVP;
uniform float pass,stairs,lantern,mile,inside,living,extension;uniform vec3 weather;
flat varying float id;
varying vec3 P,baked,Ns;
varying vec2 st;
vec3 agx(vec3 x){
 vec3 u=clamp((log2(max(x,vec3(0.))+.000030517578125)+15.)/21.,0.,1.);
 return texture(curve,(.5+47.*u)/48.).rgb;
}
#ifdef RUNOFF
uniform sampler2D runoff;
uniform vec4 reflector,drip;
// Reproject the reflected sightline using the previous planar pass. The
// distance packed in A also corrects for the grade between eye and pool.
vec3 mirrored(vec3 ray,float D,float level,vec3 env){
 if(reflector.w<.001)return env;
 vec3 start=P-reflector.xyz;
 float t=clamp(13.-D*.27,2.,13.);
 vec4 clip=mirrorVP*vec4(P+t*ray,1.);
 vec2 uv=clip.xy/clip.w*.5+.5;
 float a=textureLod(mirror,uv,0.).a;
 if(a>.015&&a<.994){
  float d=a*a*152.;
  float k=dot(start,ray);
  t=clamp(sqrt(max(0.,k*k+d*d-dot(start,start)))-k,.025,120.);
  clip=mirrorVP*vec4(P+t*ray,1.);
  uv=clip.xy/clip.w*.5+.5;
 }
 vec2 edge=min(uv,1.-uv);
 float vis=smoothstep(0.,.055,min(edge.x,edge.y))*step(.05,clip.w);
 vec4 m=textureLod(mirror,uv,level);
 return mix(env,m.rgb,reflector.w*vis*(1.-smoothstep(.956,1.,m.a)));
}
#endif
#ifdef CLOSE_PROBES
// Local axes run across and up the close. Each landing has its own
// parallax volume, with a much lower ceiling in the covered passage.
vec3 landing(vec3 q,vec3 r,int i,float blur){
 const float z[7]=float[7](20.1,22.326,23.65,25.143,27.133,27.703,27.981);
 vec3 eye=vec3(0.,8.-6.*float(i),z[i]);
 vec3 extent=vec3(i<4?3.6:1.65,i<4?8.5:6.8,i<4?15.:3.84);
 vec3 d=sign(r+1.e-6)*extent-(q-eye);
 vec3 hit=d/(r+vec3(1.e-6));
 vec3 v=q-eye+r*max(.05,min(hit.x,min(hit.y,hit.z)));
 float a=.5+atan(v.x,v.y)*.159154943;
 float e=clamp(atan(v.z,length(v.xy))*.63661977,.005,.995);
 vec2 coord=vec2(a,(6.-float(i)+.015625+e*.96875)/7.);
 return textureLod(spray,coord,blur).rgb;
}
vec3 fromClose(vec3 ray,float blur){
 mat2 local=mat2(.956305,-.292372,.292372,.956305);
 vec3 q=vec3(local*(P.xy+vec2(22.48,112.)),P.z);
 vec3 r=vec3(local*ray.xy,ray.z);
 float f=clamp((8.-q.y)/6.,0.,5.999);
 int i=int(f);
 return mix(landing(q,r,i,blur),landing(q,r,i+1,blur),smoothstep(.08,.92,fract(f)));
}
#endif
const vec3 sun=vec3(.917271,-.245782,.313377);
void main(){
 float alleyMix=stairs;
 if(living>.5&&mile>.5)alleyMix=smoothstep(-137.,-134.8,P.y)*(1.-smoothstep(-14.,-11.,P.x));
 int k=int(id); if(k==65535){if(living>.5&&inside>.05)discard;gl_FragColor=vec4(26.,24.,25.,255.)/255.;return;}
 vec3 N=normalize(cross(dFdx(P),dFdy(P)));
 vec3 eye=cameraPosition-P;
 float D=length(eye);
 vec3 V=eye/D;
 bool person=k>=M_Io_Base&&k<=M_Io_Zip;
 if(person&&dot(Ns,Ns)>.02){N=normalize(Ns);if(dot(N,V)<0.)N=-N;}
 vec4 tint=texelFetch(palette,ivec2(k,0),0);
 vec3 base=tint.rgb;
 float A=baked.x,open=baked.y,lit=baked.z;
 vec3 R=reflect(-V,N);
 float glaze=pow(1.-clamp(dot(V,N),0.,1.),4.);
 vec2 uv=abs(N.z)>.64?P.xy:vec2(dot(P.xy,normalize(vec2(-N.y,N.x)+.00001)),P.z);
 float g=noise2(uv*81.)-.5,patches=fb(uv*1.3)-.5;
 float patina=.98+.25*patches+.18*g+.12*(fb(uv*8.)-.5);
 bool alley=(k>=M_AS_ash&&k<=M_AS_wetash);
 bool approach=k<=M_Approach_wine;
 if(k==M_Valley_L1_bark)base=vec3(.11,.082,.055);if(k==M_Valley_L1_silver)base=vec3(.29,.25,.2);
 bool glass=k==M_AS_glass||k==M_Approach_glass||k==M_bend_glass||k==M_Mile_glass||k==M_Valley_glass||k==M_Valley_L2_pearl;
 bool iron=k==M_AS_iron||k==M_Approach_iron||k==M_bend_iron||k==M_Valley_iron||k==M_Valley_S8_iron;
 bool lamp=k==M_AS_lamp||k==M_Approach_lamp||k==M_Approach_opal||k==M_bend_light||k==M_Approach_amber;
 bool street=k>=M_S5_surface_bed&&k<=M_S5_surface_tar;
 bool leaf=k==M_Valley_L1_spray||k==M_Valley_L1_tuft||k==M_Valley_L1_under;
#ifdef RUNOFF
 if(pass>.5&&mile<.5&&k==M_Approach_brick&&P.y>-.1&&P.z<.6)discard;
#endif
 if(pass>.5&&P.z<(mile>.5?26.5:-.45))discard;
 if(leaf){
  vec4 c=k==M_Valley_L1_spray?texture2D(spray,st):k==M_Valley_L1_under?texture2D(under,st):texture2D(tuft,st);
  if(c.a<.34||!gl_FrontFacing)discard;
  base=pow(c.rgb,vec3(2.2))*vec3(.85,.89,.88);base=mix(vec3(dot(base,vec3(.23,.66,.11))),base,.7);
 }
 if(approach&&!glass&&!iron){
  float q=texture2D(brick,uv*.56).g;
  patina*=clamp(.96+1.9*(q-.61),.41,1.49);
 }
 if(alley&&!glass&&!iron){
  float q=texture2D(rock,uv*.69).g;
  patina*=clamp(.93+4.2*(q-.56)+.20*g,.29,1.83);
 }
 if(k>=M_Mile_ash&&k<=M_Mile_wine&&!glass){patina*=.77;
 if(mile>.5)patina*=clamp(.94+2.6*(texture2D(rock,uv*.7).r-.56),.44,1.69);}
 if(iron)base*=.98;
 if(k==M_Approach_lead)base*=.98;
 if(k==M_Approach_coping)base*=vec3(1.64,1.72,1.81);
 if(k==M_Approach_sash)base*=.49;
 if(k==M_AS_sash)base*=.56;
 if(k==M_AS_dark)base*=.64;
 if(k==M_Valley_cut_GardenStone||k==M_Valley_ash_GardenStone)patina*=1.15+.68*g;
 float lambert=max(dot(N,sun),0.);
 vec3 ambient=vec3(.105,.137,.218)*(.65+.52*A+.96*open)*(.93+.24*N.z);
 vec3 direct=vec3(.55,.363,.209)*lit*lambert;
 if(alley){
  ambient=mix(vec3(.062,.063,.079),vec3(.174,.226,.342),smoothstep(.03,.60,open))*(.65+.52*A);
  if(P.y< -110.&&P.z>22.)ambient*=vec3(.79,.74,.82);
  ambient*=mix(.41,1.,smoothstep(.08,.78,N.z));
  direct*=.28;
 }
 if(person){
  ambient=vec3(.255,.281,.382)*(.30+.78*A+.28*open)*(.86+.49*N.z);
  direct*=.47;patina=.98+.13*g;
  if(k==M_Io_Shell)base*=vec3(.80,.79,.92)*(.74+.54*fb(uv*13.))*vec3(1.10,1.14,1.31);
  if(k==M_Io_Twill){
   base*=vec3(.98,.86,.74);
   ambient=vec3(.255,.268,.32)*(.31+.69*A+.24*open)*(.86+.12*N.z);
   direct*=.65;
  }
  if(k==M_Io_Complexion||k==M_Io_Skin)base*=vec3(1.23,1.04,.97);
 }
 vec3 lampLight=vec3(0.),shine=vec3(0.);
 for(int j=0;j<16;j++){
  if(emitters[j].w<0.)continue;
  vec3 delta=emitters[j].xyz-P;
  float d2=dot(delta,delta);
  if(d2>1500.)continue;
  vec3 L=normalize(delta);
  float cone=emitters[j].w>2.5?smoothstep(.65,.96,L.z):1.;
  float power=emitters[j].w>2.5?17.4:emitters[j].w>2.2?5.2:emitters[j].w>1.5?.55:.48;
  vec3 energy=vec3(1.,.55,.26)*power*cone/(.58+d2);
  lampLight+=energy*(.05+max(dot(N,L),0.));
  shine+=energy*pow(max(0.,dot(L,R)),25.);
 }
 if(leaf) {
  ambient=vec3(.169,.178,.191)*(.135+.74*open+.29*A)*(.14+1.61*fb(P.xy*2.35+P.z));direct*=.23;
 }
 vec3 radiance=base*patina*(ambient+direct+lampLight);
 radiance+=person?vec3(.010,.012,.019)*(k==M_Io_Twill?.34+.08*N.z:.55+.45*N.z):vec3(0.);radiance+=shine*(iron?.36:.028);
 if(iron)radiance+=vec3(.03,.039,.065)*smoothstep(.05,.92,R.z)*(.4+.6*open);
 if(iron&&lantern>.5)radiance+=vec3(.018,.021,.029)*(.75+.38*N.z);
 if(alley&&!glass){
   float distLamp=length(P-vec3(-21.07,-113.77,27.4));
   radiance+=base*vec3(.26,.135,.068)*max(dot(N,normalize(vec3(-21.07,-113.77,27.4)-P)),0.)*patina/(.14+distLamp*distLamp);
   
   if(k==M_AS_lead||k==M_AS_dark||k==M_AS_slate)
    radiance+=vec3(.049,.073,.141)*max(N.z,0.)*((P.x< -24.&&P.z<23.4)||P.z>27.5?.84:.033);
   if(P.x< -24.&&P.z<23.5&&P.y< -100.&&N.z<.4)radiance*=.38;
   if(P.y< -111.&&P.z>25.&&P.z<28.&&k==M_AS_iron){
    vec3 H=normalize(V+normalize(vec3(-21.07,-113.77,27.4)-P));
    radiance+=vec3(.73,.43,.204)*(pow(max(dot(H,N),0.),15.)+.004)*mix(.09,1.,smoothstep(.5,.9,-N.x));
   }
   if(P.y< -111.&&P.z>23.&&k!=M_AS_iron)radiance*=.98+.40*g+.38*(fb(uv*18.)-.5);
   if(P.y> -111.&&P.z>21.)radiance*=vec3(.86,1.12,1.56);
 
 }
 if(k==M_Approach_coping||k==M_Approach_lead||k==M_Approach_iron){
   radiance+=vec3(.006,.008,.013)*(.44+.56*open)+vec3(.137,.156,.204)*smoothstep(.06,.48,R.z)*(.36+.64*glaze);
 }
 if(alley&&k==M_AS_brass)radiance+=vec3(.21,.11,.043)*max(dot(N,normalize(vec3(-1.,-.4,.1))),0.);
 if(glass){
  float glassLight=smoothstep(-.23,.46,R.z);
  radiance=vec3(.013,.023,.043)*(.61+.81*open)+glassLight*vec3(.046,.056,.075)+lampLight*.043;
  if(alley){
    radiance=mix(radiance,vec3(.014,.011,.009),.71)+lampLight*.033;
    if(P.y> -111.&&P.z>24.)radiance+=vec3(.161,.145,.121)*smoothstep(-.1,.62,abs(N.x));
    if(P.y< -111.)radiance+=vec3(.06,.056,.05)*smoothstep(-119.,-113.,P.y)*(.82+.38*patches);
  }
 }
 if(alleyMix>.5&&glass)radiance*=.52; if(k==M_AS_lit)radiance=vec3(.56,.35,.2)*(.78+.14*patches);
 if(k==M_Approach_lit||k==M_bend_lit||k==M_Mile_warm)radiance+=vec3(.076,.046,.032);
 if(k==M_Approach_lounge)radiance+=vec3(.067,.029,.015);
 if(lamp)radiance=vec3(7.2,3.97,1.57)*mix(1.,.74,lantern)*(k==M_Approach_amber?.44:1.);
 vec3 col=agx(radiance*(approach?1.24:person?2.15:1.));
 if(k==M_Approach_lit){
  float glow=pow(max(0.,1.-length(fract(vec2(uv.x/2.92,P.z/3.8))-.5)*3.7),3.);
  col+=vec3(.36,.28,.19)*glow;
 }
 if(glass&&!alley)col=mix(col,sky(R),.054+.11*glaze);
 if(street&&pass<.5){
  float dist=dot(P.xy,vec2(.96563,.2599))+21.757;
  vec2 tile=mile>.5?(P.xy+vec2(28.,172.))/70.:(P.xy+vec2(52.,50.))/100.;vec2 p=vec2(.966*P.y-.26*P.x,dist);
  float flag=(k==M_S5_surface_flag||k==M_S5_surface_kerb)?1.:0.;
  if(k==M_S5_surface_pool||k==M_S5_surface_bed)flag=texture2D(flags,tile).r;
  if(alleyMix>.5)flag=1.;if(living>.5&&(tile.x<0.||tile.x>1.||tile.y<0.||tile.y>1.)){flag=(k==M_S5_surface_flag)?1.:0.;};float sett=1.-smoothstep(-35.,-23.,P.y);
  float paint=k==M_S5_surface_paint?1.:0.;
  vec3 paving=mix(mix(texture2D(asphalt,p/2.10).rgb,texture2D(setts,p/vec2(1.86,2.45)).rgb,sett),texture2D(granite,p/2.35).rgb,flag);
  float h=texture2D(relief,p/2.35).r;
  float r=texture2D(rough,p/2.35).r;
  float grout=(1.-smoothstep(.42,.59,h))*flag;
  float up=k==M_S5_surface_kerb?smoothstep(.50,.89,N.z):1.;
  float grain=(fb(p*.8)-.5)*.48+(fb(p*7.)-.5)*.22+.13*g;
  float film=clamp(.90-.29*flag-.17*grout+(r-.54)*.55+grain*.65,.20,1.)*up;
  vec3 stone=pow(paving,vec3(2.2))*mix(vec3(.39,.43,.54),vec3(1.56,1.5,1.52),flag);
  stone*=1.-.31*grout;stone*=.88+.12*A;
  if(k==M_S5_surface_iron)stone*=.24;
  if(k==M_S5_surface_kerb)stone*=1.19;
  vec3 roadRad=stone*(vec3(.28,.34,.49)+lampLight*1.31+direct*.37)+vec3(.005,.007,.01);
  vec3 road=agx(roadRad);
  float grazing=pow(1.-clamp(V.z,0.,1.),3.);
  vec3 ray=reflect(-V,vec3(0.,0.,1.));
#ifdef RUNOFF
  vec2 wetUV=mile>.5?(P.xy+vec2(32.,170.))/72.:tile;
  vec2 soil=texture2D(runoff,clamp(wetUV,.0004,.9996)).rg;
  float wet=soil.r*.357+.17;
  float grainRim=(noise2(P.xy*38.)-.5)*.016+.007*g;
  float horizontal=smoothstep(.62,.94,abs(N.z));
  float depth=wet+grainRim;
  float standing=smoothstep(.391,.453,depth)*horizontal;
  float edgeWater=smoothstep(.252,.452,depth);
  float exposure=mix(soil.g,.0,step(.5,max(abs(wetUV.x-.5),abs(wetUV.y-.5))));
  float damp=smoothstep(.06,.91,exposure);
  float pool=standing*damp;
  float spread=0.;
  vec2 perturb=vec2(0.);
  if(drip.w>=0.&&drip.w<.94){
   vec2 offset=P.xy-drip.xy;
   float L=length(offset),r=L-.33*drip.w-.012;
   float s=exp(-r*r*1700.)*(1.-smoothstep(.2,.91,drip.w))*smoothstep(0.,.07,drip.w);
   spread=s*(1.-abs(r)*27.);
   perturb+=.039*offset/max(L,.005)*s*sin(97.*r);
  }
  vec2 chips=vec2(noise2(P.xy*23.)-.5,noise2(P.xy*28.+2.)-.5);
  float fre=pow(1.-clamp(V.z,0.,1.),3.);
  float rough=mix(4.54+.96*flag+.47*grain,.18+.23*grain,pool);
  vec3 waterRay=normalize(ray+vec3(perturb+chips*mix(.033,.00046,pool),0.));
  vec3 waterSky=sky(waterRay)*vec3(.75,.805,.89);
  vec3 image=mirrored(waterRay,D,rough,waterSky);
  float sheen=mix(.07,.32,film)*(.53+.77*fre)*(.10+.90*damp)*horizontal;
  vec3 wash=mix(road,mix(image,vec3(.389,.437,.505),.4),sheen)+vec3(.017,.016,.018)*damp;
  vec3 ink=max(vec3(.018,.027,.042),vec3(.012,.027,.048)+(image-.157)*(.59+.42*fre));
  ink+=vec3(.114,.124,.132)*spread;
  vec3 puddle=mix(wash*(1.-.18*edgeWater),ink,pool);
  road=mix(road,puddle,1.-alleyMix);
#else
  vec3 cover=sky(ray)*vec3(.686,.749,.835);
  if(cameraPosition.z<(mile>.5?32.:4.)&&(mile<.5||cameraPosition.z>27.55)){
   vec4 clip=mirrorVP*vec4(P,1.);
   vec2 j=clip.xy/clip.w*.5+.5;
   j+=vec2(1.,2.2)*vec2(noise2(P.xy*4.)-.5,noise2(P.xy*9.)-.5)*(.002+.004*flag);
   vec4 m=textureLod(mirror,j,4.04+1.55*flag+grain);
   cover=m.rgb+(1.-m.a)*cover;
  }
  cover=mix(cover,vec3(.348,.393,.46),.41);
  float fresnel=film*(.17+.51*grazing);
  road=mix(road,cover,fresnel);
#endif
  vec3 streak=vec3(0.);
  for(int i=0;i<16;i++){
   vec3 L=emitters[i].xyz-P;
   float d=length(L);
   bool farLamp=emitters[i].w>3.5;
   if((d>42.&&!farLamp)||L.z<0.)continue;
   L/=d;
   float error=length(normalize(L.xy)-normalize(ray.xy));
#ifdef RUNOFF
   float w=(farLamp?.011:(.017+.014*flag))*(1.-.41*pool);
   float e=abs(ray.z-L.z);
   float hot=exp(-.5*error*error/(w*w)-e*e*mix(32.,225.,pool));
   float halo=exp(-22.*error-2.87*e);
   float line=exp(-52.*error-3.6*e);
   float power=farLamp?.68:emitters[i].w>2.5?1.:emitters[i].w>2.2?.64:.81;
   if(mile>.5){
    if(emitters[i].w<0.)power=.29*(1.-alleyMix)*(1.-smoothstep(7.,21.,d));
    else power*=max(alleyMix,1.-smoothstep(5.,12.,d));
   }
   float f=.69+.31*film+.21*grain+.16*g;
   streak+=(vec3(.87,.61,.32)*(.49*hot+.21*line)+vec3(.83,.426,.196)*.29*halo)*power*f*(1.-smoothstep(.42,.93,V.z))*mix(.91,.63,flag)*(farLamp?1.:1.-smoothstep(14.,44.,d));
#else
   float elevation=abs(asin(L.z)-asin(clamp(ray.z,0.,1.)));
   float width=farLamp?.010:.017+.019*flag+.009*(1.-film);
   float lobe=exp(-.5*pow(error/width,2.)-1.12*pow(elevation/(farLamp?.072:.057+.197*flag),2.));
   float tail=exp(-error*24.-elevation*3.6);
   float k=farLamp?.82:emitters[i].w>2.5?1.01:.83+.26*flag;
   streak+=vec3(.66,.442,.25)*k*(.86*lobe+.19*tail)*film*(farLamp?1.:(1.-smoothstep(13.,33.,d)));
#endif
  }
  if(alleyMix>.0){
    vec3 wetRoad=road*(.65+.35*A)*texture2D(flags,tile).g;
    vec3 localStone=pow(texture2D(granite,uv/2.35).rgb,vec3(2.2));
    road=agx(localStone*(ambient*.25+lampLight*1.3+.012)*(.28+.72*max(N.z,0.))+vec3(.006,.008,.013)*film*max(N.z,0.)*(.42+.65*grazing));
    if(k==M_S5_surface_nose)road*=1.18;road=mix(wetRoad,road,alleyMix);
#ifdef CLOSE_PROBES
    vec3 probe=fromClose(waterRay,mix(4.26,.26,pool));
    vec3 reflected=mix(road,probe, (.065+.21*damp+.24*fre*damp)*horizontal);
    reflected=mix(reflected,max(vec3(.04,.048,.062),(probe-.118)*(.6+.42*fre)+.047)+spread*.09,pool);
    road=mix(road,reflected,alleyMix);
#endif
   }else road*=(.65+.35*A)*(living>.5&&mile<.5&&P.y>50.?1.:texture2D(flags,tile).g);
#ifdef RUNOFF
  road+=smoothstep(.13,.87,up)*streak*mix(.15+.21*alleyMix,1.,damp)*horizontal;
#else
  road+=smoothstep(.1,.9,up)*streak*vec3(1.,1.11,1.27);
#endif
#ifdef RUNOFF
  float pavement=1.-.86*pool;
  road+=vec3(.055,.047,.049)*pavement*(1.-alleyMix)*flag*(.36+.64*up);
  road+=vec3(.152,.084,.033)*exp(-.145*dot(P.xy-vec2(-35.615,6.72),P.xy-vec2(-35.615,6.72)));
#else
  road+=vec3(.055,.047,.049)*(1.-alleyMix)*flag*(.36+.64*up);
  road+=vec3(.152,.084,.033)*exp(-.145*dot(P.xy-vec2(-36.51,6.72),P.xy-vec2(-36.51,6.72)));
#endif
  road+=vec3(.115,.058,.026)*exp(-.146*dot(P.xy-vec2(-14.85,6.72),P.xy-vec2(-14.85,6.72)));
#ifdef RUNOFF
  road+=vec3(.063,.077,.092)*film*pow(grazing,.43)*pavement*mix(.17,1.,damp);
#else
  road+=vec3(.063,.077,.092)*film*pow(grazing,.43);
#endif
  road+=vec3(.096,.05,.022)*exp(-.16*dot(P.xy-vec2(-41.47,26.97),P.xy-vec2(-41.47,26.97)));
  float foot=100.;
  road*=weather.z;
  col=mix(road,vec3(.61,.64,.69)*(.98+grain),paint*.84);
  col*=.68+.32*up;
 }
#ifdef RUNOFF
 if((k==M_Valley_cut_GardenStone||k==M_Approach_coping||k==M_Approach_iron||k==M_AS_wetash)&&N.z>.3)
   col=mix(col,sky(R)*.69,(.08+glaze*.28)*smoothstep(.35,1.,N.z));
#endif
 if(!street&&!leaf&&!alley&&!lamp&&!person){
  if(iron&&P.y>6.)col*=.76+.26*fb(uv*22.);
  if(k==M_Approach_cool&&P.y>6.)col*=.9+.47*g;
  if(k==M_Approach_lead&&P.y>6.)col*=.88+.23*max(N.z,0.);
  if(P.y<0.&&P.z<6.)col*=.86;
  col=mix(col,vec3(.413,.409,.44),.078);
  if(P.y>51.)col+=vec3(.106,.084,.073);
  if(P.y>0.&&P.x> -19.&&P.z<4.)col+=vec3(.206,.098,.046)*exp(-.145*dot(P.xy-vec2(-14.85,6.72),P.xy-vec2(-14.85,6.72)));
  if(P.y<0.&&P.z>4.)col+=vec3(.025,.026,.034)*smoothstep(.08,.82,dot(N,vec3(-.26,.96,.08)));
 }
 if(leaf){
  float foliagePatch=fb(P.xy*1.4+P.z*.78);
  col=(col-.19)*1.28+.19+vec3(.041,.056,.005)*(foliagePatch-.28)*2.;
 }
 if(!person&&!lamp){
  float rim=pow(1.-clamp(dot(N,V),0.,1.),2.3)*(.47+.53*max(N.z,0.));
  vec3 fill=vec3(.058,.039,.023)*(.55+.45*max(0.,dot(N,normalize(vec3(-.4,.8,.45)))));
  vec3 edge=vec3(.132,.181,.245)*rim;
  float l=dot(col,vec3(.23,.67,.1));
  col+=((1.-smoothstep(.38,.88,l))*(col*.28+fill)+edge)*(.34+.66*A)*(street?.63:1.);
  if(alleyMix>.5&&!street)col+=vec3(.024,.022,.023)*A;
  if(living>.5&&mile>.5)col+=alleyMix*vec3(.036,.034,.036)*(.44+.56*A);
 }
 float mist=1.-exp(-max(D-5.,0.)*.00024);
 col=mix(col,vec3(.638,.654,.713),mist);
 if(living>.5){
    if(k==M_Valley_L1_turf||k==M_Valley_L1_earth)col*=vec3(.4,.47,.36);
    if(k==M_Valley_shadow||k==M_Valley_S8_shadow)col=max(col,vec3(.245,.265,.29));
    col*=1.-.052*(weather.y-.5);
    float haze=smoothstep(16.,110.,D)*mix(.53,1.,smoothstep(71.,107.,D));
    col=mix(col,vec3(.535,.575,.65),haze*inside*.74);
    if(extension>.5)col=mix(vec3(15.,14.,15.)/255.,col,smoothstep(0.,.85,inside));
    float alpha=1.-inside*smoothstep(73.,115.,D);
#ifdef RUNOFF
    if(pass>.5){gl_FragColor=vec4(col,clamp(sqrt(D/152.),.006,1.));return;}
#else
    if(pass>.5)alpha=1.;
#endif
    gl_FragColor=vec4(col*alpha,alpha);return;
   }
 gl_FragColor=vec4(col,1.);
}`,Lp="varying vec2 pix;void main(){pix=uv;gl_Position=vec4(position.xy,0.,1.);}",qv=Pp+`
varying vec2 pix;
uniform mat4 unproject,world;
uniform vec2 pixel;
uniform sampler2D beauty,depth;
vec3 local(vec2 q,float z){
 vec4 a=unproject*vec4(q*2.-1.,2.*z-1.,1.);return a.xyz/a.w;
}
void main(){
 vec2 q=pix;float z=texture2D(depth,q).r;
 vec3 p=local(q,z);vec4 b=texture2D(beauty,q);
 vec3 background=mix(sky(mat3(world)*p),vec3(.826,.849,.898),.24);
 vec3 col=b.rgb+(1.-b.a)*background;
 float ao=0.,bloom=0.;
 for(int i=0;i<16;i++){
  float t=float(i),a=t*2.4;
  vec2 w=q+vec2(cos(a),sin(a))*pixel*(2.+t*1.4);
  float dz=local(w,texture2D(depth,w).r).z-p.z;
  ao+=smoothstep(.02,.13,dz)*(1.-smoothstep(.24,1.5,dz));
  vec3 c=texture2D(beauty,w).rgb;
  bloom+=smoothstep(.78,.954,c.r)*smoothstep(.69,.84,c.g);
 }
 if(z<1.)col*=1.-.018*ao;
 col+=vec3(.012,.0073,.0038)*bloom;
 gl_FragColor=vec4(col,1.);
}`;var Fh={M_Approach_amber:0,M_Approach_ash:1,M_Approach_ashlight:2,M_Approach_basecourse:3,M_Approach_black:4,M_Approach_blue:5,M_Approach_brass:6,M_Approach_brick:7,M_Approach_bronze:8,M_Approach_cool:9,M_Approach_coping:10,M_Approach_curtain:11,M_Approach_cut:12,M_Approach_enamel:13,M_Approach_flag:14,M_Approach_gilt:15,M_Approach_glass:16,M_Approach_gold:17,M_Approach_ink:18,M_Approach_iron:19,M_Approach_joint:20,M_Approach_lamp:21,M_Approach_lead:22,M_Approach_leaf:23,M_Approach_linen:24,M_Approach_lining:25,M_Approach_lit:26,M_Approach_lounge:27,M_Approach_moss:28,M_Approach_net:29,M_Approach_oak:30,M_Approach_opal:31,M_Approach_paper:32,M_Approach_parchment:33,M_Approach_plaster:34,M_Approach_poster:35,M_Approach_sash:36,M_Approach_screen:37,M_Approach_script:38,M_Approach_shade:39,M_Approach_slate:40,M_Approach_soffit:41,M_Approach_soot:42,M_Approach_tar:43,M_Approach_teal:44,M_Approach_travertine:45,M_Approach_trim:46,M_Approach_velvet:47,M_Approach_walnut:48,M_Approach_wine:49,M_AS_ash:50,M_AS_blue:51,M_AS_brass:52,M_AS_buff:53,M_AS_clay:54,M_AS_dark:55,M_AS_film:56,M_AS_glass:57,M_AS_gold:58,M_AS_harl:59,M_AS_iron:60,M_AS_lamp:61,M_AS_lead:62,M_AS_lit:63,M_AS_mortar:64,M_AS_oak:65,M_AS_peat:66,M_AS_sand:67,M_AS_sash:68,M_AS_slate:69,M_AS_wetash:70,M_bend_ash:71,M_bend_ashwood:72,M_bend_beds:73,M_bend_board:74,M_bend_brass:75,M_bend_buff:76,M_bend_clay:77,M_bend_coping:78,M_bend_copper:79,M_bend_cut:80,M_bend_flag:81,M_bend_glass:82,M_bend_gold:83,M_bend_interior:84,M_bend_iron:85,M_bend_leaf:86,M_bend_light:87,M_bend_linen:88,M_bend_lit:89,M_bend_milk:90,M_bend_mortar:91,M_bend_moss:92,M_bend_oak:93,M_bend_rubber:94,M_bend_rubble:95,M_bend_sash:96,M_bend_shade:97,M_bend_slate:98,M_bend_smoke:99,M_bend_steel:100,M_bend_umber:101,M_bend_warm:102,M_bend_wet:103,M_bend_wine:104,M_Gull_vane:105,M_Io_Base:106,M_Io_Binding:107,M_Io_Brass:108,M_Io_Bumper:109,M_Io_Complexion:110,M_Io_Curl:111,M_Io_Cuticle:112,M_Io_Dew:113,M_Io_Freckle:114,M_Io_Glass:115,M_Io_Glint:116,M_Io_Graphite:117,M_Io_Hair:118,M_Io_Horizon:119,M_Io_Iris:120,M_Io_Knit:121,M_Io_Leather:122,M_Io_Light:123,M_Io_Nail:124,M_Io_Needle:125,M_Io_Rib:126,M_Io_Rubber:127,M_Io_Seam:128,M_Io_Shell:129,M_Io_Skin:130,M_Io_Sky:131,M_Io_Stitch:132,M_Io_Stone:133,M_Io_Street:134,M_Io_Twill:135,M_Io_White:136,M_Io_Wool:137,M_Io_Zip:138,M_Mile_ash:139,M_Mile_bottle0:140,M_Mile_bottle1:141,M_Mile_bottle2:142,M_Mile_bronze:143,M_Mile_buff:144,M_Mile_clay:145,M_Mile_cream:146,M_Mile_dress:147,M_Mile_flag:148,M_Mile_gilt:149,M_Mile_glass:150,M_Mile_green:151,M_Mile_iron:152,M_Mile_lead:153,M_Mile_rustic:154,M_Mile_seal0:155,M_Mile_seal1:156,M_Mile_seal2:157,M_Mile_shopglass:158,M_Mile_slate:159,M_Mile_soot:160,M_Mile_stained:161,M_Mile_walnut:162,M_Mile_warm:163,M_Mile_wine:164,M_PF_Bert_Coat:165,M_PF_Bert_Denim:166,M_PF_Bert_Edge:167,M_PF_Bert_Hair:168,M_PF_Bert_Lock:169,M_PF_Bert_Metal:170,M_PF_Kit_Bag:171,M_PF_Kit_Cheek:172,M_PF_Kit_Coat:173,M_PF_Kit_Denim:174,M_PF_Kit_Edge:175,M_PF_Kit_Hair:176,M_PF_Kit_Knit:177,M_PF_Kit_Leather:178,M_PF_Kit_Lip:179,M_PF_Kit_Lock:180,M_PF_Kit_Metal:181,M_PF_Kit_Rubber:182,M_PF_Kit_Skin:183,M_PF_Kit_Tape:184,M_PF_Kit_White:185,M_PM_Rafi_boot:186,M_PM_Rafi_brow:187,M_PM_Rafi_foam:188,M_PM_Rafi_fold:189,M_PM_Rafi_glove:190,M_PM_Rafi_hair:191,M_PM_Rafi_kraft:192,M_PM_Rafi_lace:193,M_PM_Rafi_metal:194,M_PM_Rafi_pants:195,M_PM_Rafi_rubber:196,M_PM_Rafi_shell:197,M_PM_Rafi_thread:198,M_PM_Rafi_trim:199,M_S5_surface_bed:200,M_S5_surface_flag:201,M_S5_surface_iron:202,M_S5_surface_kerb:203,M_S5_surface_nose:204,M_S5_surface_paint:205,M_S5_surface_pool:206,M_S5_surface_sett:207,M_S5_surface_tar:208,M_Valley_amber:209,M_Valley_ash:210,M_Valley_ash_GardenStone:211,M_Valley_bark:212,M_Valley_clay:213,M_Valley_cut:214,M_Valley_cut_GardenStone:215,M_Valley_film:216,M_Valley_gilt:217,M_Valley_glass:218,M_Valley_iron:219,M_Valley_L1_ashlar:220,M_Valley_L1_bark:221,M_Valley_L1_cement:222,M_Valley_L1_earth:223,M_Valley_L1_facing:224,M_Valley_L1_oak:225,M_Valley_L1_silver:226,M_Valley_L1_spray:227,M_Valley_L1_stone:228,M_Valley_L1_tuft:229,M_Valley_L1_turf:230,M_Valley_L1_under:231,M_Valley_L2_harled:232,M_Valley_L2_pearl:233,M_Valley_L2_smoke:234,M_Valley_marble:235,M_Valley_mist:236,M_Valley_ochre:237,M_Valley_paint:238,M_Valley_pine:239,M_Valley_S8_ash:240,M_Valley_S8_iron:241,M_Valley_S8_marble:242,M_Valley_S8_shadow:243,M_Valley_S8_soot:244,M_Valley_shadow:245,M_Valley_shadow_GardenStone:246,M_Valley_slate:247,M_Valley_soot:248,M_Valley_soot_GardenStone:249,M_Valley_tar:250,M_WX_Bar_cast:251,M_WX_Bar_edge:252,M_WX_Bar_film:253,M_WX_Bar_stone:254,M_WX_Cap_cast:255,M_WX_Cap_edge:256,M_WX_Cap_film:257,M_WX_Cap_stone:258},Oh=[[.93,.32,.018],[.26,.213,.163],[.257,.214,.162],[.093,.086,.073],[.009,.012,.016],[.013,.037,.078],[.56,.297,.081],[.29,.103,.055],[.124,.078,.03],[.192,.167,.128],[.098,.105,.107],[.057,.038,.027],[.367,.319,.232],[.018,.028,.025],[.262,.257,.237],[.55,.306,.094],[.016,.029,.032],[.64,.374,.108],[.006,.009,.008],[.035,.044,.052],[.072,.06,.047],[.97,.519,.16],[.18,.2,.215],[.281,.155,.034],[.22,.175,.109],[.026,.025,.022],[.02,.026,.025],[.23,.156,.084],[.116,.142,.058],[.225,.171,.118],[.07,.038,.018],[.75,.554,.291],[.562,.487,.37],[.62,.535,.411],[.089,.073,.053],[.025,.18,.246],[.39,.357,.285],[.016,.05,.067],[.013,.009,.006],[.69,.482,.193],[.065,.081,.106],[.09,.071,.045],[.122,.101,.077],[.072,.076,.079],[.021,.26,.31],[.381,.329,.251],[.03,.035,.034],[.075,.026,.016],[.084,.041,.018],[.15,.012,.028],[.293216,.2468,.190463],[.082414,.130352,.151058],[.464741,.25084,.080219],[.45908,.373615,.259027],[.242796,.091518,.051122],[.139022,.113921,.089194],[.180144,.160444,.130352],[.013473,.028991,.049433],[.789314,.598942,.288816],[.358654,.334458,.293216],[.027755,.024223,.018913],[1,.666117,.348865],[.080219,.084642,.086901],[.56681,.284452,.082414],[.183549,.154152,.111299],[.21952,.078057,.025371],[.227137,.193972,.147998],[.358654,.311181,.242796],[.579547,.541798,.436813],[.078057,.096266,.124741],[.208183,.175228,.135229],[.184,.153,.121],[.16,.079,.035],[.165,.141,.115],[.029,.045,.04],[.523443,.311181,.091518],[.32,.273,.215],[.297653,.091518,.046149],[.142,.13,.11],[.334,.143,.055],[.25,.221,.188],[.122,.121,.118],[.022,.036,.05],[.812241,.612066,.288816],[.086,.054,.034],[.016068,.027755,.038473],[.047,.078,.024],[1,.666117,.348865],[.42,.346,.236],[.71,.44,.15],[.67,.592,.47],[.065,.057,.049],[.089,.09,.056],[.03423,.016988,.012664],[.012,.013,.015],[.126,.111,.094],[.579547,.511398,.373615],[.19,.207,.178],[.068,.076,.085],[.022,.036,.05],[.213,.227,.238],[.144,.119,.09],[.022,.036,.05],[.121,.109,.092],[.085,.014,.01],[.859174,.875138,.891262],[.127438,.124772,.162029],[.181164,.06301,.021219],[.158961,.138432,.124772],[.009721,.009721,.01096],[.396755,.198069,.116971],[.064803,.035601,.025187],[.226966,.074214,.051269],[.597202,.590619,.701102],[.223228,.08022,.03434],[.006049,.008568,.015209],[.439657,.401978,.361307],[.102242,.099899,.102242],[.0185,.012983,.01096],[.921582,.545724,.327778],[.066626,.026241,.012286],[.01096,.0185,.046665],[.057805,.051269,.052861],[1,.508881,.198069],[.47932,.219526,.147027],[.456411,.191202,.066626],[.015996,.029557,.074214],[.008023,.008023,.009721],[.097587,.028426,.013702],[.313989,.093059,.038204],[.396755,.198069,.116971],[.462077,.539479,.630757],[.064803,.059511,.056128],[.205079,.141263,.104616],[.061246,.061246,.088656],[.022174,.022174,.030713],[.371238,.318547,.278894],[.051269,.052861,.064803],[.020289,.017642,.017642],[.309009,.256955,.194599],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.092257,.13572,.114046],[.45897,.382701,.263389],[.314901,.116323,.060276],[.470032,.430327,.347501],[.483279,.404282,.301709],[.236084,.217375,.185486],[.4964,.280346,.075359],[.032635,.045425,.059912],[.012053,.034091,.028456],[.03278,.032925,.034556],[.105494,.117872,.137719],[.21831,.180124,.132383],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.043608,.07936,.127703],[.065216,.081213,.104434],[.138044,.11557,.093971],[.030265,.034635,.056792],[.075421,.022194,.015177],[.337498,.17395,.072574],[.080095,.011496,.014258],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.064803,.039546,.039546],[.038204,.025187,.022174],[.036889,.027321,.024158],[.376262,.205079,.104616],[.022174,.021219,.030713],[.015209,.011612,.015996],[.552011,.361307,.212231],[.031896,.022174,.023153],[.191202,.181164,.194618],[.06301,.05448,.038204],[.020289,.016807,.022174],[.084376,.030713,.057805],[.215861,.191202,.135633],[.033105,.0185,.033105],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.701169,.315763,.058187],[.284452,.2468,.201096],[.284452,.2468,.201096],[.098689,.061907,.038473],[.523443,.425905,.288816],[.511398,.404541,.263175],[.511398,.404541,.263175],[.082414,.144972,.20471],[.65237,.368591,.101145],[.084642,.139022,.186989],[.016988,.03423,.038473],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.084642,.139022,.186989],[.084642,.139022,.186989],[.781751,.74453,.625345],[.119264,.139022,.180144],[.420508,.136099,.019918],[.052842,.009021,.011126],[.005522,.032876,.022013],[.284452,.2468,.201096],[.016988,.03423,.038473],[.781751,.74453,.625345],[.037029,.032876,.031551],[.056374,.042987,.031551],[.037029,.032876,.031551],[.037029,.032876,.031551],[.078057,.096266,.124741],[.056374,.042987,.031551],[.056374,.042987,.031551],[.03423,.041452,.047776],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8]];var br=r=>document.querySelector(r),wt=br("canvas"),Bh=br("img"),pa=br("#progress"),kt=R,ua=r=>new kt(...r),Xt=Math.PI/180,Ui=(r,e,t)=>Math.max(e,Math.min(t,r)),da=matchMedia("(prefers-reduced-motion: reduce)"),Fi=matchMedia("(any-pointer: coarse)"),fa=window.piece+"/",ds=async r=>{let e=await fetch(r);if(!e.ok)throw Error("Model unavailable");return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},Dp=async r=>{let e=await new sr().loadAsync(fa+r+".webp");return e.wrapS=e.wrapT=Mn,e.anisotropy=4,e};async function dg(){let r=await window.dataRequest,e=!!r.walk,t=r.world!=="Edinburgh";t&&document.body.style.setProperty("--accent","#ff8a55");let n={},i=!!r.living;i&&document.body.classList.add("live"),pa.style.transform="scaleX(.16)";let[a,s,o,l]=await Promise.all([ds(fa+"model.bin"),ds("curve.bin"),Dp("shadow"),r.bones?ds(fa+"skeleton.bin"):null,r.atlas?Ap(fa,r.atlas).then(J=>n.atlas=J):null,mi.ready,Promise.all((r.maps||[]).map(async J=>n[J]=await Dp(J)))]);o.wrapS=o.wrapT=mn,n.close&&(n.spray=n.close,n.close.wrapT=mn),n.panorama&&(n.panorama.wrapT=mn),n.dawn&&(n.dawn.wrapT=mn),pa.style.transform="scaleX(.78)";let c=i?ds(fa+"motion.bin"):null,h=r.outer?ds(fa+"outer.bin"):null,u=new $o({canvas:wt,alpha:!1,powerPreference:"high-performance"});u.setClearColor(0,0);let d=new Ai,p=new Bt,f=p.clone();p.up.set(0,0,1);let b=new rn(1,1,{samples:i&&Fi.matches?0:4}),m=new rn(640,360,{generateMipmaps:!0,minFilter:hn}),g=[...r.lights||[],...r.shopReflections||[]].map(J=>new ot(...J)),v=Array.from({length:16},()=>new ot(1e4,1e4,1e4,0)),_={drip:new ot(0,0,0,-1),reflector:new ot,extension:0,living:+i,weather:new kt(0,0,1),blend:0,display:0,hero:t&&r.bones&&!r.rig?1:0,flying:r.flight?1:0,solid:r.solid?1:0,plaster:null,lime:null,stone:null,limeID:r.lime||-1,stoneIDs:new ot(...r.stoneIds||[-1,-1,-1,-1]),yard:r.straw?1:0,mile:r.mile?1:0,lantern:r.lantern?1:0,north:null,panorama:null,warm:t?1:0,stairs:r.stairs?1:0,dawn:null,...n,emitters:v,pass:0,mirrorVP:new Le,mirror:null,beauty:b.texture,shadow:o,foot:new kt(...r.shadow),floorZ:r.floor,world:p.matrixWorld,unproject:p.projectionMatrixInverse,pixel:new fe,inside:0};if(s){let J=new Uint8Array(442368);for(let De=0;De<48**3;De++)J.set(s.subarray(3*De,3*De+3),4*De),J[4*De+3]=255;let ue=new zr(J,48,48,48);ue.minFilter=ue.magFilter=jt,ue.needsUpdate=!0,_.curve=ue;let me=new Qi(new Float32Array(Oh.flatMap(De=>[...De,1])),Oh.length,1,dn,un);me.needsUpdate=!0,_.palette=me}let x=Object.fromEntries(Object.entries(_).map(([J,ue])=>[J,{value:ue}])),T=()=>{},E=n.runoff?pp(r,p,u,d,m,f,x,Fi,da):null,C=new Nt({uniforms:x,defines:E?{...Fh,RUNOFF:1,...n.close?{CLOSE_PROBES:1}:{}}:Fh,vertexShader:r.flight?yp:r.rig?us:t?Ep:Cp,fragmentShader:Tp(t?Rp:r.rig?il:Ip,!!r.rig&&!t,t),side:Rt}),U=i?new Nt({defines:C.defines,vertexShader:C.vertexShader,fragmentShader:C.fragmentShader,side:Rt}):null,I=!!(r.rig||r.flying),F=r.trajectory&&new Int16Array(Uint8Array.from(atob(r.trajectory),J=>J.charCodeAt(0)).buffer);F&&(x.localEye={value:new kt},C.vertexShader=C.vertexShader.replace("projectionMatrix*viewMatrix","projectionMatrix*modelViewMatrix"),C.fragmentShader=`uniform vec3 localEye;
`+C.fragmentShader.replaceAll("cameraPosition","localEye")),x.freeGround={value:0};let H=new Ai,z=new _t(new Ii(2,2),new Nt({vertexShader:Lp,uniforms:x,depthTest:!1,depthWrite:!1,fragmentShader:`
 varying vec2 pix;
 uniform vec2 pixel;
 uniform sampler2D beauty,shadow,panorama,north,dawn;
 uniform float warm,stairs,display,mile,living,blend;uniform vec3 weather;
 uniform mat4 world,unproject;
 uniform vec3 foot;
 uniform float floorZ,inside,lantern,freeGround;
 void main(){
  vec4 b=texture2D(beauty,pix);
  vec3 ray=mat3(world)*(unproject*vec4(pix*2.-1.,1.,1.)).xyz;
  float t=(floorZ-world[3].z)/ray.z;
  vec2 uv=(world[3].xy+t*ray.xy-foot.xy)/foot.z;
  float shade=t>0.?texture2D(shadow,vec2(uv.x,1.-uv.y)).r*(1.-inside):0.;
  vec3 bg=vec3(15.,14.,15.)/255.*(1.-.87*shade);
  if(freeGround>0.&&t>0.&&world[3].z>floorZ){
   vec2 ground=world[3].xy+t*ray.xy;
   float pool=exp(-length(ground-vec2(5.,0.))*freeGround);
   bg+=vec3(.137,.116,.099)*pool*(1.-.95*shade)*smoothstep(.0,.09,-normalize(ray).z);
  }
  if(inside>.001){
   vec3 n=normalize(ray);
   vec2 pano=vec2(.5+atan(n.x,n.y)/6.283185307,.5+asin(clamp(n.z,-1.,1.))/3.14159265);
   vec3 horizon=textureLod(panorama,pano,0.).rgb;
   if(mile>.5&&living<.5){
    float end=smoothstep(-.2,.2,dot(n.xy,vec2(-.987,-.16)));
    horizon=mix(horizon,textureLod(north,pano,0.).rgb,end);
   }
   if(stairs>.5){
    float end=smoothstep(-.18,.18,dot(n.xy,vec2(-.29237,.95630)));
    horizon=mix(horizon,textureLod(north,pano,0.).rgb,end);
    horizon=mix(horizon,textureLod(dawn,vec2(pano.x,max(0.,2.*pano.y-1.)),0.).rgb,smoothstep(.2,.47,n.z));
   }
   if(living>.5&&warm<.5){
    float lift=clamp((world[3].z-(mile>.5?28.:2.))/32.,0.,1.);
    // Reproject the far skyline at the height of this eye.
    float lat=pano.y;
    float shift=lift*.038*(1.-smoothstep(.16,.46,abs(n.z)));
    horizon=textureLod(panorama,vec2(pano.x,lat+shift),0.).rgb;
    horizon=max(horizon,vec3(.305,.346,.406));
    float h=clamp(2.*lat-1.,.001,.999);
    // Use the unbroken upper cloud field of the source dome.
    float t=weather.x;
    vec2 p=vec2(pano.x,.354+.646*h);
    float travel=.035*smoothstep(.05,.4,n.z)*(1.-smoothstep(.82,1.,n.z));
    vec3 sky=mix(textureLod(dawn,p-vec2(travel*t,0.),1.15).rgb,textureLod(dawn,p+vec2(travel*(1.-t),0.),1.15).rgb,t*t*(3.-2.*t));
    sky=mix(sky,textureLod(dawn,vec2(pano.x,h),1.).rgb,1.-smoothstep(.11,.177,h));
    sky*=1.01-.068*(weather.y-.48);
    vec3 air=vec3(.545,.585,.66);
    horizon=mix(horizon,sky,smoothstep(.165,.26,n.z+shift*2.5));
    horizon=mix(horizon,air,.34);
    horizon=mix(mix(vec3(.36,.395,.44),air,smoothstep(-.56,-.09,n.z)),horizon,smoothstep(-.09,.045,n.z+shift*3.));
   }
   if(living>.5&&warm>.5){
    vec2 st=vec2(.5+atan(-n.y,n.x)/6.283185307,pano.y);
    vec3 sky=textureLod(panorama,st,.5).rgb;
    float h=clamp(1.-2.65*abs(n.z),0.,1.);
    sky*=mix(vec3(.97,.93,.92),vec3(1.1,.88,.67),h);
    horizon=mix(vec3(.914,.816,.683),sky,smoothstep(-.015,.07,n.z));
   }
   float fog=.055+.18*exp(-abs(n.z)*3.);
   if(living>.5&&warm<.5)fog=.065;bg=mix(bg,mix(horizon,mix(vec3(.63,.66,.72),vec3(.88,.79,.63),warm),fog),inside);
  }
  ${r.follow?"b.rgb=pow(max(b.rgb*vec3(1.25,1.4,1.65),vec3(0.)),vec3(.4545));":""}
  vec3 col=b.rgb+(1.-b.a)*bg;
  if(display>2.5)col=mix(bg,col,.38);
  if(display>.5){gl_FragColor=vec4(col,1.);return;}
  float bloom=0.;
  for(int i=0;i<12;i++){
   float j=float(i)+.5;
   vec2 offset=vec2(cos(2.4*j),sin(2.4*j))*pixel*(1.+j*j*.12);
   vec3 c=texture2D(beauty,pix+offset).rgb;
   bloom+=smoothstep(.78,.95,c.r)*smoothstep(.59,.84,c.g)*smoothstep(.018,.113,c.r-c.b);
  }
  col+=vec3(.021,.012,.005)*bloom;
  if(lantern>.5){
   for(int i=0;i<32;i++){
    float j=float(i);
    vec3 light=texture2D(beauty,pix+vec2(cos(j*2.4),sin(j*2.4))*pixel.y*vec2(pixel.x/pixel.y,1.)*(2.+j*1.85)).rgb;
    col+=vec3(.008,.005,.002)*smoothstep(.73,.95,light.r)*(1.-b.r);
   }
  }
  gl_FragColor=vec4(col,1.);
 }`}));z.frustumCulled=!1,H.add(z);let W=r.frame||0,G=!da.matches,ee=r.bones?Uh(r,l,t?16747093:16761471):null,q=0,he=a;function ae(J){let ue=q;return q+=J,he.subarray(ue,q)}function oe(J,ue){for(let me of J){let De=new st,Pe=me.n,$e=new Uint8Array(Pe*me.s),vt=new Uint32Array(me.t);mi.decodeVertexBuffer($e,Pe,me.s,ae(me.b)),mi.decodeIndexBuffer(new Uint8Array(vt.buffer),me.t,4,ae(me.i));let A=new Uint16Array($e.buffer),j=new Float32Array(3*Pe),Z=new Uint16Array(Pe),re=new Uint8Array(3*Pe),Y=new Int8Array(3*Pe);for(let _e=0;_e<Pe;_e++){let ve=_e*me.s;Z[_e]=A[ve/2+3];for(let ye=0;ye<3;ye++)j[3*_e+ye]=me.lo[ye]+A[ve/2+ye]*me.span[ye]/65535,re[3*_e+ye]=$e[ve+8+ye],me.s>=16&&(Y[3*_e+ye]=$e[ve+12+ye])}for(let[_e,ve,ye,Be]of[["position",j,3,!1],["materialID",Z,1,!1],["lightBake",re,3,!0],["normal",Y,3,!0]])De.setAttribute(_e,new tt(ve,ye,Be));if(me.uv){let _e=new Uint16Array(Pe*2),ve=new Float32Array(Pe*2),ye=new Uint8Array(Pe);mi.decodeVertexBuffer(new Uint8Array(_e.buffer),Pe,4,ae(me.uv));for(let Be=0;Be<Pe;Be++){ye[Be]=$e[Be*me.s+11];for(let Oe=0;Oe<2;Oe++)ve[2*Be+Oe]=me.base[Oe]+_e[2*Be+Oe]*me.range[Oe]/65535}De.setAttribute("uv",new tt(ve,2)),De.setAttribute("occlusion",new tt(ye,1,!0))}if(t&&!me.uv&&De.setAttribute("occlusion",new tt(Uint8Array.from({length:Pe},(_e,ve)=>$e[ve*me.s+11]),1,!0)),r.rig){let _e=new Uint8Array(Pe*8),ve=new Float32Array(3*Pe),ye=new Float32Array(2*Pe);mi.decodeVertexBuffer(_e,Pe,8,ae(r.weights));let Be=new Uint16Array(_e.buffer),Oe=new Int16Array(_e.buffer);for(let Ve=0;Ve<Pe;Ve++)ve.set([_e[8*Ve],_e[8*Ve+1],Be[Ve*4+1]/65535],3*Ve),ye.set([Oe[Ve*4+2]/5e6,Oe[Ve*4+3]/5e6],2*Ve);De.setAttribute("joints",new tt(ve,3)),De.setAttribute("lift",new tt(ye,2));let[We,Je]=r.rig,gt=Je*8,Mt=r.flight?Mp(r,ae):null,Pt=Mt?null:new Float32Array(ae(gt*We*4).slice().buffer),St=-1;T=Ve=>(Ve=Ve%We,W=Ve,Ve===St?!1:(St=Ve,x.bones={value:Mt?Mt(Ve):Pt.subarray(Ve*gt,(Ve+1)*gt)},!0)),T(r.frame)}De.setIndex(new tt(vt,1));let se=new _t(De,ue?U:C);se.userData=me,me.remote=ue,se.visible=!me.slab&&!ue&&!me.pose&&!me.enclosure,d.add(se)}}oe(r.chunks,!1);let ge=F&&d.children[0],X=!1,te;r.follow&&(te=await bp(d,r,ae),ee=Uh(r,null,16747093,te.bones),T=J=>{W=J%r.flying[0]},b.texture.type=Di);let de=r.walk,$=de?new Int16Array(ae(de.width*de.height*2).slice().buffer):null;function ie(J,ue){let me=Math.round((J-de.origin[0])*de.scale),De=Math.round((ue-de.origin[1])*de.scale);if(me<0||me>=de.width||De<0||De>=de.height)return NaN;let Pe=$[De*de.width+me];return Pe===-32768?NaN:Pe/1e3+1.6}let Q=ua(r.target),Ee=ua(r.hi).sub(ua(r.lo)).length(),S=(r.bounds||[]).map(ua);r.atlas&&!i&&rl(d,u,x,Q,Ee*.6,Fi.matches);let[M,L]=r.angle,N=1,y=0,w=!1,P=!0,D=!1,O,V,k,K=0,pe=0,ne=!0,le=new Set,Me=new Map,be=i?xp(r,$,ae,p,le,da,Fi,()=>P=!0,()=>G=!G,G):null,Ae=()=>{D=!0,P=!0},Ne=br("#follow"),Ie=new fe,xe=new kt,Te=new kt,Ue=!0,Xe=0,we=0,qe=0,Ze=null,ce=!1,Fe=-1,ze=()=>I&&!Ue,B=()=>r.follow?84:36;function lt(){Ae(),le.clear(),X=!0,Ue?(Ue=!1,Ze=null,ce=!1,Fe=W,M-=qe,F&&!we&&Ie.add(Se)):(Ue=!0,M+=qe,we=Xe,Ze={start:xe.clone(),t:0}),Ne.setAttribute("aria-pressed",Ue)}let Se=new fe;Ne.onclick=lt;function Ce(){Ae(),le.clear(),X=!1,[M,L]=r.angle,N=1,Ue=!0,we=0,Ze=null,ce=!1,Ie.set(0,0),Ne.setAttribute("aria-pressed","true")}function Ye(J){if(Ae(),y=J,le.clear(),document.querySelectorAll("nav button").forEach((ue,me)=>ue.setAttribute("aria-pressed",J===me)),e){w=i?J!==0:J===1,i&&(be.select(J),wt.focus({preventScroll:!0}));for(let ue of d.children)ue.userData.enclosure&&(ue.visible=w);if(i)return;w&&(O=ua(r.walk.start),O.z=ie(O.x,O.y),[V,k]=r.walk.angle),br("aside").hidden=!w||!Fi.matches}else for(let ue of d.children)ue.visible=(ue.userData.pose||0)===J}let bt=wp(r,J=>{Ae(),x.display.value=["Color","Geometry","Parts","Rig"].indexOf(J)},Ce,J=>{G=!1,pe=0,Ae(),T(J)},()=>(Ae(),G=!G),G);da.addEventListener("change",()=>{E&&(P=!0),da.matches&&(G=!1,bt?.set(!1),be?.sync(!1))});let Ke=i?["Overview","Walk","Fly"]:e?["Around","Inside"]:r.poses?["Phone lowered","Taking a photo"]:[];if(Ke.forEach((J,ue)=>{let me=document.createElement("button");me.textContent=J,me.setAttribute("aria-pressed",ue===0),me.onclick=()=>Ye(ue),br("nav").append(me)}),e&&!i)for(let[J,ue,me]of[["w","\u2191","Forward"],["a","\u2190","Left"],["s","\u2193","Back"],["d","\u2192","Right"]]){let De=document.createElement("button");De.textContent=ue,De.setAttribute("aria-label",me),De.onpointerdown=Pe=>{De.setPointerCapture(Pe.pointerId),le.add(J)},De.onlostpointercapture=()=>le.delete(J),br("aside").append(De)}function Qe(){!innerWidth||!innerHeight||(u.setPixelRatio(Math.min(devicePixelRatio,Fi.matches?1.5:2)),u.setSize(innerWidth,innerHeight,!1),b.setSize(wt.width,wt.height),E?.size(),_.pixel.set(1/wt.width,1/wt.height),P=!0)}Qe(),addEventListener("resize",Qe);function Ge(J){if(ze()||we){let ue=Xe;Xe=Ui(Xe*J,r.follow?1.15:1,B()),we&&(we=Xe),ze()&&r.follow&&Xe>ue&&Xe>19&&xe.lerp(new kt(3,0,11.3),(Xe-Math.max(19,ue))/(B()-Math.max(19,ue)))}else N=Ui(N*J,...r.zoom);P=!0}function ht(J){let ue=F?new kt:new kt(3,0,11.3);xe.add(J).sub(ue).clampLength(0,F?66:36).add(ue),ce=!1,P=!0}function ke(J,ue){if(ze()){let me=2*Xe*Math.tan(p.fov*Xt/2)/innerHeight;ht(new kt(-J*me,ue*me,0).applyQuaternion(p.quaternion));return}Ie.x=Ui(Ie.x-J/innerWidth,-.43,.43),Ie.y=Ui(Ie.y-ue/innerHeight,-.43,.43),P=!0}function ut(J,ue){i&&w?be.turn(J,ue):w?(V-=J*.16,k=Ui(k+ue*.16,-77,78)):(J||ue)&&(X=!0,ce=!1,M+=J*.26,L=Ui(L+ue*.22,...ze()||we?[-88,88]:r.elevation)),P=!0}let dt=()=>{let[J,ue]=Me.values();return Math.hypot(J.x-ue.x,J.y-ue.y)};e||(wt.oncontextmenu=J=>J.preventDefault()),wt.onpointerdown=J=>{Ae(),wt.focus({preventScroll:!0}),wt.setPointerCapture(J.pointerId),Me.set(J.pointerId,J)},wt.onpointermove=J=>{let ue=Me.get(J.pointerId);if(!ue)return;let me=Me.size===2?dt():0;Me.set(J.pointerId,J),me&&i&&y===2&&be.scroll((dt()-me)*.17),me&&!w&&Ge(me/Math.max(1,dt())),!e&&me&&ke((J.x-ue.x)/2,(J.y-ue.y)/2),Me.size===1&&(!e&&(J.shiftKey||J.buttons&2)?ke(J.x-ue.x,J.y-ue.y):ut(J.x-ue.x,J.y-ue.y))},wt.onlostpointercapture=J=>Me.delete(J.pointerId),wt.addEventListener("wheel",J=>{document.activeElement===wt&&(J.preventDefault(),Ae(),i&&y===2&&be.scroll(-J.deltaY*(J.deltaMode?15:1)*.045),w||Ge(Math.exp(Ui(J.deltaY*(J.deltaMode?15:1),-180,180)*.0013)))},{passive:!1});let xt=J=>({arrowup:"w",arrowleft:"a",arrowright:"d",arrowdown:"s"})[J.key.toLowerCase()]||J.key.toLowerCase();addEventListener("keydown",J=>{let ue=xt(J);if(ze()){if(!document.hasFocus()||J.altKey||J.metaKey||J.ctrlKey||J.target.tagName==="INPUT"&&J.key.startsWith("Arrow"))return;if(["w","s","a","d","q","e"].includes(ue)){J.preventDefault(),Ae(),le.add(ue);return}}!["w","a","s","d","+","=","-"].includes(ue)&&!(i&&y===2&&["q","e"," ","shift"].includes(ue)&&!(ue===" "&&J.target.tagName==="BUTTON"))||(J.preventDefault(),Ae(),le.add(ue))}),addEventListener("keyup",J=>le.delete(xt(J))),addEventListener("blur",()=>le.clear());function yt(J){let ue=Number(le.has("w"))-Number(le.has("s")),me=Number(le.has("d"))-Number(le.has("a"));if(ze()){let De=Number(le.has("e"))-Number(le.has("q")),Pe=new kt(me,0,-ue).applyQuaternion(p.quaternion);Pe.z+=De,Pe.lengthSq()&&ht(Pe.setLength(Math.min(.06,J)*Ui(Xe*.85,3,19))),Ge(Math.exp(J*(Number(le.has("-"))-Number(le.has("+")||le.has("=")))));return}if(i&&(w||be.moving)){be.step(J);return}if(w){let De=(de.speed||2.7)*J/Math.max(1,Math.hypot(ue,me)),Pe=V*Xt,$e=De*(ue*Math.sin(Pe)+me*Math.cos(Pe)),vt=De*(ue*Math.cos(Pe)-me*Math.sin(Pe)),A=(j,Z)=>{let re=O.x+j,Y=O.y+Z,se=ie(re,Y);return!Number.isFinite(se)||Math.abs(se-O.z)>.38?!1:(O.set(re,Y,se),P=!0,!0)};A($e,vt)||A($e,0)||A(0,vt)}w||(ut(me*J*260,-ue*J*200),Ge(Math.exp(J*(Number(le.has("-"))-Number(le.has("+")||le.has("="))))))}function mt(){if(!wt.width||!wt.height)return;let J=wt.width/wt.height,ue=0,me=0;if(p.aspect=J,p.near=w?.12:Ee/80,p.far=i?t?3500:1100:Ee*(w?1.2:14),i&&w&&(p.near=.065),w)p.fov=J<1?82:63,i||(p.position.copy(O),p.lookAt(O.clone().add(new kt(Math.sin(V*Xt),Math.cos(V*Xt),Math.tan(k*Xt)))));else{p.fov=r.fov||30;let Pe=r.stairs?Math.max(0,Math.cos((M-74)*Xt)):0;if(r.follow&&!X&&(M=r.angle[0]+116*Zt.smoothstep(W,10,96)),F){if(Te.fromArray(F,4*W).multiplyScalar(.001),qe=F[4*W+3]*1e-4/Xt,ge.position.copy(Te),ge.rotation.z=qe*Xt,Q.copy(Te),ze()&&W!==Fe&&!Me.size&&!le.size){let Y=Te.clone().project(p);if(ce||Math.abs(Y.x)>.86||Math.abs(Y.y)>.82||Y.z>1){let se=p.position.clone().sub(Te).normalize();M=Math.atan2(se.x,se.y)/Xt,L=Math.asin(se.z)/Xt,xe.copy(p.position).addScaledVector(se,-Xe),ce=!0}}Fe=W}let $e=Xt*(L+Pe*(79-L)*.96),vt=new kt(Math.sin(M*Xt)*Math.cos($e),Math.cos(M*Xt)*Math.cos($e),Math.sin($e)),A=2*Math.tan(p.fov*Xt/2),j=new kt(-vt.x*Math.tan($e),-vt.y*Math.tan($e),Math.cos($e)),Z=new kt(-Math.cos(M*Xt),Math.sin(M*Xt),0),re=r.distance*Math.max(1,(r.fit||1)/J);if(r.follow){te(W,x.display.value===1);let Y=Zt.smoothstep,se=Y(W,52,72);Q.fromArray(r.follow[W]).lerp(new kt(5.45,0,2.12),Y(W,62,78));let _e=Y(W,88,142);Q.lerp(new kt(3.4,-.83,2.13),_e),re=(2.22+se*7.3-6.7*_e)*Math.max(1,(1.05+.07*se)/J)/A,p.near=.035,wt.style.opacity=G&&Ue&&!we?1-Y(W,141,150):1}if(r.bounds&&!ze()&&!we){let Y=0,se=0;for(let ye of S)se=Math.max(se,ye.dot(vt)),Y=Math.min(Y,ye.dot(vt));let _e=se+Ee*.026,ve=Ee*6;for(let ye=0;ye<15;ye++){let Be=(_e+ve)/2,Oe=1e6,We=1e6,Je=-1e6,gt=-1e6;for(let Mt of S){let Pt=1/(A*(Be-Mt.dot(vt))),St=Mt.dot(Z)*Pt/J,Ve=Mt.dot(j)*Pt;Oe=Math.min(Oe,St),Je=Math.max(Je,St),We=Math.min(We,Ve),gt=Math.max(gt,Ve)}Je-Oe>.81||gt-We>(e?t?.796:.844:r.poses?.786:.813)?_e=Be:ve=Be,ue=(Je+Oe)/2,me=-(gt+We)/2}re=ve,r.rig&&(re*=r.flight?1.005:.906),re=Math.max(se+Ee*.047,re*N),r.poses&&N<1?me=.393-Math.max(...S.map(ye=>ye.dot(j)/(A*(re-ye.dot(vt))))):(ue*=Math.min(1,N),me*=Math.min(1,N))}else re*=N;I?(p.far=180,F?(ze()||vt.applyAxisAngle(p.up,qe*Xt),!ze()&&!we&&Se.set(ue,me),ze()||we?(x.floorZ.value=-8,_.foot.set(Te.x-2,Te.y-2,4)):(x.floorZ.value=Te.z+r.floor,_.foot.fromArray(r.shadow).add(new kt(Te.x,Te.y,0)))):Te.copy(Q),x.freeGround.value=ze()||we?F?.036:.076:0,Ue&&(Xe=we||re,Ze?xe.lerpVectors(Ze.start,Q,Zt.smoothstep(Ze.t,0,1)):xe.copy(Q))):(xe.copy(Q),Xe=re),p.position.copy(xe).addScaledVector(vt,Xe),p.lookAt(xe),F&&x.localEye.value.copy(p.position).sub(Te).applyAxisAngle(p.up,-qe*Xt),ue+=Ie.x,me+=Ie.y}p.updateProjectionMatrix(),p.setViewOffset(wt.width,wt.height,ue*wt.width,(me+(Ke.length&&!w?e?.047:.042:0))*wt.height,wt.width,wt.height);let De=i?be.view():+w;if(i){p.updateProjectionMatrix();for(let Pe of d.children)Pe.userData.remote&&(Pe.visible=De>.001);x.blend.value=De}if(p.updateMatrixWorld(),g.length){let Pe=$e=>ua($e.toArray()).distanceToSquared(p.position);g.sort(($e,vt)=>Pe($e)-Pe(vt)),g.slice(0,16).forEach(($e,vt)=>v[vt].copy($e))}if(x.inside.value=De,E)E.draw(W,De,be);else if(r.reflect!=null&&p.position.z<r.reflect+4.5&&(!i||p.position.z>r.reflect+.3)){let Pe=p.getWorldDirection(new kt);Pe.z*=-1,f.copy(p),f.position.z=r.reflect*2-p.position.z,f.up.set(0,0,-1),f.lookAt(f.position.clone().add(Pe)),f.updateMatrixWorld(),_.mirrorVP.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),x.pass.value=1,x.mirror.value=null;for(let $e of d.children)$e.visible=!$e.userData.ground&&(!$e.userData.remote||De>.001);u.setRenderTarget(m),u.render(d,f);for(let $e of d.children)$e.visible=!$e.userData.slab&&(!$e.userData.remote||De>.001);x.mirror.value=m.texture,x.pass.value=0}u.setRenderTarget(b),u.render(d,p),u.setRenderTarget(null),u.render(H,p),x.display.value===3&&ee&&ee(u,p,r.poses?y:W,ge),P=!1}function Ct(J){let ue=Math.min(r.follow?.2:.05,(J-K)/1e3);K=J,ne&&!document.hidden&&(E&&w&&E.cost(ue),Ze&&(Ze.t+=ue/.6,Ze.t>=1&&(Ze=null),P=!0),(le.size||i&&(w||be.moving))&&yt(ue),!D&&!da.matches&&!r.follow&&(M+=ue*(r.stairs?-9:9),P=!0),i&&G&&wt.dataset.ready&&(pe+=ue*r.rate,pe>=1&&(W=(W+Math.floor(pe))%r.period,pe%=1,T(W),P=!0)),(r.rig||r.flying)&&G&&(pe+=ue*r.fps,pe>=1&&(T(W+Math.floor(pe)),pe%=1,bt?.frame(W),P=!0)),P&&mt()),requestAnimationFrame(Ct)}if(i&&t&&rl(d,u,x,Q,32,Fi.matches),mt(),i){if(Bh.style.opacity=0,pa.style.transform="scaleX(.87)",T=Sp(d,r,await c,x),T(W),h){if(he=await h,q=0,oe(r.outer,!0),t){for(let J of d.children)J.visible=!J.userData.anim&&!J.userData.ground;rl(d,u,x,Q,69,Fi.matches);for(let J of d.children)J.visible=!J.userData.remote}U.uniforms={...x,extension:{value:1}}}mt()}pa.style.transform="scaleX(1)",requestAnimationFrame(()=>{Bh.style.opacity=0,pa.hidden=!0,wt.dataset.ready="true",requestAnimationFrame(Ct)}),new IntersectionObserver(([J])=>{ne=J.isIntersecting}).observe(wt),wt.addEventListener("webglcontextlost",J=>{J.preventDefault(),Bh.style.opacity=1}),wt.addEventListener("webglcontextrestored",()=>location.reload()),location.hostname==="127.0.0.1"&&(window.study={trip:be,scene:d,pivot:xe,subject:Te,pan:Ie,get distance(){return Xe},get frame(){return W},place(J,ue,me,De,Pe){if(i){be.place(J,ue,me,De,Pe),mt();return}O=new kt(J,ue,ie(J,ue)),V=me,k=De,mt()},poseFrame:T,ground:ie,step:yt,keys:le,select:Ye,view(J=r.angle[0],ue=r.angle[1],me=1){X=arguments.length>0,M=J,L=ue,N=me,mt()},cfg:r,draw:mt,camera:p,renderer:u})}dg().catch(r=>{pa.hidden=!0,console.error(r)});
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
