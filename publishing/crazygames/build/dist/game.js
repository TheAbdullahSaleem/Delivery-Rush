(()=>{var Ku=Object.defineProperty,ju=Object.defineProperties;var Qu=Object.getOwnPropertyDescriptors;var el=Object.getOwnPropertySymbols;var td=Object.prototype.hasOwnProperty,ed=Object.prototype.propertyIsEnumerable;var nl=(i,t,e)=>t in i?Ku(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,cn=(i,t)=>{for(var e in t||(t={}))td.call(t,e)&&nl(i,e,t[e]);if(el)for(var e of el(t))ed.call(t,e)&&nl(i,e,t[e]);return i},zn=(i,t)=>ju(i,Qu(t));var nd=0,il=1,id=2;var Ao=1,sd=2,Wn=3,ui=0,ke=1,un=2,ci=0,ds=1,ms=2,sl=3,rl=4,rd=5,Ii=100,od=101,ad=102,ol=103,al=104,cd=200,ld=201,hd=202,ud=203,Fa=204,za=205,dd=206,fd=207,pd=208,md=209,gd=210,xd=211,_d=212,vd=213,yd=214,Md=0,bd=1,Sd=2,Xr=3,wd=4,Ed=5,Td=6,Ad=7,Ro=0,Rd=1,Cd=2,li=0,Pd=1,Ld=2,Id=3,Dd=4,Ud=5,Nd=6,Od=7;var Oh=300,gs=301,xs=302,Ba=303,ka=304,Co=306,Ha=1e3,En=1001,Va=1002,Ge=1003,cl=1004;var Bs=1005;var en=1006,ta=1007;var Ui=1008;var hi=1009,Fd=1010,zd=1011,Ic=1012,Fh=1013,ai=1014,Un=1015,Ks=1016,zh=1017,Bh=1018,Ni=1020,Bd=1021,Tn=1023,kd=1024,Hd=1025,Oi=1026,_s=1027,kh=1028,Hh=1029,Vd=1030,Vh=1031,Gh=1033,ea=33776,na=33777,ia=33778,sa=33779,ll=35840,hl=35841,ul=35842,dl=35843,Wh=36196,fl=37492,pl=37496,ml=37808,gl=37809,xl=37810,_l=37811,vl=37812,yl=37813,Ml=37814,bl=37815,Sl=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,ra=36492,Cl=36494,Pl=36495,Gd=36283,Ll=36284,Il=36285,Dl=36286;var qr=2300,Yr=2301,oa=2302,Ul=2400,Nl=2401,Ol=2402;var Wd=3200,Xd=3201,Dc=0,qd=1,oi="",_n="srgb",pi="srgb-linear",Uc="display-p3",Po="display-p3-linear",$r="linear",me="srgb",Zr="rec709",Jr="p3";var Xi=7680;var Fl=519,Yd=512,$d=513,Zd=514,Xh=515,Jd=516,Kd=517,jd=518,Qd=519,zl=35044,or=35048;var Bl="300 es",Ga=1035,qn=2e3,Kr=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var aa=Math.PI/180,Wa=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function ca(i,t,e){return(1-e)*i+e*t}function kl(i){return(i&i-1)===0&&i!==0}function Xa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],u=n[5],g=n[8],_=s[0],m=s[3],f=s[6],y=s[1],x=s[4],b=s[7],T=s[2],w=s[5],R=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*m+a*x+l*w,r[6]=o*f+a*b+l*R,r[1]=c*_+h*y+d*T,r[4]=c*m+h*x+d*w,r[7]=c*f+h*b+d*R,r[2]=p*_+u*y+g*T,r[5]=p*m+u*x+g*w,r[8]=p*f+u*b+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=e*d+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(la.makeScale(t,e)),this}rotate(t){return this.premultiply(la.makeRotation(-t)),this}translate(t,e){return this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},la=new Kt;function qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=jr("canvas");return i.style.display="block",i}var Hl={};function nf(i){i in Hl||(Hl[i]=!0,console.warn(i))}var Vl=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gl=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xr={[pi]:{transfer:$r,primaries:Zr,toReference:i=>i,fromReference:i=>i},[_n]:{transfer:me,primaries:Zr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Po]:{transfer:$r,primaries:Jr,toReference:i=>i.applyMatrix3(Gl),fromReference:i=>i.applyMatrix3(Vl)},[Uc]:{transfer:me,primaries:Jr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Gl),fromReference:i=>i.applyMatrix3(Vl).convertLinearToSRGB()}},sf=new Set([pi,Po]),de={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!sf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=xr[t].toReference,s=xr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return xr[i].primaries},getTransfer:function(i){return i===oi?$r:xr[i].transfer}};function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,Qr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=jr("canvas")),qi.width=t.width,qi.height=t.height;let n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,to=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ua(s[o].image)):r.push(ua(s[o]))}else r=ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ua(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Qr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var of=0,nn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=En,s=En,r=en,o=Ui,a=Tn,l=hi,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Es(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Oh;nn.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(u+1)/2,T=(f+1)/2,w=(h+p)/4,R=(d+_)/4,C=(g+m)/4;return x>b&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=R/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+u+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new to(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ya=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==p||c!==u||h!==g){let m=1-a,f=l*p+c*u+h*g+d*_,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,f*y);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let b=a*y;if(l=l*m+p*b,c=c*m+u*b,h=h*m+g*b,d=d*m+_*b,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*u-c*p,t[e+1]=l*g+h*p+c*d-a*u,t[e+2]=c*g+h*u+a*p-l*d,t[e+3]=h*g-a*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d+p*u*g;break;case"YZX":this._x=p*h*d+c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d-p*u*g;break;case"XZY":this._x=p*h*d-c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new W,Wl=new Nn,$n=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),vr.subVectors(this.max,Hs),Yi.subVectors(t.a,Hs),$i.subVectors(t.b,Hs),Zi.subVectors(t.c,Hs),ti.subVectors($i,Yi),ei.subVectors(Zi,$i),Ei.subVectors(Yi,Zi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-Ei.z,Ei.y,ti.z,0,-ti.x,ei.z,0,-ei.x,Ei.z,0,-Ei.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-Ei.y,Ei.x,0];return!fa(e,Yi,$i,Zi,vr)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,Yi,$i,Zi,vr))?!1:(yr.crossVectors(ti,ei),e=[yr.x,yr.y,yr.z],fa(e,Yi,$i,Zi,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new W,new W,new W,new W,new W,new W,new W,new W],bn=new W,_r=new $n,Yi=new W,$i=new W,Zi=new W,ti=new W,ei=new W,Ei=new W,Hs=new W,vr=new W,yr=new W,Ti=new W;function fa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var af=new $n,Vs=new W,pa=new W,fi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):af.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(pa)),this.expandByPoint(Vs.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new W,ma=new W,Mr=new W,ni=new W,ga=new W,br=new W,xa=new W,no=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ma.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(ma);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mr),a=ni.dot(this.direction),l=-ni.dot(Mr),c=ni.lengthSq(),h=Math.abs(1-o*o),d,p,u,g;if(h>0)if(d=o*l-a,p=o*a-l,g=r*h,d>=0)if(p>=-g)if(p<=g){let _=1/h;d*=_,p*=_,u=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ma).addScaledVector(Mr,p),u}intersectSphere(t,e){kn.subVectors(t.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,s,r){ga.subVectors(e,t),br.subVectors(n,t),xa.crossVectors(ga,br);let o=this.direction.dot(xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);let l=a*this.direction.dot(br.crossVectors(ni,br));if(l<0)return null;let c=a*this.direction.dot(ga.cross(ni));if(c<0||l+c>o)return null;let h=-a*ni.dot(xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,p,u,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,p,u,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,d,p,u,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,g=c*h,_=c*d;e[0]=p+_*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,g=c*h,_=c*d;e[0]=p-_*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+_,e[1]=l*d,e[5]=_*c+p,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-p*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=p-_*d}else if(t.order==="XZY"){let p=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+_,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,lf)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ii.crossVectors(n,ln),ii.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ii.crossVectors(n,ln)),ii.normalize(),Sr.crossVectors(ln,ii),s[0]=ii.x,s[4]=Sr.x,s[8]=ln.x,s[1]=ii.y,s[5]=Sr.y,s[9]=ln.y,s[2]=ii.z,s[6]=Sr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],u=n[13],g=n[2],_=n[6],m=n[10],f=n[14],y=n[3],x=n[7],b=n[11],T=n[15],w=s[0],R=s[4],C=s[8],H=s[12],v=s[1],E=s[5],U=s[9],G=s[13],P=s[2],Y=s[6],Z=s[10],I=s[14],D=s[3],z=s[7],et=s[11],Q=s[15];return r[0]=o*w+a*v+l*P+c*D,r[4]=o*R+a*E+l*Y+c*z,r[8]=o*C+a*U+l*Z+c*et,r[12]=o*H+a*G+l*I+c*Q,r[1]=h*w+d*v+p*P+u*D,r[5]=h*R+d*E+p*Y+u*z,r[9]=h*C+d*U+p*Z+u*et,r[13]=h*H+d*G+p*I+u*Q,r[2]=g*w+_*v+m*P+f*D,r[6]=g*R+_*E+m*Y+f*z,r[10]=g*C+_*U+m*Z+f*et,r[14]=g*H+_*G+m*I+f*Q,r[3]=y*w+x*v+b*P+T*D,r[7]=y*R+x*E+b*Y+T*z,r[11]=y*C+x*U+b*Z+T*et,r[15]=y*H+x*G+b*I+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*d-s*c*d-r*a*p+n*c*p+s*a*u-n*l*u)+_*(+e*l*u-e*c*p+r*o*p-s*o*u+s*c*h-r*l*h)+m*(+e*c*d-e*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*p+s*o*d-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],g=t[12],_=t[13],m=t[14],f=t[15],y=d*m*c-_*p*c+_*l*u-a*m*u-d*l*f+a*p*f,x=g*p*c-h*m*c-g*l*u+o*m*u+h*l*f-o*p*f,b=h*_*c-g*d*c+g*a*u-o*_*u-h*a*f+o*d*f,T=g*d*l-h*_*l-g*a*p+o*_*p+h*a*m-o*d*m,w=e*y+n*x+s*b+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=y*R,t[1]=(_*p*r-d*m*r-_*s*u+n*m*u+d*s*f-n*p*f)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*f+n*l*f)*R,t[3]=(d*l*r-a*p*r-d*s*c+n*p*c+a*s*u-n*l*u)*R,t[4]=x*R,t[5]=(h*m*r-g*p*r+g*s*u-e*m*u-h*s*f+e*p*f)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*R,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*u+e*l*u)*R,t[8]=b*R,t[9]=(g*d*r-h*_*r-g*n*u+e*_*u+h*n*f-e*d*f)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*f+e*a*f)*R,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*u-e*a*u)*R,t[12]=T*R,t[13]=(h*_*s-g*d*s+g*n*p-e*_*p-h*n*m+e*d*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*p+e*a*p)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,u=r*h,g=r*d,_=o*h,m=o*d,f=a*d,y=l*c,x=l*h,b=l*d,T=n.x,w=n.y,R=n.z;return s[0]=(1-(_+f))*T,s[1]=(u+b)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(u-b)*w,s[5]=(1-(p+f))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+x)*R,s[9]=(m-y)*R,s[10]=(1-(p+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let c=1/r,h=1/o,d=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=qn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),u,g;if(a===qn)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Kr)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),p=(e+t)*c,u=(n+s)*h,g,_;if(a===qn)g=(o+r)*d,_=-2*d;else if(a===Kr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new W,Sn=new ae,cf=new W(0,0,0),lf=new W(1,1,1),ii=new W,Sr=new W,ln=new W,Xl=new ae,ql=new Nn,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hf=0,Yl=new W,Ki=new Nn,Hn=new ae,wr=new W,Gs=new W,uf=new W,df=new Nn,$l=new W(1,0,0),Zl=new W(0,1,0),Jl=new W(0,0,1),ff={type:"added"},pf={type:"removed"},_a={type:"childadded",child:null},va={type:"childremoved",child:null},He=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new dn,n=new Nn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Kt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Gs,wr,this.up):Hn.lookAt(wr,Gs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ff),_a.child=t,this.dispatchEvent(_a),_a.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pf),va.child=t,this.dispatchEvent(va),va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};He.DEFAULT_UP=new W(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new W,Vn=new W,ya=new W,Gn=new W,ji=new W,Qi=new W,Kl=new W,Ma=new W,ba=new W,Sa=new W,cs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Vn.subVectors(n,e),ya.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Vn),l=wn.dot(ya),c=Vn.dot(Vn),h=Vn.dot(ya),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Vn.subVectors(t,e),wn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),wn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ji.subVectors(s,n),Qi.subVectors(r,n),Ma.subVectors(t,n);let l=ji.dot(Ma),c=Qi.dot(Ma);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);let h=ji.dot(ba),d=Qi.dot(ba);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ji,o);Sa.subVectors(t,r);let u=ji.dot(Sa),g=Qi.dot(Sa);if(g>=0&&u<=g)return e.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qi,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Kl.subVectors(r,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(Kl,a);let f=1/(m+_+p);return o=_*f,a=p*f,e.copy(n).addScaledVector(ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Er={h:0,s:0,l:0};function wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=tf(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wa(o,r,t+1/3),this.g=wa(o,r,t),this.b=wa(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=ha(t.r),this.g=ha(t.g),this.b=ha(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return de.fromWorkingColorSpace(Ye.copy(this),t),Math.round($e(Ye.r*255,0,255))*65536+Math.round($e(Ye.g*255,0,255))*256+Math.round($e(Ye.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=_n){de.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Er);let n=ca(si.h,Er.h,e),s=ca(si.s,Er.s,e),r=ca(si.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Wt;Wt.NAMES=Yh;var mf=0,Zn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ds,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=za,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},we=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new W,Tr=new Et,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return nf("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zl&&(t.usage=this.usage),t}};var so=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},gf=0,xn=new ae,Ea=new He,ts=new W,hn=new $n,Ws=new $n,Fe=new W,ye=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?ro:so)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(hn.min,Ws.min),hn.expandByPoint(Fe),Fe.addVectors(hn.max,Ws.max),hn.expandByPoint(Fe)):(hn.expandByPoint(Ws.min),hn.expandByPoint(Ws.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(t,c),Fe.add(ts)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new W,l[C]=new W;let c=new W,h=new W,d=new W,p=new Et,u=new Et,g=new Et,_=new W,m=new W;function f(C,H,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,v),p.fromBufferAttribute(r,C),u.fromBufferAttribute(r,H),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),u.sub(p),g.sub(p);let E=1/(u.x*g.y-g.x*u.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(E),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(E),a[C].add(_),a[H].add(_),a[v].add(_),l[C].add(m),l[H].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,H=y.length;C<H;++C){let v=y[C],E=v.start,U=v.count;for(let G=E,P=E+U;G<P;G+=3)f(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let x=new W,b=new W,T=new W,w=new W;function R(C){T.fromBufferAttribute(s,C),w.copy(T);let H=a[C];x.copy(H),x.sub(T.multiplyScalar(T.dot(H))).normalize(),b.crossVectors(w,H);let E=b.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,E)}for(let C=0,H=y.length;C<H;++C){let v=y[C],E=v.start,U=v.count;for(let G=E,P=E+U;G<P;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let f=0;f<h;f++)p[g++]=c[u++]}return new Ie(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jl=new ae,Ai=new no,Ar=new fi,Ql=new W,es=new W,ns=new W,is=new W,Ta=new W,Rr=new W,Cr=new Et,Pr=new Et,Lr=new Et,th=new W,eh=new W,nh=new W,Ir=new W,Dr=new W,se=class extends He{constructor(t=new ye,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ta.fromBufferAttribute(d,t),o?Rr.addScaledVector(Ta,h):Rr.addScaledVector(Ta.sub(e),h))}e.add(Rr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Ar.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ar,Ql)===null||Ai.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(jl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(jl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],y=Math.max(m.start,u.start),x=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,T=x;b<T;b+=3){let w=a.getX(b),R=a.getX(b+1),C=a.getX(b+2);s=Ur(this,f,t,n,c,h,d,w,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){let y=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);s=Ur(this,o,t,n,c,h,d,y,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],y=Math.max(m.start,u.start),x=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,T=x;b<T;b+=3){let w=b,R=b+1,C=b+2;s=Ur(this,f,t,n,c,h,d,w,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){let y=m,x=m+1,b=m+2;s=Ur(this,o,t,n,c,h,d,y,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xf(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ui,a),l===null)return null;Dr.copy(a),Dr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:i}}function Ur(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,es),i.getVertexPosition(l,ns),i.getVertexPosition(c,is);let h=xf(i,t,e,n,es,ns,is,Ir);if(h){s&&(Cr.fromBufferAttribute(s,a),Pr.fromBufferAttribute(s,l),Lr.fromBufferAttribute(s,c),h.uv=cs.getInterpolation(Ir,es,ns,is,Cr,Pr,Lr,new Et)),r&&(Cr.fromBufferAttribute(r,a),Pr.fromBufferAttribute(r,l),Lr.fromBufferAttribute(r,c),h.uv1=cs.getInterpolation(Ir,es,ns,is,Cr,Pr,Lr,new Et)),o&&(th.fromBufferAttribute(o,a),eh.fromBufferAttribute(o,l),nh.fromBufferAttribute(o,c),h.normal=cs.getInterpolation(Ir,es,ns,is,th,eh,nh,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};cs.getNormal(es,ns,is,d.normal),h.face=d}return h}var Fi=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function g(_,m,f,y,x,b,T,w,R,C,H){let v=b/R,E=T/C,U=b/2,G=T/2,P=w/2,Y=R+1,Z=C+1,I=0,D=0,z=new W;for(let et=0;et<Z;et++){let Q=et*E-G;for(let ft=0;ft<Y;ft++){let Ct=ft*v-U;z[_]=Ct*y,z[m]=Q*x,z[f]=P,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[f]=w>0?1:-1,h.push(z.x,z.y,z.z),d.push(ft/R),d.push(1-et/C),I+=1}}for(let et=0;et<C;et++)for(let Q=0;Q<R;Q++){let ft=p+Q+Y*et,Ct=p+Q+Y*(et+1),X=p+(Q+1)+Y*(et+1),F=p+(Q+1)+Y*et;l.push(ft,Ct,F),l.push(Ct,X,F),D+=6}a.addGroup(u,D,H),u+=D,p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $h(i){return i.getRenderTarget()===null?i.outputColorSpace:de.workingColorSpace}var vf={clone:vs,merge:Ke},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=_f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oo=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new W,ih=new Et,sh=new Et,je=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(aa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,$a=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new je(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new je(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new je(ss,rs,t,e);a.layers=this.layers,this.add(a);let l=new je(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new je(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ao=class extends nn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Za=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:ci});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=en),new $a(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Aa=new W,bf=new W,Sf=new Kt,Xn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Aa.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sf.getNormalMatrix(t),s=this.coplanarPoint(Aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new fi,Nr=new W,js=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],p=s[7],u=s[8],g=s[9],_=s[10],m=s[11],f=s[12],y=s[13],x=s[14],b=s[15];if(n[0].setComponents(l-r,p-c,m-u,b-f).normalize(),n[1].setComponents(l+r,p+c,m+u,b+f).normalize(),n[2].setComponents(l+o,p+h,m+g,b+y).normalize(),n[3].setComponents(l-o,p-h,m-g,b-y).normalize(),n[4].setComponents(l-a,p-d,m-_,b-x).normalize(),e===qn)n[5].setComponents(l+a,p+d,m+_,b+x).normalize();else if(e===Kr)n[5].setComponents(a,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wf(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,p=c.usage,u=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,p),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function r(c,h,d){let p=h.array,u=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),u.count===-1&&g.length===0&&i.bufferSubData(d,0,p),g.length!==0){for(let _=0,m=g.length;_<m;_++){let f=g[_];e?i.bufferSubData(d,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count):i.bufferSubData(d,f.start*p.BYTES_PER_ELEMENT,p.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}u.count!==-1&&(e?i.bufferSubData(d,u.offset*p.BYTES_PER_ELEMENT,p,u.offset,u.count):i.bufferSubData(d,u.offset*p.BYTES_PER_ELEMENT,p.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var vn=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,u=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let y=f*p-o;for(let x=0;x<c;x++){let b=x*d-r;g.push(b,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let x=y+c*f,b=y+c*(f+1),T=y+1+c*(f+1),w=y+1+c*f;u.push(x,b,w),u.push(b,T,w)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`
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
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,wp=`struct PhysicalMaterial {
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
}`,Ep=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Dm=`#define DISTANCE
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
}`,Um=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,jm=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 color;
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
}`,i0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Ef,alphahash_pars_fragment:Tf,alphamap_fragment:Af,alphamap_pars_fragment:Rf,alphatest_fragment:Cf,alphatest_pars_fragment:Pf,aomap_fragment:Lf,aomap_pars_fragment:If,batching_pars_vertex:Df,batching_vertex:Uf,begin_vertex:Nf,beginnormal_vertex:Of,bsdfs:Ff,iridescence_fragment:zf,bumpmap_pars_fragment:Bf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Gf,color_fragment:Wf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:Yf,common:$f,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:_p,envmap_vertex:ap,fog_vertex:cp,fog_pars_vertex:lp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:xp,lights_toon_fragment:vp,lights_toon_pars_fragment:yp,lights_phong_fragment:Mp,lights_phong_pars_fragment:bp,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ep,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:Op,metalnessmap_pars_fragment:Fp,morphinstance_vertex:zp,morphcolor_vertex:Bp,morphnormal_vertex:kp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:am,shadowmap_pars_vertex:cm,shadowmap_vertex:lm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:xm,tonemapping_pars_fragment:_m,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:bm,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Em,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Lm,depth_frag:Im,distanceRGBA_vert:Dm,distanceRGBA_frag:Um,equirect_vert:Nm,equirect_frag:Om,linedashed_vert:Fm,linedashed_frag:zm,meshbasic_vert:Bm,meshbasic_frag:km,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Gm,meshmatcap_frag:Wm,meshnormal_vert:Xm,meshnormal_frag:qm,meshphong_vert:Ym,meshphong_frag:$m,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:t0,shadow_vert:e0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},Pt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Dn={basic:{uniforms:Ke([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ke([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ke([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ke([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ke([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ke([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ke([Pt.points,Pt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ke([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ke([Pt.common,Pt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ke([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ke([Pt.sprite,Pt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Ke([Pt.common,Pt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Ke([Pt.lights,Pt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Dn.physical={uniforms:Ke([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Or={r:0,b:0,g:0},Ci=new dn,r0=new ae;function o0(i,t,e,n,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,d=null,p=0,u=null;function g(m,f){let y=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Co)?(h===void 0&&(h=new se(new Fi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:vs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(f.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(Ci)),h.material.toneMapped=de.getTransfer(x.colorSpace)!==me,(d!==x||p!==x.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,p=x.version,u=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new se(new vn(2,2),new sn({name:"BackgroundMaterial",uniforms:vs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=de.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||p!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,p=x.version,u=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,f){m.getRGB(Or,$h(i)),n.buffers.color.setClear(Or.r,Or.g,Or.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),l=f,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function a0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function d(P,Y,Z,I,D){let z=!1;if(o){let et=_(I,Z,Y);c!==et&&(c=et,u(c.object)),z=f(P,I,Z,D),z&&y(P,I,Z,D)}else{let et=Y.wireframe===!0;(c.geometry!==I.id||c.program!==Z.id||c.wireframe!==et)&&(c.geometry=I.id,c.program=Z.id,c.wireframe=et,z=!0)}D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,C(P,Y,Z,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function u(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,Y,Z){let I=Z.wireframe===!0,D=a[P.id];D===void 0&&(D={},a[P.id]=D);let z=D[Y.id];z===void 0&&(z={},D[Y.id]=z);let et=z[I];return et===void 0&&(et=m(p()),z[I]=et),et}function m(P){let Y=[],Z=[],I=[];for(let D=0;D<s;D++)Y[D]=0,Z[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:Z,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,Y,Z,I){let D=c.attributes,z=Y.attributes,et=0,Q=Z.getAttributes();for(let ft in Q)if(Q[ft].location>=0){let X=D[ft],F=z[ft];if(F===void 0&&(ft==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),ft==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),X===void 0||X.attribute!==F||F&&X.data!==F.data)return!0;et++}return c.attributesNum!==et||c.index!==I}function y(P,Y,Z,I){let D={},z=Y.attributes,et=0,Q=Z.getAttributes();for(let ft in Q)if(Q[ft].location>=0){let X=z[ft];X===void 0&&(ft==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),ft==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let F={};F.attribute=X,X&&X.data&&(F.data=X.data),D[ft]=F,et++}c.attributes=D,c.attributesNum=et,c.index=I}function x(){let P=c.newAttributes;for(let Y=0,Z=P.length;Y<Z;Y++)P[Y]=0}function b(P){T(P,0)}function T(P,Y){let Z=c.newAttributes,I=c.enabledAttributes,D=c.attributeDivisors;Z[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),D[P]!==Y&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,Y),D[P]=Y)}function w(){let P=c.newAttributes,Y=c.enabledAttributes;for(let Z=0,I=Y.length;Z<I;Z++)Y[Z]!==P[Z]&&(i.disableVertexAttribArray(Z),Y[Z]=0)}function R(P,Y,Z,I,D,z,et){et===!0?i.vertexAttribIPointer(P,Y,Z,D,z):i.vertexAttribPointer(P,Y,Z,I,D,z)}function C(P,Y,Z,I){if(n.isWebGL2===!1&&(P.isInstancedMesh||I.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let D=I.attributes,z=Z.getAttributes(),et=Y.defaultAttributeValues;for(let Q in z){let ft=z[Q];if(ft.location>=0){let Ct=D[Q];if(Ct===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(Ct=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(Ct=P.instanceColor)),Ct!==void 0){let X=Ct.normalized,F=Ct.itemSize,tt=e.get(Ct);if(tt===void 0)continue;let mt=tt.buffer,dt=tt.type,ut=tt.bytesPerElement,_t=n.isWebGL2===!0&&(dt===i.INT||dt===i.UNSIGNED_INT||Ct.gpuType===Fh);if(Ct.isInterleavedBufferAttribute){let St=Ct.data,L=St.stride,j=Ct.offset;if(St.isInstancedInterleavedBuffer){for(let nt=0;nt<ft.locationSize;nt++)T(ft.location+nt,St.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let nt=0;nt<ft.locationSize;nt++)b(ft.location+nt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let nt=0;nt<ft.locationSize;nt++)R(ft.location+nt,F/ft.locationSize,dt,X,L*ut,(j+F/ft.locationSize*nt)*ut,_t)}else{if(Ct.isInstancedBufferAttribute){for(let St=0;St<ft.locationSize;St++)T(ft.location+St,Ct.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let St=0;St<ft.locationSize;St++)b(ft.location+St);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let St=0;St<ft.locationSize;St++)R(ft.location+St,F/ft.locationSize,dt,X,F*ut,F/ft.locationSize*St*ut,_t)}}else if(et!==void 0){let X=et[Q];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(ft.location,X);break;case 3:i.vertexAttrib3fv(ft.location,X);break;case 4:i.vertexAttrib4fv(ft.location,X);break;default:i.vertexAttrib1fv(ft.location,X)}}}}w()}function H(){U();for(let P in a){let Y=a[P];for(let Z in Y){let I=Y[Z];for(let D in I)g(I[D].object),delete I[D];delete Y[Z]}delete a[P]}}function v(P){if(a[P.id]===void 0)return;let Y=a[P.id];for(let Z in Y){let I=Y[Z];for(let D in I)g(I[D].object),delete I[D];delete Y[Z]}delete a[P.id]}function E(P){for(let Y in a){let Z=a[Y];if(Z[P.id]===void 0)continue;let I=Z[P.id];for(let D in I)g(I[D].object),delete I[D];delete Z[P.id]}}function U(){G(),h=!0,c!==l&&(c=l,u(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:U,resetDefaultState:G,dispose:H,releaseStatesOfGeometry:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:b,disableUnusedAttributes:w}}function c0(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,p){if(p===0)return;let u,g;if(s)u=i,g="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,d,p),e.update(d,r,p)}function c(h,d,p){if(p===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<p;g++)this.render(h[g],d[g]);else{u.multiDrawArraysWEBGL(r,h,0,d,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function l0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,b=o||t.has("OES_texture_float"),T=x&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:T,maxSamples:w}}function h0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,b=f.clippingState||null;l.value=b,b=h(g,p,x,u);for(let T=0;T!==x;++T)b[T]=e[T];f.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=u+_*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,b=u;x!==_;++x,b+=4)o.copy(d[x]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function u0(i){let t=new WeakMap;function e(o,a){return a===Ba?o.mapping=gs:a===ka&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ba||a===ka)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Za(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var co=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,rh=[.125,.215,.35,.446,.526,.582],Di=20,Ra=new co,oh=new Wt,Ca=null,Pa=0,La=0,Li=(1+Math.sqrt(5))/2,os=1/Li,ah=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,Li,os),new W(0,Li,-os),new W(os,0,Li),new W(-os,0,Li),new W(Li,os,0),new W(-Li,os,0)],lo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,Pa,La),t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ks,format:Tn,colorSpace:pi,depthBuffer:!1},s=ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d0(r)),this._blurMaterial=f0(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,s){let a=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(oh),h.toneMapping=li,h.autoClear=!1;let u=new we({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new se(new Fi,u),_=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,_=!0):(u.color.copy(oh),_=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let x=this._cubeSize;Fr(s,y*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Fr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ra)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ah[(s-1)%ah.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new se(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Di-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Di;m>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);let f=[],y=0;for(let R=0;R<Di;++R){let C=R/_,H=Math.exp(-C*C/2);f.push(H),R===0?y+=H:R<m&&(y+=2*H)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;let b=this._sizeLods[s],T=3*b*(s>x-ls?s-x+ls:0),w=4*(this._cubeSize-b);Fr(e,T,w,3*b,2*b),l.setRenderTarget(e),l.render(d,Ra)}};function d0(i){let t=[],e=[],n=[],s=i,r=i-ls+1+rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ls?l=rh[o-i+ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*u),x=new Float32Array(m*g*u),b=new Float32Array(f*g*u);for(let w=0;w<u;w++){let R=w%3*2/3-1,C=w>2?0:-1,H=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(H,_*g*w),x.set(p,m*g*w);let v=[w,w,w,w,w,w];b.set(v,f*g*w)}let T=new ye;T.setAttribute("position",new Ie(y,_)),T.setAttribute("uv",new Ie(x,m)),T.setAttribute("faceIndex",new Ie(b,f)),t.push(T),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ch(i,t,e){let n=new Yn(i,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function f0(i,t,e){let n=new Float32Array(Di),s=new W(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function lh(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function hh(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function p0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ba||l===ka,h=l===gs||l===xs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new lo(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new lo(i));let p=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function m0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g0(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let _=p.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let _=u[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){let p=[],u=d.index,g=d.attributes.position,_=0;if(u!==null){let y=u.array;_=u.version;for(let x=0,b=y.length;x<b;x+=3){let T=y[x+0],w=y[x+1],R=y[x+2];p.push(T,w,w,R,R,T)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let T=x+0,w=x+1,R=x+2;p.push(T,w,w,R,R,T)}}else return;let m=new(qh(p)?ro:so)(p,1);m.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let p=r.get(d);if(p){let u=d.index;u!==null&&p.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function x0(i,t,e,n){let s=n.isWebGL2,r;function o(u){r=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function h(u,g){i.drawElements(r,g,a,u*l),e.update(g,r,1)}function d(u,g,_){if(_===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,a,u*l,_),e.update(g,r,_)}function p(u,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<_;f++)this.render(u[f]/l,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,a,u,0,_);let f=0;for(let y=0;y<_;y++)f+=g[y];e.update(f,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=p}function _0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v0(i,t){return i[0]-t[0]}function y0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function M0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ze,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let p=c.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,_=r.get(h);if(_===void 0||_.count!==g){let U=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,f=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],w=0;m===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let R=h.attributes.position.count*w,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let H=new Float32Array(R*C*4*g),v=new eo(H,R,C,g);v.type=Un,v.needsUpdate=!0;let E=w*4;for(let G=0;G<g;G++){let P=x[G],Y=b[G],Z=T[G],I=R*C*4*G;for(let D=0;D<P.count;D++){let z=D*E;m===!0&&(o.fromBufferAttribute(P,D),H[I+z+0]=o.x,H[I+z+1]=o.y,H[I+z+2]=o.z,H[I+z+3]=0),f===!0&&(o.fromBufferAttribute(Y,D),H[I+z+4]=o.x,H[I+z+5]=o.y,H[I+z+6]=o.z,H[I+z+7]=0),y===!0&&(o.fromBufferAttribute(Z,D),H[I+z+8]=o.x,H[I+z+9]=o.y,H[I+z+10]=o.z,H[I+z+11]=Z.itemSize===4?o.w:1)}}_={count:g,texture:v,size:new Et(R,C)},r.set(h,_),h.addEventListener("dispose",U)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let m=0;for(let y=0;y<p.length;y++)m+=p[y];let f=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",f),d.getUniforms().setValue(i,"morphTargetInfluences",p)}d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let u=p===void 0?0:p.length,g=n[h.id];if(g===void 0||g.length!==u){g=[];for(let x=0;x<u;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<u;x++){let b=g[x];b[0]=x,b[1]=p[x]}g.sort(y0);for(let x=0;x<8;x++)x<u&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(v0);let _=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let b=a[x],T=b[0],w=b[1];T!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+x)!==_[T]&&h.setAttribute("morphTarget"+x,_[T]),m&&h.getAttribute("morphNormal"+x)!==m[T]&&h.setAttribute("morphNormal"+x,m[T]),s[x]=w,f+=w):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",y),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function b0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ho=class extends nn{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=ai),n===void 0&&h===_s&&(n=Ni),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=l!==void 0?l:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jh=new nn,Kh=new ho(1,1);Kh.compareFunction=Xh;var jh=new eo,Qh=new Ya,tu=new ao,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lo(i,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function A0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),Ue(e,n)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),Ue(e,n)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),Ue(e,n)}}function P0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Kh:Jh;e.setTexture2D(t||r,s)}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tu,s)}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jh,s)}function V0(i){switch(i){case 5126:return S0;case 35664:return w0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return I0;case 35669:case 35673:return D0;case 5125:return U0;case 36294:return N0;case 36295:return O0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return H0}}function G0(i,t){i.uniform1fv(this.addr,t)}function W0(i,t){let e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function X0(i,t){let e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function q0(i,t){let e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Y0(i,t){let e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $0(i,t){let e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z0(i,t){let e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J0(i,t){i.uniform1iv(this.addr,t)}function K0(i,t){i.uniform2iv(this.addr,t)}function j0(i,t){i.uniform3iv(this.addr,t)}function Q0(i,t){i.uniform4iv(this.addr,t)}function tg(i,t){i.uniform1uiv(this.addr,t)}function eg(i,t){i.uniform2uiv(this.addr,t)}function ng(i,t){i.uniform3uiv(this.addr,t)}function ig(i,t){i.uniform4uiv(this.addr,t)}function sg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jh,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qh,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tu,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jh,r[o])}function cg(i){switch(i){case 5126:return G0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return $0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return ag}}var Ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},Ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cg(e.type)}},ja=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ia=/(\w+)(\])?(\[|\.)?/g;function gh(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){let n=i.name,s=n.length;for(Ia.lastIndex=0;;){let r=Ia.exec(n),o=Ia.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gh(e,c===void 0?new Ja(a,i,t):new Ka(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ja(a),gh(e,d)),e=d}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hg=37297,ug=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function fg(i){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i),n;switch(t===e?n="":t===Jr&&e===Zr?n="LinearDisplayP3ToLinearSRGB":t===Zr&&e===Jr&&(n="LinearSRGBToLinearDisplayP3"),i){case pi:case Po:return[n,"LinearTransferOETF"];case _n:case Uc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _h(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(t),o)}else return s}function pg(i,t){let e=fg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function mg(i,t){let e;switch(t){case Pd:e="Linear";break;case Ld:e="Reinhard";break;case Id:e="OptimizedCineon";break;case Dd:e="ACESFilmic";break;case Nd:e="AgX";break;case Od:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function gg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hs).join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function _g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hs(i){return i!==""}function vh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(yg,bg)}var Mg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function bg(i,t){let e=ee[t];if(e===void 0){let n=Mg.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(i){return i.replace(Sg,wg)}function wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Eg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ao?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xs&&(t="ENVMAP_MODE_REFRACTION"),t}function Rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case Rd:t="ENVMAP_BLENDING_MIX";break;case Cd:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Eg(e),c=Tg(e),h=Ag(e),d=Rg(e),p=Cg(e),u=e.isWebGL2?"":gg(e),g=xg(e),_=_g(r),m=s.createProgram(),f,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(hs).join(`
`),f.length>0&&(f+=`
`),y=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(hs).join(`
`),y.length>0&&(y+=`
`)):(f=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),y=[u,bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ee.tonemapping_pars_fragment:"",e.toneMapping!==li?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=Qa(o),o=vh(o,e),o=yh(o,e),a=Qa(a),a=vh(a,e),a=yh(a,e),o=Mh(o),a=Mh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=x+f+o,T=x+y+a,w=xh(s,s.VERTEX_SHADER,b),R=xh(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(U){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(w).trim(),Y=s.getShaderInfoLog(R).trim(),Z=!0,I=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,R);else{let D=_h(s,w,"vertex"),z=_h(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+D+`
`+z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(P===""||Y==="")&&(I=!1);I&&(U.diagnostics={runnable:Z,programLog:G,vertexShader:{log:P,prefix:f},fragmentShader:{log:Y,prefix:y}})}s.deleteShader(w),s.deleteShader(R),H=new ps(s,m),v=vg(s,m)}let H;this.getUniforms=function(){return H===void 0&&C(this),H};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,hg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=R,this}var Lg=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ec(t),e.set(t,n)),n}},ec=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Ig(i,t,e,n,s,r,o){let a=new io,l=new tc,c=new Set,h=[],d=s.isWebGL2,p=s.logarithmicDepthBuffer,u=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,E,U,G,P){let Y=G.fog,Z=P.geometry,I=v.isMeshStandardMaterial?G.environment:null,D=(v.isMeshStandardMaterial?e:t).get(v.envMap||I),z=D&&D.mapping===Co?D.image.height:null,et=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let Q=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=Q!==void 0?Q.length:0,Ct=0;Z.morphAttributes.position!==void 0&&(Ct=1),Z.morphAttributes.normal!==void 0&&(Ct=2),Z.morphAttributes.color!==void 0&&(Ct=3);let X,F,tt,mt;if(et){let ce=Dn[et];X=ce.vertexShader,F=ce.fragmentShader}else X=v.vertexShader,F=v.fragmentShader,l.update(v),tt=l.getVertexShaderID(v),mt=l.getFragmentShaderID(v);let dt=i.getRenderTarget(),ut=P.isInstancedMesh===!0,_t=P.isBatchedMesh===!0,St=!!v.map,L=!!v.matcap,j=!!D,nt=!!v.aoMap,lt=!!v.lightMap,ct=!!v.bumpMap,yt=!!v.normalMap,N=!!v.displacementMap,V=!!v.emissiveMap,st=!!v.metalnessMap,S=!!v.roughnessMap,M=v.anisotropy>0,B=v.clearcoat>0,J=v.iridescence>0,K=v.sheen>0,$=v.transmission>0,xt=M&&!!v.anisotropyMap,Mt=B&&!!v.clearcoatMap,pt=B&&!!v.clearcoatNormalMap,vt=B&&!!v.clearcoatRoughnessMap,Bt=J&&!!v.iridescenceMap,gt=J&&!!v.iridescenceThicknessMap,$t=K&&!!v.sheenColorMap,kt=K&&!!v.sheenRoughnessMap,zt=!!v.specularMap,Ot=!!v.specularColorMap,Ut=!!v.specularIntensityMap,Xt=$&&!!v.transmissionMap,At=$&&!!v.thicknessMap,qt=!!v.gradientMap,k=!!v.alphaMap,Lt=v.alphaTest>0,ot=!!v.alphaHash,Tt=!!v.extensions,It=li;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(It=i.toneMapping);let Yt={isWebGL2:d,shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:F,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:_t,instancing:ut,instancingColor:ut&&P.instanceColor!==null,instancingMorph:ut&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:pi,alphaToCoverage:!!v.alphaToCoverage,map:St,matcap:L,envMap:j,envMapMode:j&&D.mapping,envMapCubeUVHeight:z,aoMap:nt,lightMap:lt,bumpMap:ct,normalMap:yt,displacementMap:u&&N,emissiveMap:V,normalMapObjectSpace:yt&&v.normalMapType===qd,normalMapTangentSpace:yt&&v.normalMapType===Dc,metalnessMap:st,roughnessMap:S,anisotropy:M,anisotropyMap:xt,clearcoat:B,clearcoatMap:Mt,clearcoatNormalMap:pt,clearcoatRoughnessMap:vt,iridescence:J,iridescenceMap:Bt,iridescenceThicknessMap:gt,sheen:K,sheenColorMap:$t,sheenRoughnessMap:kt,specularMap:zt,specularColorMap:Ot,specularIntensityMap:Ut,transmission:$,transmissionMap:Xt,thicknessMap:At,gradientMap:qt,opaque:v.transparent===!1&&v.blending===ds&&v.alphaToCoverage===!1,alphaMap:k,alphaTest:Lt,alphaHash:ot,combine:v.combine,mapUv:St&&m(v.map.channel),aoMapUv:nt&&m(v.aoMap.channel),lightMapUv:lt&&m(v.lightMap.channel),bumpMapUv:ct&&m(v.bumpMap.channel),normalMapUv:yt&&m(v.normalMap.channel),displacementMapUv:N&&m(v.displacementMap.channel),emissiveMapUv:V&&m(v.emissiveMap.channel),metalnessMapUv:st&&m(v.metalnessMap.channel),roughnessMapUv:S&&m(v.roughnessMap.channel),anisotropyMapUv:xt&&m(v.anisotropyMap.channel),clearcoatMapUv:Mt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:pt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:kt&&m(v.sheenRoughnessMap.channel),specularMapUv:zt&&m(v.specularMap.channel),specularColorMapUv:Ot&&m(v.specularColorMap.channel),specularIntensityMapUv:Ut&&m(v.specularIntensityMap.channel),transmissionMapUv:Xt&&m(v.transmissionMap.channel),thicknessMapUv:At&&m(v.thicknessMap.channel),alphaMapUv:k&&m(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(yt||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!Z.attributes.uv&&(St||k),fog:!!Y,useFog:v.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:P.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ct,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,useLegacyLights:i._useLegacyLights,decodeVideoTexture:St&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===un,flipSided:v.side===ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Tt&&v.extensions.derivatives===!0,extensionFragDepth:Tt&&v.extensions.fragDepth===!0,extensionDrawBuffers:Tt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Tt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Tt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Tt&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)E.push(U),E.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(x(E,v),b(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function b(v,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.instancingMorph&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.normalMapObjectSpace&&a.enable(7),E.normalMapTangentSpace&&a.enable(8),E.clearcoat&&a.enable(9),E.iridescence&&a.enable(10),E.alphaTest&&a.enable(11),E.vertexColors&&a.enable(12),E.vertexAlphas&&a.enable(13),E.vertexUv1s&&a.enable(14),E.vertexUv2s&&a.enable(15),E.vertexUv3s&&a.enable(16),E.vertexTangents&&a.enable(17),E.anisotropy&&a.enable(18),E.alphaHash&&a.enable(19),E.batching&&a.enable(20),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),v.push(a.mask)}function T(v){let E=_[v.type],U;if(E){let G=Dn[E];U=vf.clone(G.uniforms)}else U=v.uniforms;return U}function w(v,E){let U;for(let G=0,P=h.length;G<P;G++){let Y=h[G];if(Y.cacheKey===E){U=Y,++U.usedTimes;break}}return U===void 0&&(U=new Pg(i,E,v,r),h.push(U)),U}function R(v){if(--v.usedTimes===0){let E=h.indexOf(v);h[E]=h[h.length-1],h.pop(),v.destroy()}}function C(v){l.remove(v)}function H(){l.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:T,acquireProgram:w,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:H}}function Dg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,u,g,_,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function a(d,p,u,g,_,m){let f=o(d,p,u,g,_,m);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function l(d,p,u,g,_,m){let f=o(d,p,u,g,_,m);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,p){e.length>1&&e.sort(d||Ug),n.length>1&&n.sort(p||Sh),s.length>1&&s.sort(p||Sh)}function h(){for(let d=t,p=i.length;d<p;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Wt};break;case"SpotLight":e={position:new W,direction:new W,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zg=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kg(i,t){let e=new Og,n=Fg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new W);let r=new W,o=new ae,a=new ae;function l(h,d){let p=0,u=0,g=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let _=0,m=0,f=0,y=0,x=0,b=0,T=0,w=0,R=0,C=0,H=0;h.sort(Bg);let v=d===!0?Math.PI:1;for(let U=0,G=h.length;U<G;U++){let P=h[U],Y=P.color,Z=P.intensity,I=P.distance,D=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)p+=Y.r*Z*v,u+=Y.g*Z*v,g+=Y.b*Z*v;else if(P.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(P.sh.coefficients[z],Z);H++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity*v),P.castShadow){let et=P.shadow,Q=n.get(P);Q.shadowBias=et.bias,Q.shadowNormalBias=et.normalBias,Q.shadowRadius=et.radius,Q.shadowMapSize=et.mapSize,s.directionalShadow[_]=Q,s.directionalShadowMap[_]=D,s.directionalShadowMatrix[_]=P.shadow.matrix,b++}s.directional[_]=z,_++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(Y).multiplyScalar(Z*v),z.distance=I,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,s.spot[f]=z;let et=P.shadow;if(P.map&&(s.spotLightMap[R]=P.map,R++,et.updateMatrices(P),P.castShadow&&C++),s.spotLightMatrix[f]=et.matrix,P.castShadow){let Q=n.get(P);Q.shadowBias=et.bias,Q.shadowNormalBias=et.normalBias,Q.shadowRadius=et.radius,Q.shadowMapSize=et.mapSize,s.spotShadow[f]=Q,s.spotShadowMap[f]=D,w++}f++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(Y).multiplyScalar(Z),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=z,y++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity*v),z.distance=P.distance,z.decay=P.decay,P.castShadow){let et=P.shadow,Q=n.get(P);Q.shadowBias=et.bias,Q.shadowNormalBias=et.normalBias,Q.shadowRadius=et.radius,Q.shadowMapSize=et.mapSize,Q.shadowCameraNear=et.camera.near,Q.shadowCameraFar=et.camera.far,s.pointShadow[m]=Q,s.pointShadowMap[m]=D,s.pointShadowMatrix[m]=P.shadow.matrix,T++}s.point[m]=z,m++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(Z*v),z.groundColor.copy(P.groundColor).multiplyScalar(Z*v),s.hemi[x]=z,x++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=u,s.ambient[2]=g;let E=s.hash;(E.directionalLength!==_||E.pointLength!==m||E.spotLength!==f||E.rectAreaLength!==y||E.hemiLength!==x||E.numDirectionalShadows!==b||E.numPointShadows!==T||E.numSpotShadows!==w||E.numSpotMaps!==R||E.numLightProbes!==H)&&(s.directional.length=_,s.spot.length=f,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=w+R-C,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=H,E.directionalLength=_,E.pointLength=m,E.spotLength=f,E.rectAreaLength=y,E.hemiLength=x,E.numDirectionalShadows=b,E.numPointShadows=T,E.numSpotShadows=w,E.numSpotMaps=R,E.numLightProbes=H,s.version=zg++)}function c(h,d){let p=0,u=0,g=0,_=0,m=0,f=d.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.isDirectionalLight){let T=s.directional[p];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),p++}else if(b.isSpotLight){let T=s.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let T=s.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),a.identity(),o.copy(b.matrixWorld),o.premultiply(f),a.extractRotation(o),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let T=s.point[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),u++}else if(b.isHemisphereLight){let T=s.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:s}}function Eh(i,t){let e=new kg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Eh(i,t),e.set(r,[l])):o>=a.length?(l=new Eh(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var nc=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`;function Wg(i,t,e){let n=new js,s=new Et,r=new Et,o=new ze,a=new nc({depthPacking:Xd}),l=new ic,c={},h=e.maxTextureSize,d={[ui]:ke,[ke]:ui,[un]:un},p=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Vg,fragmentShader:Gg}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let f=this.type;this.render=function(w,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let H=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ci),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=f!==Wn&&this.type===Wn,P=f===Wn&&this.type!==Wn;for(let Y=0,Z=w.length;Y<Z;Y++){let I=w[Y],D=I.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let z=D.getFrameExtents();if(s.multiply(z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,D.mapSize.y=r.y)),D.map===null||G===!0||P===!0){let Q=this.type!==Wn?{minFilter:Ge,magFilter:Ge}:{};D.map!==null&&D.map.dispose(),D.map=new Yn(s.x,s.y,Q),D.map.texture.name=I.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let et=D.getViewportCount();for(let Q=0;Q<et;Q++){let ft=D.getViewport(Q);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),U.viewport(o),D.updateMatrices(I,Q),n=D.getFrustum(),b(R,C,D.camera,I,this.type)}D.isPointLightShadow!==!0&&this.type===Wn&&y(D,C),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(H,v,E)};function y(w,R){let C=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,C,p,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,C,u,_,null)}function x(w,R,C,H){let v=null,E=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)v=E;else if(v=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let U=v.uuid,G=R.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let Y=P[G];Y===void 0&&(Y=v.clone(),P[G]=Y,R.addEventListener("dispose",T)),v=Y}if(v.visible=R.visible,v.wireframe=R.wireframe,H===Wn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:d[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=i.properties.get(v);U.light=C}return v}function b(w,R,C,H,v){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let G=t.update(w),P=w.material;if(Array.isArray(P)){let Y=G.groups;for(let Z=0,I=Y.length;Z<I;Z++){let D=Y[Z],z=P[D.materialIndex];if(z&&z.visible){let et=x(w,z,H,v);w.onBeforeShadow(i,w,R,C,G,et,D),i.renderBufferDirect(C,null,G,et,w,D),w.onAfterShadow(i,w,R,C,G,et,D)}}}else if(P.visible){let Y=x(w,P,H,v);w.onBeforeShadow(i,w,R,C,G,Y,null),i.renderBufferDirect(C,null,G,Y,w,null),w.onAfterShadow(i,w,R,C,G,Y,null)}}let U=w.children;for(let G=0,P=U.length;G<P;G++)b(U[G],R,C,H,v)}function T(w){w.target.removeEventListener("dispose",T);for(let C in c){let H=c[C],v=w.target.uuid;v in H&&(H[v].dispose(),delete H[v])}}}function Xg(i,t,e){let n=e.isWebGL2;function s(){let k=!1,Lt=new ze,ot=null,Tt=new ze(0,0,0,0);return{setMask:function(It){ot!==It&&!k&&(i.colorMask(It,It,It,It),ot=It)},setLocked:function(It){k=It},setClear:function(It,Yt,ce,Ee,Qe){Qe===!0&&(It*=Ee,Yt*=Ee,ce*=Ee),Lt.set(It,Yt,ce,Ee),Tt.equals(Lt)===!1&&(i.clearColor(It,Yt,ce,Ee),Tt.copy(Lt))},reset:function(){k=!1,ot=null,Tt.set(-1,0,0,0)}}}function r(){let k=!1,Lt=null,ot=null,Tt=null;return{setTest:function(It){It?ut(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(It){Lt!==It&&!k&&(i.depthMask(It),Lt=It)},setFunc:function(It){if(ot!==It){switch(It){case Md:i.depthFunc(i.NEVER);break;case bd:i.depthFunc(i.ALWAYS);break;case Sd:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case wd:i.depthFunc(i.EQUAL);break;case Ed:i.depthFunc(i.GEQUAL);break;case Td:i.depthFunc(i.GREATER);break;case Ad:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=It}},setLocked:function(It){k=It},setClear:function(It){Tt!==It&&(i.clearDepth(It),Tt=It)},reset:function(){k=!1,Lt=null,ot=null,Tt=null}}}function o(){let k=!1,Lt=null,ot=null,Tt=null,It=null,Yt=null,ce=null,Ee=null,Qe=null;return{setTest:function(ue){k||(ue?ut(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ue){Lt!==ue&&!k&&(i.stencilMask(ue),Lt=ue)},setFunc:function(ue,Ve,mn){(ot!==ue||Tt!==Ve||It!==mn)&&(i.stencilFunc(ue,Ve,mn),ot=ue,Tt=Ve,It=mn)},setOp:function(ue,Ve,mn){(Yt!==ue||ce!==Ve||Ee!==mn)&&(i.stencilOp(ue,Ve,mn),Yt=ue,ce=Ve,Ee=mn)},setLocked:function(ue){k=ue},setClear:function(ue){Qe!==ue&&(i.clearStencil(ue),Qe=ue)},reset:function(){k=!1,Lt=null,ot=null,Tt=null,It=null,Yt=null,ce=null,Ee=null,Qe=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,p={},u={},g=new WeakMap,_=[],m=null,f=!1,y=null,x=null,b=null,T=null,w=null,R=null,C=null,H=new Wt(0,0,0),v=0,E=!1,U=null,G=null,P=null,Y=null,Z=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(et)[1]),D=z>=1):et.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),D=z>=2);let Q=null,ft={},Ct=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),F=new ze().fromArray(Ct),tt=new ze().fromArray(X);function mt(k,Lt,ot,Tt){let It=new Uint8Array(4),Yt=i.createTexture();i.bindTexture(k,Yt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<ot;ce++)n&&(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)?i.texImage3D(Lt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Lt+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Yt}let dt={};dt[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(dt[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ut(i.DEPTH_TEST),l.setFunc(Xr),N(!1),V(il),ut(i.CULL_FACE),ct(ci);function ut(k){p[k]!==!0&&(i.enable(k),p[k]=!0)}function _t(k){p[k]!==!1&&(i.disable(k),p[k]=!1)}function St(k,Lt){return u[k]!==Lt?(i.bindFramebuffer(k,Lt),u[k]=Lt,n&&(k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Lt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Lt)),!0):!1}function L(k,Lt){let ot=_,Tt=!1;if(k){ot=g.get(Lt),ot===void 0&&(ot=[],g.set(Lt,ot));let It=k.textures;if(ot.length!==It.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Yt=0,ce=It.length;Yt<ce;Yt++)ot[Yt]=i.COLOR_ATTACHMENT0+Yt;ot.length=It.length,Tt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,Tt=!0);if(Tt)if(e.isWebGL2)i.drawBuffers(ot);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ot);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function j(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let nt={[Ii]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};if(n)nt[ol]=i.MIN,nt[al]=i.MAX;else{let k=t.get("EXT_blend_minmax");k!==null&&(nt[ol]=k.MIN_EXT,nt[al]=k.MAX_EXT)}let lt={[cd]:i.ZERO,[ld]:i.ONE,[hd]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(k,Lt,ot,Tt,It,Yt,ce,Ee,Qe,ue){if(k===ci){f===!0&&(_t(i.BLEND),f=!1);return}if(f===!1&&(ut(i.BLEND),f=!0),k!==rd){if(k!==y||ue!==E){if((x!==Ii||w!==Ii)&&(i.blendEquation(i.FUNC_ADD),x=Ii,w=Ii),ue)switch(k){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,T=null,R=null,C=null,H.set(0,0,0),v=0,y=k,E=ue}return}It=It||Lt,Yt=Yt||ot,ce=ce||Tt,(Lt!==x||It!==w)&&(i.blendEquationSeparate(nt[Lt],nt[It]),x=Lt,w=It),(ot!==b||Tt!==T||Yt!==R||ce!==C)&&(i.blendFuncSeparate(lt[ot],lt[Tt],lt[Yt],lt[ce]),b=ot,T=Tt,R=Yt,C=ce),(Ee.equals(H)===!1||Qe!==v)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Qe),H.copy(Ee),v=Qe),y=k,E=!1}function yt(k,Lt){k.side===un?_t(i.CULL_FACE):ut(i.CULL_FACE);let ot=k.side===ke;Lt&&(ot=!ot),N(ot),k.blending===ds&&k.transparent===!1?ct(ci):ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);let Tt=k.stencilWrite;c.setTest(Tt),Tt&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),S(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function N(k){U!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),U=k)}function V(k){k!==nd?(ut(i.CULL_FACE),k!==G&&(k===il?i.cullFace(i.BACK):k===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),G=k}function st(k){k!==P&&(D&&i.lineWidth(k),P=k)}function S(k,Lt,ot){k?(ut(i.POLYGON_OFFSET_FILL),(Y!==Lt||Z!==ot)&&(i.polygonOffset(Lt,ot),Y=Lt,Z=ot)):_t(i.POLYGON_OFFSET_FILL)}function M(k){k?ut(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function B(k){k===void 0&&(k=i.TEXTURE0+I-1),Q!==k&&(i.activeTexture(k),Q=k)}function J(k,Lt,ot){ot===void 0&&(Q===null?ot=i.TEXTURE0+I-1:ot=Q);let Tt=ft[ot];Tt===void 0&&(Tt={type:void 0,texture:void 0},ft[ot]=Tt),(Tt.type!==k||Tt.texture!==Lt)&&(Q!==ot&&(i.activeTexture(ot),Q=ot),i.bindTexture(k,Lt||dt[k]),Tt.type=k,Tt.texture=Lt)}function K(){let k=ft[Q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(k){F.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),F.copy(k))}function Ut(k){tt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),tt.copy(k))}function Xt(k,Lt){let ot=d.get(Lt);ot===void 0&&(ot=new WeakMap,d.set(Lt,ot));let Tt=ot.get(k);Tt===void 0&&(Tt=i.getUniformBlockIndex(Lt,k.name),ot.set(k,Tt))}function At(k,Lt){let Tt=d.get(Lt).get(k);h.get(Lt)!==Tt&&(i.uniformBlockBinding(Lt,Tt,k.__bindingPointIndex),h.set(Lt,Tt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Q=null,ft={},u={},g=new WeakMap,_=[],m=null,f=!1,y=null,x=null,b=null,T=null,w=null,R=null,C=null,H=new Wt(0,0,0),v=0,E=!1,U=null,G=null,P=null,Y=null,Z=null,F.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ut,disable:_t,bindFramebuffer:St,drawBuffers:L,useProgram:j,setBlending:ct,setMaterial:yt,setFlipSided:N,setCullFace:V,setLineWidth:st,setPolygonOffset:S,setScissorTest:M,activeTexture:B,bindTexture:J,unbindTexture:K,compressedTexImage2D:$,compressedTexImage3D:xt,texImage2D:kt,texImage3D:zt,updateUBOMapping:Xt,uniformBlockBinding:At,texStorage2D:gt,texStorage3D:$t,texSubImage2D:Mt,texSubImage3D:pt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Bt,scissor:Ot,viewport:Ut,reset:qt}}function qg(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,d=new WeakMap,p,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function _(S,M){return g?new OffscreenCanvas(S,M):jr("canvas")}function m(S,M,B,J){let K=1,$=st(S);if(($.width>J||$.height>J)&&(K=J/Math.max($.width,$.height)),K<1||M===!0)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let xt=M?Xa:Math.floor,Mt=xt(K*$.width),pt=xt(K*$.height);p===void 0&&(p=_(Mt,pt));let vt=B?_(Mt,pt):p;return vt.width=Mt,vt.height=pt,vt.getContext("2d").drawImage(S,0,0,Mt,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Mt+"x"+pt+")."),vt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),S;return S}function f(S){let M=st(S);return kl(M.width)&&kl(M.height)}function y(S){return a?!1:S.wrapS!==En||S.wrapT!==En||S.minFilter!==Ge&&S.minFilter!==en}function x(S,M){return S.generateMipmaps&&M&&S.minFilter!==Ge&&S.minFilter!==en}function b(S){i.generateMipmap(S)}function T(S,M,B,J,K=!1){if(a===!1)return M;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let $=M;if(M===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),M===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),M===i.RGBA){let xt=K?$r:de.getTransfer(J);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=xt===me?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function w(S,M,B){return x(S,B)===!0||S.isFramebufferTexture&&S.minFilter!==Ge&&S.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function R(S){return S===Ge||S===cl||S===Bs?i.NEAREST:i.LINEAR}function C(S){let M=S.target;M.removeEventListener("dispose",C),v(M),M.isVideoTexture&&d.delete(M)}function H(S){let M=S.target;M.removeEventListener("dispose",H),U(M)}function v(S){let M=n.get(S);if(M.__webglInit===void 0)return;let B=S.source,J=u.get(B);if(J){let K=J[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(S),Object.keys(J).length===0&&u.delete(B)}n.remove(S)}function E(S){let M=n.get(S);i.deleteTexture(M.__webglTexture);let B=S.source,J=u.get(B);delete J[M.__cacheKey],o.memory.textures--}function U(S){let M=n.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let K=0;K<M.__webglFramebuffer[J].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[J][K]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=S.textures;for(let J=0,K=B.length;J<K;J++){let $=n.get(B[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(B[J])}n.remove(S)}let G=0;function P(){G=0}function Y(){let S=G;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),G+=1,S}function Z(S){let M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function I(S,M){let B=n.get(S);if(S.isVideoTexture&&N(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){let J=S.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(B,S,M);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function D(S,M){let B=n.get(S);if(S.version>0&&B.__version!==S.version){tt(B,S,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function z(S,M){let B=n.get(S);if(S.version>0&&B.__version!==S.version){tt(B,S,M);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function et(S,M){let B=n.get(S);if(S.version>0&&B.__version!==S.version){mt(B,S,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let Q={[Ha]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},ft={[Ge]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Ct={[Yd]:i.NEVER,[Qd]:i.ALWAYS,[$d]:i.LESS,[Xh]:i.LEQUAL,[Zd]:i.EQUAL,[jd]:i.GEQUAL,[Jd]:i.GREATER,[Kd]:i.NOTEQUAL};function X(S,M,B){if(M.type===Un&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===ta||M.magFilter===Bs||M.magFilter===Ui||M.minFilter===en||M.minFilter===ta||M.minFilter===Bs||M.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),B?(i.texParameteri(S,i.TEXTURE_WRAP_S,Q[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Q[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Q[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ft[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ft[M.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==En||M.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,R(M.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,R(M.minFilter)),M.minFilter!==Ge&&M.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ge||M.minFilter!==Bs&&M.minFilter!==Ui||M.type===Un&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===Ks&&t.has("OES_texture_half_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function F(S,M){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",C));let J=M.source,K=u.get(J);K===void 0&&(K={},u.set(J,K));let $=Z(M);if($!==S.__cacheKey){K[$]===void 0&&(K[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[$].usedTimes++;let xt=K[S.__cacheKey];xt!==void 0&&(K[S.__cacheKey].usedTimes--,xt.usedTimes===0&&E(M)),S.__cacheKey=$,S.__webglTexture=K[$].texture}return B}function tt(S,M,B){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let K=F(S,M),$=M.source;e.bindTexture(J,S.__webglTexture,i.TEXTURE0+B);let xt=n.get($);if($.version!==xt.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let Mt=de.getPrimaries(de.workingColorSpace),pt=M.colorSpace===oi?null:de.getPrimaries(M.colorSpace),vt=M.colorSpace===oi||Mt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Bt=y(M)&&f(M.image)===!1,gt=m(M.image,Bt,!1,s.maxTextureSize);gt=V(M,gt);let $t=f(gt)||a,kt=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),Ot=T(M.internalFormat,kt,zt,M.colorSpace,M.isVideoTexture);X(J,M,$t);let Ut,Xt=M.mipmaps,At=a&&M.isVideoTexture!==!0&&Ot!==Wh,qt=xt.__version===void 0||K===!0,k=$.dataReady,Lt=w(M,gt,$t);if(M.isDepthTexture)Ot=i.DEPTH_COMPONENT,a?M.type===Un?Ot=i.DEPTH_COMPONENT32F:M.type===ai?Ot=i.DEPTH_COMPONENT24:M.type===Ni?Ot=i.DEPTH24_STENCIL8:Ot=i.DEPTH_COMPONENT16:M.type===Un&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Oi&&Ot===i.DEPTH_COMPONENT&&M.type!==Ic&&M.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ai,zt=r.convert(M.type)),M.format===_s&&Ot===i.DEPTH_COMPONENT&&(Ot=i.DEPTH_STENCIL,M.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ni,zt=r.convert(M.type))),qt&&(At?e.texStorage2D(i.TEXTURE_2D,1,Ot,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,gt.width,gt.height,0,kt,zt,null));else if(M.isDataTexture)if(Xt.length>0&&$t){At&&qt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,Xt[0].width,Xt[0].height);for(let ot=0,Tt=Xt.length;ot<Tt;ot++)Ut=Xt[ot],At?k&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Ut.width,Ut.height,kt,zt,Ut.data):e.texImage2D(i.TEXTURE_2D,ot,Ot,Ut.width,Ut.height,0,kt,zt,Ut.data);M.generateMipmaps=!1}else At?(qt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,gt.width,gt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,kt,zt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,gt.width,gt.height,0,kt,zt,gt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){At&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ot,Xt[0].width,Xt[0].height,gt.depth);for(let ot=0,Tt=Xt.length;ot<Tt;ot++)Ut=Xt[ot],M.format!==Tn?kt!==null?At?k&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Ut.width,Ut.height,gt.depth,kt,Ut.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Ot,Ut.width,Ut.height,gt.depth,0,Ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Ut.width,Ut.height,gt.depth,kt,zt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Ot,Ut.width,Ut.height,gt.depth,0,kt,zt,Ut.data)}else{At&&qt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,Xt[0].width,Xt[0].height);for(let ot=0,Tt=Xt.length;ot<Tt;ot++)Ut=Xt[ot],M.format!==Tn?kt!==null?At?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Ut.width,Ut.height,kt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Ot,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?k&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Ut.width,Ut.height,kt,zt,Ut.data):e.texImage2D(i.TEXTURE_2D,ot,Ot,Ut.width,Ut.height,0,kt,zt,Ut.data)}else if(M.isDataArrayTexture)At?(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ot,gt.width,gt.height,gt.depth),k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,kt,zt,gt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,gt.width,gt.height,gt.depth,0,kt,zt,gt.data);else if(M.isData3DTexture)At?(qt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ot,gt.width,gt.height,gt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,kt,zt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,gt.width,gt.height,gt.depth,0,kt,zt,gt.data);else if(M.isFramebufferTexture){if(qt)if(At)e.texStorage2D(i.TEXTURE_2D,Lt,Ot,gt.width,gt.height);else{let ot=gt.width,Tt=gt.height;for(let It=0;It<Lt;It++)e.texImage2D(i.TEXTURE_2D,It,Ot,ot,Tt,0,kt,zt,null),ot>>=1,Tt>>=1}}else if(Xt.length>0&&$t){if(At&&qt){let ot=st(Xt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ot,ot.width,ot.height)}for(let ot=0,Tt=Xt.length;ot<Tt;ot++)Ut=Xt[ot],At?k&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,kt,zt,Ut):e.texImage2D(i.TEXTURE_2D,ot,Ot,kt,zt,Ut);M.generateMipmaps=!1}else if(At){if(qt){let ot=st(gt);e.texStorage2D(i.TEXTURE_2D,Lt,Ot,ot.width,ot.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,zt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,kt,zt,gt);x(M,$t)&&b(J),xt.__version=$.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function mt(S,M,B){if(M.image.length!==6)return;let J=F(S,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);let $=n.get(K);if(K.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+B);let xt=de.getPrimaries(de.workingColorSpace),Mt=M.colorSpace===oi?null:de.getPrimaries(M.colorSpace),pt=M.colorSpace===oi||xt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let vt=M.isCompressedTexture||M.image[0].isCompressedTexture,Bt=M.image[0]&&M.image[0].isDataTexture,gt=[];for(let ot=0;ot<6;ot++)!vt&&!Bt?gt[ot]=m(M.image[ot],!1,!0,s.maxCubemapSize):gt[ot]=Bt?M.image[ot].image:M.image[ot],gt[ot]=V(M,gt[ot]);let $t=gt[0],kt=f($t)||a,zt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),Ut=T(M.internalFormat,zt,Ot,M.colorSpace),Xt=a&&M.isVideoTexture!==!0,At=$.__version===void 0||J===!0,qt=K.dataReady,k=w(M,$t,kt);X(i.TEXTURE_CUBE_MAP,M,kt);let Lt;if(vt){Xt&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,k,Ut,$t.width,$t.height);for(let ot=0;ot<6;ot++){Lt=gt[ot].mipmaps;for(let Tt=0;Tt<Lt.length;Tt++){let It=Lt[Tt];M.format!==Tn?zt!==null?Xt?qt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,0,0,It.width,It.height,zt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,Ut,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,0,0,It.width,It.height,zt,Ot,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,Ut,It.width,It.height,0,zt,Ot,It.data)}}}else{if(Lt=M.mipmaps,Xt&&At){Lt.length>0&&k++;let ot=st(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,k,Ut,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Bt){Xt?qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt[ot].width,gt[ot].height,zt,Ot,gt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ut,gt[ot].width,gt[ot].height,0,zt,Ot,gt[ot].data);for(let Tt=0;Tt<Lt.length;Tt++){let Yt=Lt[Tt].image[ot].image;Xt?qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,0,0,Yt.width,Yt.height,zt,Ot,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,Ut,Yt.width,Yt.height,0,zt,Ot,Yt.data)}}else{Xt?qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Ot,gt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ut,zt,Ot,gt[ot]);for(let Tt=0;Tt<Lt.length;Tt++){let It=Lt[Tt];Xt?qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,0,0,zt,Ot,It.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,Ut,zt,Ot,It.image[ot])}}}x(M,kt)&&b(i.TEXTURE_CUBE_MAP),$.__version=K.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function dt(S,M,B,J,K,$){let xt=r.convert(B.format,B.colorSpace),Mt=r.convert(B.type),pt=T(B.internalFormat,xt,Mt,B.colorSpace);if(!n.get(M).__hasExternalTextures){let Bt=Math.max(1,M.width>>$),gt=Math.max(1,M.height>>$);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,$,pt,Bt,gt,M.depth,0,xt,Mt,null):e.texImage2D(K,$,pt,Bt,gt,0,xt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),yt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,n.get(B).__webglTexture,0,ct(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,n.get(B).__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(S,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer&&!M.stencilBuffer){let J=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||yt(M)){let K=M.depthTexture;K&&K.isDepthTexture&&(K.type===Un?J=i.DEPTH_COMPONENT32F:K.type===ai&&(J=i.DEPTH_COMPONENT24));let $=ct(M);yt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,J,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,$,J,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(M.depthBuffer&&M.stencilBuffer){let J=ct(M);B&&yt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,M.width,M.height):yt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{let J=M.textures;for(let K=0;K<J.length;K++){let $=J[K],xt=r.convert($.format,$.colorSpace),Mt=r.convert($.type),pt=T($.internalFormat,xt,Mt,$.colorSpace),vt=ct(M);B&&yt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,pt,M.width,M.height):yt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),I(M.depthTexture,0);let J=n.get(M.depthTexture).__webglTexture,K=ct(M);if(M.depthTexture.format===Oi)yt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(M.depthTexture.format===_s)yt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function St(S){let M=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");_t(M.__webglFramebuffer,S)}else if(B){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]=i.createRenderbuffer(),ut(M.__webglDepthbuffer[J],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),ut(M.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(S,M,B){let J=n.get(S);M!==void 0&&dt(J.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&St(S)}function j(S){let M=S.texture,B=n.get(S),J=n.get(M);S.addEventListener("dispose",H);let K=S.textures,$=S.isWebGLCubeRenderTarget===!0,xt=K.length>1,Mt=f(S)||a;if(xt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[pt]=[];for(let vt=0;vt<M.mipmaps.length;vt++)B.__webglFramebuffer[pt][vt]=i.createFramebuffer()}else B.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)B.__webglFramebuffer[pt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(xt)if(s.drawBuffers)for(let pt=0,vt=K.length;pt<vt;pt++){let Bt=n.get(K[pt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&yt(S)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pt=0;pt<K.length;pt++){let vt=K[pt];B.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[pt]);let Bt=r.convert(vt.format,vt.colorSpace),gt=r.convert(vt.type),$t=T(vt.internalFormat,Bt,gt,vt.colorSpace,S.isXRRenderTarget===!0),kt=ct(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,$t,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,B.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(B.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),X(i.TEXTURE_CUBE_MAP,M,Mt);for(let pt=0;pt<6;pt++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)dt(B.__webglFramebuffer[pt][vt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else dt(B.__webglFramebuffer[pt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);x(M,Mt)&&b(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let pt=0,vt=K.length;pt<vt;pt++){let Bt=K[pt],gt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),X(i.TEXTURE_2D,Bt,Mt),dt(B.__webglFramebuffer,S,Bt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),x(Bt,Mt)&&b(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?pt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,J.__webglTexture),X(pt,M,Mt),a&&M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)dt(B.__webglFramebuffer[vt],S,M,i.COLOR_ATTACHMENT0,pt,vt);else dt(B.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,pt,0);x(M,Mt)&&b(pt),e.unbindTexture()}S.depthBuffer&&St(S)}function nt(S){let M=f(S)||a,B=S.textures;for(let J=0,K=B.length;J<K;J++){let $=B[J];if(x($,M)){let xt=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Mt=n.get($).__webglTexture;e.bindTexture(xt,Mt),b(xt),e.unbindTexture()}}}function lt(S){if(a&&S.samples>0&&yt(S)===!1){let M=S.textures,B=S.width,J=S.height,K=i.COLOR_BUFFER_BIT,$=[],xt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(S),pt=M.length>1;if(pt)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){$.push(i.COLOR_ATTACHMENT0+vt),S.depthBuffer&&$.push(xt);let Bt=Mt.__ignoreDepthValues!==void 0?Mt.__ignoreDepthValues:!1;if(Bt===!1&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),pt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xt])),pt){let gt=n.get(M[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,K,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let Bt=n.get(M[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}}function ct(S){return Math.min(s.maxSamples,S.samples)}function yt(S){let M=n.get(S);return a&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function N(S){let M=o.render.frame;d.get(S)!==M&&(d.set(S,M),S.update())}function V(S,M){let B=S.colorSpace,J=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Ga||B!==pi&&B!==oi&&(de.getTransfer(B)===me?a===!1?t.has("EXT_sRGB")===!0&&J===Tn?(S.format=Ga,S.minFilter=en,S.generateMipmaps=!1):M=Qr.sRGBToLinear(M):(J!==Tn||K!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function st(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=P,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=z,this.setTextureCube=et,this.rebindTextures=L,this.setupRenderTarget=j,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=yt}function Yg(i,t,e){let n=e.isWebGL2;function s(r,o=oi){let a,l=de.getTransfer(o);if(r===hi)return i.UNSIGNED_BYTE;if(r===zh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Bh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Fd)return i.BYTE;if(r===zd)return i.SHORT;if(r===Ic)return i.UNSIGNED_SHORT;if(r===Fh)return i.INT;if(r===ai)return i.UNSIGNED_INT;if(r===Un)return i.FLOAT;if(r===Ks)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Bd)return i.ALPHA;if(r===Tn)return i.RGBA;if(r===kd)return i.LUMINANCE;if(r===Hd)return i.LUMINANCE_ALPHA;if(r===Oi)return i.DEPTH_COMPONENT;if(r===_s)return i.DEPTH_STENCIL;if(r===Ga)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===kh)return i.RED;if(r===Hh)return i.RED_INTEGER;if(r===Vd)return i.RG;if(r===Vh)return i.RG_INTEGER;if(r===Gh)return i.RGBA_INTEGER;if(r===ea||r===na||r===ia||r===sa)if(l===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ea)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ea)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ia)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===sa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ll||r===hl||r===ul||r===dl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ll)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ul)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===dl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===fl||r===pl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===fl)return l===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===pl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ml||r===gl||r===xl||r===_l||r===vl||r===yl||r===Ml||r===bl||r===Sl||r===wl||r===El||r===Tl||r===Al||r===Rl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ml)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_l)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ml)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===El)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Tl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Al)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rl)return l===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ra||r===Cl||r===Pl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ra)return l===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gd||r===Ll||r===Il||r===Dl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ra)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ll)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Il)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ni?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var sc=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Be=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($g)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new sn({extensions:{fragDepth:!0},vertexShader:Zg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new se(new vn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},oc=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,g=null,_=new rc,m=e.getContextAttributes(),f=null,y=null,x=[],b=[],T=new Et,w=null,R=new je;R.layers.enable(1),R.viewport=new ze;let C=new je;C.layers.enable(2),C.viewport=new ze;let H=[R,C],v=new sc;v.layers.enable(1),v.layers.enable(2);let E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let F=x[X];return F===void 0&&(F=new Ys,x[X]=F),F.getTargetRaySpace()},this.getControllerGrip=function(X){let F=x[X];return F===void 0&&(F=new Ys,x[X]=F),F.getGripSpace()},this.getHand=function(X){let F=x[X];return F===void 0&&(F=new Ys,x[X]=F),F.getHandSpace()};function G(X){let F=b.indexOf(X.inputSource);if(F===-1)return;let tt=x[F];tt!==void 0&&(tt.update(X.inputSource,X.frame,c||o),tt.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",Y);for(let X=0;X<x.length;X++){let F=b[X];F!==null&&(b[X]=null,x[X].disconnect(F))}E=null,U=null,_.reset(),t.setRenderTarget(f),u=null,p=null,d=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",P),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let F={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Yn(u.framebufferWidth,u.framebufferHeight,{format:Tn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let F=null,tt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=m.stencil?_s:Oi,tt=m.stencil?Ni:ai);let dt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(dt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Yn(p.textureWidth,p.textureHeight,{format:Tn,type:hi,depthTexture:new ho(p.textureWidth,p.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let ut=t.properties.get(y);ut.__ignoreDepthValues=p.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Y(X){for(let F=0;F<X.removed.length;F++){let tt=X.removed[F],mt=b.indexOf(tt);mt>=0&&(b[mt]=null,x[mt].disconnect(tt))}for(let F=0;F<X.added.length;F++){let tt=X.added[F],mt=b.indexOf(tt);if(mt===-1){for(let ut=0;ut<x.length;ut++)if(ut>=b.length){b.push(tt),mt=ut;break}else if(b[ut]===null){b[ut]=tt,mt=ut;break}if(mt===-1)break}let dt=x[mt];dt&&dt.connect(tt)}}let Z=new W,I=new W;function D(X,F,tt){Z.setFromMatrixPosition(F.matrixWorld),I.setFromMatrixPosition(tt.matrixWorld);let mt=Z.distanceTo(I),dt=F.projectionMatrix.elements,ut=tt.projectionMatrix.elements,_t=dt[14]/(dt[10]-1),St=dt[14]/(dt[10]+1),L=(dt[9]+1)/dt[5],j=(dt[9]-1)/dt[5],nt=(dt[8]-1)/dt[0],lt=(ut[8]+1)/ut[0],ct=_t*nt,yt=_t*lt,N=mt/(-nt+lt),V=N*-nt;F.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(V),X.translateZ(N),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let st=_t+N,S=St+N,M=ct-V,B=yt+(mt-V),J=L*St/S*st,K=j*St/S*st;X.projectionMatrix.makePerspective(M,B,J,K,st,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function z(X,F){F===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(F.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;_.texture!==null&&(X.near=_.depthNear,X.far=_.depthFar),v.near=C.near=R.near=X.near,v.far=C.far=R.far=X.far,(E!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,U=v.far,R.near=E,R.far=U,C.near=E,C.far=U,R.updateProjectionMatrix(),C.updateProjectionMatrix(),X.updateProjectionMatrix());let F=X.parent,tt=v.cameras;z(v,F);for(let mt=0;mt<tt.length;mt++)z(tt[mt],F);tt.length===2?D(v,R,C):v.projectionMatrix.copy(R.projectionMatrix),et(X,v,F)};function et(X,F,tt){tt===null?X.matrix.copy(F.matrixWorld):(X.matrix.copy(tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(F.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(F.projectionMatrix),X.projectionMatrixInverse.copy(F.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Wa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null};let Q=null;function ft(X,F){if(h=F.getViewerPose(c||o),g=F,h!==null){let tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let mt=!1;tt.length!==v.cameras.length&&(v.cameras.length=0,mt=!0);for(let ut=0;ut<tt.length;ut++){let _t=tt[ut],St=null;if(u!==null)St=u.getViewport(_t);else{let j=d.getViewSubImage(p,_t);St=j.viewport,ut===0&&(t.setRenderTargetTextures(y,j.colorTexture,p.ignoreDepthValues?void 0:j.depthStencilTexture),t.setRenderTarget(y))}let L=H[ut];L===void 0&&(L=new je,L.layers.enable(ut),L.viewport=new ze,H[ut]=L),L.matrix.fromArray(_t.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(_t.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(St.x,St.y,St.width,St.height),ut===0&&(v.matrix.copy(L.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),mt===!0&&v.cameras.push(L)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){let ut=d.getDepthInformation(tt[0]);ut&&ut.isValid&&ut.texture&&_.init(t,ut,s.renderState)}}for(let tt=0;tt<x.length;tt++){let mt=b[tt],dt=x[tt];mt!==null&&dt!==void 0&&dt.update(mt,F,c||o)}_.render(t,v),Q&&Q(X,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let Ct=new Zh;Ct.setAnimationLoop(ft),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}},Pi=new dn,Kg=new ae;function jg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,$h(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,x,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),x=y.envMap,b=y.envMapRotation;if(x&&(m.envMap.value=x,Pi.copy(b),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(Pi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let T=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*T,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ke&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function c(y,x){let b=s[y.id];b===void 0&&(g(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function h(y){let x=d();y.__bindingPointIndex=x;let b=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let x=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,R=b.length;w<R;w++){let C=Array.isArray(b[w])?b[w]:[b[w]];for(let H=0,v=C.length;H<v;H++){let E=C[H];if(u(E,w,H,T)===!0){let U=E.__offset,G=Array.isArray(E.value)?E.value:[E.value],P=0;for(let Y=0;Y<G.length;Y++){let Z=G[Y],I=_(Z);typeof Z=="number"||typeof Z=="boolean"?(E.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,U+P,E.__data)):Z.isMatrix3?(E.__data[0]=Z.elements[0],E.__data[1]=Z.elements[1],E.__data[2]=Z.elements[2],E.__data[3]=0,E.__data[4]=Z.elements[3],E.__data[5]=Z.elements[4],E.__data[6]=Z.elements[5],E.__data[7]=0,E.__data[8]=Z.elements[6],E.__data[9]=Z.elements[7],E.__data[10]=Z.elements[8],E.__data[11]=0):(Z.toArray(E.__data,P),P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,x,b,T){let w=y.value,R=x+"_"+b;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let C=T[R];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[R]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){let x=y.uniforms,b=0,T=16;for(let R=0,C=x.length;R<C;R++){let H=Array.isArray(x[R])?x[R]:[x[R]];for(let v=0,E=H.length;v<E;v++){let U=H[v],G=Array.isArray(U.value)?U.value:[U.value];for(let P=0,Y=G.length;P<Y;P++){let Z=G[P],I=_(Z),D=b%T;D!==0&&T-D<I.boundary&&(b+=T-D),U.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=I.storage}}}let w=b%T;return w>0&&(b+=T-w),y.__size=b,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Qs=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=o;let u=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this._useLegacyLights=!1,this.toneMapping=li,this.toneMappingExposure=1;let x=this,b=!1,T=0,w=0,R=null,C=-1,H=null,v=new ze,E=new ze,U=null,G=new Wt(0),P=0,Y=e.width,Z=e.height,I=1,D=null,z=null,et=new ze(0,0,Y,Z),Q=new ze(0,0,Y,Z),ft=!1,Ct=new js,X=!1,F=!1,tt=null,mt=new ae,dt=new Et,ut=new W,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return R===null?I:1}let L=n;function j(A,q){for(let rt=0;rt<A.length;rt++){let at=A[rt],it=e.getContext(at,q);if(it!==null)return it}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),L===null){let q=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&q.shift(),L=j(q,A),L===null)throw j(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let nt,lt,ct,yt,N,V,st,S,M,B,J,K,$,xt,Mt,pt,vt,Bt,gt,$t,kt,zt,Ot,Ut;function Xt(){nt=new m0(L),lt=new l0(L,nt,t),nt.init(lt),zt=new Yg(L,nt,lt),ct=new Xg(L,nt,lt),yt=new _0(L),N=new Dg,V=new qg(L,nt,ct,N,lt,zt,yt),st=new u0(x),S=new p0(x),M=new wf(L,lt),Ot=new a0(L,nt,M,lt),B=new g0(L,M,yt,Ot),J=new b0(L,B,M,yt),gt=new M0(L,lt,V),pt=new h0(N),K=new Ig(x,st,S,nt,lt,Ot,pt),$=new jg(x,N),xt=new Ng,Mt=new Hg(nt,lt),Bt=new o0(x,st,S,ct,J,p,l),vt=new Wg(x,J,lt),Ut=new Qg(L,yt,lt,ct),$t=new c0(L,nt,yt,lt),kt=new x0(L,nt,yt,lt),yt.programs=K.programs,x.capabilities=lt,x.extensions=nt,x.properties=N,x.renderLists=xt,x.shadowMap=vt,x.state=ct,x.info=yt}Xt();let At=new oc(x,L);this.xr=At,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(Y,Z,!1))},this.getSize=function(A){return A.set(Y,Z)},this.setSize=function(A,q,rt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,Z=q,e.width=Math.floor(A*I),e.height=Math.floor(q*I),rt===!0&&(e.style.width=A+"px",e.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Y*I,Z*I).floor()},this.setDrawingBufferSize=function(A,q,rt){Y=A,Z=q,I=rt,e.width=Math.floor(A*rt),e.height=Math.floor(q*rt),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(v)},this.getViewport=function(A){return A.copy(et)},this.setViewport=function(A,q,rt,at){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,q,rt,at),ct.viewport(v.copy(et).multiplyScalar(I).round())},this.getScissor=function(A){return A.copy(Q)},this.setScissor=function(A,q,rt,at){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,q,rt,at),ct.scissor(E.copy(Q).multiplyScalar(I).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){ct.setScissorTest(ft=A)},this.setOpaqueSort=function(A){D=A},this.setTransparentSort=function(A){z=A},this.getClearColor=function(A){return A.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(A=!0,q=!0,rt=!0){let at=0;if(A){let it=!1;if(R!==null){let Dt=R.texture.format;it=Dt===Gh||Dt===Vh||Dt===Hh}if(it){let Dt=R.texture.type,wt=Dt===hi||Dt===ai||Dt===Ic||Dt===Ni||Dt===zh||Dt===Bh,Ft=Bt.getClearColor(),Ht=Bt.getClearAlpha(),Zt=Ft.r,Jt=Ft.g,jt=Ft.b;wt?(u[0]=Zt,u[1]=Jt,u[2]=jt,u[3]=Ht,L.clearBufferuiv(L.COLOR,0,u)):(g[0]=Zt,g[1]=Jt,g[2]=jt,g[3]=Ht,L.clearBufferiv(L.COLOR,0,g))}else at|=L.COLOR_BUFFER_BIT}q&&(at|=L.DEPTH_BUFFER_BIT),rt&&(at|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),xt.dispose(),Mt.dispose(),N.dispose(),st.dispose(),S.dispose(),J.dispose(),Ot.dispose(),Ut.dispose(),K.dispose(),At.dispose(),At.removeEventListener("sessionstart",Qe),At.removeEventListener("sessionend",ue),tt&&(tt.dispose(),tt=null),Ve.stop()};function qt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=yt.autoReset,q=vt.enabled,rt=vt.autoUpdate,at=vt.needsUpdate,it=vt.type;Xt(),yt.autoReset=A,vt.enabled=q,vt.autoUpdate=rt,vt.needsUpdate=at,vt.type=it}function Lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){let q=A.target;q.removeEventListener("dispose",ot),Tt(q)}function Tt(A){It(A),N.remove(A)}function It(A){let q=N.get(A).programs;q!==void 0&&(q.forEach(function(rt){K.releaseProgram(rt)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,rt,at,it,Dt){q===null&&(q=_t);let wt=it.isMesh&&it.matrixWorld.determinant()<0,Ft=ht(A,q,rt,at,it);ct.setMaterial(at,wt);let Ht=rt.index,Zt=1;if(at.wireframe===!0){if(Ht=B.getWireframeAttribute(rt),Ht===void 0)return;Zt=2}let Jt=rt.drawRange,jt=rt.attributes.position,Te=Jt.start*Zt,an=(Jt.start+Jt.count)*Zt;Dt!==null&&(Te=Math.max(Te,Dt.start*Zt),an=Math.min(an,(Dt.start+Dt.count)*Zt)),Ht!==null?(Te=Math.max(Te,0),an=Math.min(an,Ht.count)):jt!=null&&(Te=Math.max(Te,0),an=Math.min(an,jt.count));let Oe=an-Te;if(Oe<0||Oe===1/0)return;Ot.setup(it,at,Ft,rt,Ht);let Fn,Me=$t;if(Ht!==null&&(Fn=M.get(Ht),Me=kt,Me.setIndex(Fn)),it.isMesh)at.wireframe===!0?(ct.setLineWidth(at.wireframeLinewidth*St()),Me.setMode(L.LINES)):Me.setMode(L.TRIANGLES);else if(it.isLine){let te=at.linewidth;te===void 0&&(te=1),ct.setLineWidth(te*St()),it.isLineSegments?Me.setMode(L.LINES):it.isLineLoop?Me.setMode(L.LINE_LOOP):Me.setMode(L.LINE_STRIP)}else it.isPoints?Me.setMode(L.POINTS):it.isSprite&&Me.setMode(L.TRIANGLES);if(it.isBatchedMesh)Me.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else if(it.isInstancedMesh)Me.renderInstances(Te,Oe,it.count);else if(rt.isInstancedBufferGeometry){let te=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Jo=Math.min(rt.instanceCount,te);Me.renderInstances(Te,Oe,Jo)}else Me.render(Te,Oe)};function Yt(A,q,rt){A.transparent===!0&&A.side===un&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,bi(A,q,rt),A.side=ui,A.needsUpdate=!0,bi(A,q,rt),A.side=un):bi(A,q,rt)}this.compile=function(A,q,rt=null){rt===null&&(rt=A),m=Mt.get(rt),m.init(),y.push(m),rt.traverseVisible(function(it){it.isLight&&it.layers.test(q.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),A!==rt&&A.traverseVisible(function(it){it.isLight&&it.layers.test(q.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),m.setupLights(x._useLegacyLights);let at=new Set;return A.traverse(function(it){let Dt=it.material;if(Dt)if(Array.isArray(Dt))for(let wt=0;wt<Dt.length;wt++){let Ft=Dt[wt];Yt(Ft,rt,it),at.add(Ft)}else Yt(Dt,rt,it),at.add(Dt)}),y.pop(),m=null,at},this.compileAsync=function(A,q,rt=null){let at=this.compile(A,q,rt);return new Promise(it=>{function Dt(){if(at.forEach(function(wt){N.get(wt).currentProgram.isReady()&&at.delete(wt)}),at.size===0){it(A);return}setTimeout(Dt,10)}nt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ce=null;function Ee(A){ce&&ce(A)}function Qe(){Ve.stop()}function ue(){Ve.start()}let Ve=new Zh;Ve.setAnimationLoop(Ee),typeof self!="undefined"&&Ve.setContext(self),this.setAnimationLoop=function(A){ce=A,At.setAnimationLoop(A),A===null?Ve.stop():Ve.start()},At.addEventListener("sessionstart",Qe),At.addEventListener("sessionend",ue),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(q),q=At.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,q,R),m=Mt.get(A,y.length),m.init(),y.push(m),mt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ct.setFromProjectionMatrix(mt),F=this.localClippingEnabled,X=pt.init(this.clippingPlanes,F),_=xt.get(A,f.length),_.init(),f.push(_),mn(A,q,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(D,z),this.info.render.frame++,X===!0&&pt.beginShadows();let rt=m.state.shadowsArray;if(vt.render(rt,A,q),X===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1)&&Bt.render(_,A),m.setupLights(x._useLegacyLights),q.isArrayCamera){let at=q.cameras;for(let it=0,Dt=at.length;it<Dt;it++){let wt=at[it];gr(_,A,wt,wt.viewport)}}else gr(_,A,q);R!==null&&(V.updateMultisampleRenderTarget(R),V.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(x,A,q),Ot.resetDefaultState(),C=-1,H=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function mn(A,q,rt,at){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ct.intersectsSprite(A)){at&&ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);let wt=J.update(A),Ft=A.material;Ft.visible&&_.push(A,wt,Ft,rt,ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ct.intersectsObject(A))){let wt=J.update(A),Ft=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ut.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ut.copy(wt.boundingSphere.center)),ut.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(Ft)){let Ht=wt.groups;for(let Zt=0,Jt=Ht.length;Zt<Jt;Zt++){let jt=Ht[Zt],Te=Ft[jt.materialIndex];Te&&Te.visible&&_.push(A,wt,Te,rt,ut.z,jt)}}else Ft.visible&&_.push(A,wt,Ft,rt,ut.z,null)}}let Dt=A.children;for(let wt=0,Ft=Dt.length;wt<Ft;wt++)mn(Dt[wt],q,rt,at)}function gr(A,q,rt,at){let it=A.opaque,Dt=A.transmissive,wt=A.transparent;m.setupLightsView(rt),X===!0&&pt.setGlobalState(x.clippingPlanes,rt),Dt.length>0&&Ns(it,Dt,q,rt),at&&ct.viewport(v.copy(at)),it.length>0&&Mi(it,q,rt),Dt.length>0&&Mi(Dt,q,rt),wt.length>0&&Mi(wt,q,rt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ns(A,q,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;let Dt=lt.isWebGL2;tt===null&&(tt=new Yn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")?Ks:hi,minFilter:Ui,samples:Dt?4:0})),x.getDrawingBufferSize(dt),Dt?tt.setSize(dt.x,dt.y):tt.setSize(Xa(dt.x),Xa(dt.y));let wt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(G),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let Ft=x.toneMapping;x.toneMapping=li,Mi(A,rt,at),V.updateMultisampleRenderTarget(tt),V.updateRenderTargetMipmap(tt);let Ht=!1;for(let Zt=0,Jt=q.length;Zt<Jt;Zt++){let jt=q[Zt],Te=jt.object,an=jt.geometry,Oe=jt.material,Fn=jt.group;if(Oe.side===un&&Te.layers.test(at.layers)){let Me=Oe.side;Oe.side=ke,Oe.needsUpdate=!0,Os(Te,rt,at,an,Oe,Fn),Oe.side=Me,Oe.needsUpdate=!0,Ht=!0}}Ht===!0&&(V.updateMultisampleRenderTarget(tt),V.updateRenderTargetMipmap(tt)),x.setRenderTarget(wt),x.setClearColor(G,P),x.toneMapping=Ft}function Mi(A,q,rt){let at=q.isScene===!0?q.overrideMaterial:null;for(let it=0,Dt=A.length;it<Dt;it++){let wt=A[it],Ft=wt.object,Ht=wt.geometry,Zt=at===null?wt.material:at,Jt=wt.group;Ft.layers.test(rt.layers)&&Os(Ft,q,rt,Ht,Zt,Jt)}}function Os(A,q,rt,at,it,Dt){A.onBeforeRender(x,q,rt,at,it,Dt),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),it.onBeforeRender(x,q,rt,at,A,Dt),it.transparent===!0&&it.side===un&&it.forceSinglePass===!1?(it.side=ke,it.needsUpdate=!0,x.renderBufferDirect(rt,q,at,it,A,Dt),it.side=ui,it.needsUpdate=!0,x.renderBufferDirect(rt,q,at,it,A,Dt),it.side=un):x.renderBufferDirect(rt,q,at,it,A,Dt),A.onAfterRender(x,q,rt,at,it,Dt)}function bi(A,q,rt){q.isScene!==!0&&(q=_t);let at=N.get(A),it=m.state.lights,Dt=m.state.shadowsArray,wt=it.state.version,Ft=K.getParameters(A,it.state,Dt,q,rt),Ht=K.getProgramCacheKey(Ft),Zt=at.programs;at.environment=A.isMeshStandardMaterial?q.environment:null,at.fog=q.fog,at.envMap=(A.isMeshStandardMaterial?S:st).get(A.envMap||at.environment),at.envMapRotation=at.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",ot),Zt=new Map,at.programs=Zt);let Jt=Zt.get(Ht);if(Jt!==void 0){if(at.currentProgram===Jt&&at.lightsStateVersion===wt)return O(A,Ft),Jt}else Ft.uniforms=K.getUniforms(A),A.onBuild(rt,Ft,x),A.onBeforeCompile(Ft,x),Jt=K.acquireProgram(Ft,Ht),Zt.set(Ht,Jt),at.uniforms=Ft.uniforms;let jt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(jt.clippingPlanes=pt.uniform),O(A,Ft),at.needsLights=Qt(A),at.lightsStateVersion=wt,at.needsLights&&(jt.ambientLightColor.value=it.state.ambient,jt.lightProbe.value=it.state.probe,jt.directionalLights.value=it.state.directional,jt.directionalLightShadows.value=it.state.directionalShadow,jt.spotLights.value=it.state.spot,jt.spotLightShadows.value=it.state.spotShadow,jt.rectAreaLights.value=it.state.rectArea,jt.ltc_1.value=it.state.rectAreaLTC1,jt.ltc_2.value=it.state.rectAreaLTC2,jt.pointLights.value=it.state.point,jt.pointLightShadows.value=it.state.pointShadow,jt.hemisphereLights.value=it.state.hemi,jt.directionalShadowMap.value=it.state.directionalShadowMap,jt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,jt.spotShadowMap.value=it.state.spotShadowMap,jt.spotLightMatrix.value=it.state.spotLightMatrix,jt.spotLightMap.value=it.state.spotLightMap,jt.pointShadowMap.value=it.state.pointShadowMap,jt.pointShadowMatrix.value=it.state.pointShadowMatrix),at.currentProgram=Jt,at.uniformsList=null,Jt}function Fs(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=ps.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function O(A,q){let rt=N.get(A);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function ht(A,q,rt,at,it){q.isScene!==!0&&(q=_t),V.resetTextureUnits();let Dt=q.fog,wt=at.isMeshStandardMaterial?q.environment:null,Ft=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:pi,Ht=(at.isMeshStandardMaterial?S:st).get(at.envMap||wt),Zt=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Jt=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),jt=!!rt.morphAttributes.position,Te=!!rt.morphAttributes.normal,an=!!rt.morphAttributes.color,Oe=li;at.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Oe=x.toneMapping);let Fn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Me=Fn!==void 0?Fn.length:0,te=N.get(at),Jo=m.state.lights;if(X===!0&&(F===!0||A!==H)){let gn=A===H&&at.id===C;pt.setState(at,A,gn)}let _e=!1;at.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Jo.state.version||te.outputColorSpace!==Ft||it.isBatchedMesh&&te.batching===!1||!it.isBatchedMesh&&te.batching===!0||it.isInstancedMesh&&te.instancing===!1||!it.isInstancedMesh&&te.instancing===!0||it.isSkinnedMesh&&te.skinning===!1||!it.isSkinnedMesh&&te.skinning===!0||it.isInstancedMesh&&te.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&te.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&te.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&te.instancingMorph===!1&&it.morphTexture!==null||te.envMap!==Ht||at.fog===!0&&te.fog!==Dt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==pt.numPlanes||te.numIntersection!==pt.numIntersection)||te.vertexAlphas!==Zt||te.vertexTangents!==Jt||te.morphTargets!==jt||te.morphNormals!==Te||te.morphColors!==an||te.toneMapping!==Oe||lt.isWebGL2===!0&&te.morphTargetsCount!==Me)&&(_e=!0):(_e=!0,te.__version=at.version);let Si=te.currentProgram;_e===!0&&(Si=bi(at,q,it));let Qc=!1,zs=!1,Ko=!1,Xe=Si.getUniforms(),wi=te.uniforms;if(ct.useProgram(Si.program)&&(Qc=!0,zs=!0,Ko=!0),at.id!==C&&(C=at.id,zs=!0),Qc||H!==A){Xe.setValue(L,"projectionMatrix",A.projectionMatrix),Xe.setValue(L,"viewMatrix",A.matrixWorldInverse);let gn=Xe.map.cameraPosition;gn!==void 0&&gn.setValue(L,ut.setFromMatrixPosition(A.matrixWorld)),lt.logarithmicDepthBuffer&&Xe.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Xe.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,zs=!0,Ko=!0)}if(it.isSkinnedMesh){Xe.setOptional(L,it,"bindMatrix"),Xe.setOptional(L,it,"bindMatrixInverse");let gn=it.skeleton;gn&&(lt.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Xe.setValue(L,"boneTexture",gn.boneTexture,V)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}it.isBatchedMesh&&(Xe.setOptional(L,it,"batchingTexture"),Xe.setValue(L,"batchingTexture",it._matricesTexture,V));let jo=rt.morphAttributes;if((jo.position!==void 0||jo.normal!==void 0||jo.color!==void 0&&lt.isWebGL2===!0)&&gt.update(it,rt,Si),(zs||te.receiveShadow!==it.receiveShadow)&&(te.receiveShadow=it.receiveShadow,Xe.setValue(L,"receiveShadow",it.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(wi.envMap.value=Ht,wi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),zs&&(Xe.setValue(L,"toneMappingExposure",x.toneMappingExposure),te.needsLights&&Rt(wi,Ko),Dt&&at.fog===!0&&$.refreshFogUniforms(wi,Dt),$.refreshMaterialUniforms(wi,at,I,Z,tt),ps.upload(L,Fs(te),wi,V)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ps.upload(L,Fs(te),wi,V),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Xe.setValue(L,"center",it.center),Xe.setValue(L,"modelViewMatrix",it.modelViewMatrix),Xe.setValue(L,"normalMatrix",it.normalMatrix),Xe.setValue(L,"modelMatrix",it.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let gn=at.uniformsGroups;for(let Qo=0,Ju=gn.length;Qo<Ju;Qo++)if(lt.isWebGL2){let tl=gn[Qo];Ut.update(tl,Si),Ut.bind(tl,Si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Si}function Rt(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Qt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,q,rt){N.get(A.texture).__webglTexture=q,N.get(A.depthTexture).__webglTexture=rt;let at=N.get(A);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=rt===void 0,at.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,q){let rt=N.get(A);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,rt=0){R=A,T=q,w=rt;let at=!0,it=null,Dt=!1,wt=!1;if(A){let Ht=N.get(A);Ht.__useDefaultFramebuffer!==void 0?(ct.bindFramebuffer(L.FRAMEBUFFER,null),at=!1):Ht.__webglFramebuffer===void 0?V.setupRenderTarget(A):Ht.__hasExternalTextures&&V.rebindTextures(A,N.get(A.texture).__webglTexture,N.get(A.depthTexture).__webglTexture);let Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(wt=!0);let Jt=N.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?it=Jt[q][rt]:it=Jt[q],Dt=!0):lt.isWebGL2&&A.samples>0&&V.useMultisampledRTT(A)===!1?it=N.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?it=Jt[rt]:it=Jt,v.copy(A.viewport),E.copy(A.scissor),U=A.scissorTest}else v.copy(et).multiplyScalar(I).floor(),E.copy(Q).multiplyScalar(I).floor(),U=ft;if(ct.bindFramebuffer(L.FRAMEBUFFER,it)&&lt.drawBuffers&&at&&ct.drawBuffers(A,it),ct.viewport(v),ct.scissor(E),ct.setScissorTest(U),Dt){let Ht=N.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ht.__webglTexture,rt)}else if(wt){let Ht=N.get(A.texture),Zt=q||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.__webglTexture,rt||0,Zt)}C=-1},this.readRenderTargetPixels=function(A,q,rt,at,it,Dt,wt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=N.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(Ft=Ft[wt]),Ft){ct.bindFramebuffer(L.FRAMEBUFFER,Ft);try{let Ht=A.texture,Zt=Ht.format,Jt=Ht.type;if(Zt!==Tn&&zt.convert(Zt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=Jt===Ks&&(nt.has("EXT_color_buffer_half_float")||lt.isWebGL2&&nt.has("EXT_color_buffer_float"));if(Jt!==hi&&zt.convert(Jt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===Un&&(lt.isWebGL2||nt.has("OES_texture_float")||nt.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-at&&rt>=0&&rt<=A.height-it&&L.readPixels(q,rt,at,it,zt.convert(Zt),zt.convert(Jt),Dt)}finally{let Ht=R!==null?N.get(R).__webglFramebuffer:null;ct.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(A,q,rt=0){let at=Math.pow(2,-rt),it=Math.floor(q.image.width*at),Dt=Math.floor(q.image.height*at);V.setTexture2D(q,0),L.copyTexSubImage2D(L.TEXTURE_2D,rt,0,0,A.x,A.y,it,Dt),ct.unbindTexture()},this.copyTextureToTexture=function(A,q,rt,at=0){let it=q.image.width,Dt=q.image.height,wt=zt.convert(rt.format),Ft=zt.convert(rt.type);V.setTexture2D(rt,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,rt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,rt.unpackAlignment),q.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,at,A.x,A.y,it,Dt,wt,Ft,q.image.data):q.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,at,A.x,A.y,q.mipmaps[0].width,q.mipmaps[0].height,wt,q.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,at,A.x,A.y,wt,Ft,q.image),at===0&&rt.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(A,q,rt,at,it=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Dt=Math.round(A.max.x-A.min.x),wt=Math.round(A.max.y-A.min.y),Ft=A.max.z-A.min.z+1,Ht=zt.convert(at.format),Zt=zt.convert(at.type),Jt;if(at.isData3DTexture)V.setTexture3D(at,0),Jt=L.TEXTURE_3D;else if(at.isDataArrayTexture||at.isCompressedArrayTexture)V.setTexture2DArray(at,0),Jt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,at.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,at.unpackAlignment);let jt=L.getParameter(L.UNPACK_ROW_LENGTH),Te=L.getParameter(L.UNPACK_IMAGE_HEIGHT),an=L.getParameter(L.UNPACK_SKIP_PIXELS),Oe=L.getParameter(L.UNPACK_SKIP_ROWS),Fn=L.getParameter(L.UNPACK_SKIP_IMAGES),Me=rt.isCompressedTexture?rt.mipmaps[it]:rt.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,A.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,A.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,A.min.z),rt.isDataTexture||rt.isData3DTexture?L.texSubImage3D(Jt,it,q.x,q.y,q.z,Dt,wt,Ft,Ht,Zt,Me.data):at.isCompressedArrayTexture?L.compressedTexSubImage3D(Jt,it,q.x,q.y,q.z,Dt,wt,Ft,Ht,Me.data):L.texSubImage3D(Jt,it,q.x,q.y,q.z,Dt,wt,Ft,Ht,Zt,Me),L.pixelStorei(L.UNPACK_ROW_LENGTH,jt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te),L.pixelStorei(L.UNPACK_SKIP_PIXELS,an),L.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Fn),it===0&&at.generateMipmaps&&L.generateMipmap(Jt),ct.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?V.setTextureCube(A,0):A.isData3DTexture?V.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?V.setTexture2DArray(A,0):V.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,ct.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Uc?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===Po?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ac=class extends Qs{};ac.prototype.isWebGL1Renderer=!0;var uo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fo=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var cc=class extends nn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ge,h=Ge,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new ae,Th=new ae,zr=[],Ah=new $n,tx=new ae,Xs=new se,qs=new fi,ys=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Ah.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Ah)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),qs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),Th.multiplyMatrices(n,as),Xs.matrixWorld=Th,Xs.raycast(t,zr);for(let o=0,a=zr.length;o<a;o++){let l=zr[o];l.instanceId=r,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(s*this.count),s,this.count,kh,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var tr=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rh=new ae,lc=new no,Br=new fi,kr=new W,Ms=class extends He{constructor(t=new ye,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Rh.copy(s).invert(),lc.copy(t.ray).applyMatrix4(Rh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=p,_=u;g<_;g++){let m=c.getX(g);kr.fromBufferAttribute(d,m),Ch(kr,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=p,_=u;g<_;g++)kr.fromBufferAttribute(d,g),Ch(kr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ch(i,t,e,n,s,r,o){let a=lc.distanceSqToPoint(i);if(a<e){let l=new W;lc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var Jn=class extends nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],o=[],a=new W,l=new ae;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos($e(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends er{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hr=new W,Da=new Oc,Ua=new Oc,Na=new Oc,uc=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Da.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,g,_,m),Ua.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,g,_,m),Na.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Ua.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Na.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(Da.calc(l),Ua.calc(l),Na.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ph(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ex(i,t){let e=1-i;return e*e*t}function nx(i,t){return 2*(1-i)*i*t}function ix(i,t){return i*i*t}function $s(i,t,e,n){return ex(i,t)+nx(i,e)+ix(i,n)}function sx(i,t){let e=1-i;return e*e*e*t}function rx(i,t){let e=1-i;return 3*e*e*i*t}function ox(i,t){return 3*(1-i)*i*i*t}function ax(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return sx(i,t)+rx(i,e)+ox(i,n)+ax(i,s)}var mo=class extends yn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,s.x,r.x,o.x,a.x),Zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends yn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,s.x,r.x,o.x,a.x),Zs(t,s.y,r.y,o.y,a.y),Zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends yn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends yn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends yn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends yn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y),$s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ph(a,l.x,c.x,h.x,d.x),Ph(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:uc,CubicBezierCurve:mo,CubicBezierCurve3:dc,EllipseCurve:er,LineCurve:go,LineCurve3:fc,QuadraticBezierCurve:xo,QuadraticBezierCurve3:pc,SplineCurve:_o}),gc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new mc[s.type]().fromJSON(s))}return this}},vo=class extends gc{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new go(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new xo(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new mo(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new er(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var yo=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bs=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],g=0,_=[],m=n/2,f=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(u,2));function y(){let b=new W,T=new W,w=0,R=(e-t)/n;for(let C=0;C<=r;C++){let H=[],v=C/r,E=v*(e-t)+t;for(let U=0;U<=s;U++){let G=U/s,P=G*l+a,Y=Math.sin(P),Z=Math.cos(P);T.x=E*Y,T.y=-v*n+m,T.z=E*Z,d.push(T.x,T.y,T.z),b.set(Y,R,Z).normalize(),p.push(b.x,b.y,b.z),u.push(G,1-v),H.push(g++)}_.push(H)}for(let C=0;C<s;C++)for(let H=0;H<r;H++){let v=_[H][C],E=_[H+1][C],U=_[H+1][C+1],G=_[H][C+1];h.push(v,E,G),h.push(E,U,G),w+=6}c.addGroup(f,w,0),f+=w}function x(b){let T=g,w=new Et,R=new W,C=0,H=b===!0?t:e,v=b===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*v,0),p.push(0,v,0),u.push(.5,.5),g++;let E=g;for(let U=0;U<=s;U++){let P=U/s*l+a,Y=Math.cos(P),Z=Math.sin(P);R.x=H*Z,R.y=m*v,R.z=H*Y,d.push(R.x,R.y,R.z),p.push(0,v,0),w.x=Y*.5+.5,w.y=Z*.5*v+.5,u.push(w.x,w.y),g++}for(let U=0;U<s;U++){let G=T+U,P=E+U;b===!0?h.push(P,P+1,G):h.push(P+1,P,G),C+=3}c.addGroup(f,C,b===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xc=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new W,b=new W,T=new W;for(let w=0;w<e.length;w+=3)u(e[w+0],x),u(e[w+1],b),u(e[w+2],T),l(x,b,T,y)}function l(y,x,b,T){let w=T+1,R=[];for(let C=0;C<=w;C++){R[C]=[];let H=y.clone().lerp(b,C/w),v=x.clone().lerp(b,C/w),E=w-C;for(let U=0;U<=E;U++)U===0&&C===w?R[C][U]=H:R[C][U]=H.clone().lerp(v,U/E)}for(let C=0;C<w;C++)for(let H=0;H<2*(w-C)-1;H++){let v=Math.floor(H/2);H%2===0?(p(R[C][v+1]),p(R[C+1][v]),p(R[C][v])):(p(R[C][v+1]),p(R[C+1][v+1]),p(R[C+1][v]))}}function c(y){let x=new W;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){let y=new W;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;o.push(b,1-T)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let x=o[y+0],b=o[y+2],T=o[y+4],w=Math.max(x,b,T),R=Math.min(x,b,T);w>.9&&R<.1&&(x<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function u(y,x){let b=y*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function g(){let y=new W,x=new W,b=new W,T=new W,w=new Et,R=new Et,C=new Et;for(let H=0,v=0;H<r.length;H+=9,v+=6){y.set(r[H+0],r[H+1],r[H+2]),x.set(r[H+3],r[H+4],r[H+5]),b.set(r[H+6],r[H+7],r[H+8]),w.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),T.copy(y).add(x).add(b).divideScalar(3);let E=m(T);_(w,v+0,y,E),_(R,v+2,x,E),_(C,v+4,b,E)}}function _(y,x,b,T){T<0&&y.x===1&&(o[x]=y.x-1),b.x===0&&b.z===0&&(o[x]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var zi=class extends vo{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vo().fromJSON(s))}return this}},cx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=eu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,p,u;if(n&&(r=fx(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>h&&(h=p);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return nr(r,o,e,a,l,u,0),o}};function eu(i,t,e,n,s){let r,o;if(s===wx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Lh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Lh(r,i[r],i[r+1],o);return o&&Io(o,o.next)&&(sr(o),o=o.next),o}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Io(e,e.next)||be(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_x(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?hx(i,n,s,r):lx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),sr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ux(Bi(i),t,e),nr(i,t,e,n,s,r,2)):o===2&&dx(i,t,e,n,s,r):nr(Bi(i),t,e,n,s,r,1);break}}}function lx(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,u=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=u&&us(s,a,r,l,o,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,u=a<l?a<c?a:c:l<c?l:c,g=h<d?h<p?h:p:d<p?d:p,_=a>l?a>c?a:c:l>c?l:c,m=h>d?h>p?h:p:d>p?d:p,f=_c(u,g,t,e,n),y=_c(_,m,t,e,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=f&&b&&b.z<=y;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&us(a,h,l,d,c,p,x.x,x.y)&&be(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=u&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&us(a,h,l,d,c,p,b.x,b.y)&&be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=f;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&us(a,h,l,d,c,p,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=u&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&us(a,h,l,d,c,p,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ux(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Io(s,r)&&nu(s,n,n.next,r)&&ir(s,r)&&ir(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),sr(n),sr(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function dx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mx(o,a)){let l=iu(o,a);o=Bi(o,o.next),l=Bi(l,l.next),nr(o,t,e,n,s,r,0),nr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=eu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(yx(c));for(s.sort(px),r=0;r<s.length;r++)e=mx(s[r],e);return e}function px(i,t){return i.x-t.x}function mx(i,t){let e=gx(i,t);if(!e)return t;let n=iu(e,i);return Bi(n,n.next),Bi(e,e.next)}function gx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&us(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),ir(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&xx(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function xx(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function _x(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function us(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Mx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bx(i,t)&&(ir(i,t)&&ir(t,i)&&Sx(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||Io(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Io(i,t){return i.x===t.x&&i.y===t.y}function nu(i,t,e,n){let s=Gr(be(i,t,e)),r=Gr(be(i,t,n)),o=Gr(be(e,n,i)),a=Gr(be(e,n,t));return!!(s!==r&&o!==a||s===0&&Vr(i,e,t)||r===0&&Vr(i,n,t)||o===0&&Vr(e,i,n)||a===0&&Vr(e,t,n))}function Vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gr(i){return i>0?1:i<0?-1:0}function bx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ir(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function Sx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function iu(i,t){let e=new vc(i.i,i.x,i.y),n=new vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lh(i,t,e,n){let s=new vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Js=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ih(t),Dh(n,t);let o=t.length;e.forEach(Ih);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Dh(n,e[l]);let a=cx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ih(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends ye{constructor(t=new zi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ex,x,b=!1,T,w,R,C;f&&(x=f.getSpacedPoints(h),b=!0,p=!1,T=f.computeFrenetFrames(h,!1),w=new W,R=new W,C=new W),p||(m=0,u=0,g=0,_=0);let H=a.extractPoints(c),v=H.shape,E=H.holes;if(!Js.isClockWise(v)){v=v.reverse();for(let L=0,j=E.length;L<j;L++){let nt=E[L];Js.isClockWise(nt)&&(E[L]=nt.reverse())}}let G=Js.triangulateShape(v,E),P=v;for(let L=0,j=E.length;L<j;L++){let nt=E[L];v=v.concat(nt)}function Y(L,j,nt){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(j,nt)}let Z=v.length,I=G.length;function D(L,j,nt){let lt,ct,yt,N=L.x-j.x,V=L.y-j.y,st=nt.x-L.x,S=nt.y-L.y,M=N*N+V*V,B=N*S-V*st;if(Math.abs(B)>Number.EPSILON){let J=Math.sqrt(M),K=Math.sqrt(st*st+S*S),$=j.x-V/J,xt=j.y+N/J,Mt=nt.x-S/K,pt=nt.y+st/K,vt=((Mt-$)*S-(pt-xt)*st)/(N*S-V*st);lt=$+N*vt-L.x,ct=xt+V*vt-L.y;let Bt=lt*lt+ct*ct;if(Bt<=2)return new Et(lt,ct);yt=Math.sqrt(Bt/2)}else{let J=!1;N>Number.EPSILON?st>Number.EPSILON&&(J=!0):N<-Number.EPSILON?st<-Number.EPSILON&&(J=!0):Math.sign(V)===Math.sign(S)&&(J=!0),J?(lt=-V,ct=N,yt=Math.sqrt(M)):(lt=N,ct=V,yt=Math.sqrt(M/2))}return new Et(lt/yt,ct/yt)}let z=[];for(let L=0,j=P.length,nt=j-1,lt=L+1;L<j;L++,nt++,lt++)nt===j&&(nt=0),lt===j&&(lt=0),z[L]=D(P[L],P[nt],P[lt]);let et=[],Q,ft=z.concat();for(let L=0,j=E.length;L<j;L++){let nt=E[L];Q=[];for(let lt=0,ct=nt.length,yt=ct-1,N=lt+1;lt<ct;lt++,yt++,N++)yt===ct&&(yt=0),N===ct&&(N=0),Q[lt]=D(nt[lt],nt[yt],nt[N]);et.push(Q),ft=ft.concat(Q)}for(let L=0;L<m;L++){let j=L/m,nt=u*Math.cos(j*Math.PI/2),lt=g*Math.sin(j*Math.PI/2)+_;for(let ct=0,yt=P.length;ct<yt;ct++){let N=Y(P[ct],z[ct],lt);mt(N.x,N.y,-nt)}for(let ct=0,yt=E.length;ct<yt;ct++){let N=E[ct];Q=et[ct];for(let V=0,st=N.length;V<st;V++){let S=Y(N[V],Q[V],lt);mt(S.x,S.y,-nt)}}}let Ct=g+_;for(let L=0;L<Z;L++){let j=p?Y(v[L],ft[L],Ct):v[L];b?(R.copy(T.normals[0]).multiplyScalar(j.x),w.copy(T.binormals[0]).multiplyScalar(j.y),C.copy(x[0]).add(R).add(w),mt(C.x,C.y,C.z)):mt(j.x,j.y,0)}for(let L=1;L<=h;L++)for(let j=0;j<Z;j++){let nt=p?Y(v[j],ft[j],Ct):v[j];b?(R.copy(T.normals[L]).multiplyScalar(nt.x),w.copy(T.binormals[L]).multiplyScalar(nt.y),C.copy(x[L]).add(R).add(w),mt(C.x,C.y,C.z)):mt(nt.x,nt.y,d/h*L)}for(let L=m-1;L>=0;L--){let j=L/m,nt=u*Math.cos(j*Math.PI/2),lt=g*Math.sin(j*Math.PI/2)+_;for(let ct=0,yt=P.length;ct<yt;ct++){let N=Y(P[ct],z[ct],lt);mt(N.x,N.y,d+nt)}for(let ct=0,yt=E.length;ct<yt;ct++){let N=E[ct];Q=et[ct];for(let V=0,st=N.length;V<st;V++){let S=Y(N[V],Q[V],lt);b?mt(S.x,S.y+x[h-1].y,x[h-1].x+nt):mt(S.x,S.y,d+nt)}}}X(),F();function X(){let L=s.length/3;if(p){let j=0,nt=Z*j;for(let lt=0;lt<I;lt++){let ct=G[lt];dt(ct[2]+nt,ct[1]+nt,ct[0]+nt)}j=h+m*2,nt=Z*j;for(let lt=0;lt<I;lt++){let ct=G[lt];dt(ct[0]+nt,ct[1]+nt,ct[2]+nt)}}else{for(let j=0;j<I;j++){let nt=G[j];dt(nt[2],nt[1],nt[0])}for(let j=0;j<I;j++){let nt=G[j];dt(nt[0]+Z*h,nt[1]+Z*h,nt[2]+Z*h)}}n.addGroup(L,s.length/3-L,0)}function F(){let L=s.length/3,j=0;tt(P,j),j+=P.length;for(let nt=0,lt=E.length;nt<lt;nt++){let ct=E[nt];tt(ct,j),j+=ct.length}n.addGroup(L,s.length/3-L,1)}function tt(L,j){let nt=L.length;for(;--nt>=0;){let lt=nt,ct=nt-1;ct<0&&(ct=L.length-1);for(let yt=0,N=h+m*2;yt<N;yt++){let V=Z*yt,st=Z*(yt+1),S=j+lt+V,M=j+ct+V,B=j+ct+st,J=j+lt+st;ut(S,M,B,J)}}}function mt(L,j,nt){l.push(L),l.push(j),l.push(nt)}function dt(L,j,nt){_t(L),_t(j),_t(nt);let lt=s.length/3,ct=y.generateTopUV(n,s,lt-3,lt-2,lt-1);St(ct[0]),St(ct[1]),St(ct[2])}function ut(L,j,nt,lt){_t(L),_t(j),_t(lt),_t(j),_t(nt),_t(lt);let ct=s.length/3,yt=y.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);St(yt[0]),St(yt[1]),St(yt[3]),St(yt[1]),St(yt[2]),St(yt[3])}function _t(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function St(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mc[s.type]().fromJSON(s)),new i(n,t.options)}},Ex={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-d),new Et(p,1-g),new Et(_,1-f)]:[new Et(a,1-l),new Et(h,1-d),new Et(u,1-g),new Et(m,1-f)]}};function Tx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mo=class i extends xc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var bo=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,p=(e-t)/s,u=new W,g=new Et;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let f=r+m/n*o;u.x=d*Math.cos(f),u.y=d*Math.sin(f),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=p}for(let _=0;_<s;_++){let m=_*(n+1);for(let f=0;f<n;f++){let y=f+m,x=y,b=y+n+1,T=y+n+2,w=y+1;a.push(x,b,w),a.push(b,T,w)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var So=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new W,p=new W,u=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let y=[],x=f/n,b=0;f===0&&o===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let w=T/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(w+b,1-x),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let x=h[f][y+1],b=h[f][y],T=h[f+1][y],w=h[f+1][y+1];(f!==0||o>0)&&u.push(x,b,w),(f!==n-1||l<Math.PI)&&u.push(b,T,w)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class extends Zn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ze=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,a=2*e-n;break;case Ol:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:o=t,l=2*n-e;break;case Ol:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-p*m+2*p*_-p*g,y=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,x=(-1-u)*m+(1.5+u)*_+.5*g,b=u*m-u*_;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+y*o[c+T]+x*o[l+T]+b*o[d+T];return r}},Mc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},bc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case Yr:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ax(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,u=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[p+g]||_!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Yr;var ki=class extends An{};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=qr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends An{};Sc.prototype.ValueTypeName="color";var wc=class extends An{};wc.prototype.ValueTypeName="number";var Ec=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},rr=class extends An{InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.DefaultInterpolation=Yr;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends An{};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=qr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends An{};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Rx=new Ac,Rc=class{constructor(t){this.manager=t!==void 0?t:Rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Eo=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oa=new ae,Uh=new W,Nh=new W,Cc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pc=class extends Cc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fc="\\[\\]\\.:\\/",Cx=new RegExp("["+Fc+"]","g"),zc="[^"+Fc+"]",Px="[^"+Fc.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",zc),Ix=/(WCOD+)?/.source.replace("WCOD",Px),Dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),Nx=new RegExp("^"+Lx+Ix+Dx+Ux+"$"),Ox=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cx,"")}static parseTrackName(t){let e=Nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Lc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var le=i=>-210+i*60,As=["RRCCCRR","RPCDCPR","CCDDDCC","CDDZDDC","CCDDDCC","RPCWCPR","RRCCCRR"],Le=[{id:"hatch",name:"Zippy Hatch",blurb:"The trusty first ride. Nimble enough, forgiving enough.",level:1,price:0,speed:18,accel:10.5,turn:2.35,grip:9,armor:1,cargo:1,length:4,width:2.1,boost:1,engine:1},{id:"scooter",name:"Dash Scooter",blurb:"Tiny, twitchy and quick off the line. Handle crashes with care.",level:2,price:400,speed:20.2,accel:15.8,turn:3,grip:10,armor:.65,cargo:1,length:2.4,width:1,boost:1,engine:1.7},{id:"pickup",name:"Haul Pickup",blurb:"Carry two orders at once and shrug off fender benders.",level:3,price:1200,speed:20.9,accel:12,turn:2.3,grip:8.5,armor:1.45,cargo:2,length:4.8,width:2.25,boost:1.1,engine:.85},{id:"truck",name:"Big Mover",blurb:"Three orders in the back. Heavy, steady, nearly unbreakable.",level:4,price:2800,speed:20.2,accel:10.1,turn:2.1,grip:9.5,armor:2.1,cargo:3,length:5.8,width:2.4,boost:1.2,engine:.7},{id:"gt",name:"Velocity GT",blurb:"A courier with a racing licence. Very fast, very drifty.",level:5,price:5e3,speed:26.6,accel:16.5,turn:2.6,grip:7.5,armor:1,cargo:2,length:4.4,width:2.2,boost:1.25,engine:1.25},{id:"comet",name:"Comet EV",blurb:"Next-generation electric hauler. The best of everything.",level:7,price:9e3,speed:28.8,accel:19.5,turn:2.75,grip:10,armor:1.5,cargo:3,length:4.6,width:2.25,boost:1.4,engine:2.1}],Vi=[16734798,16757278,3129201,2074848,8019199,16740277,15922424,2830402],mi=[{id:"engine",name:"Engine",desc:"Higher top speed and sharper acceleration",max:5,base:180},{id:"handling",name:"Handling",desc:"Tighter turning and more tyre grip",max:5,base:150},{id:"armor",name:"Suspension",desc:"Packages take less damage in crashes",max:5,base:130},{id:"boost",name:"Nitro",desc:"Longer boost that recharges faster",max:5,base:160},{id:"cargo",name:"Cargo Rack",desc:"Carry one more order per level",max:2,base:700}];function ar(i,t,e){let n=1+Le.indexOf(i)*.3;return Math.round(t.base*(e+1)*n/10)*10}function Rs(i,t){return{speed:i.speed*(1+.055*t.engine),accel:i.accel*(1+.09*t.engine),turn:i.turn*(1+.05*t.handling),grip:i.grip*(1+.08*t.handling),armor:i.armor*(1+.2*t.armor),boostTime:2.2*i.boost*(1+.16*t.boost),boostRegen:.035*(1+.22*t.boost),cargo:i.cargo+t.cargo}}var Do=i=>200*(i-1)*i;function jn(i){let t=1;for(;i>=Do(t+1);)t++;return t}var fn={standard:{label:"Standard",color:16757278,css:"#ffb21e",pay:1,damage:1},express:{label:"Express",color:16732067,css:"#ff4fa3",pay:1.55,damage:1},fragile:{label:"Fragile",color:3528447,css:"#35d6ff",pay:1.45,damage:2.2},gold:{label:"Golden",color:16773222,css:"#ffe14d",pay:2.5,damage:1}},Bc=30,su=50,gi=25,ru=1500,ou=90,Uo=45,No=6,Oo=i=>Math.min(2.5,1+.2*Math.max(0,i-1));var Fo=null,au=!1,xi=(i,t)=>{var e;if(!Fo)return t;try{return i(Fo)}catch(n){return console.info("CrazyGames SDK call skipped:",(e=n==null?void 0:n.message)!=null?e:n),t}},pn={async init(){var t,e;let i=(t=window.CrazyGames)==null?void 0:t.SDK;if(i)try{await Promise.race([i.init(),new Promise((n,s)=>setTimeout(()=>s(new Error("init timed out")),4e3))]),i.environment!=="disabled"&&(Fo=i)}catch(n){console.info("CrazyGames SDK unavailable:",(e=n==null?void 0:n.message)!=null?e:n)}},get active(){return!!Fo},loadingStart:()=>xi(i=>i.game.loadingStart()),loadingStop:()=>xi(i=>i.game.loadingStop()),setPlaying(i){i!==au&&(au=i,xi(t=>i?t.game.gameplayStart():t.game.gameplayStop()))},happytime:()=>xi(i=>i.game.happytime()),watchMute(i){xi(t=>{var e;i(!!((e=t.game.settings)!=null&&e.muteAudio)),t.game.addSettingsChangeListener(n=>i(!!(n!=null&&n.muteAudio)))})},get device(){return xi(i=>{var t,e;return(e=(t=i.user.systemInfo)==null?void 0:t.device)==null?void 0:e.type},null)},getItem(i){let t=xi(e=>e.data.getItem(i),void 0);return t!=null?t:localStorage.getItem(i)},setItem(i,t){xi(e=>e.data.setItem(i,t)),localStorage.setItem(i,t)}};var cu=[100,150,200,250,300,400,500],zo=[{id:"deliveries",text:i=>`Make ${i} deliveries`,targets:[6,8,10],reward:150},{id:"combo",text:i=>`Reach a ${i}\xD7 combo chain`,targets:[3,4,5],reward:150},{id:"express",text:i=>`Deliver ${i} express parcels`,targets:[2,3],reward:180},{id:"air",text:i=>`Get big air ${i} times`,targets:[2,3,4],reward:160},{id:"near",text:i=>`Get ${i} near misses`,targets:[4,6,8],reward:160},{id:"shift",text:i=>`Earn $${i} in one shift`,targets:[500,700,900],reward:200},{id:"star",text:()=>"Find a hidden star",targets:[1],reward:150}],hu=zo.map(i=>i.id);function lu(i=new Date){return Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}var cr=i=>cu[Math.min(Math.max(i,1),cu.length)-1];function uu(i,{allStarsFound:t=()=>!1}={}){let e=()=>i.data.daily;function n(){let s=e(),r=lu();if(s.challengeDay!==r||s.challenges.length!==3){let o=r*2654435761>>>0,a=()=>(o=o*1664525+1013904223>>>0,o/4294967296),l=zo.filter(h=>h.id!=="star"||!t()),c=[];for(;c.length<3;){let h=l[Math.floor(a()*l.length)];c.some(d=>d.id===h.id)||c.push(h)}s.challengeDay=r,s.challenges=c.map(h=>({id:h.id,target:h.targets[Math.floor(a()*h.targets.length)],progress:0,done:!1})),i.write()}return s.challenges.map(o=>{let a=zo.find(l=>l.id===o.id);return zn(cn({},o),{text:a.text(o.target),reward:a.reward})})}return{challenges:n,get streak(){return e().streak},get tomorrow(){return cr(e().streak+1)},checkIn(s,{welcome:r=!0}={}){let o=e(),a=lu();return o.day===a||(o.streak=o.day===a-1?o.streak+1:1,o.day=a,s&&(o.deferred=r),i.write(),s)?null:{amount:cr(o.streak),streak:o.streak,tomorrow:cr(o.streak+1)}},takeDeferred(){let s=e();return s.deferred?(s.deferred=!1,i.write(),{amount:cr(s.streak),streak:s.streak,tomorrow:cr(s.streak+1)}):null},progress(s,r=1,o="add"){n();let a=[];for(let l of e().challenges)if(!(l.id!==s||l.done)&&(l.progress=o==="max"?Math.max(l.progress,r):l.progress+r,l.progress>=l.target)){l.progress=l.target,l.done=!0;let c=zo.find(h=>h.id===s);a.push({text:c.text(l.target),reward:c.reward})}return(a.length||o==="add")&&i.write(),a}}}var du="deliveryRush3D.v1",Fx=()=>Object.fromEntries(mi.map(i=>[i.id,0]));function Bo(){return{money:0,xp:0,owned:["hatch"],selected:"hatch",upgrades:Object.fromEntries(Le.map(i=>[i.id,Fx()])),paint:Object.fromEntries(Le.map((i,t)=>[i.id,t%Vi.length])),tokens:[],daily:{day:-1,streak:0,challengeDay:-1,challenges:[],deferred:!1},stats:{deliveries:0,shifts:0,bestEarnings:0,bestCombo:0,bestDeliveries:0,distance:0},settings:{sfx:.8,music:.45,quality:"auto",time:"auto",camera:0,shake:!0,muted:!1,steer:"slider",touchSize:"normal",autoGas:null,swap:!1,controlsChosen:!1}}}var Mn=(i,t,e=0,n=1e12)=>Number.isFinite(i)?Math.min(n,Math.max(e,i)):t;function zx(i){var s,r,o,a;let t=Bo();if(!i||typeof i!="object")return t;t.money=Math.floor(Mn(i.money,0)),t.xp=Math.floor(Mn(i.xp,0)),Array.isArray(i.owned)&&(t.owned=Le.map(l=>l.id).filter(l=>l==="hatch"||i.owned.includes(l))),t.owned.includes(i.selected)&&(t.selected=i.selected);for(let l of Le){for(let c of mi)t.upgrades[l.id][c.id]=Math.floor(Mn((r=(s=i.upgrades)==null?void 0:s[l.id])==null?void 0:r[c.id],0,0,c.max));t.paint[l.id]=Math.floor(Mn((o=i.paint)==null?void 0:o[l.id],t.paint[l.id],0,Vi.length-1))}Array.isArray(i.tokens)&&(t.tokens=[...new Set(i.tokens.filter(l=>Number.isInteger(l)&&l>=0&&l<gi))]);for(let l of Object.keys(t.stats))t.stats[l]=Mn((a=i.stats)==null?void 0:a[l],0);let e=i.settings||{};t.settings.sfx=Mn(e.sfx,t.settings.sfx,0,1),t.settings.music=Mn(e.music,t.settings.music,0,1),["auto","low","medium","high"].includes(e.quality)&&(t.settings.quality=e.quality),["auto","day","sunset","night"].includes(e.time)&&(t.settings.time=e.time),t.settings.camera=Math.floor(Mn(e.camera,0,0,2)),typeof e.shake=="boolean"&&(t.settings.shake=e.shake),typeof e.muted=="boolean"&&(t.settings.muted=e.muted),["slider","wheel","tilt"].includes(e.steer)&&(t.settings.steer=e.steer),["small","normal","large"].includes(e.touchSize)&&(t.settings.touchSize=e.touchSize),typeof e.autoGas=="boolean"&&(t.settings.autoGas=e.autoGas),typeof e.swap=="boolean"&&(t.settings.swap=e.swap),typeof e.controlsChosen=="boolean"&&(t.settings.controlsChosen=e.controlsChosen);let n=i.daily||{};return t.daily.day=Math.floor(Mn(n.day,-1,-1)),t.daily.streak=Math.floor(Mn(n.streak,0,0,1e4)),t.daily.challengeDay=Math.floor(Mn(n.challengeDay,-1,-1)),t.daily.deferred=n.deferred===!0,Array.isArray(n.challenges)&&(t.daily.challenges=n.challenges.filter(l=>l&&hu.includes(l.id)&&Number.isFinite(l.target)&&l.target>0).slice(0,3).map(l=>({id:l.id,target:l.target,progress:Mn(l.progress,0,0,l.target),done:l.done===!0}))),t}function Bx(){try{return zx(JSON.parse(pn.getItem(du)))}catch(i){return Bo()}}var bt={data:Bo(),reload(){this.data=Bx()},write(){try{pn.setItem(du,JSON.stringify(this.data))}catch(i){}},reset(){let{settings:i}=this.data;this.data=Bo(),this.data.settings=i,this.write()}};var Gt=(i,t,e)=>i<t?t:i>e?e:i,Cs=(i,t,e)=>i+(t-i)*e,Se=(i,t)=>1-Math.exp(-i*t),rn=Math.PI*2,Cn=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ps(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ae=(i,t)=>t[Math.floor(i()*t.length)],ne=(i,t,e)=>t+(e-t)*i(),he=i=>"$"+Math.round(i).toLocaleString("en-US");function ko(i){let t=Math.max(0,Math.ceil(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}var kx={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],handbrake:["Space"],boost:["ShiftLeft","ShiftRight"]},Hx=[{up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],handbrake:["Space"],boost:["ShiftLeft"]},{up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],handbrake:["Enter","NumpadEnter","ControlRight","Numpad0"],boost:["ShiftRight","Slash"]}];function fu(){var i;try{return Array.from(((i=navigator.getGamepads)==null?void 0:i.call(navigator))||[]).filter(t=>t&&t.connected)}catch(t){return[]}}function pu(i){var r;let t=o=>{var a,l;return(l=(a=i.buttons[o])==null?void 0:a.value)!=null?l:0},e=o=>{var a;return!!((a=i.buttons[o])!=null&&a.pressed)||t(o)>.4},n=(r=i.axes[0])!=null?r:0,s=Math.abs(n)>.18?(n-Math.sign(n)*.18)/.82:0;return e(14)&&(s=-1),e(15)&&(s=1),{throttle:t(7)>.15||e(0)?1:0,brake:t(6)>.15||e(1)?1:0,steer:s,handbrake:e(2)||e(5),boost:e(3)||e(4)}}var mu=(i,t)=>({throttle:Math.max(i.throttle,t.throttle),brake:Math.max(i.brake,t.brake),steer:Gt(i.steer+t.steer,-1,1),handbrake:i.handbrake||t.handbrake,boost:i.boost||t.boost}),kc=(i,t)=>{var e;try{(e=i.setPointerCapture)==null||e.call(i,t)}catch(n){}};function gu(i){let t=new Set,e={gas:!1,brake:!1,drift:!1,boost:!1,horn:!1,steer:0},n=v=>kx[v].some(E=>t.has(E));window.addEventListener("keydown",v=>{if((v.target instanceof HTMLInputElement||v.target instanceof HTMLSelectElement)&&v.code!=="Escape")return;let E=v.code==="Space"||v.code.startsWith("Arrow"),U=i.isDriving()&&["Enter","NumpadEnter","Slash","ControlRight"].includes(v.code);(E&&(i.isDriving()||!(v.target instanceof HTMLButtonElement))||U)&&v.preventDefault(),t.add(v.code),v.repeat||i.press(v.code,v)}),window.addEventListener("keyup",v=>{t.delete(v.code),v.code==="Space"&&i.isDriving()&&v.preventDefault()});let s=()=>{t.clear();for(let E of["gas","brake","drift","boost","horn"])e[E]=!1;e.steer=0,document.querySelectorAll(".touch-btn.on").forEach(E=>E.classList.remove("on"));let v=document.getElementById("steer-knob");v&&(v.style.transform=""),d=null,m(0,!0)};window.addEventListener("blur",s),window.addEventListener("wheel",v=>{var E,U;(U=(E=v.target).closest)!=null&&U.call(E,".garage-scroll, .scroll, .dialog, #menu")||v.preventDefault()},{passive:!1});for(let v of document.querySelectorAll("[data-touch]")){let E=v.dataset.touch,U=new Set,G=()=>{e[E]=U.size>0,v.classList.toggle("on",e[E])};v.addEventListener("pointerdown",P=>{P.preventDefault(),kc(v,P.pointerId),U.add(P.pointerId),G(),E==="horn"&&i.press("KeyH",P)});for(let P of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(P,Y=>{U.delete(Y.pointerId),G()})}let r=document.getElementById("steer-pad"),o=document.getElementById("steer-knob"),a=null,l=v=>{let E=r.getBoundingClientRect(),U=Gt((v.clientX-(E.left+E.width/2))/(E.width*.34),-1,1);e.steer=Math.abs(U)<.08?0:U,o.style.transform=`translateX(${U*E.width*.3}px)`};r.addEventListener("pointerdown",v=>{v.preventDefault(),a=v.pointerId,kc(r,v.pointerId),l(v)}),r.addEventListener("pointermove",v=>{v.pointerId===a&&l(v)});for(let v of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(v,E=>{E.pointerId===a&&(a=null,e.steer=0,o.style.transform="")});let c=document.getElementById("steer-wheel"),h=c.firstElementChild,d=null,p=0,u=0,g=2.1,_=v=>{let E=c.getBoundingClientRect();return Math.atan2(v.clientX-(E.left+E.width/2),E.top+E.height/2-v.clientY)};function m(v,E=!1){p=Gt(v,-g,g);let U=Gt(p/1.5,-1,1);C==="wheel"&&(e.steer=Math.abs(U)<.04?0:U),h.style.transition=E?"transform 0.18s ease-out":"none",h.style.transform=`rotate(${p}rad)`}c.addEventListener("pointerdown",v=>{v.preventDefault(),d=v.pointerId,kc(c,v.pointerId),u=_(v)}),c.addEventListener("pointermove",v=>{if(v.pointerId!==d)return;let E=_(v),U=E-u;U>Math.PI&&(U-=Math.PI*2),U<-Math.PI&&(U+=Math.PI*2),u=E,m(p+U)});for(let v of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(v,E=>{E.pointerId===d&&(d=null,m(0,!0))});let f=0,y=0,x=!1,b=!1,T=v=>{var U,G,P;if(v.beta==null&&v.gamma==null)return;let E=(((P=(G=(U=screen.orientation)==null?void 0:U.angle)!=null?G:window.orientation)!=null?P:0)%360+360)%360;f=E===90?v.beta:E===270?-v.beta:v.gamma,x=!0},w=()=>{let v=f-y;return Math.abs(v)<3?0:Gt((v-Math.sign(v)*3)/24,-1,1)},R=()=>{y=Gt(f,-40,40)};document.getElementById("tilt-center").addEventListener("pointerdown",v=>{v.preventDefault(),R()});let C="slider",H=!1;return{releaseAll:s,calibrate:R,setOptions(v){C=v.mode,H=v.autoGas,e.steer=0},enableTilt(){var U;let v=(U=window.DeviceOrientationEvent)==null?void 0:U.requestPermission;return(typeof v=="function"?v.call(window.DeviceOrientationEvent).then(G=>G==="granted",()=>!1):Promise.resolve(!0)).then(G=>G?(b||window.addEventListener("deviceorientation",T),b=!0,x?!0:new Promise(P=>setTimeout(()=>P(x),1200))):!1)},read(){let v=(n("right")?1:0)-(n("left")?1:0),E=C==="tilt"?w():e.steer,U=H&&document.body.classList.contains("touch")&&!e.brake&&!n("down"),G={throttle:n("up")||e.gas||U?1:0,brake:n("down")||e.brake?1:0,steer:Gt(v+E,-1,1),handbrake:n("handbrake")||e.drift,boost:n("boost")||e.boost},P=fu()[0];return P?mu(G,pu(P)):G},readPlayer(v){let E=Hx[v],U=Z=>E[Z].some(I=>t.has(I)),G={throttle:U("up")?1:0,brake:U("down")?1:0,steer:(U("right")?1:0)-(U("left")?1:0),handbrake:U("handbrake"),boost:U("boost")},P=fu(),Y=P.length>=2?P[v]:P.length===1&&v===1?P[0]:null;return Y?mu(G,pu(Y)):G}}}var Ls=i=>440*2**((i-69)/12),xu=.9,Vx=[{root:48,notes:[64,67,71,72]},{root:45,notes:[64,67,69,72]},{root:41,notes:[64,65,69,72]},{root:43,notes:[62,64,67,71]}],Gx=[{root:41,notes:[65,69,72,76]},{root:40,notes:[64,67,71,74]},{root:50,notes:[62,65,69,72]},{root:43,notes:[62,65,67,71]}],Wx=[[0,76,2],[3,79,2],[6,81,3],[10,79,2],[12,76,2],[14,74,2],[16,72,3],[20,74,2],[22,76,6]],Xx=[[0,81,2],[2,79,2],[4,76,3],[8,79,3],[12,81,2],[14,84,2],[16,79,4],[22,76,2],[24,74,3],[28,72,4]],_u={0:0,3:0,6:12,8:7,10:0,14:7};function vu(){let i=null,t=null,e=0,n={sfx:.8,music:.45},s=!1,r=!1,o="menu",a=0,l=0,c=0,h=!1,d=(I,D)=>{let z=i.createGain();return z.gain.value=I,z.connect(D),z},p=(I,D,z,et)=>{let Q=i.createBiquadFilter();return Q.type=I,Q.frequency.value=D,Q.Q.value=z,et&&Q.connect(et),Q},u=(I,D,z=.05)=>I.setTargetAtTime(D,i.currentTime,z),g=(I,D,z,et,Q)=>{I.setValueAtTime(1e-4,D),I.exponentialRampToValueAtTime(Math.max(2e-4,z),D+et),I.exponentialRampToValueAtTime(1e-4,D+et+Q)};function _(I,{at:D=0,attack:z=.004,decay:et=.2,type:Q="sine",gain:ft=.2,to:Ct=0,out:X,echo:F=0}={}){if(!i)return;let tt=i.currentTime+D,mt=i.createOscillator(),dt=i.createGain();mt.type=Q,mt.frequency.setValueAtTime(I,tt),Ct&&mt.frequency.exponentialRampToValueAtTime(Ct,tt+z+et),g(dt.gain,tt,ft,z,et),mt.connect(dt),dt.connect(X||t.sfx),F&&dt.connect(d(F,X===t.music?t.musicEcho:t.sfxEcho)),mt.start(tt),mt.stop(tt+z+et+.05)}function m({at:I=0,attack:D=.002,decay:z=.2,type:et="lowpass",freq:Q=1e3,to:ft=0,q:Ct=.8,gain:X=.3,out:F}={}){if(!i)return;let tt=i.currentTime+I,mt=i.createBufferSource();mt.buffer=t.noise;let dt=p(et,Q,Ct);dt.frequency.setValueAtTime(Q,tt),ft&&dt.frequency.exponentialRampToValueAtTime(ft,tt+D+z);let ut=i.createGain();g(ut.gain,tt,X,D,z),mt.connect(dt),dt.connect(ut),ut.connect(F||t.sfx),mt.start(tt,Math.random()*1.2),mt.stop(tt+D+z+.05)}function f(I,{at:D=0,gain:z=.2,decay:et=.4,partial:Q=4,out:ft,echo:Ct=0}={}){let X=Ls(I);_(X,{at:D,decay:et,gain:z,out:ft,echo:Ct}),_(X*Q,{at:D,decay:et*.22,gain:z*.2,out:ft})}let y=(I,D={})=>f(I,cn({partial:2.76},D)),x=I=>_(150,{at:I,to:44,decay:.2,gain:.6,out:t.music});function b(I,D=.22){m({at:I,type:"bandpass",freq:1900,q:.7,decay:.15,gain:D,out:t.music}),_(196,{at:I,type:"triangle",decay:.08,gain:D*.6,out:t.music})}let T=(I,D,z=.035)=>m({at:I,type:"highpass",freq:7800,decay:z,gain:D,out:t.music});function w(I,D,z,et){_(Ls(I),{at:D,type:"triangle",attack:.01,decay:z,gain:et,out:t.music}),_(Ls(I+12),{at:D,attack:.01,decay:z*.6,gain:et*.22,out:t.music})}function R(I,D,z){let et=i.currentTime+D,Q=i.createGain();Q.gain.setValueAtTime(1e-4,et),Q.gain.exponentialRampToValueAtTime(.032,et+z*.3),Q.gain.setValueAtTime(.032,et+z*.7),Q.gain.exponentialRampToValueAtTime(1e-4,et+z*1.15),Q.connect(p("lowpass",1100,.5,t.music));for(let ft of I)for(let Ct of[-7,7]){let X=i.createOscillator();X.type="sawtooth",X.frequency.value=Ls(ft-12),X.detune.value=Ct,X.connect(Q),X.start(et),X.stop(et+z*1.2)}}function C(I,D,z){let et=Math.floor(I/16),Q=I%16,ft=Math.floor(et/8)%4,Ct=(ft===2?Gx:Vx)[et%4],X=o!=="menu",F=t.music;if(X){if((Q===0||Q===8||Q===11&&et%2)&&x(D),(Q===4||Q===12)&&b(D),et%8===7&&Q>12&&b(D,.12),Q%2===0?T(D,Q%4===2?.085:.04):a&&T(D,.05),Q===14&&et%4===3&&T(D,.06,.2),Q in _u&&w(Ct.root+_u[Q],D,z*2.2,.27),Q===2||Q===7||Q===10||Q===15)for(let tt of Ct.notes)_(Ls(tt),{at:D,type:"triangle",decay:z*1.6,gain:.04,out:F})}else Q===0&&R(Ct.notes,D,z*16),(Q===0||Q===10)&&w(Ct.root,D,z*5,.18),(Q===4||Q===12)&&T(D,.03),Q%4===2&&f(Ct.notes[(Q>>2)%4],{at:D,gain:.06,decay:.3,out:F,echo:.25});if(ft!==0)for(let[tt,mt,dt]of ft===2?Xx:Wx)tt===I%32&&f(mt,{at:D,gain:X?.15:.1,decay:z*dt*1.4+.12,out:F,echo:.3})}function H(){if(!i||i.state!=="running")return;let I=60/(a?116:104)/4;for(c<i.currentTime&&(c=i.currentTime+.05);c<i.currentTime+.3;){if(n.music>0&&!s&&!r){let D=l%2?I*.12:0;C(l,c-i.currentTime+D,I)}l=(l+1)%512,c+=I}}function v(I=.4,D=.4){if(!i)return;let z=t.duck.gain;z.cancelScheduledValues(i.currentTime),z.setTargetAtTime(I,i.currentTime,.03),z.setTargetAtTime(o==="paused"?.35:1,i.currentTime+D,.35)}function E(I,D){let z=i.createDelay(1);z.delayTime.value=D;let et=p("lowpass",2400,.5,I);return z.connect(et),et.connect(d(.3,z)),z}function U(I){let D=i.createBufferSource();D.buffer=t.noise,D.loop=!0;let z=d(0,t.sfx);for(let[et,Q,ft]of I)D.connect(p(et,Q,ft,z));return D.start(),z.gain}function G(){let I=d(0,t.sfx),D=d(1,I),z=p("lowpass",500,.9,D),et=i.createWaveShaper(),Q=new Float32Array(257);for(let F=0;F<Q.length;F++)Q[F]=Math.tanh((F/128-1)*2.2);et.curve=Q,et.connect(z);let ft=[["sawtooth",1,.5],["square",.5,.3],["triangle",2.01,.28]].map(([F,tt,mt])=>{let dt=i.createOscillator();return dt.type=F,dt.frequency.value=45*tt,dt.connect(d(mt,et)),dt.start(),{o:dt,type:F,ratio:tt}}),Ct=i.createOscillator();Ct.frequency.value=11;let X=d(.2,D.gain);return Ct.connect(X),Ct.start(),{output:I,lowpass:z,voices:ft,lfo:Ct,depth:X}}function P(){let I=window.AudioContext||window.webkitAudioContext;if(!I)return;i=new I;let D=i.createDynamicsCompressor();D.threshold.value=-12,D.knee.value=18,D.ratio.value=6,D.attack.value=.004,D.release.value=.22,D.connect(i.destination);let z=d(s||r?0:1,D),et=d(n.sfx,z),Q=d(1,z),ft=d(n.music*xu,Q),Ct=i.createBuffer(1,i.sampleRate*2,i.sampleRate),X=Ct.getChannelData(0);for(let F=0;F<X.length;F++)X[F]=Math.random()*2-1;t={master:z,sfx:et,music:ft,duck:Q,noise:Ct},t.sfxEcho=E(et,.16),t.musicEcho=E(ft,.43),t.engine=G(),t.wind=U([["bandpass",650,.7]]),t.skid=U([["bandpass",2100,9],["bandpass",3300,12]]),t.boost=U([["lowpass",900,1.2]]),e=window.setInterval(H,60)}function Y(){var I,D;try{i?i.state!=="running"&&!document.hidden&&((D=(I=i.resume())==null?void 0:I.catch)==null||D.call(I,()=>{})):P()}catch(z){console.info("Sound unavailable:",z.message),i=null}}let Z=()=>{i&&u(t.master.gain,s||r?0:1,.03)};return{unlock:Y,setVolumes(I,D){n.sfx=I,n.music=D,i&&(u(t.sfx.gain,I),u(t.music.gain,D*xu))},setMuted(I){s=I,Z()},setPlatformMute(I){r=I,Z()},setScene(I){I!==o&&(I==="drive"&&o!=="paused"&&(l=0),o=I,i&&u(t.duck.gain,o==="paused"?.35:1,.15))},setIntensity(I){a=I},suspend(){i==null||i.suspend()},resume(){(i==null?void 0:i.state)==="suspended"&&i.resume()},dispose(){clearInterval(e),i==null||i.close()},drive(I,{speed:D=0,top:z=25,throttle:et=0,drift:Q=0,boosting:ft=!1,pitch:Ct=1}={}){if(!i)return;let X=Gt(Math.abs(D)/z,0,1.35),F=Ct>1.9,tt=Math.min(3,Math.floor(X*4)),mt=X*4-tt,dt=F?130+X*420:(44+mt*40+tt*12)*Ct,{engine:ut}=t;for(let St of ut.voices){let L=F?"sine":St.type;St.o.type!==L&&(St.o.type=L),u(St.o.frequency,dt*St.ratio,.07)}u(ut.lfo.frequency,dt/4,.1),u(ut.depth.gain,F?0:.2*(1-Math.min(1,X))+.04,.1),u(ut.lowpass.frequency,F?2600:240+mt*380+et*520+X*260,.08);let _t=F?.017+X*.023:.028+et*.024+X*.012;u(ut.output.gain,I?_t:0,.09),u(t.wind,I?X*X*.075:0,.2),u(t.skid,I?Gt(Q,0,1)*.28:0,.04),u(t.boost,I&&ft?.24:0,.06),I&&ft&&!h&&(m({type:"bandpass",freq:300,to:3200,q:.9,attack:.08,decay:.45,gain:.32}),_(90,{to:260,type:"sawtooth",attack:.05,decay:.4,gain:.07})),h=I&&ft},click(){m({type:"highpass",freq:3200,decay:.02,gain:.12}),_(520,{to:780,type:"triangle",decay:.06,gain:.2})},hover:()=>_(1250,{decay:.03,gain:.04}),denied(){_(233,{type:"triangle",decay:.13,gain:.25}),_(175,{at:.11,type:"triangle",decay:.2,gain:.25})},pickup(){_(280,{to:920,decay:.09,gain:.3}),f(72,{at:.07,gain:.24,decay:.25}),f(79,{at:.15,gain:.24,decay:.4,echo:.25})},deliver(I){let D=Math.min(Math.max(0,I-1),7);v(.35,.6),m({type:"highpass",freq:6e3,decay:.14,gain:.2}),_(196,{type:"triangle",decay:.18,gain:.25}),[72,76,79,84].forEach((z,et)=>f(z+D,{at:et*.065,gain:.2,decay:.35,echo:.3})),y(91+D,{at:.3,gain:.17,decay:.5}),y(96+D,{at:.37,gain:.15,decay:.7,echo:.35})},coin(){y(88,{gain:.2,decay:.18}),y(95,{at:.07,gain:.2,decay:.4})},star(){v(.4,.7),[76,79,83,86,91].forEach((I,D)=>y(I,{at:D*.06,gain:.19,decay:.45,echo:.45})),m({at:.25,type:"highpass",freq:8e3,attack:.1,decay:.5,gain:.09})},nearMiss(){m({type:"bandpass",freq:450,to:3600,q:1.6,attack:.1,decay:.22,gain:.55}),y(93,{at:.08,gain:.11,decay:.2})},crash(I){let D=Gt(I/16,.15,1);if(_(135,{to:36,decay:.28,gain:.7*D}),m({freq:2600,to:260,decay:.2+D*.18,gain:.65*D}),!(D<.45)){v(.5,.25);for(let z of[523,787,1187])_(z*(.92+Math.random()*.16),{type:"square",decay:.09+Math.random()*.1,gain:.05*D});m({at:.04,type:"highpass",freq:4200,decay:.35,gain:.18*D})}},thud(){_(155,{to:70,type:"triangle",decay:.12,gain:.32}),m({freq:900,decay:.08,gain:.28})},horn(I=1){if(!i)return;let D=i.currentTime,z=i.createGain();z.gain.setValueAtTime(1e-4,D),z.gain.exponentialRampToValueAtTime(.13*I,D+.02),z.gain.setValueAtTime(.13*I,D+.28),z.gain.exponentialRampToValueAtTime(1e-4,D+.38),z.connect(p("lowpass",1900,.7,t.sfx));for(let et of[370,371.5,466,468]){let Q=i.createOscillator();Q.type="sawtooth",Q.frequency.value=et,Q.connect(z),Q.start(D),Q.stop(D+.42)}},countdown(I){I?[79,84,88].forEach(D=>y(D,{gain:.18,decay:.6,echo:.3})):_(523,{type:"triangle",decay:.2,gain:.3})},tick:()=>_(1500,{to:1050,type:"triangle",decay:.06,gain:.24}),comboLost(){_(440,{type:"triangle",decay:.16,gain:.2}),_(311,{at:.13,type:"triangle",decay:.3,gain:.2})},gameOver(){v(.2,1.4),[76,72,69,64].forEach((I,D)=>f(I,{at:D*.17,gain:.24,decay:.5,echo:.3}));for(let I of[48,55,60])_(Ls(I),{at:.68,type:"triangle",attack:.03,decay:.9,gain:.13})},levelUp(){v(.25,1.2),[60,64,67,72,76,79].forEach((I,D)=>f(I,{at:D*.065,gain:.2,decay:.3}));for(let I of[72,76,79,84])y(I,{at:.42,gain:.11,decay:.9,echo:.35})}}}var Vt=i=>document.getElementById(i),qx=i=>`#${i.toString(16).padStart(6,"0")}`,yu=(i,t="")=>`<svg class="i ${t}"><use href="#i-${i}"/></svg>`,Ho=[3,7,12];function Mu(){let i=[...document.querySelectorAll(".screen")],t=new Map,e=(o,a,l="textContent")=>{let c=o+l;t.get(c)!==a&&(t.set(c,a),l==="width"?Vt(o).style.width=a:Vt(o)[l]=a)},n=0,s="";return{show(...o){var l,c;for(let h of i)h.classList.toggle("show",o.includes(h.id));let a=o[o.length-1];(c=(l=document.activeElement)==null?void 0:l.blur)==null||c.call(l),a&&matchMedia("(pointer: fine)").matches&&setTimeout(()=>{var h;return(h=Vt(a).querySelector(".btn.primary"))==null?void 0:h.focus({preventScroll:!0})},60)},isShown:o=>Vt(o).classList.contains("show"),setDriving(o){Vt("hud").classList.toggle("show",o),document.body.classList.toggle("driving",o)},refreshCareer(){let o=bt.data,a=jn(o.xp),l=Do(a),c=Do(a+1),h=(g,_)=>document.querySelectorAll(`[data-bind="${g}"]`).forEach(_);h("level",g=>g.textContent=a),h("bank",g=>g.textContent=he(o.money)),h("xpbar",g=>g.style.width=`${(o.xp-l)/(c-l)*100}%`),h("xptext",g=>g.textContent=`${(c-o.xp).toLocaleString("en-US")} XP to level ${a+1}`),h("best",g=>g.textContent=he(o.stats.bestEarnings)),h("totaldeliveries",g=>g.textContent=o.stats.deliveries),h("startotal",g=>g.textContent=`${o.tokens.length}/${gi}`);let d=Le.find(g=>g.id===o.selected),p=d&&o.owned.includes(d.id)&&mi.some(g=>{let _=o.upgrades[d.id][g.id];return _<g.max&&o.money>=ar(d,g,_)}),u=Le.some(g=>!o.owned.includes(g.id)&&a>=g.level&&o.money>=g.price);document.querySelectorAll('[data-action="garage"]').forEach(g=>g.classList.toggle("notify",!!(p||u)))},renderDaily(o){let a=o.challenges(),l=a.filter(d=>d.done).length,c=a.map(d=>`<li class="${d.done?"done":""}">
          <div class="row between"><span>${d.done?"\u2713 ":""}${d.text}</span><b>${he(d.reward)}</b></div>
          <div class="bar"><i style="width:${d.progress/d.target*100}%"></i></div></li>`).join("");document.querySelectorAll('[data-bind="challenges"]').forEach(d=>d.innerHTML=c),document.querySelectorAll('[data-bind="streak"]').forEach(d=>d.textContent=`Day ${Math.max(1,o.streak)}`),document.querySelectorAll('[data-bind="challenge-count"]').forEach(d=>d.textContent=`${l}/3`),document.querySelectorAll('[data-bind="tomorrow"]').forEach(d=>d.textContent=he(o.tomorrow)),Vt("daily-days").innerHTML=[1,2,3,4,5,6,7].map(d=>{let p=Math.max(1,o.streak);return`<i class="${d<=p?"got":d===p+1?"next":""}"><small>Day ${d}</small>${he([100,150,200,250,300,400,500][d-1])}</i>`}).join(""),Vt("r-daily").textContent=`Daily challenges ${l}/3 \xB7 come back tomorrow for ${he(o.tomorrow)}`;let h=Vt("daily-bonus");h.dataset.fresh||(h.classList.add("quiet"),h.innerHTML=`<b>Day ${Math.max(1,o.streak)} streak</b><span>Today's bonus is collected. Come back tomorrow for ${he(o.tomorrow)}!</span>`,h.hidden=!1)},clearBonus(){delete Vt("daily-bonus").dataset.fresh},showBonus(o){let a=Vt("daily-bonus");a.dataset.fresh="1",a.classList.remove("quiet"),a.innerHTML=`<b>+${he(o.amount)}</b><span>Day ${o.streak} bonus collected! Come back tomorrow for ${he(o.tomorrow)}.</span>`,a.hidden=!1},renderGarage(o){let a=bt.data,l=jn(a.xp),c=Le.find(_=>_.id===o),h=a.owned.includes(c.id),d=a.upgrades[c.id];Vt("vehicle-tabs").innerHTML=Le.map(_=>{let m=a.owned.includes(_.id),f=a.selected===_.id?`${yu("check")}Driving`:m?"Owned":l<_.level?`${yu("lock")}Level ${_.level}`:he(_.price);return`<button class="tab ${_.id===c.id?"active":""} ${m?"owned":""}" data-action="view-vehicle" data-id="${_.id}">${_.name}<small>${f}</small></button>`}).join(""),Vt("v-name").textContent=c.name,Vt("v-blurb").textContent=c.blurb;let p=Rs(c,d),u=[["Top speed",p.speed/37],["Acceleration",p.accel/29],["Handling",(p.turn-1.5)/2.3],["Toughness",p.armor/4.2],["Nitro",p.boostTime/5.6],[`Cargo \xD7 ${p.cargo}`,p.cargo/5]];Vt("v-stats").innerHTML=u.map(([_,m])=>`<div class="stat"><span>${_}</span><div class="bar"><i style="width:${Gt(m,.06,1)*100}%"></i></div></div>`).join(""),Vt("v-paint").innerHTML=Vi.map((_,m)=>`<button class="swatch ${a.paint[c.id]===m?"active":""}" style="background:${qx(_)}" data-action="paint" data-id="${m}" aria-label="Paint colour ${m+1}"></button>`).join(""),Vt("v-upgrades").innerHTML=h?mi.map(_=>{let m=d[_.id],f=m>=_.max,y=f?0:ar(c,_,m),x=Array.from({length:_.max},(b,T)=>`<i class="${T<m?"on":""}"></i>`).join("");return`<div class="upgrade"><div class="grow"><b>${_.name}</b><div class="hint">${_.desc}</div><div class="pips">${x}</div></div>
              <button class="btn ${!f&&a.money>=y?"primary":""}" data-action="upgrade" data-id="${_.id}" ${f||a.money<y?"disabled":""}>${f?"Max":he(y)}</button></div>`}).join(""):'<p class="hint">Buy this vehicle to upgrade it.</p>';let g=Vt("v-action");g.disabled=!1,a.selected===c.id?(g.textContent="Selected",g.disabled=!0):h?g.textContent="Select":l<c.level?(g.textContent=`Level ${c.level} needed`,g.disabled=!0):(g.textContent=`Buy ${he(c.price)}`,g.disabled=a.money<c.price),this.refreshCareer()},resetHud(o){t.clear(),s="",Vt("orders").innerHTML="",Vt("popups").innerHTML="",Vt("toast").classList.remove("show"),Vt("countdown").textContent="",Vt("combo").classList.remove("show"),Vt("hud-timer").classList.remove("low","gain"),Vt("hud-timer").style.display=o?"none":"",Vt("goal").style.display=o?"none":"",Vt("coins").innerHTML=""},hud(o,a,l){e("hud-money",he(o.earnings));let c=Ho.filter(u=>o.deliveries>=u).length;t.get("stars")!==c&&(t.set("stars",c),Vt("goal").querySelectorAll(".i").forEach((u,g)=>u.classList.toggle("on",g<c))),e("hud-count",c<3?`${o.deliveries}/${Ho[c]}`:String(o.deliveries)),o.freeRoam||(e("hud-time",ko(o.timeLeft)),Vt("hud-timer").classList.toggle("low",o.active&&o.timeLeft<11)),e("hud-speed",String(Math.round(a.speed*4.2))),e("nitro-bar",`${Math.round(a.boost*100)}%`,"width");let h=o.combo>0&&o.comboTime>0;if(Vt("combo").classList.toggle("show",h),h){let u=Oo(o.combo+1);e("combo-text",`Combo ${o.combo} \xB7 \xD7${u.toFixed(1)}`),e("combo-bar",`${o.comboTime/Uo*100}%`,"width")}Vt("target").classList.toggle("hidden",!l),l&&(e("target-label",`${l.drop?"Deliver to":"Pick up at"} ${l.spot.name}`),e("target-dist",`${Math.round(l.distance)} m`));let d=o.carried.map(u=>u.job.id).join();d!==s&&(s=d,Vt("orders").innerHTML=o.carried.map(u=>{let g=fn[u.job.type];return`<div class="order" data-job="${u.job.id}"><svg class="i" style="color:${g.css}"><use href="#i-box"/></svg>
            <div class="grow"><div class="row"><span>${u.job.drop.name}</span><b>${he(u.job.pay)}</b></div>
            <small></small><div class="bar"><i></i></div></div></div>`}).join(""));let p=Vt("orders").children;o.carried.forEach((u,g)=>{let _=p[g];if(!_)return;let m=u.par-u.age,f=`${fn[u.job.type].label} \xB7 ${m>0?`tip ${Math.ceil(m)}s`:"no tip"} \xB7 ${Math.round(u.condition*100)}%`,y=_.querySelector("small");y.textContent!==f&&(y.textContent=f);let x=_.querySelector(".bar > i");x.style.width=`${u.condition*100}%`,x.style.background=u.condition>.6?"#8fe394":u.condition>.3?"var(--yellow)":"var(--red)"})},popup(o,a="",l=!1){let c=document.createElement("div");c.className=`popup${l?" small":""}`;let h=document.createElement("b");h.textContent=o;let d=document.createElement("span");d.textContent=a,c.append(h,d);let p=Vt("popups");p.querySelectorAll(l?".popup.small":".popup:not(.small)").forEach(u=>u.remove()),p.append(c),c.addEventListener("animationend",()=>c.remove())},toast(o,a=2.8){let l=Vt("toast");l.textContent=o,l.classList.add("show"),clearTimeout(n),n=setTimeout(()=>l.classList.remove("show"),a*1e3)},countdown(o){let a=Vt("countdown");a.textContent=o,a.classList.remove("tick"),o&&(a.offsetWidth,a.classList.add("tick"))},setSound(o){document.body.classList.toggle("muted",o)},keyHint(o){Vt("keyhint").classList.toggle("show",o)},coins(o){let a=Vt("coins"),l=Vt("hud-money").getBoundingClientRect();for(let c=0;c<o;c++){let h=document.createElement("div");h.innerHTML='<svg class="coin"><use href="#i-coin"/></svg>';let d=h.firstChild;a.append(d);let p=window.innerWidth/2+(Math.random()-.5)*160,u=window.innerHeight*.45+(Math.random()-.5)*100,g=d.animate([{transform:`translate(${window.innerWidth/2}px, ${window.innerHeight*.55}px) scale(0.4)`},{transform:`translate(${p}px, ${u}px) scale(1.15)`,offset:.35},{transform:`translate(${l.left}px, ${l.top}px) scale(0.7)`}],{duration:650+c*45,easing:"cubic-bezier(0.4, 0, 0.7, 1)",fill:"both"});g.onfinish=()=>d.remove()}},bumpMoney(){let o=Vt("hud-money").parentElement;o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump")},hurt(){let o=Vt("vignette");o.classList.remove("hurt"),o.offsetWidth,o.classList.add("hurt")},speedLines(o){let a=o.toFixed(1);t.get("lines")!==a&&(t.set("lines",a),Vt("speedlines").style.opacity=a)},results(o,{isBest:a,levelBefore:l,ended:c}){let h=jn(bt.data.xp);Vt("r-title").textContent=o.freeRoam?"Drive over":c?"Shift over":"Time's up!";let d=Ho.filter(f=>o.deliveries>=f).length;Vt("r-rating").innerHTML=[0,1,2].map(f=>`<svg class="i ${f<d?"on":""}" style="animation-delay:${.25+f*.22}s"><use href="#i-star"/></svg>`).join(""),Vt("r-rating").title="Stars at 3, 7 and 12 deliveries",Vt("r-best").classList.toggle("show",a),Vt("r-deliveries").textContent=o.deliveries,Vt("r-combo").textContent=o.bestCombo,Vt("r-near").textContent=o.nearMisses,Vt("r-stars").textContent=o.stars;let p=Le.filter(f=>f.level>l&&f.level<=h).map(f=>f.name),u=Ho[d];Vt("r-unlock").textContent=p.length?`Level up! New in the garage: ${p.join(", ")}`:h>l?"Level up!":u?`Make ${u} deliveries for ${d+1} star${d?"s":""}`:"Three-star shift!",this.refreshCareer();let g=Vt("r-earn"),_=performance.now(),m=f=>{let y=Gt((f-_)/900,0,1);g.textContent=he(o.earnings*(1-(1-y)**3)),y<1&&requestAnimationFrame(m)};g.textContent=he(0),requestAnimationFrame(m)},loaded(){Vt("loading").classList.add("done")},fail(o){var a;Vt("loading-text").textContent=o,(a=document.querySelector(".loader"))==null||a.remove()}}}var bu=new Map;function Is(i,t){let e=bu.get(i);if(!e){let n=t();e=n.index?n.toNonIndexed():n,e.computeVertexNormals(),bu.set(i,e)}return e}var Yx=()=>Is("box",()=>new Fi(1,1,1)),Vo=new ae,Su=new Kt,$x=new Nn,Zx=new dn,Jx=new W,Kx=new W,_i=new W,Go=new Wt,ie=class{constructor(){this.pos=[],this.norm=[],this.col=[],this.base=null}add(t,e,n,s,r,o,a,l,c=0,h=0,d=0){Vo.compose(Jx.set(e,n,s),$x.setFromEuler(Zx.set(c,h,d,"YXZ")),Kx.set(r,o,a)),this.base&&Vo.premultiply(this.base),Su.getNormalMatrix(Vo),Go.set(l);let p=t.attributes.position,u=t.attributes.normal;for(let g=0;g<p.count;g++)_i.fromBufferAttribute(p,g).applyMatrix4(Vo),this.pos.push(_i.x,_i.y,_i.z),_i.fromBufferAttribute(u,g).applyMatrix3(Su).normalize(),this.norm.push(_i.x,_i.y,_i.z),this.col.push(Go.r,Go.g,Go.b);return this}box(t,e,n,s,r,o,a,l=0,c=0,h=0){return this.add(Yx(),t,e,n,s,r,o,a,c,l,h)}cyl(t,e,n,s,r,o,a,l=8,c=0,h=0,d=0){let p=s/r,u=Is(`cyl${p.toFixed(2)}_${l}`,()=>new bs(p,1,1,l));return this.add(u,t,e,n,r,o,r,a,c,h,d)}ball(t,e,n,s,r,o=1,a=0){let l=Is(`ico${a}`,()=>new Mo(1,a));return this.add(l,t,e,n,s,s*o,s,r,0,t*1.7+n,0)}plane(t,e,n,s,r,o,a=0){let l=Is("plane",()=>new vn(1,1).rotateX(-Math.PI/2));return this.add(l,t,e,n,s,1,r,o,0,a,0)}quad(t,e,n,s,r,o,a=0){let l=Is("quad",()=>new vn(1,1));return this.add(l,t,e,n,s,r,1,o,0,a,0)}roof(t,e,n,s,r,o,a,l=0){let c=Is("roof",()=>{let h=[-.5,0,.5],d=[.5,0,.5],p=[.5,0,-.5],u=[-.5,0,-.5],g=[-.5,1,0],_=[.5,1,0],m=[h,d,_,h,_,g,p,u,g,p,g,_,d,p,_,u,h,g],f=new ye;return f.setAttribute("position",new oe(m.flat(),3)),f});return this.add(c,t,e,n,s,r,o,a,0,l,0)}get empty(){return this.pos.length===0}build(){let t=new ye;t.setAttribute("position",new oe(this.pos,3));let e=new Int8Array(this.norm.length);for(let s=0;s<e.length;s++)e[s]=Math.round(this.norm[s]*127);let n=new Uint8Array(this.col.length);for(let s=0;s<n.length;s++)n[s]=Math.round(Math.min(1,this.col[s])*255);return t.setAttribute("normal",new Ie(e,3,!0)),t.setAttribute("color",new Ie(n,3,!0)),t.computeBoundingSphere(),this.pos=[],this.norm=[],this.col=[],t}mesh(t,{cast:e=!1,receive:n=!1}={}){let s=new se(this.build(),t);return s.castShadow=e,s.receiveShadow=n,s}};var We=46/2,Gi=.16+.012,Nt={asphalt:4869987,line:16052710,yellow:16763196,sidewalk:14275788,curb:12169896,grass:8177242,grassDark:6532425,path:15324069,paving:15255974,concrete:12567500,sand:15915417,water:3519704,trunk:9067067,pole:4936038,white:16513781,glass:4091806,door:5913395,wood:12618324},jx=[9418974,15906208,11064762,16175494,12825057,10474454,15262422,15769228],Qx=[16747109,16765286,8117429,8565247,16027569,11771355,16773584,8440772],Wo=[15022416,2001125,3055195,16088064,9323693,35195],t_=[16774112,16766914,13625599,14283472,16773032,15325437],e_=[13062470,9064317,4026254,5991255,11887919],Eu=[5810500,7323466,4166741,9225791,16752237],qo=["Bean Machine","Pixel Pizza","Noodle Nest","Book Burrow","Petal Pushers","Sushi Sprint","Toy Rocket","Daily Crumb","Vinyl Vault","Gadget Garage","Taco Orbit","Scoop City","Fresh Basket","Paws & Co","Thread Theory","Burger Bloom","Clockwork Cafe","Kite Shop","Sunny Pharmacy","Donut Den","Paint Parlour","Cycle Works","Cheese Wheel","Mango Juice Bar"],Xo=["Apex Tower","Meridian Plaza","Orchid Offices","Summit House","Lumen Building","Harbor Exchange","Cobalt Center","Atlas Suites","Nimbus Tower","Quartz Court","Beacon Hall","Vertex Labs","Juniper Heights","Solstice One","Keystone Bank","Halcyon Hotel"],Tu=["Maple Lane","Willow Way","Clover Close","Birch Avenue","Poppy Row","Cedar Walk"],Hc=[{ry:Math.PI,at:(i,t)=>[i,-We+t],out:[0,-1]},{ry:Math.PI/2,at:(i,t)=>[We-t,i],out:[1,0]},{ry:0,at:(i,t)=>[-i,We-t],out:[0,1]},{ry:-Math.PI/2,at:(i,t)=>[-We+t,-i],out:[-1,0]}];function n_(){var r;let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d"),e=12,n=()=>{qo.forEach((o,a)=>{let l=a%2*512,c=Math.floor(a/2)*(1024/e),h=1024/e,d=["#23284a","#8f2346","#0f6b62","#5b2a86","#b4531a","#1d4f8c"][a%6];t.fillStyle=d,t.fillRect(l,c,512,h),t.strokeStyle="#ffe9a8",t.lineWidth=5,t.strokeRect(l+7,c+7,498,h-14),t.fillStyle="#fffaf0",t.textAlign="center",t.textBaseline="middle",t.font='50px "Lilita One", "Trebuchet MS", sans-serif',t.fillText(o.toUpperCase(),l+256,c+h/2+3,470)})};n();let s=new Jn(i);return s.colorSpace=_n,s.anisotropy=4,(r=document.fonts)==null||r.load('50px "Lilita One"').then(()=>{n(),s.needsUpdate=!0},()=>{}),{texture:s,rows:e}}function i_(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,31);return s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,64,64),new Jn(e)}var Vc=class{constructor(t=20){this.size=t,this.cells=new Map,this.stamp=0,this.result=[]}insert(t,e,n,s,r){let o=this.size;for(let a=Math.floor(e/o);a<=Math.floor(n/o);a++)for(let l=Math.floor(s/o);l<=Math.floor(r/o);l++){let c=a*1e3+l;this.cells.has(c)||this.cells.set(c,[]),this.cells.get(c).push(t)}}box(t,e,n,s,r=10){let o={box:!0,minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,h:r};this.insert(o,o.minX,o.maxX,o.minZ,o.maxZ)}circle(t,e,n,s){this.insert({box:!1,x:t,z:e,r:n,h:s},t-n,t+n,e-n,e+n)}query(t,e,n){let s=this.size,r=this.result;r.length=0;let o=++this.stamp;for(let a=Math.floor((t-n)/s);a<=Math.floor((t+n)/s);a++)for(let l=Math.floor((e-n)/s);l<=Math.floor((e+n)/s);l++){let c=this.cells.get(a*1e3+l);if(c)for(let h of c)h.stamp!==o&&(h.stamp=o,r.push(h))}return r}blocked(t,e,n){return this.query(t,e,n).some(s=>{if(!s.box)return Math.hypot(t-s.x,e-s.z)<n+s.r;let r=t-Math.max(s.minX,Math.min(t,s.maxX)),o=e-Math.max(s.minZ,Math.min(e,s.maxZ));return r*r+o*o<n*n})}};function Au(i){let t=Ps(20240517),e=new Vc,n=[],s=[],r=[],o=[],a=[],l={solid:new Ze({vertexColors:!0,flatShading:!0}),ground:new Ze({vertexColors:!0}),glass:new Kn({vertexColors:!0,shininess:90,specular:8952251}),lit:new we({color:5013422}),lamp:new we({color:16774869})},c=Array.from({length:9},()=>({solid:new ie,glass:new ie,lit:new ie})),h=(N,V)=>{let st=Math.min(2,Math.max(0,Math.floor((N+210)/420*3))),S=Math.min(2,Math.max(0,Math.floor((V+210)/420*3)));return c[S*3+st]},d=new ie,p=new ie,u=new ie,g=[],_=n_(),m=[],f=[],y=(N,V,st,S,M,B)=>{let J=qo.indexOf(V),K=J%2*.5,$=1-Math.floor(J/2)/_.rows,xt=$-1/_.rows,Mt=[[-S/2,st-M/2,K,xt],[S/2,st-M/2,K+.5,xt],[S/2,st+M/2,K+.5,$],[-S/2,st-M/2,K,xt],[S/2,st+M/2,K+.5,$],[-S/2,st+M/2,K,$]],pt=new W;for(let[vt,Bt,gt,$t]of Mt)pt.set(vt,Bt,B).applyMatrix4(N),m.push(pt.x,pt.y,pt.z),f.push(gt,$t)},x=(N,V,st=1,S=!0)=>{let M=h(N,V).solid,B=Ae(t,Eu);M.cyl(N,1.1*st,V,.22*st,.32*st,2.2*st,Nt.trunk,6),t()<.35?(M.cyl(N,2.8*st,V,.05,1.7*st,2.2*st,B,7),M.cyl(N,3.9*st,V,.05,1.3*st,1.9*st,B,7)):(M.ball(N,3.1*st,V,1.65*st,B,.9),M.ball(N+.6*st,3.9*st,V-.3*st,1.05*st,B)),S&&e.circle(N,V,.42*st)},b=(N,V)=>{let st=h(N,V).solid,S=ne(t,-.15,.15);st.cyl(N,2.4,V,.18,.3,4.8,Nt.wood,6,0,0,S);let M=N-Math.sin(S)*2.4;for(let B=0;B<6;B++){let J=B/6*rn;st.box(M+Math.cos(J)*1.1,4.75,V+Math.sin(J)*1.1,2.3,.1,.6,4171866,-J,0,-.28)}},T=(N,V,st=.7)=>h(N,V).solid.ball(N,st*.6,V,st,Ae(t,Eu),.75),w=(N,V,st)=>{let S=h(N,V).solid;S.box(N,.65,V,2,.12,.6,Nt.wood,st),S.box(N-Math.sin(st)*.3,1.05,V-Math.cos(st)*.3,2,.5,.1,Nt.wood,st),S.box(N,.4,V,1.8,.4,.1,Nt.pole,st),e.circle(N,V,.7)},R=(N,V,st)=>{let S=h(N,V).solid;S.cyl(N,1.3,V,.06,.06,2.6,Nt.white,5),S.cyl(N,2.75,V,.05,1.7,.7,st,8),S.cyl(N,.85,V,.75,.75,.1,Nt.white,8),e.circle(N,V,.5)},C=(N,V,st,S=.16)=>a.push({type:N,x:V,z:st,y:S}),H=(N,V,st,S)=>{let M=h(N,V).solid;M.cyl(N,2.9,V,.1,.16,5.8,Nt.pole,6);let B=N+st*1.2,J=V+S*1.2;M.box(N+st*.6,5.75,V+S*.6,st?1.3:.12,.12,S?1.3:.12,Nt.pole),M.box(B,5.66,J,.7,.22,.7,Nt.pole),u.box(B,5.52,J,.52,.12,.52,16777215),g.push([B,J]),e.circle(N,V,.22)},v=(N,V,st,S,M,B,J,K,$=2.6)=>{let xt=[[0,M/2+.03,S,0],[0,-M/2-.03,S,Math.PI],[S/2+.03,0,M,Math.PI/2],[-S/2-.03,0,M,-Math.PI/2]];for(let[Mt,pt,vt,Bt]of xt){let gt=Math.max(1,Math.floor(vt/$)),$t=vt/gt;for(let kt=0;kt<J;kt++)for(let zt=0;zt<gt;zt++){let Ot=-vt/2+$t*(zt+.5),Ut=V+Mt+Math.cos(Bt)*Ot,Xt=st+pt-Math.sin(Bt)*Ot;(t()<.42?N.lit:N.glass).quad(Ut,B+kt*K,Xt,$t*.62,K*.55,Nt.glass,Bt)}}},E=(N,V,st,S)=>{let M=h(N,V),B=M.solid,J=Ae(t,jx),K=4+Math.floor(t()*8),$=3.6+K*2.8;if(B.box(N,.16+1.7,V,st+.4,3.4,S+.4,6054780),B.box(N,.16+3.4+($-3.4)/2,V,st,$-3.4,S,J),v(M,N,V,st+.4,S+.4,1.8,1,3,3.4),v(M,N,V,st,S,5.4,K-1,2.8),B.box(N,$+.35,V,st+.5,.5,S+.5,Nt.white),t()<.6){let xt=st*.55,Mt=ne(t,2,6);B.box(N,$+.6+Mt/2,V,xt,Mt,S*.55,J),v(M,N,V,xt,S*.55,$+.6+Mt/2,1,2.6),B.cyl(N,$+Mt+2.2,V,.06,.12,3,Nt.pole,5),u.box(N,$+Mt+3.8,V,.3,.3,.3,16777215)}else B.box(N-st*.22,$+1.2,V+S*.18,2.4,1.2,2.4,Nt.concrete),B.cyl(N+st*.22,$+1.6,V-S*.2,1.1,1.1,2,11887919,8);return e.box(N,V,st+.4,S+.4,$),n.push({x:N,z:V,w:st,d:S,color:J}),$},U=(N,V,st,S,M)=>{let B=new ae().makeRotationY(S).setPosition(V,0,st);N.solid.base=N.glass.base=N.lit.base=B,M(N.solid,B),N.solid.base=N.glass.base=N.lit.base=null},G=0,P=(N,V,st,S)=>{let M=Hc[st],B=9,J=8,[K,$]=M.at(S,5+B/2),xt=N+K,Mt=V+$,pt=h(xt,Mt),vt=Ae(t,Qx),Bt=Ae(t,Wo),gt=qo[G++%qo.length],$t=ne(t,5.4,8.6);U(pt,xt,Mt,M.ry,(Ut,Xt)=>{let At=B/2;Ut.box(0,.16+$t/2,0,J,$t,B,vt),Ut.box(0,$t+.4,0,J+.3,.45,B+.3,Nt.white),Ut.box(0,$t+.85,-1,2.2,.6,1.6,Nt.concrete),pt.lit.quad(-2.2,1.6,At+.03,2.8,2.2,16777215),pt.lit.quad(2.2,1.6,At+.03,2.8,2.2,16777215),Ut.box(0,1.3,At+.02,1.2,2.4,.12,Nt.door),Ut.box(-2.2,.36,At+.1,3.1,.36,.25,Nt.white),Ut.box(2.2,.36,At+.1,3.1,.36,.25,Nt.white);for(let qt=0;qt<8;qt++)Ut.box(-3.5+qt,3.15,At+.65,1,.14,1.45,qt%2?Nt.white:Bt,0,.32);if($t>6.2)for(let qt of[-2.4,0,2.4])(t()<.5?pt.lit:pt.glass).quad(qt,$t-1.1,At+.03,1.4,1.2,Nt.glass);y(Xt,gt,4.15,6.6,1.15,At+.12)});let kt=st%2===1;e.box(xt,Mt,kt?B:J,kt?J:B,$t),n.push({x:xt,z:Mt,w:kt?B:J,d:kt?J:B,color:vt});let[zt,Ot]=M.at(S,-3.4);r.push({name:gt,x:N+zt,z:V+Ot,kind:"shop"})},Y=3,Z=(N,V,st,S,M)=>{let B=Hc[st],[J,K]=B.at(S,10.5),$=N+J,xt=V+K,Mt=h($,xt),pt=Ae(t,t_),vt=Ae(t,e_),Bt=8.4,gt=7.4,$t=ne(t,3.6,4.8);U(Mt,$,xt,B.ry,At=>{let qt=gt/2;At.box(0,.16+$t/2,0,Bt,$t,gt,pt),At.roof(0,$t+.16,0,Bt+.9,2.6,gt+.9,vt),At.box(2.2,$t+1.9,-1,.8,1.8,.8,10902088),At.box(0,1.3,qt+.02,1.2,2.3,.14,vt),At.box(0,2.65,qt+.45,2,.14,1.1,Nt.white);for(let k of[-2.6,2.6])At.box(k,1.9,qt+.02,1.75,1.55,.08,Nt.white),(t()<.55?Mt.lit:Mt.glass).quad(k,1.9,qt+.08,1.45,1.25,Nt.glass),At.box(k,.95,qt+.25,1.8,.3,.4,Nt.wood),At.ball(k-.4,1.2,qt+.25,.26,16740241),At.ball(k+.4,1.2,qt+.25,.26,16765503);for(let k of[-1,1])(t()<.4?Mt.lit:Mt.glass).quad(k*(Bt/2+.03),1.9,0,1.6,1.3,Nt.glass,k*Math.PI/2)});let kt=st%2===1;e.box($,xt,kt?gt:Bt,kt?Bt:gt,$t+2),n.push({x:$,z:xt,w:kt?gt:Bt,d:kt?Bt:gt,color:vt});for(let At=4.4;At<6.9;At+=.8){let[qt,k]=B.at(S,At);h($,xt).solid.box(N+qt,Gi+.02,V+k,kt?.6:1.2,.05,kt?1.2:.6,Nt.path)}for(let At=-4;At<=4;At++){if(Math.abs(At)<2)continue;let[qt,k]=B.at(S+At,4.3);h($,xt).solid.box(N+qt,.55,V+k,kt?.1:.22,.8,kt?.22:.1,Nt.white)}for(let At of[-3.4,3.4]){let[qt,k]=B.at(S+At,5.6);T(N+qt,V+k,.6)}let[zt,Ot]=B.at(S+1.8,3);C("mailbox",N+zt,V+Ot);let[Ut,Xt]=B.at(S,-3.4);r.push({name:`${Y+=4} ${M}`,x:N+Ut,z:V+Xt,kind:"home"})},I={R:Nt.grass,P:Nt.grass,C:Nt.paving,D:Nt.concrete,Z:Nt.paving,W:9278115},D=0,z=0;for(let N=0;N<7;N++)for(let V=0;V<7;V++){let st=As[N][V],S=le(V)+60/2,M=le(N)+60/2,J=h(S,M).solid;d.box(S,.16/2,M,We*2,.16,We*2,Nt.sidewalk),d.plane(S,Gi,M,(We-4)*2,(We-4)*2,I[st]);for(let K of[-1,1])d.box(S,.16/2+.005,M+K*(We-.15),We*2,.16,.3,Nt.curb),d.box(S+K*(We-.15),.16/2+.006,M,.3,.16,We*2,Nt.curb);if(Hc.forEach((K,$)=>{for(let xt of[-11.5,11.5]){let[Mt,pt]=K.at(xt,.8);H(S+Mt,M+pt,K.out[0],K.out[1])}if(t()<.5){let[xt,Mt]=K.at(ne(t,-7,7),1.1);C("hydrant",S+xt,M+Mt)}if(t()<.45){let[xt,Mt]=K.at(ne(t,-17,-14),2.6);C("bin",S+xt,M+Mt)}if((st==="D"||st==="C")&&$%2===0)for(let xt of[-5,5]){let[Mt,pt]=K.at(xt,1.8);J.box(S+Mt,.45,M+pt,1.3,.6,1.3,Nt.concrete),x(S+Mt,M+pt,.75)}}),st==="D")if(t()<.22){E(S,M,24,24),r.push({name:Xo[D++%Xo.length],x:S,z:M+We+3.4,kind:"office"});for(let[K,$]of[[-16,-16],[16,16],[-16,16],[16,-16]])x(S+K,M+$,.9);o.push([S+15.5,M])}else{for(let K of[-1,1])for(let $ of[-1,1])E(S+K*10.6,M+$*10.6,ne(t,11,13.5),ne(t,11,13.5)),K===$&&r.push({name:Xo[D++%Xo.length],x:S+K*10.6,z:M+$*(We+3.4),kind:"office"});C("crate",S+2,M+6),C("crate",S-2.2,M-7),C("bin",S+7,M+2),o.push([S,M])}else if(st==="C"){let K=Math.floor(t()*4);for(let $=0;$<4;$++)$===K?P(S,M,$,0):(P(S,M,$,-4.2),P(S,M,$,4.2));for(let[$,xt]of[[-1,-1],[1,-1],[-1,1],[1,1]])t()<.5?R(S+$*13.5,M+xt*13.5,Ae(t,Wo)):x(S+$*14,M+xt*14,1),T(S+$*11,M+xt*17,.8);C("crate",S-4,M+3),C("crate",S-4,M+4.4),C("crate",S+4,M-4),o.push([S,M])}else if(st==="R"){let K=Tu[z++%Tu.length];for(let $ of[0,2])for(let xt of[-9.6,9.6])Z(S,M,$,xt,K);for(let $ of[1,3])Z(S,M,$,0,K);s.push({x:S,z:M,w:38,d:38}),x(S,M,1.25);for(let $=0;$<5;$++)T(S+ne(t,-5,5),M+ne(t,-5,5),ne(t,.5,.9));o.push([S+3.5,M-3.5])}else if(st==="P"){s.push({x:S,z:M,w:38,d:38}),d.plane(S,Gi+.008,M,38,6,Nt.path),d.plane(S,Gi+.012,M,6,38,Nt.path);let K=S+10,$=M-10;d.add(new yo(1,20).rotateX(-Math.PI/2).toNonIndexed(),K,Gi+.016,$,6.4,1,6.4,Nt.water);for(let xt=0;xt<18;xt++){let Mt=xt/18*rn;J.ball(K+Math.cos(Mt)*6.5,.3,$+Math.sin(Mt)*6.5,.55,11120056,.7)}e.circle(K,$,6.6,.5);for(let[xt,Mt]of[[-15,-15],[-8,-13],[-14,-7],[-16,12],[-9,16],[-8,8],[8,9],[15,15],[16,7],[7,16],[17,-17],[-17,-1.5-3]])x(S+xt,M+Mt,ne(t,.9,1.35));w(S-4.2,M+9,Math.PI/2),w(S+9,M+4.2,Math.PI),w(S-10,M-4.2,0);for(let xt=0;xt<40;xt++){let Mt=ne(t,4,18)*(t()<.5?-1:1),pt=ne(t,4,18);J.ball(S+Mt,.3,M+pt,.16,Ae(t,[16740241,16765503,16777215,11766015]))}o.push([S-13,M+3.5],[S+3.5,M-16]),r.push({name:"Greenleaf Park",x:S,z:M+We+3.4,kind:"park"})}else if(st==="Z"){for(let K=-3;K<=3;K++)for(let $=-3;$<=3;$++)(K+$)%2&&d.plane(S+K*5.4,Gi+.006,M+$*5.4,5.4,5.4,15982013);J.cyl(S,.6,M,5.4,5.8,1,Nt.white,12),J.cyl(S,1.12,M,4.8,4.8,.12,Nt.water,12),J.cyl(S,2.4,M,.7,1,2.6,Nt.white,8),J.cyl(S,3.8,M,2.2,1,.55,Nt.white,10),J.cyl(S,4.12,M,1.9,1.9,.1,Nt.water,10),J.cyl(S,4.9,M,.25,.4,1.5,Nt.white,6),J.ball(S,5.9,M,.55,Nt.yellow,1,1),e.circle(S,M,5.8),n.push({x:S,z:M,w:9,d:9,color:Nt.water});for(let[K,$]of[[-1,-1],[1,-1],[-1,1],[1,1]])x(S+K*16,M+$*16,1.2),R(S+K*12,M+$*14.5,Ae(t,Wo)),w(S+K*10,M+$*4,K*Math.PI/-2);o.push([S+9,M],[S-9,M]),r.push({name:"Fountain Plaza",x:S,z:M-We-3.4,kind:"park"})}else if(st==="W"){let K=M-10.5;J.box(S,4.2,K,30,8.4,13,5793702),J.roof(S,8.4,K,31,2.4,14,3489126);for(let $ of[-9,0,9]){J.box(S+$,2.4,K+6.55,6,4.6,.15,14146534);for(let xt=0;xt<6;xt++)J.box(S+$,.8+xt*.75,K+6.65,6,.08,.06,10133941);u.box(S+$,5.2,K+6.75,1.4,.22,.2,16777215)}J.box(S,6.6,K+6.6,15,1.9,.2,Nt.yellow),J.box(S,6.6,K+6.75,1.35,1.35,.15,Nt.wood),J.box(S,6.6,K+6.84,.24,1.35,.05,Nt.white);for(let $ of[-1,1])for(let xt=0;xt<3;xt++)J.box(S+$*(2.2+xt*1.5),6.6,K+6.75,1,.35,.1,3489126);e.box(S,K,30,13,11),n.push({x:S,z:K,w:30,d:13,color:5793702});for(let $=-2;$<=2;$++)d.plane(S+$*5.2-2.6,Gi+.008,M+3.5,.18,7,Nt.line);for(let $=0;$<9;$++){let xt=S+14+$%3*1.6-1,Mt=M-1+Math.floor($/3)*1.7;J.box(xt,.85,Mt,1.35,1.35,1.35,Nt.wood),J.box(xt,1.54,Mt,.25,.04,1.36,Nt.white)}e.box(S+14.6,M+.7,4.8,5),C("cone",S-12,M+6),C("cone",S-12,M+9),C("cone",S-12,M+12),C("crate",S-15,M),x(S-17,M+17,1),x(S+17,M+17,1),r.push({name:"Rush Depot",x:S,z:M+We+3.4,kind:"depot"})}}let et=434;d.plane(0,0,0,et,et,Nt.asphalt);for(let N=0;N<=7;N++){let V=le(N);for(let st=0;st<7;st++){let S=le(st)+14/2,M=46;for(let B=5;B<M-4;B+=4)p.plane(V,.025,S+B+.5,.28,2.2,Nt.yellow),p.plane(S+B+.5,.025,V,2.2,.28,Nt.yellow);for(let B of[-6.4,6.4])p.plane(V+B,.024,S+M/2,.16,M,Nt.line),p.plane(S+M/2,.024,V+B,M,.16,Nt.line);for(let[B,J]of[[S,1],[S+M,-1]]){for(let K=-5.2;K<=5.3;K+=1.3)p.plane(V+K,.027,B+J*1.7,.7,2.6,Nt.line),p.plane(B+J*1.7,.027,V+K,2.6,.7,Nt.line);p.plane(V+J*3.4,.028,B+J*4,6,.4,Nt.line),p.plane(B+J*4,.028,V-J*3.4,.4,6,Nt.line)}}}let Q={z:new we({color:3407735}),x:new we({color:16726843})},ft=new ie,Ct=new ie;for(let N=1;N<7;N++)for(let V=1;V<7;V++)for(let st of[-1,1]){let S=le(N)+st*7.6,M=le(V)+st*7.6,B=h(S,M).solid;B.cyl(S,2.2,M,.12,.16,4.4,Nt.pole,6),B.box(S,4.7,M,.7,.95,.7,2303546);for(let J of[-1,1])ft.box(S,4.7,M+J*.37,.34,.34,.08,16777215),Ct.box(S+J*.37,4.7,M,.08,.34,.34,16777215);e.circle(S,M,.2)}let X=210+14/2;for(let N of[-1,1]){d.box(0,.06,N*(X+3.5),(X+7)*2,.12,7,Nt.sidewalk),d.box(N*(X+3.5),.061,0,7,.12,X*2,Nt.sidewalk);for(let V=-224;V<224;V+=4){let st=Math.round((V+224)/4)%2?Nt.white:15225418;h(V,N*224).solid.box(V+2,.55,N*(224+.4),3.96,.9,.8,st),h(N*224,V).solid.box(N*(224+.4),.55,V+2,.8,.9,3.96,st)}d.box(0,-.4,N*236,496,.6,22,Nt.sand),d.box(N*236,-.401,0,22,.6,450,Nt.sand);for(let V=-200;V<=200;V+=27)b(V+ne(t,-6,6),N*(224+ne(t,6,16))),b(N*(224+ne(t,6,16)),V+ne(t,-6,6))}o.push([X+3,X+3],[-X-3,X+3],[X+3,-X-3],[-X-3,-X-3],[0,-X-3.5],[X+3.5,30],[-X-3.5,-30]);let F=new ie;for(let N=0;N<26;N++){let V=N/26*rn+ne(t,-.1,.1),st=ne(t,430,560),S=ne(t,14,36),M=Math.cos(V)*st,B=Math.sin(V)*st;F.cyl(M,S/2-3,B,S*.7,S*2.4,S,6263160,9),F.ball(M,S-5,B,S*.75,6988655,.55,1),F.ball(M+S*1.1,S*.3,B-S*.6,S*.9,5604703,.6,1)}for(let N=0;N<12;N++){let V=ne(t,0,rn),st=ne(t,285,360),S=Math.cos(V)*st,M=Math.sin(V)*st;F.box(S,0,M,7,1.6,2.8,Ae(t,Wo),V),F.cyl(S,3.6,M,.12,.12,6,Nt.white,5),F.cyl(S+Math.cos(V),4,M-Math.sin(V),.05,1.9,4.6,Nt.white,3)}let tt=new Be;for(let N of c)N.solid.empty||tt.add(N.solid.mesh(l.solid,{cast:!0,receive:!0})),N.glass.empty||tt.add(N.glass.mesh(l.glass)),N.lit.empty||tt.add(N.lit.mesh(l.lit));tt.add(d.mesh(l.ground,{receive:!0}));let mt=new Ze({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});tt.add(p.mesh(mt,{receive:!0})),tt.add(F.mesh(l.solid)),tt.add(u.mesh(l.lamp)),tt.add(ft.mesh(Q.z)),tt.add(Ct.mesh(Q.x));let dt=new ye;dt.setAttribute("position",new oe(m,3)),dt.setAttribute("uv",new oe(f,2)),dt.computeVertexNormals();let ut=new we({map:_.texture});tt.add(new se(dt,ut));let _t=new we({map:i_("rgba(255,214,140,0.85)"),transparent:!0,opacity:0,depthWrite:!1,blending:ms}),St=new ys(new vn(11,11).rotateX(-Math.PI/2),_t,g.length),L=new ae;g.forEach(([N,V],st)=>St.setMatrixAt(st,L.makeTranslation(N,.16+.06,V))),St.visible=!1,tt.add(St),tt.matrixAutoUpdate=!1,tt.traverse(N=>{N.updateMatrix(),N.matrixAutoUpdate=!1}),i.add(tt);let j={value:0},nt=new Kn({color:Nt.water,flatShading:!0,shininess:70,specular:5601177});nt.onBeforeCompile=N=>{N.uniforms.uTime=j,N.vertexShader=`uniform float uTime;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       transformed.y += sin(position.x * 0.09 + uTime * 1.3) * 0.28 + cos(position.z * 0.11 + uTime) * 0.28;`)};let lt=new se(new vn(1800,1800,130,130).rotateX(-Math.PI/2),nt);lt.position.y=-1.15,i.add(lt);let ct=o.filter(([N,V])=>!e.blocked(N,V,1.2));for(let N=ct.length-1;N>0;N--){let V=Math.floor(t()*(N+1));[ct[N],ct[V]]=[ct[V],ct[N]]}let yt=ct.slice(0,gi);return{group:tt,colliders:e,footprints:n,greens:s,addresses:r,tokenSpots:yt,knockables:a,lightMats:Q,materials:l,pools:St,signMaterial:ut,spawn:{x:0,z:le(5)+60/2+9,heading:0},update(N){j.value=N}}}function s_(){let i=new ie().box(0,.06,0,.75,.12,.75,2830402).cyl(0,.62,0,.07,.3,1,16742938,8).cyl(0,.66,0,.16,.21,.2,16777215,8),t=new ie().cyl(0,.45,0,.24,.28,.9,15221311,8).ball(0,.92,0,.26,15221311).box(0,.55,0,.75,.2,.2,12857390).cyl(0,.07,0,.36,.36,.14,12857390,8),e=new ie().cyl(0,.55,0,.42,.34,1.1,4034411,9).cyl(0,1.16,0,.47,.47,.13,2910799,9),n=new ie().box(0,.6,0,1.15,1.15,1.15,13209426).box(0,1.19,0,.22,.03,1.16,16181185).box(0,.6,.585,1.16,.18,.02,10250808).box(0,.6,-.585,1.16,.18,.02,10250808),s=new ie().box(0,.45,0,.12,.9,.12,7031350).box(0,1.05,0,.5,.42,.75,3108817).box(.28,1.25,.1,.05,.34,.12,15221311);return{cone:i,hydrant:t,bin:e,crate:n,mailbox:s}}function Ru(i,t){let e=s_(),n=new Ze({vertexColors:!0,flatShading:!0}),s={},r={},o=t.map(c=>{var d;let h=r[c.type]=((d=r[c.type])!=null?d:-1)+1;return zn(cn({},c),{index:h,hx:c.x,hy:c.y,hz:c.z,vx:0,vy:0,vz:0,rx:0,ry:(c.x*7.3+c.z)%6.28,rz:0,wx:0,wz:0,state:0,t:0})});for(let[c,h]of Object.entries(r)){let d=new ys(e[c].build(),n,h+1);d.instanceMatrix.setUsage(or),d.castShadow=!0,d.frustumCulled=!1,s[c]=d,i.add(d)}let a=new He,l=c=>{a.position.set(c.x,c.y,c.z),a.rotation.set(c.rx,c.ry,c.rz),a.scale.setScalar(c.state===2?0:1),a.updateMatrix(),s[c.type].setMatrixAt(c.index,a.matrix),s[c.type].instanceMatrix.needsUpdate=!0};return o.forEach(l),{items:o,collide(c,h,d,p,u){let g=[];for(let _ of o){if(_.state!==0)continue;let m=_.x-c,f=_.z-h,y=d+.45;if(m*m+f*f>y*y)continue;let x=Math.hypot(p,u),b=Math.hypot(m,f)||1;_.state=1,_.t=0,_.vx=p*.75+m/b*4,_.vz=u*.75+f/b*4,_.vy=3+x*.22,_.wx=(Math.random()-.5)*14,_.wz=(Math.random()-.5)*14,g.push(_)}return g},update(c,h,d){for(let p of o)p.state!==0&&(p.t+=c,p.state===1?(p.vy-=22*c,p.x+=p.vx*c,p.y+=p.vy*c,p.z+=p.vz*c,p.rx+=p.wx*c,p.rz+=p.wz*c,p.y<.25&&(p.y=.25,p.vy=Math.abs(p.vy)*.35,p.vx*=.65,p.vz*=.65,p.wx*=.6,p.wz*=.6),p.t>3.5&&(p.state=2),l(p)):p.t>25&&Math.hypot(p.hx-h,p.hz-d)>60&&(Object.assign(p,{x:p.hx,y:p.hy,z:p.hz,rx:0,rz:0,state:0}),l(p)))},reset(){for(let c of o)Object.assign(c,{x:c.hx,y:c.hy,z:c.hz,rx:0,rz:0,state:0,t:0}),l(c)}}}var r_={day:{top:4038640,horizon:12905727,sun:16773848,sunIntensity:2.3,sunDir:[.45,.82,.35],hemiSky:13625599,hemiGround:9273198,hemi:1.45,window:5013422,lamp:16052710,pools:0,fog:[150,460],cloud:16777215,stars:0},sunset:{top:4934302,horizon:16756858,sun:16753756,sunIntensity:2.35,sunDir:[.78,.4,.25],hemiSky:16763328,hemiGround:6967930,hemi:1.35,window:16761707,lamp:16769697,pools:.3,fog:[140,440],cloud:16764868,stars:0},night:{top:725040,horizon:3490170,sun:10204415,sunIntensity:.85,sunDir:[-.4,.75,.4],hemiSky:7833560,hemiGround:2828872,hemi:1.05,window:16767352,lamp:16773304,pools:.85,fog:[110,390],cloud:4015996,stars:1}};function Cu(i,t){let e=new To(16777215,2);e.shadow.mapSize.set(2048,2048);let n=e.shadow.camera;n.left=n.bottom=-70,n.right=n.top=70,n.near=10,n.far=260,e.shadow.bias=-4e-4,e.shadow.normalBias=.04,i.add(e,e.target);let s=new Eo(16777215,4473924,1.4);i.add(s),i.fog=new uo(16777215,150,460);let r={top:{value:new Wt},horizon:{value:new Wt}},o=new se(new So(800,24,12),new sn({uniforms:r,vertexShader:`varying vec3 vPos; void main() {
        vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 horizon; varying vec3 vPos;
        void main() {
          float h = clamp(normalize(vPos).y * 2.2, 0.0, 1.0);
          gl_FragColor = vec4(mix(horizon, top, pow(h, 0.7)), 1.0);
          #include <colorspace_fragment>
        }`,side:ke,depthWrite:!1,fog:!1}));o.renderOrder=-2,i.add(o);let a=Ps(77),l=[];for(let f=0;f<500;f++){let y=a()*rn,x=ne(a,.12,1),b=Math.sqrt(1-x*x);l.push(Math.cos(y)*b*700,x*700,Math.sin(y)*b*700)}let c=new ye;c.setAttribute("position",new oe(l,3));let h=new Ms(c,new tr({color:16777215,size:2,sizeAttenuation:!1,fog:!1}));i.add(h);let d=new ie;for(let f=0;f<30;f++){let y=a()*rn,x=ne(a,90,520),b=Math.cos(y)*x,T=Math.sin(y)*x,w=ne(a,85,140);for(let R=0;R<5;R++)d.ball(b+ne(a,-14,14),w+ne(a,-2,3),T+ne(a,-6,6),ne(a,6,13),16777215,.55,1)}let p=new Ze({flatShading:!0,emissive:3355448,fog:!1}),u=d.mesh(p);i.add(u);let g=new W,_="day",m=f=>{let y=r_[f];_=f,r.top.value.set(y.top),r.horizon.value.set(y.horizon),i.fog.color.set(y.horizon),i.fog.near=y.fog[0],i.fog.far=y.fog[1],e.color.set(y.sun),e.intensity=y.sunIntensity,g.fromArray(y.sunDir).normalize(),s.color.set(y.hemiSky),s.groundColor.set(y.hemiGround),s.intensity=y.hemi,t.materials.lit.color.set(y.window),t.materials.lamp.color.set(y.lamp),t.pools.material.opacity=y.pools,t.pools.visible=y.pools>0,t.signMaterial.color.set(f==="day"?15263976:16777215),p.color.set(y.cloud),p.emissive.set(y.cloud).multiplyScalar(.55),h.visible=y.stars>0};return m("day"),{sun:e,apply:m,get preset(){return _},setShadows(f){var y;e.castShadow=f>0,f&&e.shadow.mapSize.x!==f&&(e.shadow.mapSize.set(f,f),(y=e.shadow.map)==null||y.dispose(),e.shadow.map=null)},update(f,y,x){let b=140/e.shadow.mapSize.x,T=Math.round(y.x/b)*b,w=Math.round(y.z/b)*b;e.target.position.set(T,0,w),e.position.set(T+g.x*120,g.y*120,w+g.z*120),o.position.copy(x.position),h.position.copy(x.position),u.rotation.y=f*.004}}}var xe=2501437,Pn=6272733,Gc=10476789,Ln=16250608,hr=13226204,lr;function Wc(){return lr!=null||(lr={paint:new Kn({vertexColors:!0,flatShading:!0,shininess:55,specular:4473941}),head:new we({color:16774084})}),lr}var Pu={hatch:{r:.46,wx:.98,front:1.3,rear:-1.3},scooter:{r:.42,wx:0,front:.86,rear:-.8},pickup:{r:.56,wx:1.04,front:1.55,rear:-1.55},truck:{r:.58,wx:1.1,front:1.95,rear:-1.75},gt:{r:.46,wx:1.04,front:1.42,rear:-1.4},comet:{r:.5,wx:1.06,front:1.45,rear:-1.45},sedan:{r:.46,wx:.96,front:1.3,rear:-1.3},van:{r:.5,wx:1,front:1.45,rear:-1.45},bus:{r:.58,wx:1.15,front:2.6,rear:-2.4}};function Lu(i,t,e,n,s){let r=(a,l,c,h=.42,d=.2)=>{e.box(-a,l,c,h,d,.08,16777215),e.box(a,l,c,h,d,.08,16777215)},o=(a,l,c,h=.4,d=.2)=>{n.box(-a,l,c,h,d,.08,16777215),n.box(a,l,c,h,d,.08,16777215)};switch(i){case"hatch":case"sedan":{let a=i==="sedan";t.box(0,.78,0,2.05,.66,3.95,s),t.box(0,1.15,1.35,1.95,.18,1.2,s,0,.09),t.box(0,1.47,a?-.2:-.45,1.86,.72,a?1.9:2.25,Pn),t.box(0,1.88,a?-.25:-.5,1.92,.14,a?1.75:2.15,s);for(let c of[.6,-.5,a?-1.1:-1.55])t.box(0,1.47,c,1.92,.74,.13,s);t.box(0,1.49,a?.77:.69,1.68,.52,.04,Gc),t.box(0,.55,2.02,2.1,.32,.18,xe),t.box(0,.55,-2.02,2.1,.32,.18,xe),t.box(0,.84,2,.8,.22,.05,xe),t.box(-1.1,1.25,.75,.2,.18,.28,s),t.box(1.1,1.25,.75,.2,.18,.28,s);let l=a?-1.18:-1.63;return t.box(0,1.52,l,1.62,.48,.04,Pn),t.box(0,.86,-1.995,.66,.24,.03,Ln),t.box(0,1.08,-1.99,2.07,.06,.02,xe),t.box(0,1.95,l+.12,1.2,.08,.3,xe),r(.7,.88,1.99),o(.76,.9,-1.99),{cargo:[0,1.95,-.6]}}case"scooter":{t.box(0,.62,-.15,.45,.24,1.5,xe),t.box(0,.86,-.62,.66,.46,.95,s),t.box(0,1.15,-.48,.5,.13,.85,xe),t.box(0,.9,.68,.66,.85,.22,s,0,-.22),t.box(0,.86,.86,.3,.16,.5,s),t.cyl(0,1.43,.6,.06,.06,.55,hr,6,-.22),t.box(0,1.69,.52,.95,.09,.09,xe),t.box(0,1.62,-.22,.55,.75,.38,3108817,0,.24),t.ball(0,2.25,-.08,.29,15845283,1,1),t.ball(0,2.36,-.1,.34,s,.75,1),t.box(0,2.27,.18,.42,.12,.08,Pn);for(let a of[-.33,.33])t.box(a,1.7,.14,.13,.13,.75,3108817,0,.12),t.box(a*.65,1.2,.05,.17,.17,.62,xe),t.box(a*.65,.92,.36,.16,.55,.17,xe);return r(.1,1.22,.84,.18,.2),o(.2,.92,-1.12,.18,.14),{cargo:[0,1.1,-1.05],cargoScale:.65}}case"pickup":{t.box(0,.98,0,2.2,.62,4.7,s),t.box(0,1.33,1.65,2.12,.28,1.35,s),t.box(0,1.75,.35,2.05,.85,1.45,Pn),t.box(0,2.24,.3,2.14,.16,1.5,s);for(let a of[1.07,.3,-.38])t.box(0,1.75,a,2.11,.87,.13,s);t.box(0,1.79,1.15,1.82,.62,.04,Gc);for(let a of[-1.02,1.02])t.box(a,1.55,-1.45,.16,.55,1.8,s);return t.box(0,1.55,-2.28,2.2,.55,.16,s),t.box(0,1.31,-1.42,1.9,.05,1.75,xe),t.box(0,.72,2.4,2.3,.4,.24,hr),t.box(0,.72,-2.4,2.3,.36,.2,xe),t.box(0,1.15,2.36,1.05,.34,.05,xe),t.box(0,2.42,.3,1.2,.18,.3,16757278),t.box(0,1.88,-.46,1.75,.5,.04,Pn),t.box(0,1.5,-2.37,.85,.12,.03,xe),t.box(0,.98,-2.36,.66,.22,.03,Ln),r(.78,1.18,2.36),o(.9,1.5,-2.37,.22,.38),{cargo:[0,1.4,-1.45]}}case"truck":{t.box(0,.84,-.1,2,.34,5.5,xe),t.box(0,1.75,2.05,2.35,1.5,1.65,s),t.box(0,2.15,2.6,2.2,.66,.62,Pn),t.box(0,2.17,1.95,2.38,.6,.85,Pn),t.box(0,2.58,2.03,2.4,.18,1.72,s),t.box(0,2.35,-.85,2.45,2.45,3.9,Ln);for(let a of[-1.24,1.24])t.box(a,1.85,-.85,.03,.5,3.9,s),t.box(a,2.75,-.85,.03,.9,.9,12618324),t.box(a*1.003,2.75,-.85,.035,.9,.18,16773583);t.box(0,3.62,-.85,2.5,.12,3.95,s),t.box(0,.9,2.92,2.4,.42,.2,hr),t.box(0,1.45,2.89,1.2,.46,.05,xe),t.box(0,2.35,-2.81,.06,2.3,.02,hr),t.box(0,1.3,-2.81,2.3,.22,.02,s);for(let a of[-.16,.16])t.box(a,2.2,-2.83,.07,.5,.03,xe);return r(.82,1.4,2.89),o(.9,.86,-2.87,.36,.22),{cargo:[0,3.68,-1.1]}}case"gt":{t.box(0,.66,0,2.15,.48,4.35,s),t.box(0,.94,1.3,2.05,.18,1.6,s,0,.1),t.box(0,1,-1.45,2.12,.28,1.35,s),t.box(0,1.2,-.25,1.7,.5,1.75,Pn),t.box(0,1.48,-.42,1.55,.13,1.15,s),t.box(0,1.2,.6,1.76,.12,.18,s),t.box(0,1.25,.7,1.5,.36,.04,Gc),t.box(0,1.2,-1.02,1.76,.5,.2,s),t.box(0,1.5,-2.02,2.2,.09,.5,xe);for(let a of[-.7,.7])t.box(a,1.28,-1.98,.12,.38,.2,xe);for(let a of[-.32,.32])t.box(a,.912,.35,.24,.02,4,Ln);for(let a of[-.32,.32])t.box(a,1.56,-.42,.24,.02,1.16,Ln);return t.box(0,.45,2.2,2.2,.22,.3,xe),t.box(0,.48,-2.2,2.1,.26,.2,xe),r(.72,.76,2.18,.55,.13),o(.66,.92,-2.19,.66,.12),{cargo:[0,1.58,-.45],cargoScale:.8}}case"comet":{t.box(0,.82,0,2.2,.68,4.3,Ln),t.box(0,.6,0,2.26,.26,3.2,s),t.box(0,1.22,1.55,2.05,.28,1.2,Ln,0,.24),t.box(0,1.53,-.2,2,.76,2.5,2439779),t.box(0,1.98,-.4,1.86,.17,2.15,Ln),t.box(0,1.53,-1.55,2.08,.8,.35,s);for(let a of[-1.12,1.12])t.box(a,1.12,-.1,.05,.12,3.9,s);return t.box(0,2.13,-1.3,1.5,.12,.34,s),t.box(0,.5,2.18,2,.24,.14,xe),e.box(0,.98,2.17,1.9,.11,.06,16777215),n.box(0,1.06,-2.17,2,.11,.06,16777215),{cargo:[0,2.08,-.2],cargoScale:.85}}case"van":return t.box(0,1.45,-.35,2.15,1.9,3.5,s),t.box(0,1.05,1.8,2.1,1.1,.95,s),t.box(0,1.9,1.55,2,.65,.65,Pn),t.box(0,1.75,-.35,2.18,.22,3.5,Ln),t.box(0,.62,2.32,2.18,.34,.16,xe),t.box(0,.62,-2.14,2.18,.34,.16,xe),r(.72,1.15,2.3),o(.85,1,-2.12,.24,.5),{cargo:[0,2.45,-.4]};case"bus":{t.box(0,1.85,0,2.5,2.4,7.6,s),t.box(0,2.25,0,2.53,.85,7,Pn);for(let a=-2.6;a<=2.7;a+=1.3)t.box(0,2.25,a,2.56,.88,.14,s);return t.box(0,2.15,3.79,2.3,1.15,.08,Pn),t.box(0,3.12,0,2.35,.2,7.3,Ln),t.box(0,1.2,0,2.54,.2,7.6,Ln),r(.85,1.05,3.82),o(.95,1.2,-3.82,.24,.5),{cargo:[0,3.2,0]}}default:throw new Error(`Unknown vehicle ${i}`)}}function Iu(i,t,e,n,s,r){i.cyl(t,e,n,s,s,r,xe,12,0,0,Math.PI/2),i.cyl(t,e,n,s*.56,s*.56,r+.04,hr,8,0,0,Math.PI/2),i.box(t,e,n,r+.07,s*.9,s*.17,9015715)}function Du(i,t){var x;let e=Pu[i],{paint:n,head:s}=Wc(),r=new Be,o=new Be;r.add(o);let a=new ie,l=new ie,c=new ie,h=Lu(i,a,l,c,t);o.add(a.mesh(n,{cast:!0,receive:!0})),o.add(l.mesh(s));let d=new we({color:10033954});o.add(c.mesh(d));let p=[],u=new ie,g=i==="scooter"?.24:.36;Iu(u,0,0,0,e.r,g);let _=u.build();for(let[b,T]of[[e.front,!0],[e.rear,!1]])for(let w of e.wx?[-e.wx,e.wx]:[0]){let R=new Be;R.position.set(w,e.r,b);let C=new se(_,n);C.castShadow=!0,R.add(C),r.add(R),p.push({pivot:R,mesh:C,front:T,x:w,z:b})}let m=new se(new ie().box(0,.34,0,.82,.66,.82,13867612).box(0,.675,0,.16,.02,.84,16773583).box(0,.34,.412,.16,.66,.01,16773583).build(),n),f=(x=h.cargoScale)!=null?x:1,y=[];for(let b=0;b<5;b++){let T=m.clone(),[w,R,C]=h.cargo,H=b>=3,v=H?b-3:b,E=i==="scooter"?[[0,0],[0,0],[0,0]]:[[0,.1],[-.42,-.75],[.42,-.75]];T.position.set(w+E[v][0],R+(H?.68*f:0)+(i==="scooter"?b*.66*f:0),C+E[v][1]),T.scale.setScalar(f),T.rotation.y=(b%2?1:-1)*.12,T.castShadow=!0,T.visible=!1,o.add(T),y.push(T)}return{root:r,body:o,wheels:p,parcels:y,tailMat:d,spec:e}}function Uu(i){let t=new Set;i.root.traverse(e=>{e.isMesh&&t.add(e.geometry)});for(let e of t)e.dispose();i.tailMat.dispose()}function Nu(i,t){let e=Pu[i],{paint:n,head:s}=Wc(),r=new Be,o=new ie,a=new ie,l=new ie;Lu(i,o,a,l,t);let c=l.build(),h=new Wt(14232628),d=c.attributes.color;for(let u=0;u<d.count;u++)d.setXYZ(u,h.r,h.g,h.b);o.add(c,0,0,0,1,1,1,14232628),c.dispose(),r.add(o.mesh(n,{cast:!0})),r.add(a.mesh(s));let p=[];for(let u of[e.front,e.rear]){let g=new ie;for(let m of[-e.wx,e.wx])Iu(g,m,0,0,e.r,.34);let _=g.mesh(n);_.position.set(0,e.r,u),r.add(_),p.push(_)}return{root:r,axles:p,spec:e}}function Ou(i,t,e,n){let{paint:s}=Wc(),r=new ie;return r.box(-.17,.34,0,.22,.68,.26,t),r.box(.17,.34,0,.22,.68,.26,t),r.box(0,1.02,0,.66,.72,.4,i),r.box(-.43,1.06,0,.16,.6,.2,i),r.box(.43,1.06,0,.16,.6,.2,i),r.ball(0,1.68,0,.29,e,1,1),r.ball(0,1.82,-.04,.31,n,.65,1),r.mesh(s,{cast:!0})}var Fu={sedan:4,hatch:4,van:4.4,pickup:4.8,bus:7.7};var on=7.5,In=2,vi=4.6,Xc=[];function qc(i,t){for(let e of Xc){let n=i-e.x,s=t-e.z,r=n*e.dx+s*e.dz;if(r<0||r>on||Math.abs(s*e.dx-n*e.dz)>vi/2)continue;let o=r/on;return{h:.16+In*o,t:o,slope:In/on,dx:e.dx,dz:e.dz}}return null}function o_(){let i=[];return As.forEach((t,e)=>[...t].forEach((n,s)=>{let r=le(s)+60/2,o=le(e)+60/2;n==="P"?i.push([r-15.5,o,1,0],[r,o-15.5,0,1]):n==="Z"&&i.push([r-17.5,o+9.5,1,0],[r+17.5,o-9.5,-1,0])})),i}function zu(i,t){let e=new ie,n=Math.hypot(on,In),s=-Math.atan2(In,on);for(let[o,a,l,c]of o_()){Xc.push({x:o,z:a,dx:l,dz:c}),e.base=new ae().makeRotationY(Math.atan2(l,c)).setPosition(o,.16,a),e.box(0,In/2-.08,on/2,vi,.22,n,16762161,0,s);for(let p of[.2,.45,.7,.92])e.box(0,In*p+.05,on*p,vi*.92,.04,.34,1910579,0,s);e.box(0,In/2-.1,on-.12,vi,In-.1,.18,3885662);for(let p of[-1,1])e.box(p*(vi/2-.15),In/4,on*.5,.25,In/2,.25,3885662),e.box(p*(vi/2+.05),In*.45,on*.55,.12,.12,n*.9,15262422,0,s);e.base=null;let h=o+l*on/2,d=a+c*on/2;t.footprints.push({x:h,z:d,w:l?on:vi,d:l?vi:on,color:16762161})}let r=e.mesh(new Ze({vertexColors:!0,flatShading:!0}),{cast:!0,receive:!0});return r.matrixAutoUpdate=!1,i.add(r),{list:Xc,mesh:r}}var a_=18;function On(i,t){let e=Math.floor((i+210)/60),n=Math.floor((t+210)/60);if(e<0||n<0||e>=7||n>=7)return Math.max(Math.abs(i),Math.abs(t))>210+14/2?.12:0;let s=i+210-e*60,r=t+210-n*60;if(!(s>14/2&&s<60-14/2&&r>14/2&&r<60-14/2))return 0;let a=qc(i,t);return a?a.h:.16}function c_(i,t){var r;if(On(i,t)===0)return!1;let e=Math.floor((i+210)/60),n=Math.floor((t+210)/60),s=(r=As[n])==null?void 0:r[e];return s==="P"||s==="R"}var Ds=class{constructor(t,e){this.scene=t,this.colliders=e,this.model=null,this.stats=null,this.vehicle=null,this.x=0,this.z=0,this.y=0,this.heading=0,this.vx=0,this.vz=0,this.yawRate=0,this.boost=1,this.roll=0,this.pitch=0,this.bump=0,this.bumpVel=0,this.steerVisual=0,this.forwardSpeed=0,this.lateralSpeed=0,this.boosting=!1,this.drifting=!1,this.braking=!1,this.air=!1,this.onRamp=!1,this.height=0,this.vy=0,this.lift=0,this.rampPitch=0,this.airTime=0,this.lastAirTime=0,this.landing=0}setVehicle(t,e,n){this.model&&(this.scene.remove(this.model.root),Uu(this.model)),this.vehicle=t,this.stats=e,this.model=Du(t.id,n),this.scene.add(this.model.root),this.syncModel(0)}place(t,e,n){Object.assign(this,{x:t,z:e,heading:n,vx:0,vz:0,yawRate:0,roll:0,pitch:0,bump:0,bumpVel:0}),this.forwardSpeed=this.lateralSpeed=this.steerVisual=0,this.boosting=this.drifting=this.braking=!1,this.y=On(t,e),Object.assign(this,{air:!1,onRamp:!1,height:this.y,vy:0,lift:0,airTime:0,landing:0}),this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}get radius(){return this.vehicle.width/2}circles(){let t=this.vehicle.width/2,e=Math.max(0,this.vehicle.length/2-t),n=Math.sin(this.heading),s=Math.cos(this.heading),r=[],o=e>1.4?3:2;for(let a=0;a<o;a++){let l=-e+2*e*a/(o-1);r.push({x:this.x+n*l,z:this.z+s*l,o:l,r:t})}return r}step(t,e){this.air&&(e={throttle:0,brake:0,steer:e.steer*.3,handbrake:!1,boost:!1});let n=this.stats,s=Math.sin(this.heading),r=Math.cos(this.heading),o=-r,a=s,l=this.vx*s+this.vz*r,c=this.vx*o+this.vz*a,h=c_(this.x,this.z);this.boosting=e.boost&&this.boost>.02&&l>-1;let d=n.speed*(this.boosting?1.3:1)*(h?.82:1);this.braking=!1,e.throttle&&(l<-.5?(l+=32*t,this.braking=!0):l<d&&(l+=n.accel*(1-.65*Gt(l/d,0,1)**2)*t)),e.brake&&(l>.6?(l-=30*t,this.braking=!0):l>-8&&(l-=n.accel*.65*t)),this.boosting?(l<d&&(l+=14*t),this.boost=Math.max(0,this.boost-t/n.boostTime)):this.boost=Math.min(1,this.boost+n.boostRegen*t),l>d&&(l-=(l-d)*Se(1.6,t)),!e.throttle&&!e.brake&&(l*=Math.exp(-.45*t),Math.abs(l)<2&&(l-=Gt(l,-3*t,3*t)));let p=this.air?.05:e.handbrake?1.7:n.grip*(h?.75:1),u=Math.abs(c);c*=Math.exp(-p*t),e.handbrake?l*=Math.exp(-.5*t):l+=Math.sign(l)*(u-Math.abs(c))*.35;let g=Gt(Math.abs(l)/8,0,1),_=1-.32*Gt(Math.abs(l)/n.speed,0,1),m=-e.steer*n.turn*g*_*Math.sign(l||1)*(e.handbrake?1.45:1);this.yawRate+=(m-this.yawRate)*Se(e.handbrake?7:12,t),this.heading=Cn(this.heading+this.yawRate*t),this.vx=s*l+o*c,this.vz=r*l+a*c;let f=this.x,y=this.z;this.x+=this.vx*t,this.z+=this.vz*t;let x=this.vertical(t,f,y),b=this.vx*Math.sin(this.heading)+this.vz*Math.cos(this.heading),T=-this.vx*Math.cos(this.heading)+this.vz*Math.sin(this.heading);return this.forwardSpeed=b,this.lateralSpeed=T,this.drifting=Math.abs(T)>3.2&&Math.abs(b)>6,this.drifting&&(this.boost=Math.min(1,this.boost+.16*t)),this.collide()||x}vertical(t,e,n){if(this.air){this.airTime+=t,this.vy-=a_*t,this.height+=this.vy*t;let r=On(this.x,this.z);return this.height<=r&&(this.landing=Math.max(.5,-this.vy),this.bumpVel+=Math.min(3,-this.vy*.12),this.lastAirTime=this.airTime,this.air=!1,this.height=r,this.vy=0),null}let s=qc(this.x,this.z);if(s){if(!this.onRamp&&s.t>.35){let a=Math.hypot(this.vx,this.vz);return this.x=e,this.z=n,this.vx*=-.2,this.vz*=-.2,a>1?{speed:a,x:this.x,z:this.z}:null}this.onRamp=!0,this.height=s.h;let r=this.vx*s.dx+this.vz*s.dz;this.lift=Math.max(0,r)*s.slope;let o=Math.sin(this.heading)*s.dx+Math.cos(this.heading)*s.dz;return this.rampPitch=-Math.atan(s.slope)*Gt(o,-1,1),null}return this.onRamp&&(this.onRamp=!1,this.height>On(this.x,this.z)+.25&&this.lift>1)?(this.air=!0,this.airTime=0,this.vy=this.lift,null):(this.height=On(this.x,this.z),null)}collide(){let t=0,e=null;for(let n=0;n<2;n++)for(let s of this.circles()){for(let o of this.colliders.query(s.x,s.z,s.r)){if(this.air&&o.h!==void 0&&this.height>o.h)continue;let a,l,c;if(o.box){let d=Gt(s.x,o.minX,o.maxX),p=Gt(s.z,o.minZ,o.maxZ),u=s.x-d,g=s.z-p,_=u*u+g*g;if(_>=s.r*s.r)continue;if(_>1e-8){let m=Math.sqrt(_);a=u/m,l=g/m,c=s.r-m}else[c,a,l]=[[s.x-o.minX,-1,0],[o.maxX-s.x,1,0],[s.z-o.minZ,0,-1],[o.maxZ-s.z,0,1]].sort((f,y)=>f[0]-y[0])[0],c+=s.r}else{let d=s.x-o.x,p=s.z-o.z,u=s.r+o.r,g=d*d+p*p;if(g>=u*u)continue;let _=Math.sqrt(g)||1e-4;a=d/_,l=p/_,c=u-_}let h=this.push(s,a,l,c);h>t&&(t=h,e={x:s.x-a*s.r,z:s.z-l*s.r})}let r=224-s.r;for(let[o,a,l]of[[s.x,-1,0],[-s.x,1,0],[s.z,0,-1],[-s.z,0,1]]){if(o<=r)continue;let c=this.push(s,a,l,o-r);c>t&&(t=c,e={x:s.x-a*s.r,z:s.z-l*s.r})}}return t?cn({speed:t},e):null}push(t,e,n,s){this.x+=e*s,this.z+=n*s,t.x+=e*s,t.z+=n*s;let r=this.vx*e+this.vz*n;if(r>=0)return 0;let o=r<-8?.35:.05;this.vx-=(1+o)*r*e,this.vz-=(1+o)*r*n,this.vx*=.992,this.vz*=.992;let a=Math.sin(this.heading),l=Math.cos(this.heading);return this.heading+=Gt((l*e-a*n)*t.o*-r*.004,-.05,.05),-r}syncModel(t){var s;let e=this.model;if(!e)return;let n=On(this.x,this.z);if(t){Math.abs(n-this.y)>.05&&this.speed>6&&(this.bumpVel+=.9),this.air||this.onRamp?this.y=this.height:this.y+=(n-this.y)*Se(25,t),this.bumpVel+=(-this.bump*180-this.bumpVel*12)*t,this.bump=Gt(this.bump+this.bumpVel*t,-.2,.25);let r=(this.forwardSpeed-((s=this.lastForward)!=null?s:this.forwardSpeed))/t;this.lastForward=this.forwardSpeed;let a=this.vehicle.id==="scooter"?.42:-.075,l=Gt(this.yawRate*this.forwardSpeed/50,-1,1);this.roll+=(l*a-this.roll)*Se(8,t);let c=this.air?Gt(-this.vy*.03,-.4,.4):this.onRamp?this.rampPitch:Gt(-r*.0022,-.07,.07);this.pitch+=(c-this.pitch)*Se(this.air||this.onRamp?10:7,t)}else this.y=n,this.lastForward=this.forwardSpeed;e.root.position.set(this.x,this.y,this.z),e.root.rotation.y=this.heading,e.body.position.y=this.bump*.5,e.body.rotation.set(this.pitch,0,this.roll)}updateVisuals(t,e){let n=this.model;this.steerVisual+=(-e*.5-this.steerVisual)*Se(12,t);let s=this.forwardSpeed/n.spec.r*t;for(let r of n.wheels)r.mesh.rotation.x+=s,r.pivot.rotation.y=r.front?this.steerVisual:0,r.pivot.rotation.z=this.vehicle.id==="scooter"?this.roll:0;n.tailMat.color.setHex(this.braking?16726832:10033954),this.syncModel(t)}setParcels(t){this.model.parcels.forEach((e,n)=>e.visible=n<t)}unstick(){let t=r=>le(Gt(Math.round((r+210)/60),0,7)),e=t(this.x),n=t(this.z),s=210;if(Math.abs(this.x-e)<Math.abs(this.z-n)){let r=Math.cos(this.heading)>=0;this.place(e+(r?-3.4:3.4),Gt(this.z,-s,s),r?0:Math.PI)}else{let r=Math.sin(this.heading)>=0;this.place(Gt(this.x,-s,s),n+(r?3.4:-3.4),r?Math.PI/2:-Math.PI/2)}}};var l_=["sedan","sedan","hatch","hatch","van","pickup","bus"],h_=[15291983,4952034,5947790,15921902,10185683,16229440,3651759,6318207,15911244],ku=[[1,0],[-1,0],[0,1],[0,-1]],Yc=20;function $c(i,t){let e=i%Yc;return t==="x"&&(e=(e+Yc/2)%Yc),e<8?"green":e<10?"yellow":"red"}var Bu={green:3534970,yellow:16762158,red:16726855};function u_(i,t,e){let n=ku.filter(([r,o])=>{if(r===-e[0]&&o===-e[1])return!1;let a=t[0]+r,l=t[1]+o;return a>=0&&l>=0&&a<=7&&l<=7}),s=n.find(([r,o])=>r===e[0]&&o===e[1]);return s&&i()<.55?s:Ae(i,n)}var Zc=(i,t,e)=>[le(i[0])+t[0]*e-t[1]*3.4,le(i[1])+t[1]*e+t[0]*3.4];function Hu(i,t){let e=Ps(991),n=[],s=0,r=u=>{let g=[u.from[0]+u.dir[0],u.from[1]+u.dir[1]];u.to=g,u.next=u_(e,g,u.dir),u.p0=Zc(u.from,u.dir,14/2),u.p1=Zc(g,u.dir,-14/2),u.q2=Zc(g,u.next,14/2);let _=u.next[0]===u.dir[0]&&u.next[1]===u.dir[1];u.q1=_?[(u.p1[0]+u.q2[0])/2,(u.p1[1]+u.q2[1])/2]:[le(g[0])-(u.dir[1]+u.next[1])*3.4,le(g[1])+(u.dir[0]+u.next[0])*3.4],u.turnLength=Math.hypot(u.q1[0]-u.p1[0],u.q1[1]-u.p1[1])+Math.hypot(u.q2[0]-u.q1[0],u.q2[1]-u.q1[1])},o=u=>{if(u.phase==="road"){let g=u.s/46;u.bx=u.p0[0]+(u.p1[0]-u.p0[0])*g,u.bz=u.p0[1]+(u.p1[1]-u.p0[1])*g,u.bh=Math.atan2(u.dir[0],u.dir[1])}else{let g=Gt(u.s/u.turnLength,0,1),_=1-g;u.bx=_*_*u.p1[0]+2*_*g*u.q1[0]+g*g*u.q2[0],u.bz=_*_*u.p1[1]+2*_*g*u.q1[1]+g*g*u.q2[1];let m=_*(u.q1[0]-u.p1[0])+g*(u.q2[0]-u.q1[0]),f=_*(u.q1[1]-u.p1[1])+g*(u.q2[1]-u.q1[1]);u.bh=Math.atan2(m,f)}u.x=u.bx+u.ox,u.z=u.bz+u.oz,u.heading=u.bh+u.spin},a=new Set;for(;n.length<30;){let u=[Math.floor(e()*8),Math.floor(e()*8)],g=Ae(e,ku),_=[u[0]+g[0],u[1]+g[1]];if(_[0]<0||_[1]<0||_[0]>7||_[1]>7)continue;let m=`${u}|${g}`;if(a.has(m))continue;a.add(m);let f=n.length<3?"bus":Ae(e,l_),y=Nu(f,f==="bus"?16103470:Ae(e,h_));i.add(y.root);let x={kind:f,model:y,from:u,dir:g,length:Fu[f],phase:"road",s:ne(e,4,30),speed:6,cruise:ne(e,8.5,12.5)*(f==="bus"?.8:1),ox:0,oz:0,ovx:0,ovz:0,spin:0,vspin:0,stun:0,waiting:0,ghost:0,near:!1,wasHit:!1,cooldown:0,honk:0,active:!0};r(x),o(x),n.push(x)}let l=[],c=46/2-3.3,h=[16740193,5220607,5425547,16763973,12026623,16777215,16748481];for(let u=0;u<56;u++){let g=Ou(Ae(e,h),Ae(e,[3359068,6048317,2829634,4878245]),Ae(e,[15977899,14262388,11038535,7292464]),Ae(e,[2826263,7029286,14263361,9187119]));i.add(g);let _=Math.floor(e()*7),m=Math.floor(e()*7);l.push({mesh:g,cx:le(_)+60/2,cz:le(m)+60/2,s:e()*c*8,dir:e()<.5?1:-1,speed:ne(e,1.2,2.2),ox:0,oz:0,jump:0,phase:e()*rn,x:0,z:0})}let d=u=>{let g=2*c,_=(u%(4*g)+4*g)%(4*g);return _<g?[-c+_,-c,1,0]:_<2*g?[c,-c+(_-g),0,1]:_<3*g?[c-(_-2*g),c,-1,0]:[-c,c-(_-3*g),0,-1]},p=(u,g,_,m)=>{u.cooldown-=g,u.honk-=g,u.ghost-=g,(u.ox||u.oz||u.spin||u.ovx||u.ovz)&&(u.ovx+=(-u.ox*5-u.ovx*3.5)*g,u.ovz+=(-u.oz*5-u.ovz*3.5)*g,u.ox+=u.ovx*g,u.oz+=u.ovz*g,u.vspin+=(-u.spin*9-u.vspin*4)*g,u.spin+=u.vspin*g,Math.abs(u.ox)+Math.abs(u.oz)+Math.abs(u.ovx)+Math.abs(u.ovz)<.02&&Math.abs(u.spin)<.005&&(u.ox=u.oz=u.ovx=u.ovz=u.spin=u.vspin=0));let f=u.phase==="turn"?u.cruise*.7:u.cruise,y=!1;u.stun>0&&(u.stun-=g,f=0);let x=u.to,b=x[0]>0&&x[1]>0&&x[0]<7&&x[1]<7;if(u.phase==="road"&&b){let U=43-u.length/2-u.s;U>-.8&&$c(s,u.dir[0]?"x":"z")!=="green"&&(f=Math.min(f,U<.3?0:U*1.2))}let T=Math.sin(u.bh),w=Math.cos(u.bh),R=(E,U,G)=>{let P=E-u.x,Y=U-u.z,Z=P*T+Y*w;return Z<=0||Z>16||Math.abs(P*w-Y*T)>2.3?1/0:Z-u.length/2-G};if(u.ghost<=0)for(let E of n){if(E===u||!E.active)continue;let U=R(E.x,E.z,E.length/2);U<6&&(f=Math.min(f,Math.max(0,(U-1.6)*2)),y=f<.5)}for(let E of _){let U=R(E.x,E.z,E.vehicle.length/2);U<7&&(f=Math.min(f,Math.max(0,(U-1.8)*2)),f<1&&u.honk<=0&&(u.honk=5+e()*4,m(u)))}u.waiting=y?u.waiting+g:0,u.waiting>4&&(u.ghost=2.5,u.waiting=0),u.speed+=Gt(f-u.speed,-22*g,6*g),u.s+=u.speed*g,u.phase==="road"&&u.s>=46?(u.s-=46,u.phase="turn"):u.phase==="turn"&&u.s>=u.turnLength&&(u.s-=u.turnLength,u.phase="road",u.from=u.to,u.dir=u.next,r(u)),o(u);let{root:C,axles:H,spec:v}=u.model;C.position.set(u.x,0,u.z),C.rotation.y=u.heading;for(let E of H)E.rotation.x+=u.speed/v.r*g};return{cars:n,walkers:l,get time(){return s},setDensity(u){n.forEach((g,_)=>{g.active=_<u,g.model.root.visible=g.active})},update(u,g,_,m){s+=u;let f=Array.isArray(g)?g:g?[g]:[],y=Array.isArray(_)?_:[_],x=(b,T,w)=>y.some(R=>Math.abs(b-R.position.x)<w&&Math.abs(T-R.position.z)<w);t.z.color.setHex(Bu[$c(s,"z")]),t.x.color.setHex(Bu[$c(s,"x")]);for(let b of n)b.active&&(p(b,u,f,m),b.model.root.visible=y.some(T=>Math.hypot(b.x-T.position.x,b.z-T.position.z)<260));for(let b of l){b.s+=b.speed*b.dir*u;let[T,w,R,C]=d(b.s),H=b.cx+T+b.ox,v=b.cz+w+b.oz,E=!1;for(let G of f){let P=H-G.x,Y=v-G.z,Z=Math.hypot(P,Y);if(Z<7&&G.speed>4){let I=(7-Z)*Se(14,u)*1.4+6*u;b.ox+=P/(Z||1)*I,b.oz+=Y/(Z||1)*I,b.jump<=0&&(b.jump=.55),E=!0}}f.length&&!E&&(b.ox*=Math.exp(-.8*u),b.oz*=Math.exp(-.8*u)),H=b.cx+T+b.ox,v=b.cz+w+b.oz,b.x=H,b.z=v,b.jump-=u,b.phase+=b.speed*u*5;let U=b.jump>0?Math.sin(b.jump/.55*Math.PI)*1.1:Math.abs(Math.sin(b.phase))*.09;b.mesh.visible=x(H,v,150),b.mesh.position.set(H,.16+U,v),b.mesh.rotation.set(0,Math.atan2(R*b.dir,C*b.dir),b.jump>0?0:Math.sin(b.phase)*.05)}},collide(u,g){if(u.air&&u.height>2.2)return{impact:null,nearMisses:0};let _=null,m=0,f=u.circles();for(let y of n){if(!y.active)continue;if(Math.abs(y.x-u.x)>14||Math.abs(y.z-u.z)>14){y.near=y.wasHit=!1;continue}let x=y.kind==="bus"?1.25:1.05,b=y.length/2-x,T=Math.sin(y.heading),w=Math.cos(y.heading),R=y.kind==="bus"?4:2,C=1/0,H=null;for(let v of f)for(let E=0;E<R;E++){let U=-b+2*b*E/(R-1),G=y.x+T*U,P=y.z+w*U,Y=Math.hypot(v.x-G,v.z-P),Z=Y-v.r-x;Z<C&&(C=Z,H={nx:(v.x-G)/(Y||1),nz:(v.z-P)/(Y||1),x:(v.x+G)/2,z:(v.z+P)/2})}if(C<0){y.wasHit=!0;let{nx:v,nz:E}=H;u.x+=v*-C*.85,u.z+=E*-C*.85,y.ox-=v*-C*.15,y.oz-=E*-C*.15;let U=T*y.speed+y.ovx,G=w*y.speed+y.ovz,P=(u.vx-U)*v+(u.vz-G)*E;if(P<0){let Y=y.kind==="bus"?3.5:1.2,Z=u.vehicle.length/4.2,I=-P*1.25/(1/Z+1/Y);u.vx+=v*I/Z,u.vz+=E*I/Z,y.ovx-=v*I/Y,y.ovz-=E*I/Y,y.vspin+=Gt(Cn(Math.atan2(v,E)-y.heading),-1,1)*Math.min(3,-P*.15),-P>3&&(y.stun=1.4,y.speed*=.3,(!_||-P>_.speed)&&(_={speed:-P,x:H.x,z:H.z}))}}else C<1.5&&u.speed>12?y.near=!0:C>2.5&&(y.near&&!y.wasHit&&y.cooldown<=0&&(m++,y.cooldown=4),y.near=y.wasHit=!1)}return{impact:_,nearMisses:m}},clearAround(u,g,_){for(let m of n){let f=0;for(;Math.hypot(m.x-u,m.z-g)<_&&f++<20;)m.from=[Math.floor(e()*7),Math.floor(e()*3)],m.dir=[1,0],m.phase="road",m.s=e()*30,r(m),o(m);m.ox=m.oz=m.ovx=m.ovz=m.spin=m.vspin=m.stun=0}},limit:210}}var Vu=5.2,d_=4711034,Je=(i,t)=>Math.abs(i.x-t.x)+Math.abs(i.z-t.z);function f_(){let i=document.createElement("canvas");i.width=4,i.height=64;let t=i.getContext("2d"),e=t.createLinearGradient(0,64,0,0);return e.addColorStop(0,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,64),new Jn(i)}function Jc(i){let t=f_(),e=new bs(3.2,3.2,15,24,1,!0).translate(0,7.5,0),n=new bo(3.4,4.5,36).rotateX(-Math.PI/2),s=new Ze({vertexColors:!0,flatShading:!0,emissive:3355443}),r=new ie().box(0,0,0,1.7,1.5,1.7,14260821).box(0,.76,0,.34,.03,1.72,16774102).box(0,0,.86,.34,1.52,.02,16774102).box(0,0,-.86,.34,1.52,.02,16774102).build(),o=new ie().box(0,-.25,0,1.6,1.1,1.3,16447470).roof(0,.3,0,2,.9,1.7,3127394).box(0,-.45,.67,.45,.7,.03,3127394).build();return()=>{let a=new Be,l=p=>new we({transparent:!0,opacity:p,depthWrite:!1,side:un,fog:!1}),c=new se(e,l(.75));c.material.map=t;let h=new se(n,l(.95));h.position.y=.22;let d=new se(r,s);return a.add(c,h,d),a.visible=!1,i.add(a),{group:a,show(p,u,g){a.visible=!0,a.position.set(p.x,0,p.z),c.material.color.setHex(u),h.material.color.setHex(u),d.geometry=g?o:r},hide(){a.visible=!1},update(p,u){a.visible&&(d.position.y=4.2+Math.sin(p*3)*.4,d.rotation.y=p*1.4,h.scale.setScalar(1+Math.sin(p*5)*.08),c.material.opacity=.2+.55*Gt((u-4)/30,0,1))}}}}function p_(i,t){let e=new zi;for(let r=0;r<10;r++){let o=r%2?.42:1,a=r/10*rn+Math.PI/2;e[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}let n=new Ss(e,{depth:.24,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.12),s=new Kn({color:16765503,emissive:9067008,shininess:100,flatShading:!0});return t.map(([r,o],a)=>{let l=new se(n,s);return l.position.set(r,1.6,o),l.castShadow=!0,i.add(l),{id:a,x:r,z:o,mesh:l}})}function Gu(i,t,e){let n=Jc(i),s=[n(),n(),n()],r=Array.from({length:5},n),o=p_(i,t.tokenSpots),a=t.addresses,l=1,c=0,h={active:!1,freeRoam:!1,jobs:[],carried:[],timeLeft:0,elapsed:0,capacity:1,armor:1,combo:0,comboTime:0,earnings:0,deliveries:0,bestCombo:0,nearMisses:0,stars:0},d=()=>{for(let x of o)x.mesh.visible=!bt.data.tokens.includes(x.id)},p=x=>{let b=a.filter(x);return b[Math.floor(Math.random()*b.length)]},u=x=>h.jobs.some(b=>Je(b.pickup,x)<70)||h.carried.some(b=>Je(b.job.drop,x)<40),g=(x,b,T=null)=>{let w=h.tutorial&&h.deliveries===0&&!h.carried.length&&b,R=w&&p(G=>G.kind!=="home"&&Je(G,x)>20&&Je(G,x)<75&&!u(G))||b&&p(G=>G.kind!=="home"&&Je(G,x)>30&&Je(G,x)<120&&!u(G))||p(G=>G.kind!=="home"&&Je(G,x)>55&&Je(G,x)<260&&!u(G))||p(G=>Je(G,x)>40),C=190+Math.min(150,h.deliveries*14),H=w&&p(G=>G!==R&&Je(G,R)>80&&Je(G,R)<150)||p(G=>G!==R&&Je(G,R)>100&&Je(G,R)<C)||p(G=>Je(G,R)>100),v=Math.random(),E=T||(h.deliveries<1||v<.55?"standard":v<.78?"express":"fragile"),U=Je(R,H);return{id:l++,pickup:R,drop:H,type:E,distance:U,pay:Math.round((22+U*.24)*fn[E].pay)}},_=x=>{for(;h.jobs.length<3;)h.jobs.push(g(x,h.jobs.length===0))},m=()=>{let x=h.carried.length<h.capacity;s.forEach((b,T)=>{let w=h.jobs[T];h.active&&w&&x?b.show(w.pickup,fn[w.type].color,!1):b.hide()}),r.forEach((b,T)=>{let w=h.carried[T];h.active&&w?b.show(w.job.drop,d_,!0):b.hide()})},f=x=>{let b=x.distance/11+(x.type==="express"?5:10);h.jobs.splice(h.jobs.indexOf(x),1),h.carried.push({job:x,condition:1,age:0,par:b}),h.freeRoam||(h.timeLeft+=No),e("pickup",{job:x,count:h.carried.length})},y=(x,b)=>{let{job:T,condition:w,age:R,par:C}=x;h.carried.splice(h.carried.indexOf(x),1),h.combo=h.comboTime>0?h.combo+1:1,h.comboTime=Uo,h.bestCombo=Math.max(h.bestCombo,h.combo),h.deliveries++;let H=Oo(h.combo),v=R<=C,E=T.pay*(.45+.55*w);T.type==="express"&&!v&&(E*=.6),h.freeRoam&&(E*=.5);let U=v?Math.round(T.pay*.25):0,G=Math.round(E*H+U),P=Math.max(.42,1-h.deliveries*.035),Y=h.freeRoam?0:Math.round((T.distance/14+8)*P)+(T.type==="gold"?8:0);h.timeLeft+=Y,h.earnings+=G,e("deliver",{job:T,total:G,tip:U,fast:v,condition:w,multiplier:H,combo:h.combo,bonusTime:Y}),_(b)};return d(),{state:h,tokens:o,refreshTokens:d,refresh:m,start(x,{freeRoam:b=!1,capacity:T,armor:w,tutorial:R=!1}){Object.assign(h,{active:!0,freeRoam:b,tutorial:R,jobs:[],carried:[],timeLeft:b?0:ou+(R?30:0),elapsed:0,capacity:T,armor:w,combo:0,comboTime:0,earnings:0,deliveries:0,bestCombo:0,nearMisses:0,stars:0,overtimeUsed:!1,goldTimer:35}),d(),_(x),m()},stop(){h.active=!1,h.jobs=[],h.carried=[],m()},resume(x){h.active=!0,h.overtimeUsed=!0,h.timeLeft=x,m()},damage(x){if(x<7||!h.carried.length)return 0;let b=0;for(let T of h.carried){let w=(x-6)*.013*fn[T.job.type].damage/h.armor;T.condition=Math.max(0,T.condition-w),b=Math.max(b,w)}return b},nearMiss(){let x=5+Math.min(10,h.combo*2);return h.nearMisses++,h.earnings+=x,x},target(x){let b=h.carried.length?h.carried.map(w=>({spot:w.job.drop,entry:w,job:w.job,drop:!0})):h.jobs.map(w=>({spot:w.pickup,job:w,drop:!1})),T=null;for(let w of b){let C=Je(w.spot,x)*(w.drop&&w.job.type==="express"?.55:!w.drop&&w.job.type==="gold"?.35:1);(!T||C<T.score)&&(T=zn(cn({},w),{score:C,distance:Math.hypot(w.spot.x-x.x,w.spot.z-x.z)}))}return T},update(x,b){c+=x;for(let C of o)C.mesh.visible&&(C.mesh.rotation.y=c*2+C.id,C.mesh.position.y=1.6+Math.sin(c*2.5+C.id)*.25);let T=[...s,...r];for(let C of T)C.update(c,Math.hypot(C.group.position.x-b.x,C.group.position.z-b.z));if(!h.active)return;h.elapsed+=x,h.comboTime>0&&(h.comboTime-=x,h.comboTime<=0&&(h.combo>1&&e("comboLost",{}),h.combo=0));for(let C of h.carried)C.age+=x;let w=!1,R=h.jobs.find(C=>C.type==="gold");if(R)R.expires-=x,R.expires<=0&&(h.jobs.splice(h.jobs.indexOf(R),1),_(b),h.goldTimer=40+Math.random()*20,w=!0,e("goldGone",{}));else if(h.deliveries>0&&!h.carried.some(C=>C.job.type==="gold")&&(h.goldTimer-=x,h.goldTimer<=0)){let C=g(b,!0,"gold");C.expires=30,h.jobs[h.jobs.length-1]=C,h.goldTimer=40+Math.random()*20,w=!0,e("gold",{job:C})}for(let C of[...h.jobs]){if(h.carried.length>=h.capacity)break;Math.hypot(C.pickup.x-b.x,C.pickup.z-b.z)<Vu&&(f(C),_(b),w=!0)}for(let C of[...h.carried]){let{drop:H}=C.job;C.age>.5&&Math.hypot(H.x-b.x,H.z-b.z)<Vu&&(y(C,b),w=!0)}w&&m();for(let C of o){if(!C.mesh.visible||Math.hypot(C.x-b.x,C.z-b.z)>2.6)continue;C.mesh.visible=!1,bt.data.tokens.push(C.id);let H=bt.data.tokens.length>=Math.min(gi,o.length),v=su+(H?ru:0);h.stars++,h.earnings+=v,h.freeRoam||(h.timeLeft+=3),e("token",{value:v,found:bt.data.tokens.length,total:o.length,all:H,x:C.x,z:C.z})}if(!h.freeRoam){let C=Math.ceil(h.timeLeft);h.timeLeft-=x;let H=Math.ceil(h.timeLeft);H!==C&&H<=10&&H>0&&e("countdown",{after:H}),h.timeLeft<=0&&(h.timeLeft=0,h.active=!1,m(),e("timeup",{}))}}}}var Ce=8;function Wu(i,t){let e=l=>Gt(Math.round((l+210)/60),0,7),n=l=>Gt(Math.floor((l+210)/60),0,6),s=e(i),r=e(t);if(Math.abs(i-le(s))<Math.abs(t-le(r))){let l=Gt(t,-210,210),c=n(l);return{x:le(s),z:l,ends:[c*Ce+s,(c+1)*Ce+s]}}let o=Gt(i,-210,210),a=n(o);return{x:o,z:le(r),ends:[r*Ce+a,r*Ce+a+1]}}var Kc=i=>[le(i%Ce),le(Math.floor(i/Ce))];function Yo(i,t){let e=Wu(i.x,i.z),n=Wu(t.x,t.z);if(e.ends[0]===n.ends[0]&&e.ends[1]===n.ends[1])return[[i.x,i.z],[e.x,e.z],[n.x,n.z],[t.x,t.z]];let r=new Float64Array(Ce*Ce).fill(1/0),o=new Int16Array(Ce*Ce).fill(-1),a=new Uint8Array(Ce*Ce);for(let d of e.ends){let[p,u]=Kc(d);r[d]=Math.abs(p-e.x)+Math.abs(u-e.z)}for(;;){let d=-1;for(let g=0;g<Ce*Ce;g++)!a[g]&&(d<0||r[g]<r[d])&&(d=g);if(d<0||r[d]===1/0)break;a[d]=1;let p=d%Ce,u=Math.floor(d/Ce);for(let[g,_]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=p+g,f=u+_;if(m<0||f<0||m>=Ce||f>=Ce)continue;let y=f*Ce+m,x=o[d],b=x>=0&&y-d!==d-x?2:0;r[d]+60+b<r[y]&&(r[y]=r[d]+60+b,o[y]=d)}}let l=d=>{let[p,u]=Kc(d);return r[d]+Math.abs(p-n.x)+Math.abs(u-n.z)},c=l(n.ends[0])<=l(n.ends[1])?n.ends[0]:n.ends[1],h=[];for(let d=0;c>=0&&d<Ce*Ce;d++)h.push(Kc(c)),c=o[c];return h.reverse(),[[i.x,i.z],[e.x,e.z],...h,[n.x,n.z],[t.x,t.z]]}function dr(i,t){let e=i.getContext("2d"),n=246,s=2,r=document.createElement("canvas");r.width=r.height=n*2*s;let o=r.getContext("2d");o.scale(s,s),o.translate(n,n);let a=(h,d,p,u,g)=>{o.fillStyle=g,o.fillRect(h-p/2,d-u/2,p,u)};a(0,0,n*2,n*2,"#e8d29a"),a(0,0,448,448,"#9aa0b4"),a(0,0,434,434,"#3d4259");for(let h=0;h<7;h++)for(let d=0;d<7;d++)a(le(h)+60/2,le(d)+60/2,46,46,"#b9bfd0");for(let h of t.greens)a(h.x,h.z,h.w,h.d,"#8ccf74");for(let h of t.footprints)a(h.x,h.z,h.w,h.d,`#${h.color.toString(16).padStart(6,"0")}`);let l=0,c=()=>{let h=Math.round(i.clientWidth*Math.min(2,window.devicePixelRatio||1));h&&h!==l&&(l=h,i.width=i.height=h)};return{draw(h,d,p,u,g,_,m){var v,E;if(c(),!l)return;let f=l/2,y=l/190,x=Math.cos(h.heading),b=Math.sin(h.heading),T=(U,G)=>{let P=U-h.x,Y=G-h.z;return[f+y*(-x*P+b*Y),f-y*(b*P+x*Y)]};e.setTransform(1,0,0,1,0,0),e.fillStyle="#4fbfe0",e.fillRect(0,0,l,l),e.setTransform(-y*x,-y*b,y*b,-y*x,f,f),e.drawImage(r,-n-h.x,-n-h.z,n*2,n*2),e.setTransform(1,0,0,1,0,0);let w=l/190;p&&(e.beginPath(),p.forEach(([U,G],P)=>e[P?"lineTo":"moveTo"](...T(U,G))),e.lineJoin=e.lineCap="round",e.strokeStyle="rgba(20,24,48,0.75)",e.lineWidth=7*w,e.stroke(),e.strokeStyle=u!=null&&u.drop?"#47e27a":(E=(v=fn[u==null?void 0:u.job.type])==null?void 0:v.css)!=null?E:"#ffd23f",e.lineWidth=3.8*w,e.stroke()),e.fillStyle="#ffffff";for(let U of _){if(!U.active)continue;let[G,P]=T(U.x,U.z);G<0||P<0||G>l||P>l||(e.globalAlpha=.8,e.fillRect(G-1.6*w,P-1.6*w,3.2*w,3.2*w))}e.globalAlpha=1;for(let U of g){if(!U.mesh.visible)continue;let[G,P]=T(U.x,U.z);if(!(Math.hypot(G-f,P-f)>f-8*w)){e.fillStyle="#ffd23f",e.strokeStyle="#7a5200",e.lineWidth=w,e.beginPath();for(let Y=0;Y<10;Y++){let Z=(Y%2?2.4:5.4)*w,I=Y/10*Math.PI*2-Math.PI/2;e[Y?"lineTo":"moveTo"](G+Math.cos(I)*Z,P+Math.sin(I)*Z)}e.closePath(),e.fill(),e.stroke()}}let R=(U,G,P)=>{let[Y,Z]=T(U.x,U.z),I=Y-f,D=Z-f,z=Math.hypot(I,D),et=f-9*w;z>et&&(Y=f+I/z*et,Z=f+D/z*et);let ft=(u&&u.spot===U?7+Math.sin(m*7)*1.2:5.5)*w;e.fillStyle=G,e.strokeStyle="#ffffff",e.lineWidth=2*w,e.beginPath(),P?e.rect(Y-ft*.9,Z-ft*.9,ft*1.8,ft*1.8):e.arc(Y,Z,ft,0,Math.PI*2),e.fill(),e.stroke()};if(d.carried.length<d.capacity)for(let U of d.jobs)R(U.pickup,fn[U.type].css,!1);for(let U of d.carried)R(U.job.drop,"#2fc45f",!0);e.fillStyle="#ffffff",e.strokeStyle="#1a1f3d",e.lineWidth=2.2*w,e.beginPath(),e.moveTo(f,f-9*w),e.lineTo(f+6.5*w,f+7*w),e.lineTo(f,f+3.5*w),e.lineTo(f-6.5*w,f+7*w),e.closePath(),e.fill(),e.stroke();let C=f-b*(f-11*w),H=f+x*(f-11*w);e.fillStyle="#1a1f3d",e.beginPath(),e.arc(C,H,8*w,0,Math.PI*2),e.fill(),e.fillStyle="#fff",e.font=`${11*w}px "Lilita One", sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText("N",C,H+w*.5)}}}var Wi=700;function qu(i){let t=new Float32Array(Wi*3),e=new Float32Array(Wi*3),n=new Float32Array(Wi),s=new Float32Array(Wi),r=new ye,o=(_,m,f)=>{let y=new Ie(m,f);return y.setUsage(or),r.setAttribute(_,y),y},a=[o("position",t,3),o("pColor",e,3),o("pSize",n,1),o("pAlpha",s,1)],l=new sn({uniforms:{uScale:{value:400}},vertexShader:`
      attribute vec3 pColor; attribute float pSize; attribute float pAlpha;
      uniform float uScale;
      varying vec3 vColor; varying float vAlpha;
      void main() {
        vColor = pColor; vAlpha = pAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = pAlpha > 0.0 ? min(128.0, pSize * uScale / -mv.z) : 0.0;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.3, d));
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),c=new Ms(r,l);c.frustumCulled=!1,i.add(c);let h=Array.from({length:Wi},()=>({life:0})),d=0,p=new Wt,u=(_,m,f,y)=>{var T,w,R,C,H,v,E;let x=d;d=(d+1)%Wi;let b=h[x];Object.assign(b,{x:_,y:m,z:f,vx:(T=y.vx)!=null?T:0,vy:(w=y.vy)!=null?w:0,vz:(R=y.vz)!=null?R:0,life:y.life,max:y.life,size:y.size,grow:(C=y.grow)!=null?C:0,gravity:(H=y.gravity)!=null?H:0,drag:(v=y.drag)!=null?v:0,alpha:(E=y.alpha)!=null?E:1}),p.set(y.color),e.set([p.r,p.g,p.b],x*3)},g=_=>(Math.random()-.5)*_;return{smoke(_,m,f,y=15263982,x=1){u(_+g(.4),m,f+g(.4),{color:y,size:.7*x,grow:2.4*x,life:.75,alpha:.5,vx:g(1.5),vy:.6+Math.random(),vz:g(1.5),drag:1.5})},flame(_,m,f,y,x){u(_+g(.15),m+g(.1),f+g(.15),{color:Math.random()<.5?5232895:16753182,size:.75,grow:-1.8,life:.25,vx:y+g(2),vy:g(1),vz:x+g(2)})},sparks(_,m,f,y=18){for(let x=0;x<y;x++)u(_,m,f,{color:Math.random()<.5?16765503:16742938,size:.25,life:.3+Math.random()*.4,vx:g(14),vy:2+Math.random()*7,vz:g(14),gravity:22})},burst(_,m,f,y,x=50,b=1){for(let T=0;T<x;T++){let w=Math.random()*rn,R=(2+Math.random()*7)*b;u(_,m,f,{color:y[T%y.length],size:.28+Math.random()*.25,life:.8+Math.random()*.8,vx:Math.cos(w)*R,vy:(5+Math.random()*10)*b,vz:Math.sin(w)*R,gravity:17,drag:1.1})}},sparkle(_,m,f,y){u(_+g(5),m+Math.random()*2,f+g(5),{color:y,size:.3,life:1,vy:2+Math.random()*2,alpha:.9})},update(_,m){l.uniforms.uScale.value=m*.85;for(let f=0;f<Wi;f++){let y=h[f];if(y.life<=0){s[f]=0;continue}y.life-=_;let x=Math.exp(-y.drag*_);y.vx*=x,y.vz*=x,y.vy=y.vy*x-y.gravity*_,y.x+=y.vx*_,y.y+=y.vy*_,y.z+=y.vz*_,y.y<.1&&y.gravity&&(y.y=.1,y.vy*=-.35,y.vx*=.7,y.vz*=.7),t[f*3]=y.x,t[f*3+1]=y.y,t[f*3+2]=y.z,n[f]=Math.max(.05,y.size+y.grow*(y.max-y.life)),s[f]=Math.max(0,y.alpha*Math.min(1,y.life/y.max*1.8))}for(let f of a)f.needsUpdate=!0},clear(){for(let _ of h)_.life=0}}}var Xu=500;function fr(i){let t=new Float32Array(Xu*18),e=new ye,n=new Ie(t,3);n.setUsage(or),e.setAttribute("position",n);let s=new we({color:1447972,transparent:!0,opacity:.42,depthWrite:!1,side:un,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),r=new se(e,s);r.frustumCulled=!1,i.add(r);let o=0,a=[null,null];return{add(l,c,h,d){let p=a[l],u={x:c,y:h+.045,z:d};if(p){let g=c-p.x,_=d-p.z,m=Math.hypot(g,_);if(m<.35)return;if(m<3){let f=-_/m*.17,y=g/m*.17,x=[p.x+f,p.y,p.z+y],b=[p.x-f,p.y,p.z-y],T=[c+f,u.y,d+y],w=[c-f,u.y,d-y];t.set([...x,...b,...T,...b,...w,...T],o*18),o=(o+1)%Xu,n.needsUpdate=!0}}a[l]=u},lift(l){a[l]=null},clear(){t.fill(0),n.needsUpdate=!0,a[0]=a[1]=null}}}var m_=[{distance:10.5,height:5.4,look:1.6,ahead:3.5},{distance:15,height:11,look:1,ahead:5},{distance:9,height:42,look:0,ahead:7}];function pr(i){let t=new je(60,1,.5,1600),e=new W(0,60,120),n=new W,s=new W,r=new W,o=0,a=0,l=60,c=1,h="",d=()=>t.aspect<1?(1-t.aspect)*26:0,p=(_,m)=>{let f=window.innerWidth,y=window.innerHeight,x=`${_},${m},${f},${y}`;x!==h&&(h=x,_||m?t.setViewOffset(f,y,_*f,m*y,f,y):t.clearViewOffset())},u=(_,m,f,y,x)=>{for(let b=3;b<=10;b++){let T=b/10,w=Cs(_,f,T),R=Cs(m,y,T),C=Cs(1.5,x,T);for(let H of i.query(w,R,.6))if(H.box&&H.h>C&&w>H.minX-.5&&w<H.maxX+.5&&R>H.minZ-.5&&R<H.maxZ+.5)return Math.max(.3,(b-1)/10)}return 1},g=_=>{t.position.copy(e),a>.001&&(t.position.x+=(Math.random()-.5)*a,t.position.y+=(Math.random()-.5)*a,t.position.z+=(Math.random()-.5)*a,a*=Math.exp(-7*_)),t.lookAt(n);let m=l+d();Math.abs(t.fov-m)>.05&&(t.fov=m,t.updateProjectionMatrix())};return{camera:t,get heading(){return o},addShake(_){a=Math.min(1.4,a+_)},snap(_,m){o=_.heading,c=1,this.follow(1,_,m,!0)},follow(_,m,f,y=!1){p(0,0);let x=m_[f],b=m.speed,T=m.heading;m.forwardSpeed>6&&(T+=Cn(Math.atan2(m.vx,m.vz)-m.heading)*.35),o=Cn(o+Cn(T-o)*(y?1:Se(f===2?3:5,_)));let w=Math.sin(o),R=Math.cos(o),C=Math.max(0,m.vehicle.length-4)*1.1,H=x.distance+C+b*.045,v=x.height+C*.6,E=m.x-w*H,U=m.z-R*H,G=f===2?1:u(m.x,m.z,E,U,v);c=y?G:c+(G-c)*Se(G<c?14:2.5,_),E=Cs(m.x,E,c),U=Cs(m.z,U,c),s.set(E,v+(1-c)*3.5+m.y,U),r.set(m.x+w*x.ahead,x.look+m.y,m.z+R*x.ahead);let P=y?1:Se(11,_);e.lerp(s,P),n.lerp(r,y?1:Se(18,_));let Y=(f===2?52:60)+Gt(b/40,0,1.2)*11+(m.boosting?6:0);l=y?Y:l+(Y-l)*Se(5,_),g(_)},menu(_,m){p(window.innerWidth>window.innerHeight?-.12:0,0);let f=m*.045+.6;s.set(Math.sin(f)*112,48+Math.sin(m*.09)*9,Math.cos(f)*112),e.lerp(s,Se(2,_)),n.lerp(r.set(0,4,0),Se(3,_)),l+=(52-l)*Se(4,_),a=0,g(_)},garage(_,m,f){let y=window.innerWidth<=700&&window.innerHeight>window.innerWidth,x=Math.min(400,window.innerWidth*.46)/window.innerWidth;p(y?0:x/2,y?.3:0);let b=f.heading+Math.sin(m*.25)*1.15,T=5.5+f.vehicle.length*1.15+(y?3:0);s.set(f.x+Math.sin(b)*T,3.6+f.vehicle.length*.2,f.z+Math.cos(b)*T),e.lerp(s,Se(4,_)),n.lerp(r.set(f.x,1.2,f.z),Se(5,_)),l+=(46-l)*Se(5,_),a=0,g(_)},resize(){h="",t.aspect=window.innerWidth/window.innerHeight,t.updateProjectionMatrix()}}}function mr(i,t=0){let e=new zi([[0,1.15],[.95,-.75],[0,-.3],[-.95,-.75]].map(([h,d])=>new Et(h,d))),n=new Ss(e,{depth:.22,bevelEnabled:!0,bevelThickness:.09,bevelSize:.08,bevelSegments:2}).translate(0,0,-.11).rotateX(Math.PI/2),s=new Ze,r=new se(n,s),o=new se(n,new we({color:1318958,side:ke}));o.scale.set(1.14,1.5,1.14),r.add(o);let a=new Be;a.add(r);let l=new Be;l.add(a),l.visible=!1,i.add(l),t&&l.traverse(h=>h.layers.set(t));let c=0;return{hide(){l.visible=!1},get heading(){return c},update(h,{player:d,target:p,tint:u,cameraHeading:g,topDown:_,time:m}){if(!p||p.distance<7){l.visible=!1;return}let f=Math.atan2(p.spot.x-d.x,p.spot.z-d.z);c=l.visible?Cn(c+Cn(f-c)*Se(14,h)):f,l.visible=!0;let y=Math.max(4.2,d.vehicle.length*.55+2.4);l.position.set(d.x,y+Math.sin(m*3)*.08,d.z),l.rotation.set(_?0:-.5,g,0,"YXZ"),a.rotation.y=c-g,r.scale.setScalar(_?1.6:.62),s.color.setHex(u),s.emissive.setHex(u).multiplyScalar(.25)}}}var g_=180,$o=1/120,Yu=5.2,jc=16762161,Us=[{name:"Player 1",paint:16734780},{name:"Player 2",paint:2989311}],$u={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1},x_={engine:0,handling:0,armor:0,boost:0,cargo:0},yi=(i,t)=>Math.abs(i.x-t.x)+Math.abs(i.z-t.z),Qn=i=>document.getElementById(i);function __(i,t){let e=0;for(let n of i.circles())for(let s of t.circles()){let r=n.x-s.x,o=n.z-s.z,a=Math.hypot(r,o),l=n.r+s.r;if(a>=l||a<1e-4)continue;let c=r/a,h=o/a,d=(l-a)/2;i.x+=c*d,i.z+=h*d,t.x-=c*d,t.z-=h*d;let p=(i.vx-t.vx)*c+(i.vz-t.vz)*h;if(p<0){let u=-p*1.3/2;i.vx+=c*u,i.vz+=h*u,t.vx-=c*u,t.vz-=h*u,e=Math.max(e,-p)}}return e}function Zu({scene:i,city:t,renderer:e,traffic:n,props:s,particles:r,environment:o,audio:a,input:l,save:c,firstPlayer:h,onFinish:d}){let p=Jc(i),u=Array.from({length:4},p),g=[p(),p()],_=[pr(t.colliders),pr(t.colliders)];_.forEach((F,tt)=>F.camera.layers.enable(tt+1));let m=[mr(i,1),mr(i,2)],f=[fr(i),fr(i)],y=[dr(Qn("vs-map-0"),t),dr(Qn("vs-map-1"),t)],x=null,b=[],T=[],w=[],R=!1,C=0,H=0,v=0,E=0,U=0,G=0,P=0,Y=new Map,Z=(F,tt)=>{Y.get(F)!==tt&&(Y.set(F,tt),Qn(F).textContent=tt)},I=F=>{let tt=t.addresses.filter(F);return tt[Math.floor(Math.random()*tt.length)]};function D(){for(let F=0;w.length<4&&F<20;F++){let tt=I(ut=>ut.kind!=="home"&&b.every(_t=>yi(ut,_t)>40)&&w.every(_t=>yi(_t.pickup,ut)>60)&&T.every(_t=>!_t.carried||yi(_t.carried.drop,ut)>30))||I(ut=>b.every(_t=>yi(ut,_t)>25)&&w.every(_t=>_t.pickup!==ut));if(!tt)break;let mt=I(ut=>ut!==tt&&yi(ut,tt)>110&&yi(ut,tt)<260)||I(ut=>ut!==tt&&yi(ut,tt)>70),dt=yi(tt,mt);w.push({pickup:tt,drop:mt,distance:dt,type:"standard",pay:Math.round(30+dt*.25)})}}function z(){u.forEach((F,tt)=>R&&w[tt]?F.show(w[tt].pickup,jc,!1):F.hide()),g.forEach((F,tt)=>{var dt;let mt=R&&((dt=T[tt])==null?void 0:dt.carried);mt?F.show(mt.drop,Us[tt].paint,!0):F.hide()})}function et(F){let tt=Qn("vs-countdown");tt.textContent=F,tt.classList.remove("tick"),F&&(tt.offsetWidth,tt.classList.add("tick"))}function Q(F,tt,mt){let dt=Qn(`vs-pop-${F}`);dt.innerHTML="";let ut=document.createElement("div");ut.className="popup";let _t=document.createElement("b");_t.textContent=tt;let St=document.createElement("span");St.textContent=mt,ut.append(_t,St),dt.append(ut),ut.addEventListener("animationend",()=>ut.remove())}function ft(F,tt,mt,dt){let ut=Math.sin(F.heading),_t=Math.cos(F.heading),St=H<=0&&(F.drifting||mt.handbrake&&F.speed>8||F.braking&&F.speed>13);if(F.model.wheels.filter(L=>!L.front).forEach((L,j)=>{let nt=F.x+Math.cos(F.heading)*L.x+ut*L.z,lt=F.z-Math.sin(F.heading)*L.x+_t*L.z;St?(f[tt].add(j,nt,On(nt,lt),lt),Math.random()<dt*22&&r.smoke(nt,.35,lt)):f[tt].lift(j)}),F.boosting){let L=F.vehicle.length/2;r.flame(F.x-ut*L,.65+F.y,F.z-_t*L,F.vx*.7-ut*6,F.vz*.7-_t*6)}return St?Gt(Math.abs(F.lateralSpeed)/9+.15,0,1):0}function Ct(){return T.map((F,tt)=>zn(cn({},Us[tt]),{money:F.money,deliveries:F.deliveries}))}function X(){R=!1,z(),m.forEach(F=>F.hide()),d(Ct())}return{get players(){return b},get cameras(){return _.map(F=>F.camera)},get state(){return{active:R,timeLeft:C,countdown:H,jobs:w,racers:T}},start(){let F=Le.find(_t=>_t.id===c.data.selected)||Le[0],tt=Rs(F,x_);x!=null||(x=new Ds(i,t.colliders)),h.setVehicle(F,tt,Us[0].paint),x.setVehicle(F,tt,Us[1].paint),b=[h,x];let{x:mt,z:dt,heading:ut}=t.spawn;b.forEach((_t,St)=>{_t.place(mt+(St?3.2:-3.2),dt,ut),_t.boost=1,_t.setParcels(0),_t.updateVisuals(0,0)}),T=b.map(_t=>({player:_t,carried:null,age:0,money:0,deliveries:0,route:null,routeTimer:0,target:null})),w=[],D(),R=!0,C=g_,H=3,v=0,E=0,Y.clear(),_.forEach((_t,St)=>_t.snap(b[St],c.data.settings.camera)),f.forEach(_t=>_t.clear()),n.clearAround(mt,dt,35),s.reset(),r.clear();for(let _t of[0,1])Qn(`vs-pop-${_t}`).innerHTML="";et(""),z()},stop(){R=!1,z(),m.forEach(F=>F.hide()),f.forEach(F=>F.clear()),x!=null&&x.model&&(x.model.root.visible=!1),document.body.classList.remove("vs-wide","vs-tall")},finish:X,unstickAll(){b.forEach((F,tt)=>{F.unstick(),f[tt].clear(),_[tt].snap(F,c.data.settings.camera)})},update(F){P+=F;let tt=c.data.settings,mt=H>0?[$u,$u]:[l.readPlayer(0),l.readPlayer(1)];if(H>0){let j=Math.ceil(H);j!==v&&(v=j,et(String(j)),a.countdown(!1)),H-=F,H<=0&&(H=0,et("GO!"),a.countdown(!0),setTimeout(()=>et(""),800))}E=Math.min(E+F,.1);let dt=0;for(;E>=$o;)E-=$o,!(H>0)&&(b.forEach((j,nt)=>{let lt=j.step($o,mt[nt]);lt&&(dt=Math.max(dt,lt.speed));let ct=n.collide(j,$o);ct.impact&&(dt=Math.max(dt,ct.impact.speed))}),dt=Math.max(dt,__(b[0],b[1])));U-=F,dt>4&&U<=0&&(U=.25,a.crash(dt));let ut=0;if(b.forEach((j,nt)=>{let lt=Math.sin(j.heading)*j.vehicle.length*.35,ct=Math.cos(j.heading)*j.vehicle.length*.35,yt=s.collide(j.x+lt,j.z+ct,j.radius,j.vx,j.vz).concat(s.collide(j.x,j.z,j.radius,j.vx,j.vz));for(let N of yt)a.thud(),r.burst(N.x,.8,N.z,[14672618],14,.45),j.vx*=.94,j.vz*=.94;j.landing&&(j.landing=0,a.thud(),r.burst(j.x,.3,j.z,[14275788,12564136],18,.5),j.lastAirTime>.6&&(j.boost=Math.min(1,j.boost+.3),Q(nt,"Big air!",`${j.lastAirTime.toFixed(1)}s \xB7 nitro`))),j.updateVisuals(F,mt[nt].steer),ut=Math.max(ut,ft(j,nt,mt[nt],F))}),R&&H<=0){let j=!1;T.forEach((lt,ct)=>{let yt=lt.player;if(lt.carried){lt.age+=F;let{drop:N}=lt.carried;if(lt.age>.5&&Math.hypot(N.x-yt.x,N.z-yt.z)<Yu){let V=lt.age<=lt.carried.distance/11+10,st=lt.carried.pay+(V?Math.round(lt.carried.pay*.25):0);lt.money+=st,lt.deliveries++,lt.carried=null,yt.setParcels(0),a.deliver(1),r.burst(N.x,1.5,N.z,[Us[ct].paint,16763196,16777215],70),Q(ct,`+${he(st)}`,V?"Speed tip!":"Delivered"),j=!0}}else{let N=w.find(V=>Math.hypot(V.pickup.x-yt.x,V.pickup.z-yt.z)<Yu);N&&(w.splice(w.indexOf(N),1),lt.carried=N,lt.age=0,yt.setParcels(1),a.pickup(),r.burst(yt.x,2,yt.z,[jc,16777215],24,.6),Q(ct,"Picked up",`Take it to ${N.drop.name}`),j=!0)}}),j&&(D(),z());let nt=Math.ceil(C);if(C-=F,Math.ceil(C)!==nt&&nt<=10&&C>0&&a.tick(),C<=0){C=0,X();return}}T.forEach((j,nt)=>{var N;let lt=j.player,ct=null,yt=j.carried;if(yt)ct=yt.drop;else{let V=1/0;for(let st of w){let S=Math.hypot(st.pickup.x-lt.x,st.pickup.z-lt.z);S<V&&(V=S,ct=st.pickup,yt=st)}}j.target=ct?{spot:ct,job:yt,drop:!!j.carried,distance:Math.hypot(ct.x-lt.x,ct.z-lt.z)}:null,j.routeTimer-=F,j.routeTimer<=0&&(j.routeTimer=.25,j.route=j.target?Yo(lt,j.target.spot):null),m[nt].update(F,{player:lt,target:j.target,tint:(N=j.target)!=null&&N.drop?Us[nt].paint:jc,cameraHeading:_[nt].heading,topDown:tt.camera===2,time:P}),_[nt].follow(F,lt,tt.camera),Z(`vs-money-${nt}`,he(j.money)),Z(`vs-count-${nt}`,`${j.deliveries} delivered`),Z(`vs-target-${nt}`,j.target?`${j.target.drop?"Deliver to":"Pick up at"} ${j.target.spot.name} \xB7 ${Math.round(j.target.distance)} m`:""),Z(`vs-speed-${nt}`,String(Math.round(lt.speed*4.2))),Qn(`vs-nitro-${nt}`).style.width=`${Math.round(lt.boost*100)}%`});let _t=T[0].money===T[1].money?-1:T[0].money>T[1].money?0:1;for(let j of[0,1])Qn(`vs-panel-${j}`).classList.toggle("leading",_t===j);Z("vs-time",ko(C)),Qn("vs-timer").classList.toggle("low",C<11),G-=F,G<=0&&(G=1/20,T.forEach((j,nt)=>{let lt={jobs:w,carried:j.carried?[{job:j.carried}]:[],capacity:1};y[nt].draw(j.player,lt,j.route,j.target,[],n.cars,P)}));let St=b[0].speed>=b[1].speed?0:1;a.drive(!0,{speed:b[St].forwardSpeed,top:b[St].stats.speed,throttle:mt[St].throttle,drift:ut,boosting:b.some(j=>j.boosting),pitch:b[St].vehicle.engine}),a.setIntensity(C<15?1:0);let L=[...u,...g];for(let j of L){let nt=Math.min(...b.map(lt=>Math.hypot(j.group.position.x-lt.x,j.group.position.z-lt.z)));j.update(P,nt)}},render(){if(!b.length)return;let F=Math.max(1,window.innerWidth),tt=Math.max(1,window.innerHeight),mt=F/tt>=1.1;document.body.classList.toggle("vs-wide",mt),document.body.classList.toggle("vs-tall",!mt),e.setScissorTest(!0);for(let dt of[0,1]){let ut=mt?[dt*(F/2),0,F/2,tt]:[0,dt===0?tt/2:0,F,tt/2];e.setViewport(...ut),e.setScissor(...ut);let _t=_[dt].camera;_t.aspect=ut[2]/ut[3],_t.updateProjectionMatrix(),o.update(P,b[dt],_t),e.render(i,_t)}e.setScissorTest(!1),e.setViewport(0,0,F,tt)}}}var Zo=1/120,v_={low:{ratio:1,pixels:1e6,shadows:0,cars:16},medium:{ratio:1.5,pixels:21e5,shadows:1024,cars:23},high:{ratio:2,pixels:42e5,shadows:2048,cars:30}},y_=["day","sunset","night"];function M_(){let i=document.createElement("div");i.style.cssText="display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden",i.append(document.createElement("div"),document.createElement("div")),document.body.append(i);let t=i.scrollHeight===1;return i.remove(),t}async function b_(){var Fs;document.body.classList.toggle("no-flexgap",!M_()),await pn.init(),pn.loadingStart(),bt.reload();let i=Mu(),t=document.getElementById("game"),e;try{let O=Math.min(window.screen.width,window.screen.height)<820&&window.devicePixelRatio>1.5;e=new Qs({canvas:t,antialias:!O,powerPreference:"high-performance"})}catch(O){console.warn(O),i.fail("This game needs WebGL. Enable hardware acceleration or try another browser.");return}e.shadowMap.enabled=!0,e.shadowMap.type=Ao;let n=new fo,s=vu(),r=Au(n),o=zu(n,r),a=Cu(n,r),l=Ru(n,r.knockables),c=new Ds(n,r.colliders),h=Hu(n,r.lightMats),d=qu(n),p=fr(n),u=pr(r.colliders),g=dr(document.getElementById("minimap"),r),_=Gu(n,r,qt),m=uu(bt,{allStarsFound:()=>bt.data.tokens.length>=_.tokens.length}),f=mr(n),y=(()=>{let O=document.createElement("canvas");O.width=O.height=128;let ht=O.getContext("2d"),Rt=ht.createRadialGradient(64,100,4,64,64,62);Rt.addColorStop(0,"rgba(255,240,190,0.9)"),Rt.addColorStop(1,"rgba(255,240,190,0)"),ht.fillStyle=Rt,ht.fillRect(0,0,128,128);let Qt=new se(new vn(9,15).rotateX(-Math.PI/2),new we({map:new Jn(O),transparent:!0,depthWrite:!1,blending:ms}));return n.add(Qt),Qt})(),x="menu",b="playing",T=[],w=!1,R=0,C=0,H=1,v=0,E=!1,U=bt.data.selected,G=null,P=0,Y=null,Z=0,I=0,D=!1,z=0,et=0,Q=0,ft=null,Ct=0,X=1/60,F=0,tt=null,mt=!1,dt=pn.device?pn.device!=="desktop":matchMedia("(pointer: coarse)").matches;dt&&document.body.classList.add("touch"),window.addEventListener("touchstart",()=>document.body.classList.add("touch"),{passive:!0});let ut=gu({isDriving:()=>(x==="playing"||x==="versus")&&!T.length,press:Tt}),_t=Zu({scene:n,city:r,renderer:e,traffic:h,props:l,particles:d,environment:a,audio:s,input:ut,save:bt,firstPlayer:c,onFinish:O=>Mt(O)}),St=!1;function L(){let O=bt.data.settings.quality;return O!=="auto"?O:!ft&&dt&&(navigator.deviceMemory||8)<=3?"low":ft!=null?ft:dt||(navigator.hardwareConcurrency||4)<=4?"medium":"high"}function j(){let O=v_[L()],ht=Math.max(1,window.innerWidth*window.innerHeight)/(St?.7:1);e.setPixelRatio(Math.min(window.devicePixelRatio||1,O.ratio,Math.sqrt(O.pixels/ht))),e.setSize(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight),!1),a.setShadows(O.shadows),h.setDensity(O.cars)}function nt(){let O=bt.data.settings.time,ht=O==="auto"?y_[bt.data.stats.shifts%3]:O;a.apply(ht),y.material.opacity=ht==="night"?.65:ht==="sunset"?.3:0,y.visible=ht!=="day"}function lt(){j(),u.resize()}function ct(O){let ht=Le.find(Rt=>Rt.id===O);c.setVehicle(ht,Rs(ht,bt.data.upgrades[O]),Vi[bt.data.paint[O]])}function yt(){c.place(r.spawn.x,r.spawn.z,r.spawn.heading),c.boost=1,c.setParcels(0),c.updateVisuals(0,0)}function N(){return{menu:"menu",garage:"garage",paused:"pause",results:"results",vsresults:"vs-results",overtime:"overtime"}[x]}function V(){let O=x==="playing"||x==="versus";pn.setPlaying(O&&!T.length),s.setScene(O?"drive":x==="paused"?"paused":"menu"),document.body.classList.toggle("versus",x==="versus"||x==="paused"&&b==="versus"),i.show(...[N(),...T].filter(Boolean))}function st(){var Rt;let O=bt.data.settings,ht=document.body.classList;ht.toggle("ctl-wheel",O.steer==="wheel"),ht.toggle("ctl-tilt",O.steer==="tilt"),ht.toggle("ctl-small",O.touchSize==="small"),ht.toggle("ctl-large",O.touchSize==="large"),ht.toggle("ctl-swap",O.swap),ut.setOptions({mode:O.steer,autoGas:(Rt=O.autoGas)!=null?Rt:!0})}function S(){ut.enableTilt().then(O=>{O||bt.data.settings.steer!=="tilt"||(bt.data.settings.steer="wheel",bt.write(),st(),B(),i.toast("Tilt steering isn't available here, so the steering wheel is on instead.",4))})}function M(O){var ht;if(O==="settings"){let Rt=bt.data.settings;document.getElementById("s-sfx").value=Rt.sfx,document.getElementById("s-music").value=Rt.music,document.getElementById("s-quality").value=Rt.quality,document.getElementById("s-time").value=Rt.time,document.getElementById("s-camera").value=Rt.camera,document.getElementById("s-shake").checked=Rt.shake,document.getElementById("s-reset").style.display=E?"none":""}if(O==="controls"){let Rt=bt.data.settings;document.getElementById("s-size").value=Rt.touchSize,document.getElementById("s-autogas").checked=(ht=Rt.autoGas)!=null?ht:!0,document.getElementById("s-swap").checked=Rt.swap,document.getElementById("controls-done").textContent=tt?"Let's drive":"Done",B()}T.push(O),V()}function B(){for(let O of document.querySelectorAll(".steer-card"))O.classList.toggle("active",O.dataset.id===bt.data.settings.steer)}function J(O){bt.data.settings.steer==="tilt"&&S(),gt(O)}function K(){T.pop(),V()}function $(){St&&(_t.stop(),St=!1,j())}function xt(){E&&zt(),x="versus",T.length=0,_.stop(),ut.releaseAll(),nt(),St=!0,j(),i.setDriving(!1),_t.start(),V()}function Mt(O){x="vsresults",T.length=0,ut.releaseAll(),s.drive(!1);let[ht,Rt]=O,Qt=ht.money===Rt.money?-1:ht.money>Rt.money?0:1;document.getElementById("vs-winner").textContent=Qt<0?"It's a draw!":`${O[Qt].name} wins!`,O.forEach((A,q)=>{document.getElementById(`vs-r-money-${q}`).textContent=he(A.money),document.getElementById(`vs-r-count-${q}`).textContent=`${A.deliveries} delivered`,document.getElementById(`vs-r-card-${q}`).classList.toggle("won",Qt===q)}),Qt<0?s.gameOver():s.levelUp(),V()}function pt(){$(),x="menu",T.length=0,_.stop(),ct(bt.data.selected),yt(),nt(),i.setDriving(!1),i.refreshCareer(),i.renderDaily(m),V();let O=m.takeDeferred();O&&vt(O)}function vt(O){Xt(O.amount),s.coin(),i.refreshCareer(),i.showBonus(O),i.renderDaily(m),M("daily")}function Bt(){x="garage",T.length=0,_.stop(),U=bt.data.selected,ct(U),yt(),h.clearAround(c.x,c.z,25),nt(),i.setDriving(!1),i.renderGarage(U),V()}function gt(O){E&&zt(),w=O,x="playing",T.length=0,H=jn(bt.data.xp),v=bt.data.stats.bestEarnings,E=!0,nt(),ct(bt.data.selected),yt(),l.reset(),d.clear(),p.clear(),ut.releaseAll(),ut.calibrate(),h.clearAround(c.x,c.z,35),mt=!O&&bt.data.stats.deliveries===0,_.start(c,{freeRoam:w,capacity:c.stats.cargo,armor:c.stats.armor,tutorial:mt}),u.snap(c,bt.data.settings.camera),i.resetHud(w),i.setDriving(!0),V(),R=O?0:3,F=!dt&&bt.data.stats.shifts<2?11:0,i.keyHint(F>0),C=0,G=null,P=0,I=0,i.toast(O?"Free drive: no timer. Explore and find the stars.":mt?dt?"Steer toward the arrow: your car drives itself. Grab the parcel in the beam!":"Follow the arrow to the glowing beam to pick up your first parcel.":"Drive into a beam to pick up a parcel.",mt?6:4)}function $t(){x!=="playing"&&x!=="versus"||(b=x,x="paused",T.length=0,ut.releaseAll(),s.drive(!1),V())}function kt(){x==="paused"&&(x=b,T.length=0,V())}function zt(){if(!E)return!1;E=!1;let O=_.state,ht=bt.data.stats;!O.freeRoam&&(O.deliveries||O.earnings||O.elapsed>15)&&ht.shifts++;let Rt=!O.freeRoam&&O.earnings>v;return O.freeRoam||(ht.bestEarnings=Math.max(ht.bestEarnings,O.earnings),ht.bestDeliveries=Math.max(ht.bestDeliveries,O.deliveries)),ht.bestCombo=Math.max(ht.bestCombo,O.bestCombo),bt.write(),Rt}function Ot(){x="overtime",T.length=0,ut.releaseAll(),s.drive(!1),s.tick(),document.getElementById("ot-earned").textContent=he(_.state.earnings),document.getElementById("ot-count").textContent=String(_.state.deliveries),V()}function Ut(O){let ht=zt();ht&&_.state.deliveries>=3&&pn.happytime(),x="results",T.length=0,ut.releaseAll(),s.drive(!1),_.stop(),i.setDriving(!1),i.results(_.state,{isBest:ht,levelBefore:H,ended:O}),i.renderDaily(m),V(),O||s.gameOver()}function Xt(O){let ht=jn(bt.data.xp);bt.data.money+=O,bt.data.xp+=O,bt.write(),i.bumpMoney();let Rt=jn(bt.data.xp);if(Rt>ht){s.levelUp(),pn.happytime();let Qt=Le.find(A=>A.level===Rt);i.toast(`Level ${Rt}!${Qt?` ${Qt.name} unlocked in the garage.`:""}`,4)}}function At(O,ht,Rt){for(let Qt of m.progress(O,ht,Rt))Xt(Qt.reward),s.star(),i.toast(`Daily challenge complete: ${Qt.text}! +${he(Qt.reward)}`,4)}function qt(O,ht){switch(O){case"pickup":{s.pickup(),d.burst(c.x,2,c.z,[fn[ht.job.type].color,16777215],24,.6),c.setParcels(ht.count),c.bumpVel+=1.6,i.popup("Picked up",`Take it to ${ht.job.drop.name}${w?"":`, +${No}s`}`,!0),mt&&_.state.deliveries===0&&i.toast("Got it! Now follow the arrow to the green beam.",5),P=0;break}case"deliver":{bt.data.stats.deliveries++,Xt(ht.total),s.deliver(ht.combo),i.coins(Math.min(10,3+ht.combo)),d.burst(ht.job.drop.x,1.5,ht.job.drop.z,[4711034,16763196,16732067,3528447],80),c.setParcels(_.state.carried.length),u.addShake(.3);let Rt=[];ht.combo>1&&Rt.push(`Combo \xD7${ht.multiplier.toFixed(2)}`),ht.tip&&Rt.push(`Speed tip ${he(ht.tip)}`),ht.condition<.75&&Rt.push(`Damaged ${Math.round(ht.condition*100)}%`),ht.bonusTime&&Rt.push(`+${ht.bonusTime}s`),i.popup(`+${he(ht.total)}`,Rt.join(" \xB7 ")||"Delivered!"),At("deliveries",1),ht.job.type==="express"&&At("express",1),At("combo",ht.combo,"max"),w||At("shift",_.state.earnings,"max"),mt&&_.state.deliveries===1?i.toast("Delivered! Every drop adds time, so grab the next parcel.",5):mt&&_.state.deliveries===2&&dt&&i.toast("Tip: pause to switch to a steering wheel or tilt steering.",5),k(),P=0;break}case"token":{Xt(ht.value),s.star(),d.burst(ht.x,1.6,ht.z,[16765503,16774064],45,.8),At("star",1),i.popup(ht.all?"All stars found!":`Star ${ht.found} of ${ht.total}`,`+${he(ht.value)}${w?"":", +3s"}`,!ht.all);break}case"countdown":s.tick();break;case"comboLost":s.comboLost(),i.popup("Combo lost","",!0);break;case"timeup":!w&&!_.state.overtimeUsed?Ot():Ut(!1);break;case"gold":s.star(),i.toast(`Golden parcel at ${ht.job.pickup.name}! Grab it within 30 seconds for big pay.`,4);break;case"goldGone":i.popup("Golden parcel gone","Another will turn up soon",!0);break}}function k(){let O=document.getElementById("hud-timer");O.classList.add("gain"),setTimeout(()=>O.classList.remove("gain"),900)}function Lt(O){var Rt;s.crash(O.speed),d.sparks(O.x,.8,O.z,Math.min(30,6+O.speed)),bt.data.settings.shake&&u.addShake(Gt(O.speed*.035,.1,.9));let ht=_.damage(O.speed);O.speed>10&&i.hurt(),ht>.04&&i.popup("Careful!",`Parcel damaged ${Math.round(ht*100)}%`,!0),O.speed>6&&((Rt=navigator.vibrate)==null||Rt.call(navigator,Math.min(90,O.speed*4)))}function ot(O){bt.data.settings.muted=O,bt.write(),s.setMuted(O),i.setSound(O)}function Tt(O,ht){if(s.unlock(),!dt&&(ht==null?void 0:ht.type)==="keydown"&&document.body.classList.remove("touch"),O==="KeyM"&&(ot(!bt.data.settings.muted),x==="playing"&&i.toast(bt.data.settings.muted?"Sound off":"Sound on",1.4)),O==="Escape"||O==="KeyP"){tt=null,T.length?K():x==="playing"||x==="versus"?$t():x==="paused"?kt():O==="Escape"&&x==="overtime"?Ut(!1):O==="Escape"&&(x==="garage"||x==="results"||x==="vsresults")&&pt();return}if(!(x!=="playing"&&x!=="versus"||T.length)){if(O==="KeyH"){s.horn();for(let Rt of h.walkers){let Qt=Rt.x-c.x,A=Rt.z-c.z,q=Math.hypot(Qt,A);q<12&&(Rt.ox+=Qt/(q||1)*2,Rt.oz+=A/(q||1)*2,Rt.jump=.55)}}if(O==="KeyC"){let Rt=bt.data.settings;Rt.camera=(Rt.camera+1)%3,bt.write(),i.toast(["Chase camera","High camera","Top-down camera"][Rt.camera],1.4)}O==="KeyR"&&R<=0&&(c.unstick(),p.clear(),u.snap(c,bt.data.settings.camera))}}let It={sound:()=>ot(!bt.data.settings.muted),start:()=>J(!1),freeroam:()=>J(!0),controls:()=>M("controls"),daily(){i.clearBonus(),i.renderDaily(m),M("daily")},"pick-steer"(O){bt.data.settings.steer=O,bt.write(),st(),B(),O==="tilt"&&S()},"controls-done"(){K();let O=tt;tt=null,O&&J(O.free)},garage:Bt,"garage-back":pt,menu:pt,howto:()=>M("howto"),settings:()=>M("settings"),"close-modal"(){tt=null,K()},pause:$t,resume:kt,versus:xt,"overtime-yes"(){x==="overtime"&&(_.resume(Bc),x="playing",V(),s.countdown(!0),i.toast(`Overtime! ${Bc} more seconds.`,2.5))},"overtime-no"(){x==="overtime"&&Ut(!1)},"vs-again":xt,unstick(){if(b==="versus"){kt(),_t.unstickAll();return}kt(),c.unstick(),p.clear(),u.snap(c,bt.data.settings.camera)},restart(){if(b==="versus")return xt();bt.data.settings.steer==="tilt"&&S(),gt(w)},end:()=>b==="versus"&&x==="paused"?_t.finish():Ut(!0),again(){bt.data.settings.steer==="tilt"&&S(),gt(w)},reset:()=>M("confirm"),"confirm-no":K,"confirm-yes"(){bt.reset(),_.refreshTokens(),pt()},"view-vehicle"(O){U=O,ct(O),yt(),i.renderGarage(O)},paint(O){bt.data.paint[U]=Number(O),bt.write(),ct(U),yt(),i.renderGarage(U)},upgrade(O){let ht=Le.find(q=>q.id===U),Rt=mi.find(q=>q.id===O),Qt=bt.data.upgrades[U][O],A=ar(ht,Rt,Qt);if(!bt.data.owned.includes(U)||Qt>=Rt.max||bt.data.money<A)return s.denied();bt.data.money-=A,bt.data.upgrades[U][O]=Qt+1,bt.write(),s.coin(),d.burst(c.x,2,c.z,[4711034,16763196],30,.5),ct(U),yt(),i.renderGarage(U)},"vehicle-action"(){let O=bt.data,ht=Le.find(Rt=>Rt.id===U);if(!O.owned.includes(ht.id)){if(jn(O.xp)<ht.level||O.money<ht.price)return s.denied();O.money-=ht.price,O.owned.push(ht.id),s.levelUp(),d.burst(c.x,2,c.z,[4711034,16763196,3528447],70,.7)}O.selected=ht.id,bt.write(),i.renderGarage(U)}};document.addEventListener("click",O=>{var Rt;let ht=O.target.closest("[data-action]");!ht||ht.disabled||(s.unlock(),s.click(),(Rt=It[ht.dataset.action])==null||Rt.call(It,ht.dataset.id))}),document.addEventListener("pointerover",O=>{let ht=O.target.closest(".btn, .tab");ht&&!ht.contains(O.relatedTarget)&&O.pointerType==="mouse"&&s.hover()});for(let O of["pointerdown","touchend"])window.addEventListener(O,()=>s.unlock());window.addEventListener("contextmenu",O=>O.preventDefault());let Yt=(O,ht,Rt)=>{document.getElementById(O).addEventListener("input",Qt=>{bt.data.settings[ht]=Rt(Qt.target),bt.write(),s.unlock(),s.setVolumes(bt.data.settings.sfx,bt.data.settings.music),ht==="sfx"&&s.coin(),ht==="quality"&&(ft=null,lt()),ht==="time"&&nt(),["steer","touchSize","autoGas","swap"].includes(ht)&&st()})};Yt("s-sfx","sfx",O=>Number(O.value)),Yt("s-music","music",O=>Number(O.value)),Yt("s-quality","quality",O=>O.value),Yt("s-time","time",O=>O.value),Yt("s-camera","camera",O=>Number(O.value)),Yt("s-shake","shake",O=>O.checked),Yt("s-size","touchSize",O=>O.value),Yt("s-autogas","autoGas",O=>O.checked),Yt("s-swap","swap",O=>O.checked),document.addEventListener("visibilitychange",()=>{document.hidden?($t(),s.suspend(),bt.write()):s.resume()}),window.addEventListener("blur",$t);let ce=0,Ee=()=>{lt(),clearTimeout(ce),ce=setTimeout(lt,350)};window.addEventListener("resize",Ee),window.addEventListener("orientationchange",Ee),(Fs=window.visualViewport)==null||Fs.addEventListener("resize",Ee);for(let O of["gesturestart","gesturechange","dblclick"])document.addEventListener(O,ht=>ht.preventDefault(),{passive:!1});window.addEventListener("pagehide",()=>{E&&zt()}),t.addEventListener("webglcontextlost",O=>{O.preventDefault(),$t(),bt.write(),document.body.classList.add("context-lost")}),t.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("context-lost"),lt()});let Qe={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1};function ue(O,ht){let{model:Rt,vehicle:Qt}=c,A=Math.sin(c.heading),q=Math.cos(c.heading),rt=Math.abs(c.lateralSpeed),at=(c.drifting||ht.handbrake&&c.speed>8||c.braking&&c.speed>13)&&R<=0;Rt.wheels.filter(wt=>!wt.front).forEach((wt,Ft)=>{let Ht=c.x+Math.cos(c.heading)*wt.x+A*wt.z,Zt=c.z-Math.sin(c.heading)*wt.x+q*wt.z;at?(p.add(Ft,Ht,On(Ht,Zt),Zt),Math.random()<O*22&&d.smoke(Ht,.35,Zt)):p.lift(Ft)});let Dt=Qt.length/2;if(c.boosting){for(let wt=0;wt<2;wt++){let Ft=Qt.width*.28*(wt?1:-1);d.flame(c.x-A*Dt+Math.cos(c.heading)*Ft,.65+c.y,c.z-q*Dt-Math.sin(c.heading)*Ft,c.vx*.7-A*6,c.vz*.7-q*6)}!D&&bt.data.settings.shake&&u.addShake(.25)}else ht.throttle&&c.speed<10&&Math.random()<O*12&&d.smoke(c.x-A*Dt,.55,c.z-q*Dt,12172491,.55);return D=c.boosting,at?Gt(rt/9+(c.braking?.4:.15),0,1):0}function Ve(O){let ht=ut.read();if(R>0){let wt=Math.ceil(R);wt!==C&&(C=wt,i.countdown(String(wt)),s.countdown(!1)),R-=O,R<=0&&(R=0,i.countdown("GO!"),ut.calibrate(),s.countdown(!0),setTimeout(()=>i.countdown(""),800)),ht=Qe}F>0&&(F-=O,F<=0&&i.keyHint(!1)),I=Math.min(I+O,.1);let Rt=null,Qt=null,A=0,q=c.x,rt=c.z;for(;I>=Zo;){if(I-=Zo,R>0)continue;let wt=c.step(Zo,ht);wt&&(!Rt||wt.speed>Rt.speed)&&(Rt=wt);let Ft=h.collide(c,Zo);Ft.impact&&(!Qt||Ft.impact.speed>Qt.speed)&&(Qt=Ft.impact),A+=Ft.nearMisses}if(c.landing){let wt=c.landing,Ft=c.lastAirTime;if(c.landing=0,s.thud(),d.burst(c.x,.3,c.z,[14275788,12564136],18,.5),bt.data.settings.shake&&u.addShake(Gt(wt*.04,.1,.5)),Ft>.6&&R<=0){let Ht=Math.round(Ft*15);_.state.earnings+=Ht,Xt(Ht),c.boost=Math.min(1,c.boost+.3),i.popup("Big air!",`+${he(Ht)} \xB7 ${Ft.toFixed(1)}s`,!0),At("air",1)}}z-=O;let at=Qt&&(!Rt||Qt.speed>Rt.speed)?Qt:Rt;if(at&&at.speed>3&&z<=0&&(z=.25,Lt(at)),A&&R<=0){let wt=_.nearMiss();Xt(wt),s.nearMiss(),c.boost=Math.min(1,c.boost+.18),i.popup("Near miss",`+${he(wt)}`,!0),At("near",1)}let it=l.collide(c.x+Math.sin(c.heading)*c.vehicle.length*.35,c.z+Math.cos(c.heading)*c.vehicle.length*.35,c.radius,c.vx,c.vz).concat(l.collide(c.x,c.z,c.radius,c.vx,c.vz));for(let wt of it){s.thud();let Ft=wt.type==="hydrant"?8377599:wt.type==="crate"?14262363:14672618;d.burst(wt.x,.8,wt.z,[Ft],14,.45),c.vx*=.94,c.vz*=.94}bt.data.stats.distance+=Math.hypot(c.x-q,c.z-rt),et+=O,et>10&&(et=0,bt.write()),c.updateVisuals(O,ht.steer);let Dt=ue(O,ht);_.update(R>0?0:O,c),x==="playing"&&(Y=_.target(c),P-=O,(P<=0||!G)&&(P=.25,G=Y?Yo(c,Y.spot):null),s.drive(!0,{speed:c.forwardSpeed,top:c.stats.speed,throttle:R>0?ut.read().throttle:ht.throttle,drift:Dt,boosting:c.boosting,pitch:c.vehicle.engine}),s.setIntensity(!w&&_.state.timeLeft<15?1:0))}function mn(O){var ht,Rt;if(x!=="playing"&&x!=="paused")return f.hide();x!=="paused"&&f.update(O,{player:c,target:Y,tint:Y!=null&&Y.drop?4711034:(Rt=(ht=fn[Y==null?void 0:Y.job.type])==null?void 0:ht.color)!=null?Rt:16762161,cameraHeading:u.heading,topDown:bt.data.settings.camera===2,time:Z})}function gr(O){if(bt.data.settings.quality!=="auto"||x!=="playing"||O>.25)return;X+=(O-X)*.04,Ct=X>1/38?Ct+O:0;let ht=L();Ct>4&&ht!=="low"&&(ft=ht==="high"?"medium":"low",Ct=0,X=1/60,lt())}function Ns(O,ht=!0){Z+=O;let Rt=bt.data.settings,Qt=x==="paused"||x==="results"||x==="vsresults"||x==="overtime";if(x==="playing"&&!T.length?Ve(O):x==="versus"&&!T.length?_t.update(O):s.drive(!1),!Qt){let A=x==="versus";h.update(O,x==="playing"?c:A?_t.players:null,A?_t.cameras:u.camera,q=>{Math.hypot(q.x-c.x,q.z-c.z)<30&&s.horn(.5)}),x!=="playing"&&_.update(O,c),l.update(O,c.x,c.z),d.update(O,e.domElement.height),r.update(Z)}if(x==="playing"||x==="paused"||x==="overtime"?x==="playing"&&u.follow(O,c,Rt.camera):x==="garage"?u.garage(O,Z,c):x==="menu"&&u.menu(O,Z),x==="playing"){for(let A=0;A<_.state.carried.length;A++){let{drop:q}=_.state.carried[A].job;Math.random()<O*6&&d.sparkle(q.x,.4,q.z,9306032)}i.hud(_.state,c,Y),Q-=O,Q<=0&&(Q=1/30,g.draw(c,_.state,G,Y,_.tokens,h.cars,Z))}if(i.speedLines(x==="playing"&&c.boosting?.8:0),mn(O),y.visible){let A=c.vehicle.length/2+6;y.position.set(c.x+Math.sin(c.heading)*A,c.y+.09,c.z+Math.cos(c.heading)*A),y.rotation.y=c.heading}St?ht&&_t.render():(a.update(Z,x==="menu"?{x:0,z:0}:c,u.camera),ht&&e.render(n,u.camera)),gr(O)}s.setVolumes(bt.data.settings.sfx,bt.data.settings.music),s.setMuted(bt.data.settings.muted),i.setSound(bt.data.settings.muted),st(),lt(),pt();{let O=new URLSearchParams(location.search),ht=bt.data.stats.deliveries===0&&bt.data.stats.shifts===0,Rt=!O.has("debug")||O.has("autostart"),Qt=m.checkIn(ht,{welcome:Rt});Qt&&vt(Qt),ht&&Rt&&J(!1)}u.resize(),e.compile(n,u.camera);let Mi=performance.now(),Os=!1,bi=!1;e.setAnimationLoop(O=>{if(Os)return;let ht=Math.min(.05,Math.max(0,(O-Mi)/1e3));Mi=O;try{Ns(ht)}catch(Rt){bi||console.error(Rt),bi=!0}}),pn.watchMute(O=>s.setPlatformMute(O)),requestAnimationFrame(()=>{i.loaded(),pn.loadingStop()}),new URLSearchParams(location.search).has("debug")&&(window.__game={player:c,missions:_,traffic:h,city:r,save:bt,renderer:e,scene:n,rig:u,props:l,environment:a,particles:d,guide:f,audio:s,versus:_t,ramps:o,daily:m,get target(){return Y},freeze(O){Os=O},step(O){Ns(O)},get route(){return G},get mode(){return x},get countdown(){return R},advance(O){for(let ht=0;ht<O;ht+=1/60)Ns(1/60,ht+1/60>=O)}})}b_().catch(i=>{console.error(i);let t=document.getElementById("loading-text");t&&(t.textContent=`Something went wrong while loading: ${i.message}`)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
