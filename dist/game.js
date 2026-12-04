(()=>{var Fp=Object.create;var Qr=Object.defineProperty,zp=Object.defineProperties,Bp=Object.getOwnPropertyDescriptor,Hp=Object.getOwnPropertyDescriptors,Vp=Object.getOwnPropertyNames,Kr=Object.getOwnPropertySymbols,Gp=Object.getPrototypeOf,ac=Object.prototype.hasOwnProperty,gu=Object.prototype.propertyIsEnumerable;var Wp=n=>{throw TypeError(n)};var mu=(n,e,t)=>e in n?Qr(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,lt=(n,e)=>{for(var t in e||(e={}))ac.call(e,t)&&mu(n,t,e[t]);if(Kr)for(var t of Kr(e))gu.call(e,t)&&mu(n,t,e[t]);return n},Lt=(n,e)=>zp(n,Hp(e));var xu=(n,e)=>{var t={};for(var i in n)ac.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&Kr)for(var i of Kr(n))e.indexOf(i)<0&&gu.call(n,i)&&(t[i]=n[i]);return t};var Xp=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},eo=(n,e)=>{for(var t in e)Qr(n,t,{get:e[t],enumerable:!0})},qp=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Vp(e))!ac.call(n,s)&&s!==t&&Qr(n,s,{get:()=>e[s],enumerable:!(i=Bp(e,s))||i.enumerable});return n};var _u=(n,e,t)=>(t=n!=null?Fp(Gp(n)):{},qp(e||!n||!n.__esModule?Qr(t,"default",{value:n,enumerable:!0}):t,n));var hr=(n,e,t)=>e.has(n)?Wp("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var zh=Xp((nS,Fh)=>{"use strict";var Ce={};Ce.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Ce.localCName=Ce.generateIdentifier();Ce.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};Ce.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};Ce.getDescription=function(n){let e=Ce.splitSections(n);return e&&e[0]};Ce.getMediaSections=function(n){let e=Ce.splitSections(n);return e.shift(),e};Ce.matchPrefix=function(n,e){return Ce.splitLines(n).filter(t=>t.indexOf(e)===0)};Ce.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};Ce.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};Ce.parseIceOptions=function(n){return n.substring(14).split(" ")};Ce.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};Ce.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};Ce.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};Ce.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};Ce.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};Ce.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};Ce.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};Ce.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};Ce.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};Ce.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};Ce.getMid=function(n){let e=Ce.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};Ce.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};Ce.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:Ce.matchPrefix(n+e,"a=fingerprint:").map(Ce.parseFingerprint)}};Ce.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};Ce.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};Ce.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?Ce.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};Ce.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};Ce.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};Ce.getCryptoParameters=function(n,e){return Ce.matchPrefix(n+e,"a=crypto:").map(Ce.parseCryptoLine)};Ce.getIceParameters=function(n,e){let t=Ce.matchPrefix(n+e,"a=ice-ufrag:")[0],i=Ce.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};Ce.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};Ce.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=Ce.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=Ce.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=Ce.parseRtpMap(a),l=Ce.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?Ce.parseFmtp(l[0]):{},c.rtcpFeedback=Ce.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(Ce.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}Ce.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(Ce.parseExtmap(r))});let s=Ce.matchPrefix(n,"a=rtcp-fb:* ").map(Ce.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};Ce.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=Ce.writeRtpMap(s),t+=Ce.writeFmtp(s),t+=Ce.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=Ce.writeExtmap(s)}),t};Ce.parseRtpEncodingParameters=function(n){let e=[],t=Ce.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=Ce.matchPrefix(n,"a=ssrc:").map(h=>Ce.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=Ce.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let d={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(d.rtx={ssrc:a}),e.push(d),i&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(d))}}),e.length===0&&o&&e.push({ssrc:o});let l=Ce.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};Ce.parseRtcpParameters=function(n){let e={},t=Ce.matchPrefix(n,"a=ssrc:").map(r=>Ce.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=Ce.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=Ce.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};Ce.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};Ce.parseMsid=function(n){let e,t=Ce.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=Ce.matchPrefix(n,"a=ssrc:").map(s=>Ce.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};Ce.parseSctpDescription=function(n){let e=Ce.parseMLine(n),t=Ce.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=Ce.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=Ce.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};Ce.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};Ce.generateSessionId=function(){return Math.random().toString().substr(2,22)};Ce.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=Ce.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Ce.getDirection=function(n,e){let t=Ce.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?Ce.getDirection(e):"sendrecv"};Ce.getKind=function(n){return Ce.splitLines(n)[0].split(" ")[0].substring(2)};Ce.isRejected=function(n){return n.split(" ",2)[1]==="0"};Ce.parseMLine=function(n){let t=Ce.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};Ce.parseOLine=function(n){let t=Ce.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};Ce.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=Ce.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Fh=="object"&&(Fh.exports=Ce)});var $p=0,yu=1,Yp=2;var ua=1,jp=2,Kn=3,vi=0,Wt=1,vn=2,xi=0,Us=1,ks=2,vu=3,bu=4,Zp=5,Gi=100,Jp=101,Kp=102,Mu=103,Su=104,Qp=200,em=201,tm=202,nm=203,Xc=204,qc=205,im=206,sm=207,rm=208,om=209,am=210,cm=211,lm=212,hm=213,um=214,dm=0,fm=1,pm=2,Po=3,mm=4,gm=5,xm=6,_m=7,da=0,ym=1,vm=2,_i=0,bm=1,Mm=2,Sm=3,Em=4,Tm=5,wm=6,Am=7;var Kd=300,Fs=301,zs=302,$c=303,Yc=304,fa=306,jc=1e3,Nn=1001,Zc=1002,$t=1003,Eu=1004;var ur=1005;var un=1006,cc=1007;var Xi=1008;var yi=1009,Cm=1010,Rm=1011,Bl=1012,Qd=1013,gi=1014,Gn=1015,Sr=1016,ef=1017,tf=1018,qi=1020,Pm=1021,On=1023,Lm=1024,Im=1025,$i=1026,Bs=1027,nf=1028,sf=1029,Dm=1030,rf=1031,of=1033,lc=33776,hc=33777,uc=33778,dc=33779,Tu=35840,wu=35841,Au=35842,Cu=35843,af=36196,Ru=37492,Pu=37496,Lu=37808,Iu=37809,Du=37810,Uu=37811,Nu=37812,Ou=37813,ku=37814,Fu=37815,zu=37816,Bu=37817,Hu=37818,Vu=37819,Gu=37820,Wu=37821,fc=36492,Xu=36494,qu=36495,Um=36283,$u=36284,Yu=36285,ju=36286;var Lo=2300,Io=2301,pc=2302,Zu=2400,Ju=2401,Ku=2402;var Nm=3200,Om=3201,Hl=0,km=1,mi="",An="srgb",Si="srgb-linear",Vl="display-p3",pa="display-p3-linear",Do="linear",_t="srgb",Uo="rec709",No="p3";var fs=7680;var Qu=519,Fm=512,zm=513,Bm=514,cf=515,Hm=516,Vm=517,Gm=518,Wm=519,ed=35044,Ir=35048;var td="300 es",Jc=1035,ei=2e3,Oo=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Kc=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.min(t,n))}function Xm(n,e){return(n%e+e)%e}function gc(n,e,t){return(1-t)*n+t*e}function nd(n){return(n&n-1)===0&&n!==0}function Qc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],x=s[0],m=s[3],p=s[6],b=s[1],_=s[4],M=s[7],A=s[2],E=s[5],w=s[8];return r[0]=o*x+a*b+c*A,r[3]=o*m+a*_+c*E,r[6]=o*p+a*M+c*w,r[1]=l*x+h*b+d*A,r[4]=l*m+h*_+d*E,r[7]=l*p+h*M+d*w,r[2]=f*x+u*b+g*A,r[5]=f*m+u*_+g*E,r[8]=f*p+u*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,g=t*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xc.makeScale(e,t)),this}rotate(e){return this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Qe;function lf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qm(){let n=ko("canvas");return n.style.display="block",n}var id={};function $m(n){n in id||(id[n]=!0,console.warn(n))}var sd=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rd=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),to={[Si]:{transfer:Do,primaries:Uo,toReference:n=>n,fromReference:n=>n},[An]:{transfer:_t,primaries:Uo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[pa]:{transfer:Do,primaries:No,toReference:n=>n.applyMatrix3(rd),fromReference:n=>n.applyMatrix3(sd)},[Vl]:{transfer:_t,primaries:No,toReference:n=>n.convertSRGBToLinear().applyMatrix3(rd),fromReference:n=>n.applyMatrix3(sd).convertLinearToSRGB()}},Ym=new Set([Si,pa]),mt={enabled:!0,_workingColorSpace:Si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ym.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=to[e].toReference,s=to[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return to[n].primaries},getTransfer:function(n){return n===mi?Do:to[n].transfer}};function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _c(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ps,Fo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=ko("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ns(t[i]/255)*255):t[i]=Ns(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jm=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=$s(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Fo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zm=0,dn=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Nn,s=Nn,r=un,o=Xi,a=On,c=yi,l=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=$s(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jc:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jc:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Kd;dn.DEFAULT_ANISOTROPY=1;var Vt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(u+1)/2,A=(p+1)/2,E=(h+f)/4,w=(d+x)/4,C=(g+m)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=w/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+u+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends el{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bo=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tl=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==f||l!==u||h!==g){let m=1-a,p=c*f+l*u+h*g+d*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),E=Math.atan2(A,p*b);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let M=a*b;if(c=c*m+f*M,l=l*m+u*M,h=h*m+g*M,d=d*m+x*M,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*u-l*f,e[t+1]=c*g+h*f+l*d-a*u,e[t+2]=l*g+h*u+a*f-c*d,e[t+3]=h*g-a*d-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),f=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new W,od=new Wn,ni=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),io.subVectors(this.max,fr),ms.subVectors(e.a,fr),gs.subVectors(e.b,fr),xs.subVectors(e.c,fr),li.subVectors(gs,ms),hi.subVectors(xs,gs),Oi.subVectors(ms,xs);let t=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Oi.z,Oi.y,li.z,0,-li.x,hi.z,0,-hi.x,Oi.z,0,-Oi.x,-li.y,li.x,0,-hi.y,hi.x,0,-Oi.y,Oi.x,0];return!bc(t,ms,gs,xs,io)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,ms,gs,xs,io))?!1:(so.crossVectors(li,hi),t=[so.x,so.y,so.z],bc(t,ms,gs,xs,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new W,new W,new W,new W,new W,new W,new W,new W],In=new W,no=new ni,ms=new W,gs=new W,xs=new W,li=new W,hi=new W,Oi=new W,fr=new W,io=new W,so=new W,ki=new W;function bc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ki.fromArray(n,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=e.dot(ki),l=t.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Jm=new ni,pr=new W,Mc=new W,Mi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Mc)),this.expandByPoint(pr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new W,Sc=new W,ro=new W,ui=new W,Ec=new W,oo=new W,Tc=new W,Ho=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sc.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ro),a=ui.dot(this.direction),c=-ui.dot(ro),l=ui.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sc).addScaledVector(ro,f),u}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let i=Yn.dot(this.direction),s=Yn.dot(Yn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,i,s,r){Ec.subVectors(t,e),oo.subVectors(i,e),Tc.crossVectors(Ec,oo);let o=this.direction.dot(Tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let c=a*this.direction.dot(oo.crossVectors(ui,oo));if(c<0)return null;let l=a*this.direction.dot(Ec.cross(ui));if(l<0||c+l>o)return null;let h=-a*ui.dot(Tc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,o,a,c,l,h,d,f,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,d,f,u,g,x,m)}set(e,t,i,s,r,o,a,c,l,h,d,f,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f+x*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,u=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=g*l-u,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*d,t[8]=g*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=o*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,Qm)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),di.crossVectors(i,_n),di.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),di.crossVectors(i,_n)),di.normalize(),ao.crossVectors(_n,di),s[0]=di.x,s[4]=ao.x,s[8]=_n.x,s[1]=di.y,s[5]=ao.y,s[9]=_n.y,s[2]=di.z,s[6]=ao.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],_=i[7],M=i[11],A=i[15],E=s[0],w=s[4],C=s[8],N=s[12],y=s[1],T=s[5],z=s[9],G=s[13],L=s[2],$=s[6],Z=s[10],U=s[14],D=s[3],H=s[7],oe=s[11],re=s[15];return r[0]=o*E+a*y+c*L+l*D,r[4]=o*w+a*T+c*$+l*H,r[8]=o*C+a*z+c*Z+l*oe,r[12]=o*N+a*G+c*U+l*re,r[1]=h*E+d*y+f*L+u*D,r[5]=h*w+d*T+f*$+u*H,r[9]=h*C+d*z+f*Z+u*oe,r[13]=h*N+d*G+f*U+u*re,r[2]=g*E+x*y+m*L+p*D,r[6]=g*w+x*T+m*$+p*H,r[10]=g*C+x*z+m*Z+p*oe,r[14]=g*N+x*G+m*U+p*re,r[3]=b*E+_*y+M*L+A*D,r[7]=b*w+_*T+M*$+A*H,r[11]=b*C+_*z+M*Z+A*oe,r[15]=b*N+_*G+M*U+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*a*f+i*l*f+s*a*u-i*c*u)+x*(+t*c*u-t*l*f+r*o*f-s*o*u+s*l*h-r*c*h)+m*(+t*l*d-t*a*u-r*o*d+i*o*u+r*a*h-i*l*h)+p*(-s*a*h-t*c*d+t*a*f+s*o*d-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=d*m*l-x*f*l+x*c*u-a*m*u-d*c*p+a*f*p,_=g*f*l-h*m*l-g*c*u+o*m*u+h*c*p-o*f*p,M=h*x*l-g*d*l+g*a*u-o*x*u-h*a*p+o*d*p,A=g*d*c-h*x*c-g*a*f+o*x*f+h*a*m-o*d*m,E=t*b+i*_+s*M+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=b*w,e[1]=(x*f*r-d*m*r-x*s*u+i*m*u+d*s*p-i*f*p)*w,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*w,e[3]=(d*c*r-a*f*r-d*s*l+i*f*l+a*s*u-i*c*u)*w,e[4]=_*w,e[5]=(h*m*r-g*f*r+g*s*u-t*m*u-h*s*p+t*f*p)*w,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*w,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*u+t*c*u)*w,e[8]=M*w,e[9]=(g*d*r-h*x*r-g*i*u+t*x*u+h*i*p-t*d*p)*w,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*w,e[11]=(h*a*r-o*d*r-h*i*l+t*d*l+o*i*u-t*a*u)*w,e[12]=A*w,e[13]=(h*x*s-g*d*s+g*i*f-t*x*f-h*i*m+t*d*m)*w,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*w,e[15]=(o*d*s-h*a*s+h*i*c-t*d*c-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,g=r*d,x=o*h,m=o*d,p=a*d,b=c*l,_=c*h,M=c*d,A=i.x,E=i.y,w=i.z;return s[0]=(1-(x+p))*A,s[1]=(u+M)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(f+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+_)*w,s[9]=(m-b)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let l=1/r,h=1/o,d=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ei){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),u,g;if(a===ei)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Oo)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ei){let c=this.elements,l=1/(t-e),h=1/(i-s),d=1/(o-r),f=(t+e)*l,u=(i+s)*h,g,x;if(a===ei)g=(o+r)*d,x=-2*d;else if(a===Oo)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_s=new W,Dn=new ht,Km=new W(0,0,0),Qm=new W(1,1,1),di=new W,ao=new W,_n=new W,ad=new ht,cd=new Wn,bn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e0=0,ld=new W,ys=new Wn,jn=new ht,co=new W,mr=new W,t0=new W,n0=new Wn,hd=new W(1,0,0),ud=new W(0,1,0),dd=new W(0,0,1),i0={type:"added"},s0={type:"removed"},wc={type:"childadded",child:null},Ac={type:"childremoved",child:null},Xt=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new bn,i=new Wn,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?co.copy(e):co.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(mr,co,this.up):jn.lookAt(co,mr,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(jn),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(i0),wc.child=e,this.dispatchEvent(wc),wc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s0),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,t0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,n0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new W(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new W,Zn=new W,Cc=new W,Jn=new W,vs=new W,bs=new W,fd=new W,Rc=new W,Pc=new W,Lc=new W,Ps=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),Zn.subVectors(i,t),Cc.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(Zn),c=Un.dot(Cc),l=Zn.dot(Zn),h=Zn.dot(Cc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),Zn.subVectors(e,t),Un.cross(Zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Un.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),bs.subVectors(r,i),Rc.subVectors(e,i);let c=vs.dot(Rc),l=bs.dot(Rc);if(c<=0&&l<=0)return t.copy(i);Pc.subVectors(e,s);let h=vs.dot(Pc),d=bs.dot(Pc);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(vs,o);Lc.subVectors(e,r);let u=vs.dot(Lc),g=bs.dot(Lc);if(g>=0&&u<=g)return t.copy(r);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(bs,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return fd.subVectors(r,s),a=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(fd,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(vs,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Xm(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ic(o,r,e+1/3),this.g=Ic(o,r,e),this.b=Ic(o,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let i=hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}copyLinearToSRGB(e){return this.r=_c(e.r),this.g=_c(e.g),this.b=_c(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return mt.fromWorkingColorSpace(Qt.copy(this),e),Math.round(en(Qt.r*255,0,255))*65536+Math.round(en(Qt.g*255,0,255))*256+Math.round(en(Qt.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=An){mt.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(lo);let i=gc(fi.h,lo.h,t),s=gc(fi.s,lo.s,t),r=gc(fi.l,lo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Je;Je.NAMES=hf;var r0=0,ii=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Us,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xc&&(i.blendSrc=this.blendSrc),this.blendDst!==qc&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new W,ho=new Ne,kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ed,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return $m("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=dr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ed&&(e.usage=this.usage),e}};var Go=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wo=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},o0=0,wn=new ht,Dc=new Xt,Ms=new W,yn=new ni,gr=new ni,Ht=new W,Et=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lf(e)?Wo:Go)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new at(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(yn.min,gr.min),yn.expandByPoint(Ht),Ht.addVectors(yn.max,gr.max),yn.expandByPoint(Ht)):(yn.expandByPoint(gr.min),yn.expandByPoint(gr.max))}yn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(e,l),Ht.add(Ms)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new W,c[C]=new W;let l=new W,h=new W,d=new W,f=new Ne,u=new Ne,g=new Ne,x=new W,m=new W;function p(C,N,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,y),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,N),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let T=1/(u.x*g.y-g.x*u.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(T),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(T),a[C].add(x),a[N].add(x),a[y].add(x),c[C].add(m),c[N].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,N=b.length;C<N;++C){let y=b[C],T=y.start,z=y.count;for(let G=T,L=T+z;G<L;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new W,M=new W,A=new W,E=new W;function w(C){A.fromBufferAttribute(s,C),E.copy(A);let N=a[C];_.copy(N),_.sub(A.multiplyScalar(A.dot(N))).normalize(),M.crossVectors(E,N);let T=M.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,N=b.length;C<N;++C){let y=b[C],T=y.start,z=y.count;for(let G=T,L=T+z;G<L;G+=3)w(e.getX(G+0)),w(e.getX(G+1)),w(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,d=new W;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new kt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=e(f,i);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new ht,Fi=new Ho,uo=new Mi,md=new W,Ss=new W,Es=new W,Ts=new W,Uc=new W,fo=new W,po=new Ne,mo=new Ne,go=new Ne,gd=new W,xd=new W,_d=new W,xo=new W,_o=new W,rt=class extends Xt{constructor(e=new Et,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Uc.fromBufferAttribute(d,e),o?fo.addScaledVector(Uc,h):fo.addScaledVector(Uc.sub(t),h))}t.add(fo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(uo.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(uo,md)===null||Fi.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(pd),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,u.start),_=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=b,A=_;M<A;M+=3){let E=a.getX(M),w=a.getX(M+1),C=a.getX(M+2);s=yo(this,p,e,i,l,h,d,E,w,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=yo(this,o,e,i,l,h,d,b,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,u.start),_=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let M=b,A=_;M<A;M+=3){let E=M,w=M+1,C=M+2;s=yo(this,p,e,i,l,h,d,E,w,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=m,_=m+1,M=m+2;s=yo(this,o,e,i,l,h,d,b,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function a0(n,e,t,i,s,r,o,a){let c;if(e.side===Wt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vi,a),c===null)return null;_o.copy(a),_o.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_o);return l<t.near||l>t.far?null:{distance:l,point:_o.clone(),object:n}}function yo(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ss),n.getVertexPosition(c,Es),n.getVertexPosition(l,Ts);let h=a0(n,e,t,i,Ss,Es,Ts,xo);if(h){s&&(po.fromBufferAttribute(s,a),mo.fromBufferAttribute(s,c),go.fromBufferAttribute(s,l),h.uv=Ps.getInterpolation(xo,Ss,Es,Ts,po,mo,go,new Ne)),r&&(po.fromBufferAttribute(r,a),mo.fromBufferAttribute(r,c),go.fromBufferAttribute(r,l),h.uv1=Ps.getInterpolation(xo,Ss,Es,Ts,po,mo,go,new Ne)),o&&(gd.fromBufferAttribute(o,a),xd.fromBufferAttribute(o,c),_d.fromBufferAttribute(o,l),h.normal=Ps.getInterpolation(xo,Ss,Es,Ts,gd,xd,_d,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new W,materialIndex:0};Ps.getNormal(Ss,Es,Ts,d.normal),h.face=d}return h}var Yi=class n extends Et{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function g(x,m,p,b,_,M,A,E,w,C,N){let y=M/w,T=A/C,z=M/2,G=A/2,L=E/2,$=w+1,Z=C+1,U=0,D=0,H=new W;for(let oe=0;oe<Z;oe++){let re=oe*T-G;for(let ve=0;ve<$;ve++){let Oe=ve*y-z;H[x]=Oe*b,H[m]=re*_,H[p]=L,l.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[p]=E>0?1:-1,h.push(H.x,H.y,H.z),d.push(ve/w),d.push(1-oe/C),U+=1}}for(let oe=0;oe<C;oe++)for(let re=0;re<w;re++){let ve=f+re+$*oe,Oe=f+re+$*(oe+1),X=f+(re+1)+$*(oe+1),k=f+(re+1)+$*oe;c.push(ve,Oe,k),c.push(Oe,X,k),D+=6}a.addGroup(u,D,N),u+=D,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Hs(n[t]);for(let s in i)e[s]=i[s]}return e}function c0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uf(n){return n.getRenderTarget()===null?n.outputColorSpace:mt.workingColorSpace}var l0={clone:Hs,merge:an},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xo=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new W,yd=new Ne,vd=new Ne,cn=class extends Xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,yd,vd),t.subVectors(vd,yd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,As=1,nl=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(ws,As,e,t);s.layers=this.layers,this.add(s);let r=new cn(ws,As,e,t);r.layers=this.layers,this.add(r);let o=new cn(ws,As,e,t);o.layers=this.layers,this.add(o);let a=new cn(ws,As,e,t);a.layers=this.layers,this.add(a);let c=new cn(ws,As,e,t);c.layers=this.layers,this.add(c);let l=new cn(ws,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},qo=class extends dn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:xi});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=un),new nl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Nc=new W,d0=new W,f0=new Qe,Qn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nc.subVectors(i,t).cross(d0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||f0.getNormalMatrix(e),s=this.coplanarPoint(Nc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Mi,vo=new W,Er=class{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],_=s[14],M=s[15];if(i[0].setComponents(c-r,f-l,m-u,M-p).normalize(),i[1].setComponents(c+r,f+l,m+u,M+p).normalize(),i[2].setComponents(c+o,f+h,m+g,M+b).normalize(),i[3].setComponents(c-o,f-h,m-g,M-b).normalize(),i[4].setComponents(c-a,f-d,m-x,M-_).normalize(),t===ei)i[5].setComponents(c+a,f+d,m+x,M+_).normalize();else if(t===Oo)i[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function df(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function p0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,f=l.usage,u=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,d){let f=h.array,u=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,l),u.count===-1&&g.length===0&&n.bufferSubData(d,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}u.count!==-1&&(t?n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count):n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Cn=class n extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=e/a,f=t/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let _=0;_<l;_++){let M=_*d-r;g.push(M,-b,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let _=b+l*p,M=b+l*(p+1),A=b+1+l*(p+1),E=b+1+l*p;u.push(_,M,E),u.push(M,A,E)}this.setIndex(u),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`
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
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,pg=`struct PhysicalMaterial {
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,bg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,zx=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:_0,alphatest_fragment:y0,alphatest_pars_fragment:v0,aomap_fragment:b0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:A0,iridescence_fragment:C0,bumpmap_pars_fragment:R0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:N0,color_pars_vertex:O0,color_vertex:k0,common:F0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:B0,displacementmap_pars_vertex:H0,displacementmap_vertex:V0,emissivemap_fragment:G0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:$0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:j0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:cg,envmap_vertex:J0,fog_vertex:K0,fog_pars_vertex:Q0,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:bg,map_fragment:Mg,map_pars_fragment:Sg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Rg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ig,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Og,normal_vertex:kg,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:$g,dithering_pars_fragment:Yg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Kg,shadowmap_vertex:Qg,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:cx,transmission_fragment:lx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:dx,uv_vertex:fx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:yx,cube_frag:vx,depth_vert:bx,depth_frag:Mx,distanceRGBA_vert:Sx,distanceRGBA_frag:Ex,equirect_vert:Tx,equirect_frag:wx,linedashed_vert:Ax,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Px,meshlambert_vert:Lx,meshlambert_frag:Ix,meshmatcap_vert:Dx,meshmatcap_frag:Ux,meshnormal_vert:Nx,meshnormal_frag:Ox,meshphong_vert:kx,meshphong_frag:Fx,meshphysical_vert:zx,meshphysical_frag:Bx,meshtoon_vert:Hx,meshtoon_frag:Vx,points_vert:Gx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:$x,sprite_frag:Yx},ke={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Vn={basic:{uniforms:an([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:an([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Je(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:an([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:an([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:an([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Je(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:an([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:an([ke.points,ke.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:an([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:an([ke.common,ke.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:an([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:an([ke.sprite,ke.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:an([ke.common,ke.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:an([ke.lights,ke.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Vn.physical={uniforms:an([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var bo={r:0,b:0,g:0},Bi=new bn,jx=new ht;function Zx(n,e,t,i,s,r,o){let a=new Je(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(m,p){let b=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===fa)?(h===void 0&&(h=new rt(new Yi(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Hs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bi.copy(p.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(Bi)),h.material.toneMapped=mt.getTransfer(_.colorSpace)!==_t,(d!==_||f!==_.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new rt(new Cn(2,2),new fn({name:"BackgroundMaterial",uniforms:Hs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=mt.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(bo,uf(n)),i.buffers.color.setClear(bo.r,bo.g,bo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function Jx(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function d(L,$,Z,U,D){let H=!1;if(o){let oe=x(U,Z,$);l!==oe&&(l=oe,u(l.object)),H=p(L,U,Z,D),H&&b(L,U,Z,D)}else{let oe=$.wireframe===!0;(l.geometry!==U.id||l.program!==Z.id||l.wireframe!==oe)&&(l.geometry=U.id,l.program=Z.id,l.wireframe=oe,H=!0)}D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(H||h)&&(h=!1,C(L,$,Z,U),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,$,Z){let U=Z.wireframe===!0,D=a[L.id];D===void 0&&(D={},a[L.id]=D);let H=D[$.id];H===void 0&&(H={},D[$.id]=H);let oe=H[U];return oe===void 0&&(oe=m(f()),H[U]=oe),oe}function m(L){let $=[],Z=[],U=[];for(let D=0;D<s;D++)$[D]=0,Z[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:Z,attributeDivisors:U,object:L,attributes:{},index:null}}function p(L,$,Z,U){let D=l.attributes,H=$.attributes,oe=0,re=Z.getAttributes();for(let ve in re)if(re[ve].location>=0){let X=D[ve],k=H[ve];if(k===void 0&&(ve==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),ve==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),X===void 0||X.attribute!==k||k&&X.data!==k.data)return!0;oe++}return l.attributesNum!==oe||l.index!==U}function b(L,$,Z,U){let D={},H=$.attributes,oe=0,re=Z.getAttributes();for(let ve in re)if(re[ve].location>=0){let X=H[ve];X===void 0&&(ve==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),ve==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let k={};k.attribute=X,X&&X.data&&(k.data=X.data),D[ve]=k,oe++}l.attributes=D,l.attributesNum=oe,l.index=U}function _(){let L=l.newAttributes;for(let $=0,Z=L.length;$<Z;$++)L[$]=0}function M(L){A(L,0)}function A(L,$){let Z=l.newAttributes,U=l.enabledAttributes,D=l.attributeDivisors;Z[L]=1,U[L]===0&&(n.enableVertexAttribArray(L),U[L]=1),D[L]!==$&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,$),D[L]=$)}function E(){let L=l.newAttributes,$=l.enabledAttributes;for(let Z=0,U=$.length;Z<U;Z++)$[Z]!==L[Z]&&(n.disableVertexAttribArray(Z),$[Z]=0)}function w(L,$,Z,U,D,H,oe){oe===!0?n.vertexAttribIPointer(L,$,Z,D,H):n.vertexAttribPointer(L,$,Z,U,D,H)}function C(L,$,Z,U){if(i.isWebGL2===!1&&(L.isInstancedMesh||U.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let D=U.attributes,H=Z.getAttributes(),oe=$.defaultAttributeValues;for(let re in H){let ve=H[re];if(ve.location>=0){let Oe=D[re];if(Oe===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(Oe=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(Oe=L.instanceColor)),Oe!==void 0){let X=Oe.normalized,k=Oe.itemSize,ne=t.get(Oe);if(ne===void 0)continue;let Se=ne.buffer,_e=ne.type,ye=ne.bytesPerElement,Re=i.isWebGL2===!0&&(_e===n.INT||_e===n.UNSIGNED_INT||Oe.gpuType===Qd);if(Oe.isInterleavedBufferAttribute){let Le=Oe.data,I=Le.stride,Q=Oe.offset;if(Le.isInstancedInterleavedBuffer){for(let ae=0;ae<ve.locationSize;ae++)A(ve.location+ae,Le.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let ae=0;ae<ve.locationSize;ae++)M(ve.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let ae=0;ae<ve.locationSize;ae++)w(ve.location+ae,k/ve.locationSize,_e,X,I*ye,(Q+k/ve.locationSize*ae)*ye,Re)}else{if(Oe.isInstancedBufferAttribute){for(let Le=0;Le<ve.locationSize;Le++)A(ve.location+Le,Oe.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let Le=0;Le<ve.locationSize;Le++)M(ve.location+Le);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let Le=0;Le<ve.locationSize;Le++)w(ve.location+Le,k/ve.locationSize,_e,X,k*ye,k/ve.locationSize*Le*ye,Re)}}else if(oe!==void 0){let X=oe[re];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(ve.location,X);break;case 3:n.vertexAttrib3fv(ve.location,X);break;case 4:n.vertexAttrib4fv(ve.location,X);break;default:n.vertexAttrib1fv(ve.location,X)}}}}E()}function N(){z();for(let L in a){let $=a[L];for(let Z in $){let U=$[Z];for(let D in U)g(U[D].object),delete U[D];delete $[Z]}delete a[L]}}function y(L){if(a[L.id]===void 0)return;let $=a[L.id];for(let Z in $){let U=$[Z];for(let D in U)g(U[D].object),delete U[D];delete $[Z]}delete a[L.id]}function T(L){for(let $ in a){let Z=a[$];if(Z[L.id]===void 0)continue;let U=Z[L.id];for(let D in U)g(U[D].object),delete U[D];delete Z[L.id]}}function z(){G(),h=!0,l!==c&&(l=c,u(l.object))}function G(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:z,resetDefaultState:G,dispose:N,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:M,disableUnusedAttributes:E}}function Kx(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function c(h,d,f){if(f===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,d,f),t.update(d,r,f)}function l(h,d,f){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{u.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Qx(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=o||e.has("OES_texture_float"),A=_&&M,E=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:u,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:E}}function e_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:i,_=b*4,M=p.clippingState||null;c.value=M,M=h(g,f,_,u);for(let A=0;A!==_;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=u;_!==x;++_,M+=4)o.copy(d[_]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function t_(n){let e=new WeakMap;function t(o,a){return a===$c?o.mapping=Fs:a===Yc&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Yc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $o=class extends Xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ls=4,bd=[.125,.215,.35,.446,.526,.582],Wi=20,Oc=new $o,Md=new Je,kc=null,Fc=0,zc=0,Vi=(1+Math.sqrt(5))/2,Cs=1/Vi,Sd=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,Vi,Cs),new W(0,Vi,-Cs),new W(Cs,0,Vi),new W(-Cs,0,Vi),new W(Vi,Cs,0),new W(-Vi,Cs,0)],Yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){kc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Fc,zc),e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:Sr,format:On,colorSpace:Si,depthBuffer:!1},s=Ed(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n_(r)),this._blurMaterial=i_(r,e,t)}return s}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Oc)}_sceneToCubeUV(e,t,i,s){let a=new cn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Md),h.toneMapping=_i,h.autoClear=!1;let u=new Ct({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new rt(new Yi,u),x=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,x=!0):(u.color.copy(Md),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Mo(s,b*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fs||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Mo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Oc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sd[(s-1)%Sd.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new rt(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Wi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Wi;m>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);let p=[],b=0;for(let w=0;w<Wi;++w){let C=w/x,N=Math.exp(-C*C/2);p.push(N),w===0?b+=N:w<m&&(b+=2*N)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let M=this._sizeLods[s],A=3*M*(s>_-Ls?s-_+Ls:0),E=4*(this._cubeSize-M);Mo(t,A,E,3*M,2*M),c.setRenderTarget(t),c.render(d,Oc)}};function n_(n){let e=[],t=[],i=[],s=n,r=n-Ls+1+bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Ls?c=bd[o-n+Ls-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*u),_=new Float32Array(m*g*u),M=new Float32Array(p*g*u);for(let E=0;E<u;E++){let w=E%3*2/3-1,C=E>2?0:-1,N=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(N,x*g*E),_.set(f,m*g*E);let y=[E,E,E,E,E,E];M.set(y,p*g*E)}let A=new Et;A.setAttribute("position",new kt(b,x)),A.setAttribute("uv",new kt(_,m)),A.setAttribute("faceIndex",new kt(M,p)),e.push(A),s>Ls&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ed(n,e,t){let i=new ti(n,e,t);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function i_(n,e,t){let i=new Float32Array(Wi),s=new W(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Td(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function wd(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function s_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Yc,h=c===Fs||c===zs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Yo(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Yo(n));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function r_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function o_(n,e,t,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let x=u[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,x=0;if(u!==null){let b=u.array;x=u.version;for(let _=0,M=b.length;_<M;_+=3){let A=b[_+0],E=b[_+1],w=b[_+2];f.push(A,E,E,w,w,A)}}else if(g!==void 0){let b=g.array;x=g.version;for(let _=0,M=b.length/3-1;_<M;_+=3){let A=_+0,E=_+1,w=_+2;f.push(A,E,E,w,w,A)}}else return;let m=new(lf(f)?Wo:Go)(f,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function a_(n,e,t,i){let s=i.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,g){n.drawElements(r,g,a,u*c),t.update(g,r,1)}function d(u,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,u*c,x),t.update(g,r,x)}function f(u,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(u[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,u,0,x);let p=0;for(let b=0;b<x;b++)p+=g[b];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function c_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l_(n,e){return n[0]-e[0]}function h_(n,e){return Math.abs(e[1])-Math.abs(n[1])}function u_(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Vt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,x=r.get(h);if(x===void 0||x.count!==g){let z=function(){y.dispose(),r.delete(h),h.removeEventListener("dispose",z)};x!==void 0&&x.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],E=0;m===!0&&(E=1),p===!0&&(E=2),b===!0&&(E=3);let w=h.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let N=new Float32Array(w*C*4*g),y=new Bo(N,w,C,g);y.type=Gn,y.needsUpdate=!0;let T=E*4;for(let G=0;G<g;G++){let L=_[G],$=M[G],Z=A[G],U=w*C*4*G;for(let D=0;D<L.count;D++){let H=D*T;m===!0&&(o.fromBufferAttribute(L,D),N[U+H+0]=o.x,N[U+H+1]=o.y,N[U+H+2]=o.z,N[U+H+3]=0),p===!0&&(o.fromBufferAttribute($,D),N[U+H+4]=o.x,N[U+H+5]=o.y,N[U+H+6]=o.z,N[U+H+7]=0),b===!0&&(o.fromBufferAttribute(Z,D),N[U+H+8]=o.x,N[U+H+9]=o.y,N[U+H+10]=o.z,N[U+H+11]=Z.itemSize===4?o.w:1)}}x={count:g,texture:y,size:new Ne(w,C)},r.set(h,x),h.addEventListener("dispose",z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",l.morphTexture,t);else{let m=0;for(let b=0;b<f.length;b++)m+=f[b];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f)}d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let u=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==u){g=[];for(let _=0;_<u;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<u;_++){let M=g[_];M[0]=_,M[1]=f[_]}g.sort(h_);for(let _=0;_<8;_++)_<u&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(l_);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let M=a[_],A=M[0],E=M[1];A!==Number.MAX_SAFE_INTEGER&&E?(x&&h.getAttribute("morphTarget"+_)!==x[A]&&h.setAttribute("morphTarget"+_,x[A]),m&&h.getAttribute("morphNormal"+_)!==m[A]&&h.setAttribute("morphNormal"+_,m[A]),s[_]=E,p+=E):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let b=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function d_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var jo=class extends dn{constructor(e,t,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:$i,h!==$i&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$i&&(i=gi),i===void 0&&h===Bs&&(i=qi),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ff=new dn,pf=new jo(1,1);pf.compareFunction=cf;var mf=new Bo,gf=new tl,xf=new qo,Ad=[],Cd=[],Rd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function Ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ma(n,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ft(t,i))return;Ld.set(i),n.uniformMatrix2fv(this.addr,!1,Ld),zt(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ft(t,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),zt(t,i)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ft(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),zt(t,i)}}function v_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function E_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?pf:ff;t.setTexture2D(e||r,s)}function R_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gf,s)}function P_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xf,s)}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mf,s)}function I_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return y_;case 5124:case 35670:return v_;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return E_;case 36294:return T_;case 36295:return w_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function D_(n,e){n.uniform1fv(this.addr,e)}function U_(n,e){let t=Ys(e,this.size,2);n.uniform2fv(this.addr,t)}function N_(n,e){let t=Ys(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){let t=Ys(e,this.size,4);n.uniform4fv(this.addr,t)}function k_(n,e){let t=Ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function F_(n,e){let t=Ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z_(n,e){let t=Ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B_(n,e){n.uniform1iv(this.addr,e)}function H_(n,e){n.uniform2iv(this.addr,e)}function V_(n,e){n.uniform3iv(this.addr,e)}function G_(n,e){n.uniform4iv(this.addr,e)}function W_(n,e){n.uniform1uiv(this.addr,e)}function X_(n,e){n.uniform2uiv(this.addr,e)}function q_(n,e){n.uniform3uiv(this.addr,e)}function $_(n,e){n.uniform4uiv(this.addr,e)}function Y_(n,e,t){let i=this.cache,s=e.length,r=ma(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ff,r[o])}function j_(n,e,t){let i=this.cache,s=e.length,r=ma(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gf,r[o])}function Z_(n,e,t){let i=this.cache,s=e.length,r=ma(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xf,r[o])}function J_(n,e,t){let i=this.cache,s=e.length,r=ma(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mf,r[o])}function K_(n){switch(n){case 5126:return D_;case 35664:return U_;case 35665:return N_;case 35666:return O_;case 35674:return k_;case 35675:return F_;case 35676:return z_;case 5124:case 35670:return B_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var sl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}},rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function Q_(n,e,t){let i=n.name,s=i.length;for(Bc.lastIndex=0;;){let r=Bc.exec(i),o=Bc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Id(t,l===void 0?new sl(a,n,e):new rl(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new ol(a),Id(t,d)),t=d}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Q_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Dd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ey=37297,ty=0;function ny(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function iy(n){let e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n),i;switch(e===t?i="":e===No&&t===Uo?i="LinearDisplayP3ToLinearSRGB":e===Uo&&t===No&&(i="LinearSRGBToLinearDisplayP3"),n){case Si:case pa:return[i,"LinearTransferOETF"];case An:case Vl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ny(n.getShaderSource(e),o)}else return s}function sy(n,e){let t=iy(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ry(n,e){let t;switch(e){case bm:t="Linear";break;case Mm:t="Reinhard";break;case Sm:t="OptimizedCineon";break;case Em:t="ACESFilmic";break;case wm:t="AgX";break;case Am:t="Neutral";break;case Tm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function oy(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Is).join(`
`)}function ay(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function cy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ly(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Is(n){return n!==""}function Nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(n){return n.replace(hy,dy)}var uy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dy(n,e){let t=nt[e];if(t===void 0){let i=uy.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(fy,py)}function py(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(e+=`precision ${n.precision} sampler3D;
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
		`),n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function my(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ua?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function gy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case zs:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zs&&(e="ENVMAP_MODE_REFRACTION"),e}function _y(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case da:e="ENVMAP_BLENDING_MULTIPLY";break;case ym:e="ENVMAP_BLENDING_MIX";break;case vm:e="ENVMAP_BLENDING_ADD";break}return e}function yy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=my(t),l=gy(t),h=xy(t),d=_y(t),f=yy(t),u=t.isWebGL2?"":oy(t),g=ay(t),x=cy(r),m=s.createProgram(),p,b,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),p.length>0&&(p+=`
`),b=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),b.length>0&&(b+=`
`)):(p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),b=[u,Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?nt.tonemapping_pars_fragment:"",t.toneMapping!==_i?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=al(o),o=Nd(o,t),o=Od(o,t),a=al(a),a=Nd(a,t),a=Od(a,t),o=kd(o),a=kd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let M=_+p+o,A=_+b+a,E=Dd(s,s.VERTEX_SHADER,M),w=Dd(s,s.FRAGMENT_SHADER,A);s.attachShader(m,E),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(z){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(E).trim(),$=s.getShaderInfoLog(w).trim(),Z=!0,U=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,w);else{let D=Ud(s,E,"vertex"),H=Ud(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+D+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(L===""||$==="")&&(U=!1);U&&(z.diagnostics={runnable:Z,programLog:G,vertexShader:{log:L,prefix:p},fragmentShader:{log:$,prefix:b}})}s.deleteShader(E),s.deleteShader(w),N=new Os(s,m),y=ly(s,m)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,ey)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=w,this}var by=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ll(e),t.set(e,i)),i}},ll=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function My(n,e,t,i,s,r,o){let a=new Vo,c=new cl,l=new Set,h=[],d=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,z,G,L){let $=G.fog,Z=L.geometry,U=y.isMeshStandardMaterial?G.environment:null,D=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),H=D&&D.mapping===fa?D.image.height:null,oe=x[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let re=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ve=re!==void 0?re.length:0,Oe=0;Z.morphAttributes.position!==void 0&&(Oe=1),Z.morphAttributes.normal!==void 0&&(Oe=2),Z.morphAttributes.color!==void 0&&(Oe=3);let X,k,ne,Se;if(oe){let et=Vn[oe];X=et.vertexShader,k=et.fragmentShader}else X=y.vertexShader,k=y.fragmentShader,c.update(y),ne=c.getVertexShaderID(y),Se=c.getFragmentShaderID(y);let _e=n.getRenderTarget(),ye=L.isInstancedMesh===!0,Re=L.isBatchedMesh===!0,Le=!!y.map,I=!!y.matcap,Q=!!D,ae=!!y.aoMap,ce=!!y.lightMap,de=!!y.bumpMap,Ie=!!y.normalMap,F=!!y.displacementMap,q=!!y.emissiveMap,le=!!y.metalnessMap,S=!!y.roughnessMap,v=y.anisotropy>0,V=y.clearcoat>0,J=y.iridescence>0,K=y.sheen>0,j=y.transmission>0,Ee=v&&!!y.anisotropyMap,we=V&&!!y.clearcoatMap,be=V&&!!y.clearcoatNormalMap,Ae=V&&!!y.clearcoatRoughnessMap,Ve=J&&!!y.iridescenceMap,Te=J&&!!y.iridescenceThicknessMap,Ke=K&&!!y.sheenColorMap,Xe=K&&!!y.sheenRoughnessMap,He=!!y.specularMap,B=!!y.specularColorMap,ie=!!y.specularIntensityMap,xe=j&&!!y.transmissionMap,fe=j&&!!y.thicknessMap,De=!!y.gradientMap,O=!!y.alphaMap,me=y.alphaTest>0,te=!!y.alphaHash,ee=!!y.extensions,Me=_i;y.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Me=n.toneMapping);let Ze={isWebGL2:d,shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:k,defines:y.defines,customVertexShaderID:ne,customFragmentShaderID:Se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Re,instancing:ye,instancingColor:ye&&L.instanceColor!==null,instancingMorph:ye&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Si,alphaToCoverage:!!y.alphaToCoverage,map:Le,matcap:I,envMap:Q,envMapMode:Q&&D.mapping,envMapCubeUVHeight:H,aoMap:ae,lightMap:ce,bumpMap:de,normalMap:Ie,displacementMap:u&&F,emissiveMap:q,normalMapObjectSpace:Ie&&y.normalMapType===km,normalMapTangentSpace:Ie&&y.normalMapType===Hl,metalnessMap:le,roughnessMap:S,anisotropy:v,anisotropyMap:Ee,clearcoat:V,clearcoatMap:we,clearcoatNormalMap:be,clearcoatRoughnessMap:Ae,iridescence:J,iridescenceMap:Ve,iridescenceThicknessMap:Te,sheen:K,sheenColorMap:Ke,sheenRoughnessMap:Xe,specularMap:He,specularColorMap:B,specularIntensityMap:ie,transmission:j,transmissionMap:xe,thicknessMap:fe,gradientMap:De,opaque:y.transparent===!1&&y.blending===Us&&y.alphaToCoverage===!1,alphaMap:O,alphaTest:me,alphaHash:te,combine:y.combine,mapUv:Le&&m(y.map.channel),aoMapUv:ae&&m(y.aoMap.channel),lightMapUv:ce&&m(y.lightMap.channel),bumpMapUv:de&&m(y.bumpMap.channel),normalMapUv:Ie&&m(y.normalMap.channel),displacementMapUv:F&&m(y.displacementMap.channel),emissiveMapUv:q&&m(y.emissiveMap.channel),metalnessMapUv:le&&m(y.metalnessMap.channel),roughnessMapUv:S&&m(y.roughnessMap.channel),anisotropyMapUv:Ee&&m(y.anisotropyMap.channel),clearcoatMapUv:we&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&m(y.sheenRoughnessMap.channel),specularMapUv:He&&m(y.specularMap.channel),specularColorMapUv:B&&m(y.specularColorMap.channel),specularIntensityMapUv:ie&&m(y.specularIntensityMap.channel),transmissionMapUv:xe&&m(y.transmissionMap.channel),thicknessMapUv:fe&&m(y.thicknessMap.channel),alphaMapUv:O&&m(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ie||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Z.attributes.uv&&(Le||O),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:L.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Le&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===Wt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ee&&y.extensions.derivatives===!0,extensionFragDepth:ee&&y.extensions.fragDepth===!0,extensionDrawBuffers:ee&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ee&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ee&&y.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function b(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)T.push(z),T.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(_(T,y),M(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function _(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function M(y,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.instancingMorph&&a.enable(4),T.matcap&&a.enable(5),T.envMap&&a.enable(6),T.normalMapObjectSpace&&a.enable(7),T.normalMapTangentSpace&&a.enable(8),T.clearcoat&&a.enable(9),T.iridescence&&a.enable(10),T.alphaTest&&a.enable(11),T.vertexColors&&a.enable(12),T.vertexAlphas&&a.enable(13),T.vertexUv1s&&a.enable(14),T.vertexUv2s&&a.enable(15),T.vertexUv3s&&a.enable(16),T.vertexTangents&&a.enable(17),T.anisotropy&&a.enable(18),T.alphaHash&&a.enable(19),T.batching&&a.enable(20),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.alphaToCoverage&&a.enable(20),y.push(a.mask)}function A(y){let T=x[y.type],z;if(T){let G=Vn[T];z=l0.clone(G.uniforms)}else z=y.uniforms;return z}function E(y,T){let z;for(let G=0,L=h.length;G<L;G++){let $=h[G];if($.cacheKey===T){z=$,++z.usedTimes;break}}return z===void 0&&(z=new vy(n,T,y,r),h.push(z)),z}function w(y){if(--y.usedTimes===0){let T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function N(){c.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:A,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:N}}function Sy(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Ey(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,f,u,g,x,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,f,u,g,x,m){let p=o(d,f,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):t.push(p)}function c(d,f,u,g,x,m){let p=o(d,f,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||Ey),i.length>1&&i.sort(f||zd),s.length>1&&s.sort(f||zd)}function h(){for(let d=e,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ty(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Bd,n.set(i,[o])):s>=r.length?(o=new Bd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Je};break;case"SpotLight":t={position:new W,direction:new W,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cy=0;function Ry(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Py(n,e){let t=new wy,i=Ay(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new W);let r=new W,o=new ht,a=new ht;function c(h,d){let f=0,u=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let x=0,m=0,p=0,b=0,_=0,M=0,A=0,E=0,w=0,C=0,N=0;h.sort(Ry);let y=d===!0?Math.PI:1;for(let z=0,G=h.length;z<G;z++){let L=h[z],$=L.color,Z=L.intensity,U=L.distance,D=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=$.r*Z*y,u+=$.g*Z*y,g+=$.b*Z*y;else if(L.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(L.sh.coefficients[H],Z);N++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity*y),L.castShadow){let oe=L.shadow,re=i.get(L);re.shadowBias=oe.bias,re.shadowNormalBias=oe.normalBias,re.shadowRadius=oe.radius,re.shadowMapSize=oe.mapSize,s.directionalShadow[x]=re,s.directionalShadowMap[x]=D,s.directionalShadowMatrix[x]=L.shadow.matrix,M++}s.directional[x]=H,x++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy($).multiplyScalar(Z*y),H.distance=U,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,s.spot[p]=H;let oe=L.shadow;if(L.map&&(s.spotLightMap[w]=L.map,w++,oe.updateMatrices(L),L.castShadow&&C++),s.spotLightMatrix[p]=oe.matrix,L.castShadow){let re=i.get(L);re.shadowBias=oe.bias,re.shadowNormalBias=oe.normalBias,re.shadowRadius=oe.radius,re.shadowMapSize=oe.mapSize,s.spotShadow[p]=re,s.spotShadowMap[p]=D,E++}p++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy($).multiplyScalar(Z),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),s.rectArea[b]=H,b++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity*y),H.distance=L.distance,H.decay=L.decay,L.castShadow){let oe=L.shadow,re=i.get(L);re.shadowBias=oe.bias,re.shadowNormalBias=oe.normalBias,re.shadowRadius=oe.radius,re.shadowMapSize=oe.mapSize,re.shadowCameraNear=oe.camera.near,re.shadowCameraFar=oe.camera.far,s.pointShadow[m]=re,s.pointShadowMap[m]=D,s.pointShadowMatrix[m]=L.shadow.matrix,A++}s.point[m]=H,m++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(Z*y),H.groundColor.copy(L.groundColor).multiplyScalar(Z*y),s.hemi[_]=H,_++}}b>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=u,s.ambient[2]=g;let T=s.hash;(T.directionalLength!==x||T.pointLength!==m||T.spotLength!==p||T.rectAreaLength!==b||T.hemiLength!==_||T.numDirectionalShadows!==M||T.numPointShadows!==A||T.numSpotShadows!==E||T.numSpotMaps!==w||T.numLightProbes!==N)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=b,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=E+w-C,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=N,T.directionalLength=x,T.pointLength=m,T.spotLength=p,T.rectAreaLength=b,T.hemiLength=_,T.numDirectionalShadows=M,T.numPointShadows=A,T.numSpotShadows=E,T.numSpotMaps=w,T.numLightProbes=N,s.version=Cy++)}function l(h,d){let f=0,u=0,g=0,x=0,m=0,p=d.matrixWorldInverse;for(let b=0,_=h.length;b<_;b++){let M=h[b];if(M.isDirectionalLight){let A=s.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=s.point[u];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let A=s.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Hd(n,e){let t=new Py(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function c(d){t.setup(i,d)}function l(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ly(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Hd(n,e),t.set(r,[c])):o>=a.length?(c=new Hd(n,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var hl=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;function Uy(n,e,t){let i=new Er,s=new Ne,r=new Ne,o=new Vt,a=new hl({depthPacking:Om}),c=new ul,l={},h=t.maxTextureSize,d={[vi]:Wt,[Wt]:vi,[vn]:vn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Iy,fragmentShader:Dy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let p=this.type;this.render=function(E,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let N=n.getRenderTarget(),y=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),z=n.state;z.setBlending(xi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=p!==Kn&&this.type===Kn,L=p===Kn&&this.type!==Kn;for(let $=0,Z=E.length;$<Z;$++){let U=E[$],D=U.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let H=D.getFrameExtents();if(s.multiply(H),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,D.mapSize.y=r.y)),D.map===null||G===!0||L===!0){let re=this.type!==Kn?{minFilter:$t,magFilter:$t}:{};D.map!==null&&D.map.dispose(),D.map=new ti(s.x,s.y,re),D.map.texture.name=U.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let oe=D.getViewportCount();for(let re=0;re<oe;re++){let ve=D.getViewport(re);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),z.viewport(o),D.updateMatrices(U,re),i=D.getFrustum(),M(w,C,D.camera,U,this.type)}D.isPointLightShadow!==!0&&this.type===Kn&&b(D,C),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(N,y,T)};function b(E,w){let C=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,C,f,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,C,u,x,null)}function _(E,w,C,N){let y=null,T=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)y=T;else if(y=C.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=y.uuid,G=w.uuid,L=l[z];L===void 0&&(L={},l[z]=L);let $=L[G];$===void 0&&($=y.clone(),L[G]=$,w.addEventListener("dispose",A)),y=$}if(y.visible=w.visible,y.wireframe=w.wireframe,N===Kn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=n.properties.get(y);z.light=C}return y}function M(E,w,C,N,y){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Kn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let G=e.update(E),L=E.material;if(Array.isArray(L)){let $=G.groups;for(let Z=0,U=$.length;Z<U;Z++){let D=$[Z],H=L[D.materialIndex];if(H&&H.visible){let oe=_(E,H,N,y);E.onBeforeShadow(n,E,w,C,G,oe,D),n.renderBufferDirect(C,null,G,oe,E,D),E.onAfterShadow(n,E,w,C,G,oe,D)}}}else if(L.visible){let $=_(E,L,N,y);E.onBeforeShadow(n,E,w,C,G,$,null),n.renderBufferDirect(C,null,G,$,E,null),E.onAfterShadow(n,E,w,C,G,$,null)}}let z=E.children;for(let G=0,L=z.length;G<L;G++)M(z[G],w,C,N,y)}function A(E){E.target.removeEventListener("dispose",A);for(let C in l){let N=l[C],y=E.target.uuid;y in N&&(N[y].dispose(),delete N[y])}}}function Ny(n,e,t){let i=t.isWebGL2;function s(){let O=!1,me=new Vt,te=null,ee=new Vt(0,0,0,0);return{setMask:function(Me){te!==Me&&!O&&(n.colorMask(Me,Me,Me,Me),te=Me)},setLocked:function(Me){O=Me},setClear:function(Me,Ze,et,ct,Tt){Tt===!0&&(Me*=ct,Ze*=ct,et*=ct),me.set(Me,Ze,et,ct),ee.equals(me)===!1&&(n.clearColor(Me,Ze,et,ct),ee.copy(me))},reset:function(){O=!1,te=null,ee.set(-1,0,0,0)}}}function r(){let O=!1,me=null,te=null,ee=null;return{setTest:function(Me){Me?ye(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(Me){me!==Me&&!O&&(n.depthMask(Me),me=Me)},setFunc:function(Me){if(te!==Me){switch(Me){case dm:n.depthFunc(n.NEVER);break;case fm:n.depthFunc(n.ALWAYS);break;case pm:n.depthFunc(n.LESS);break;case Po:n.depthFunc(n.LEQUAL);break;case mm:n.depthFunc(n.EQUAL);break;case gm:n.depthFunc(n.GEQUAL);break;case xm:n.depthFunc(n.GREATER);break;case _m:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=Me}},setLocked:function(Me){O=Me},setClear:function(Me){ee!==Me&&(n.clearDepth(Me),ee=Me)},reset:function(){O=!1,me=null,te=null,ee=null}}}function o(){let O=!1,me=null,te=null,ee=null,Me=null,Ze=null,et=null,ct=null,Tt=null;return{setTest:function(dt){O||(dt?ye(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(dt){me!==dt&&!O&&(n.stencilMask(dt),me=dt)},setFunc:function(dt,qt,Sn){(te!==dt||ee!==qt||Me!==Sn)&&(n.stencilFunc(dt,qt,Sn),te=dt,ee=qt,Me=Sn)},setOp:function(dt,qt,Sn){(Ze!==dt||et!==qt||ct!==Sn)&&(n.stencilOp(dt,qt,Sn),Ze=dt,et=qt,ct=Sn)},setLocked:function(dt){O=dt},setClear:function(dt){Tt!==dt&&(n.clearStencil(dt),Tt=dt)},reset:function(){O=!1,me=null,te=null,ee=null,Me=null,Ze=null,et=null,ct=null,Tt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},u={},g=new WeakMap,x=[],m=null,p=!1,b=null,_=null,M=null,A=null,E=null,w=null,C=null,N=new Je(0,0,0),y=0,T=!1,z=null,G=null,L=null,$=null,Z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(oe)[1]),D=H>=1):oe.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),D=H>=2);let re=null,ve={},Oe=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),k=new Vt().fromArray(Oe),ne=new Vt().fromArray(X);function Se(O,me,te,ee){let Me=new Uint8Array(4),Ze=n.createTexture();n.bindTexture(O,Ze),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<te;et++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(me,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(me+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Ze}let _e={};_e[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(_e[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ye(n.DEPTH_TEST),c.setFunc(Po),F(!1),q(yu),ye(n.CULL_FACE),de(xi);function ye(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function Re(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function Le(O,me){return u[O]!==me?(n.bindFramebuffer(O,me),u[O]=me,i&&(O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me)),!0):!1}function I(O,me){let te=x,ee=!1;if(O){te=g.get(me),te===void 0&&(te=[],g.set(me,te));let Me=O.textures;if(te.length!==Me.length||te[0]!==n.COLOR_ATTACHMENT0){for(let Ze=0,et=Me.length;Ze<et;Ze++)te[Ze]=n.COLOR_ATTACHMENT0+Ze;te.length=Me.length,ee=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ee=!0);if(ee)if(t.isWebGL2)n.drawBuffers(te);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(te);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Q(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let ae={[Gi]:n.FUNC_ADD,[Jp]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};if(i)ae[Mu]=n.MIN,ae[Su]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(ae[Mu]=O.MIN_EXT,ae[Su]=O.MAX_EXT)}let ce={[Qp]:n.ZERO,[em]:n.ONE,[tm]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[am]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[om]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[cm]:n.CONSTANT_COLOR,[lm]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[um]:n.ONE_MINUS_CONSTANT_ALPHA};function de(O,me,te,ee,Me,Ze,et,ct,Tt,dt){if(O===xi){p===!0&&(Re(n.BLEND),p=!1);return}if(p===!1&&(ye(n.BLEND),p=!0),O!==Zp){if(O!==b||dt!==T){if((_!==Gi||E!==Gi)&&(n.blendEquation(n.FUNC_ADD),_=Gi,E=Gi),dt)switch(O){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ks:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ks:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,A=null,w=null,C=null,N.set(0,0,0),y=0,b=O,T=dt}return}Me=Me||me,Ze=Ze||te,et=et||ee,(me!==_||Me!==E)&&(n.blendEquationSeparate(ae[me],ae[Me]),_=me,E=Me),(te!==M||ee!==A||Ze!==w||et!==C)&&(n.blendFuncSeparate(ce[te],ce[ee],ce[Ze],ce[et]),M=te,A=ee,w=Ze,C=et),(ct.equals(N)===!1||Tt!==y)&&(n.blendColor(ct.r,ct.g,ct.b,Tt),N.copy(ct),y=Tt),b=O,T=!1}function Ie(O,me){O.side===vn?Re(n.CULL_FACE):ye(n.CULL_FACE);let te=O.side===Wt;me&&(te=!te),F(te),O.blending===Us&&O.transparent===!1?de(xi):de(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let ee=O.stencilWrite;l.setTest(ee),ee&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),S(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function F(O){z!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),z=O)}function q(O){O!==$p?(ye(n.CULL_FACE),O!==G&&(O===yu?n.cullFace(n.BACK):O===Yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),G=O}function le(O){O!==L&&(D&&n.lineWidth(O),L=O)}function S(O,me,te){O?(ye(n.POLYGON_OFFSET_FILL),($!==me||Z!==te)&&(n.polygonOffset(me,te),$=me,Z=te)):Re(n.POLYGON_OFFSET_FILL)}function v(O){O?ye(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function V(O){O===void 0&&(O=n.TEXTURE0+U-1),re!==O&&(n.activeTexture(O),re=O)}function J(O,me,te){te===void 0&&(re===null?te=n.TEXTURE0+U-1:te=re);let ee=ve[te];ee===void 0&&(ee={type:void 0,texture:void 0},ve[te]=ee),(ee.type!==O||ee.texture!==me)&&(re!==te&&(n.activeTexture(te),re=te),n.bindTexture(O,me||_e[O]),ee.type=O,ee.texture=me)}function K(){let O=ve[re];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ke(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xe(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function B(O){k.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),k.copy(O))}function ie(O){ne.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ne.copy(O))}function xe(O,me){let te=d.get(me);te===void 0&&(te=new WeakMap,d.set(me,te));let ee=te.get(O);ee===void 0&&(ee=n.getUniformBlockIndex(me,O.name),te.set(O,ee))}function fe(O,me){let ee=d.get(me).get(O);h.get(me)!==ee&&(n.uniformBlockBinding(me,ee,O.__bindingPointIndex),h.set(me,ee))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},re=null,ve={},u={},g=new WeakMap,x=[],m=null,p=!1,b=null,_=null,M=null,A=null,E=null,w=null,C=null,N=new Je(0,0,0),y=0,T=!1,z=null,G=null,L=null,$=null,Z=null,k.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ye,disable:Re,bindFramebuffer:Le,drawBuffers:I,useProgram:Q,setBlending:de,setMaterial:Ie,setFlipSided:F,setCullFace:q,setLineWidth:le,setPolygonOffset:S,setScissorTest:v,activeTexture:V,bindTexture:J,unbindTexture:K,compressedTexImage2D:j,compressedTexImage3D:Ee,texImage2D:Xe,texImage3D:He,updateUBOMapping:xe,uniformBlockBinding:fe,texStorage2D:Te,texStorage3D:Ke,texSubImage2D:we,texSubImage3D:be,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ve,scissor:B,viewport:ie,reset:De}}function Oy(n,e,t,i,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ne,d=new WeakMap,f,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function x(S,v){return g?new OffscreenCanvas(S,v):ko("canvas")}function m(S,v,V,J){let K=1,j=le(S);if((j.width>J||j.height>J)&&(K=J/Math.max(j.width,j.height)),K<1||v===!0)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let Ee=v?Qc:Math.floor,we=Ee(K*j.width),be=Ee(K*j.height);f===void 0&&(f=x(we,be));let Ae=V?x(we,be):f;return Ae.width=we,Ae.height=be,Ae.getContext("2d").drawImage(S,0,0,we,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+we+"x"+be+")."),Ae}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function p(S){let v=le(S);return nd(v.width)&&nd(v.height)}function b(S){return a?!1:S.wrapS!==Nn||S.wrapT!==Nn||S.minFilter!==$t&&S.minFilter!==un}function _(S,v){return S.generateMipmaps&&v&&S.minFilter!==$t&&S.minFilter!==un}function M(S){n.generateMipmap(S)}function A(S,v,V,J,K=!1){if(a===!1)return v;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let j=v;if(v===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),v===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),v===n.RGBA){let Ee=K?Do:mt.getTransfer(J);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=Ee===_t?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function E(S,v,V){return _(S,V)===!0||S.isFramebufferTexture&&S.minFilter!==$t&&S.minFilter!==un?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function w(S){return S===$t||S===Eu||S===ur?n.NEAREST:n.LINEAR}function C(S){let v=S.target;v.removeEventListener("dispose",C),y(v),v.isVideoTexture&&d.delete(v)}function N(S){let v=S.target;v.removeEventListener("dispose",N),z(v)}function y(S){let v=i.get(S);if(v.__webglInit===void 0)return;let V=S.source,J=u.get(V);if(J){let K=J[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&T(S),Object.keys(J).length===0&&u.delete(V)}i.remove(S)}function T(S){let v=i.get(S);n.deleteTexture(v.__webglTexture);let V=S.source,J=u.get(V);delete J[v.__cacheKey],o.memory.textures--}function z(S){let v=i.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let K=0;K<v.__webglFramebuffer[J].length;K++)n.deleteFramebuffer(v.__webglFramebuffer[J][K]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=S.textures;for(let J=0,K=V.length;J<K;J++){let j=i.get(V[J]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(S)}let G=0;function L(){G=0}function $(){let S=G;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),G+=1,S}function Z(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function U(S,v){let V=i.get(S);if(S.isVideoTexture&&F(S),S.isRenderTargetTexture===!1&&S.version>0&&V.__version!==S.version){let J=S.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(V,S,v);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function D(S,v){let V=i.get(S);if(S.version>0&&V.__version!==S.version){ne(V,S,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function H(S,v){let V=i.get(S);if(S.version>0&&V.__version!==S.version){ne(V,S,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function oe(S,v){let V=i.get(S);if(S.version>0&&V.__version!==S.version){Se(V,S,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let re={[jc]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[Zc]:n.MIRRORED_REPEAT},ve={[$t]:n.NEAREST,[Eu]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[cc]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Oe={[Fm]:n.NEVER,[Wm]:n.ALWAYS,[zm]:n.LESS,[cf]:n.LEQUAL,[Bm]:n.EQUAL,[Gm]:n.GEQUAL,[Hm]:n.GREATER,[Vm]:n.NOTEQUAL};function X(S,v,V){if(v.type===Gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===un||v.magFilter===cc||v.magFilter===ur||v.magFilter===Xi||v.minFilter===un||v.minFilter===cc||v.minFilter===ur||v.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),V?(n.texParameteri(S,n.TEXTURE_WRAP_S,re[v.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,re[v.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,re[v.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,ve[v.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,ve[v.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==Nn||v.wrapT!==Nn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,w(v.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,w(v.minFilter)),v.minFilter!==$t&&v.minFilter!==un&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,Oe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$t||v.minFilter!==ur&&v.minFilter!==Xi||v.type===Gn&&e.has("OES_texture_float_linear")===!1||a===!1&&v.type===Sr&&e.has("OES_texture_half_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function k(S,v){let V=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",C));let J=v.source,K=u.get(J);K===void 0&&(K={},u.set(J,K));let j=Z(v);if(j!==S.__cacheKey){K[j]===void 0&&(K[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),K[j].usedTimes++;let Ee=K[S.__cacheKey];Ee!==void 0&&(K[S.__cacheKey].usedTimes--,Ee.usedTimes===0&&T(v)),S.__cacheKey=j,S.__webglTexture=K[j].texture}return V}function ne(S,v,V){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);let K=k(S,v),j=v.source;t.bindTexture(J,S.__webglTexture,n.TEXTURE0+V);let Ee=i.get(j);if(j.version!==Ee.__version||K===!0){t.activeTexture(n.TEXTURE0+V);let we=mt.getPrimaries(mt.workingColorSpace),be=v.colorSpace===mi?null:mt.getPrimaries(v.colorSpace),Ae=v.colorSpace===mi||we===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ve=b(v)&&p(v.image)===!1,Te=m(v.image,Ve,!1,s.maxTextureSize);Te=q(v,Te);let Ke=p(Te)||a,Xe=r.convert(v.format,v.colorSpace),He=r.convert(v.type),B=A(v.internalFormat,Xe,He,v.colorSpace,v.isVideoTexture);X(J,v,Ke);let ie,xe=v.mipmaps,fe=a&&v.isVideoTexture!==!0&&B!==af,De=Ee.__version===void 0||K===!0,O=j.dataReady,me=E(v,Te,Ke);if(v.isDepthTexture)B=n.DEPTH_COMPONENT,a?v.type===Gn?B=n.DEPTH_COMPONENT32F:v.type===gi?B=n.DEPTH_COMPONENT24:v.type===qi?B=n.DEPTH24_STENCIL8:B=n.DEPTH_COMPONENT16:v.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===$i&&B===n.DEPTH_COMPONENT&&v.type!==Bl&&v.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=gi,He=r.convert(v.type)),v.format===Bs&&B===n.DEPTH_COMPONENT&&(B=n.DEPTH_STENCIL,v.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=qi,He=r.convert(v.type))),De&&(fe?t.texStorage2D(n.TEXTURE_2D,1,B,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,B,Te.width,Te.height,0,Xe,He,null));else if(v.isDataTexture)if(xe.length>0&&Ke){fe&&De&&t.texStorage2D(n.TEXTURE_2D,me,B,xe[0].width,xe[0].height);for(let te=0,ee=xe.length;te<ee;te++)ie=xe[te],fe?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ie.width,ie.height,Xe,He,ie.data):t.texImage2D(n.TEXTURE_2D,te,B,ie.width,ie.height,0,Xe,He,ie.data);v.generateMipmaps=!1}else fe?(De&&t.texStorage2D(n.TEXTURE_2D,me,B,Te.width,Te.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te.width,Te.height,Xe,He,Te.data)):t.texImage2D(n.TEXTURE_2D,0,B,Te.width,Te.height,0,Xe,He,Te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){fe&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,B,xe[0].width,xe[0].height,Te.depth);for(let te=0,ee=xe.length;te<ee;te++)ie=xe[te],v.format!==On?Xe!==null?fe?O&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ie.width,ie.height,Te.depth,Xe,ie.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,B,ie.width,ie.height,Te.depth,0,ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ie.width,ie.height,Te.depth,Xe,He,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,B,ie.width,ie.height,Te.depth,0,Xe,He,ie.data)}else{fe&&De&&t.texStorage2D(n.TEXTURE_2D,me,B,xe[0].width,xe[0].height);for(let te=0,ee=xe.length;te<ee;te++)ie=xe[te],v.format!==On?Xe!==null?fe?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ie.width,ie.height,Xe,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,te,B,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ie.width,ie.height,Xe,He,ie.data):t.texImage2D(n.TEXTURE_2D,te,B,ie.width,ie.height,0,Xe,He,ie.data)}else if(v.isDataArrayTexture)fe?(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,B,Te.width,Te.height,Te.depth),O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Xe,He,Te.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,B,Te.width,Te.height,Te.depth,0,Xe,He,Te.data);else if(v.isData3DTexture)fe?(De&&t.texStorage3D(n.TEXTURE_3D,me,B,Te.width,Te.height,Te.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Xe,He,Te.data)):t.texImage3D(n.TEXTURE_3D,0,B,Te.width,Te.height,Te.depth,0,Xe,He,Te.data);else if(v.isFramebufferTexture){if(De)if(fe)t.texStorage2D(n.TEXTURE_2D,me,B,Te.width,Te.height);else{let te=Te.width,ee=Te.height;for(let Me=0;Me<me;Me++)t.texImage2D(n.TEXTURE_2D,Me,B,te,ee,0,Xe,He,null),te>>=1,ee>>=1}}else if(xe.length>0&&Ke){if(fe&&De){let te=le(xe[0]);t.texStorage2D(n.TEXTURE_2D,me,B,te.width,te.height)}for(let te=0,ee=xe.length;te<ee;te++)ie=xe[te],fe?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Xe,He,ie):t.texImage2D(n.TEXTURE_2D,te,B,Xe,He,ie);v.generateMipmaps=!1}else if(fe){if(De){let te=le(Te);t.texStorage2D(n.TEXTURE_2D,me,B,te.width,te.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Xe,He,Te)}else t.texImage2D(n.TEXTURE_2D,0,B,Xe,He,Te);_(v,Ke)&&M(J),Ee.__version=j.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Se(S,v,V){if(v.image.length!==6)return;let J=k(S,v),K=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+V);let j=i.get(K);if(K.version!==j.__version||J===!0){t.activeTexture(n.TEXTURE0+V);let Ee=mt.getPrimaries(mt.workingColorSpace),we=v.colorSpace===mi?null:mt.getPrimaries(v.colorSpace),be=v.colorSpace===mi||Ee===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ae=v.isCompressedTexture||v.image[0].isCompressedTexture,Ve=v.image[0]&&v.image[0].isDataTexture,Te=[];for(let te=0;te<6;te++)!Ae&&!Ve?Te[te]=m(v.image[te],!1,!0,s.maxCubemapSize):Te[te]=Ve?v.image[te].image:v.image[te],Te[te]=q(v,Te[te]);let Ke=Te[0],Xe=p(Ke)||a,He=r.convert(v.format,v.colorSpace),B=r.convert(v.type),ie=A(v.internalFormat,He,B,v.colorSpace),xe=a&&v.isVideoTexture!==!0,fe=j.__version===void 0||J===!0,De=K.dataReady,O=E(v,Ke,Xe);X(n.TEXTURE_CUBE_MAP,v,Xe);let me;if(Ae){xe&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,O,ie,Ke.width,Ke.height);for(let te=0;te<6;te++){me=Te[te].mipmaps;for(let ee=0;ee<me.length;ee++){let Me=me[ee];v.format!==On?He!==null?xe?De&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee,0,0,Me.width,Me.height,He,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee,ie,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee,0,0,Me.width,Me.height,He,B,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee,ie,Me.width,Me.height,0,He,B,Me.data)}}}else{if(me=v.mipmaps,xe&&fe){me.length>0&&O++;let te=le(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,O,ie,te.width,te.height)}for(let te=0;te<6;te++)if(Ve){xe?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Te[te].width,Te[te].height,He,B,Te[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ie,Te[te].width,Te[te].height,0,He,B,Te[te].data);for(let ee=0;ee<me.length;ee++){let Ze=me[ee].image[te].image;xe?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee+1,0,0,Ze.width,Ze.height,He,B,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee+1,ie,Ze.width,Ze.height,0,He,B,Ze.data)}}else{xe?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,He,B,Te[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ie,He,B,Te[te]);for(let ee=0;ee<me.length;ee++){let Me=me[ee];xe?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee+1,0,0,He,B,Me.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee+1,ie,He,B,Me.image[te])}}}_(v,Xe)&&M(n.TEXTURE_CUBE_MAP),j.__version=K.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function _e(S,v,V,J,K,j){let Ee=r.convert(V.format,V.colorSpace),we=r.convert(V.type),be=A(V.internalFormat,Ee,we,V.colorSpace);if(!i.get(v).__hasExternalTextures){let Ve=Math.max(1,v.width>>j),Te=Math.max(1,v.height>>j);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,j,be,Ve,Te,v.depth,0,Ee,we,null):t.texImage2D(K,j,be,Ve,Te,0,Ee,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),Ie(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,K,i.get(V).__webglTexture,0,de(v)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,K,i.get(V).__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(S,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,S),v.depthBuffer&&!v.stencilBuffer){let J=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||Ie(v)){let K=v.depthTexture;K&&K.isDepthTexture&&(K.type===Gn?J=n.DEPTH_COMPONENT32F:K.type===gi&&(J=n.DEPTH_COMPONENT24));let j=de(v);Ie(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,J,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,j,J,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(v.depthBuffer&&v.stencilBuffer){let J=de(v);V&&Ie(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,v.width,v.height):Ie(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let J=v.textures;for(let K=0;K<J.length;K++){let j=J[K],Ee=r.convert(j.format,j.colorSpace),we=r.convert(j.type),be=A(j.internalFormat,Ee,we,j.colorSpace),Ae=de(v);V&&Ie(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,be,v.width,v.height):Ie(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,be,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,be,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),U(v.depthTexture,0);let J=i.get(v.depthTexture).__webglTexture,K=de(v);if(v.depthTexture.format===$i)Ie(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(v.depthTexture.format===Bs)Ie(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Le(S){let v=i.get(S),V=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Re(v.__webglFramebuffer,S)}else if(V){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]=n.createRenderbuffer(),ye(v.__webglDepthbuffer[J],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),ye(v.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function I(S,v,V){let J=i.get(S);v!==void 0&&_e(J.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Le(S)}function Q(S){let v=S.texture,V=i.get(S),J=i.get(v);S.addEventListener("dispose",N);let K=S.textures,j=S.isWebGLCubeRenderTarget===!0,Ee=K.length>1,we=p(S)||a;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let be=0;be<6;be++)if(a&&v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[be]=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)V.__webglFramebuffer[be][Ae]=n.createFramebuffer()}else V.__webglFramebuffer[be]=n.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let be=0;be<v.mipmaps.length;be++)V.__webglFramebuffer[be]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ee)if(s.drawBuffers)for(let be=0,Ae=K.length;be<Ae;be++){let Ve=i.get(K[be]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&Ie(S)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let be=0;be<K.length;be++){let Ae=K[be];V.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[be]);let Ve=r.convert(Ae.format,Ae.colorSpace),Te=r.convert(Ae.type),Ke=A(Ae.internalFormat,Ve,Te,Ae.colorSpace,S.isXRRenderTarget===!0),Xe=de(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Ke,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,V.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(V.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),X(n.TEXTURE_CUBE_MAP,v,we);for(let be=0;be<6;be++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)_e(V.__webglFramebuffer[be][Ae],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else _e(V.__webglFramebuffer[be],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);_(v,we)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let be=0,Ae=K.length;be<Ae;be++){let Ve=K[be],Te=i.get(Ve);t.bindTexture(n.TEXTURE_2D,Te.__webglTexture),X(n.TEXTURE_2D,Ve,we),_e(V.__webglFramebuffer,S,Ve,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),_(Ve,we)&&M(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?be=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(be,J.__webglTexture),X(be,v,we),a&&v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)_e(V.__webglFramebuffer[Ae],S,v,n.COLOR_ATTACHMENT0,be,Ae);else _e(V.__webglFramebuffer,S,v,n.COLOR_ATTACHMENT0,be,0);_(v,we)&&M(be),t.unbindTexture()}S.depthBuffer&&Le(S)}function ae(S){let v=p(S)||a,V=S.textures;for(let J=0,K=V.length;J<K;J++){let j=V[J];if(_(j,v)){let Ee=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,we=i.get(j).__webglTexture;t.bindTexture(Ee,we),M(Ee),t.unbindTexture()}}}function ce(S){if(a&&S.samples>0&&Ie(S)===!1){let v=S.textures,V=S.width,J=S.height,K=n.COLOR_BUFFER_BIT,j=[],Ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(S),be=v.length>1;if(be)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){j.push(n.COLOR_ATTACHMENT0+Ae),S.depthBuffer&&j.push(Ee);let Ve=we.__ignoreDepthValues!==void 0?we.__ignoreDepthValues:!1;if(Ve===!1&&(S.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),be&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]),Ve===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ee]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ee])),be){let Te=i.get(v[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,K,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);let Ve=i.get(v[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}}function de(S){return Math.min(s.maxSamples,S.samples)}function Ie(S){let v=i.get(S);return a&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function F(S){let v=o.render.frame;d.get(S)!==v&&(d.set(S,v),S.update())}function q(S,v){let V=S.colorSpace,J=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Jc||V!==Si&&V!==mi&&(mt.getTransfer(V)===_t?a===!1?e.has("EXT_sRGB")===!0&&J===On?(S.format=Jc,S.minFilter=un,S.generateMipmaps=!1):v=Fo.sRGBToLinear(v):(J!==On||K!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function le(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=D,this.setTexture3D=H,this.setTextureCube=oe,this.rebindTextures=I,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ie}function ky(n,e,t){let i=t.isWebGL2;function s(r,o=mi){let a,c=mt.getTransfer(o);if(r===yi)return n.UNSIGNED_BYTE;if(r===ef)return n.UNSIGNED_SHORT_4_4_4_4;if(r===tf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Cm)return n.BYTE;if(r===Rm)return n.SHORT;if(r===Bl)return n.UNSIGNED_SHORT;if(r===Qd)return n.INT;if(r===gi)return n.UNSIGNED_INT;if(r===Gn)return n.FLOAT;if(r===Sr)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Pm)return n.ALPHA;if(r===On)return n.RGBA;if(r===Lm)return n.LUMINANCE;if(r===Im)return n.LUMINANCE_ALPHA;if(r===$i)return n.DEPTH_COMPONENT;if(r===Bs)return n.DEPTH_STENCIL;if(r===Jc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===nf)return n.RED;if(r===sf)return n.RED_INTEGER;if(r===Dm)return n.RG;if(r===rf)return n.RG_INTEGER;if(r===of)return n.RGBA_INTEGER;if(r===lc||r===hc||r===uc||r===dc)if(c===_t)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===lc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===lc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Tu||r===wu||r===Au||r===Cu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Tu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===wu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Au)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Cu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===af)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ru||r===Pu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ru)return c===_t?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Pu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Lu||r===Iu||r===Du||r===Uu||r===Nu||r===Ou||r===ku||r===Fu||r===zu||r===Bu||r===Hu||r===Vu||r===Gu||r===Wu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Lu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Iu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Du)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Uu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ou)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ku)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wu)return c===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fc||r===Xu||r===qu)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===fc)return c===_t?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Um||r===$u||r===Yu||r===ju)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===fc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===$u)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ju)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var dl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fy={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new fn({extensions:{fragDepth:!0},vertexShader:zy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new rt(new Cn(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},pl=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,x=new fl,m=t.getContextAttributes(),p=null,b=null,_=[],M=[],A=new Ne,E=null,w=new cn;w.layers.enable(1),w.viewport=new Vt;let C=new cn;C.layers.enable(2),C.viewport=new Vt;let N=[w,C],y=new dl;y.layers.enable(1),y.layers.enable(2);let T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let k=_[X];return k===void 0&&(k=new yr,_[X]=k),k.getTargetRaySpace()},this.getControllerGrip=function(X){let k=_[X];return k===void 0&&(k=new yr,_[X]=k),k.getGripSpace()},this.getHand=function(X){let k=_[X];return k===void 0&&(k=new yr,_[X]=k),k.getHandSpace()};function G(X){let k=M.indexOf(X.inputSource);if(k===-1)return;let ne=_[k];ne!==void 0&&(ne.update(X.inputSource,X.frame,l||o),ne.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",$);for(let X=0;X<_.length;X++){let k=M[X];k!==null&&(M[X]=null,_[X].disconnect(k))}T=null,z=null,x.reset(),e.setRenderTarget(p),u=null,f=null,d=null,s=null,b=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",L),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let k={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new ti(u.framebufferWidth,u.framebufferHeight,{format:On,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let k=null,ne=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=m.stencil?Bs:$i,ne=m.stencil?qi:gi);let _e={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ti(f.textureWidth,f.textureHeight,{format:On,type:yi,depthTexture:new jo(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let ye=e.properties.get(b);ye.__ignoreDepthValues=f.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function $(X){for(let k=0;k<X.removed.length;k++){let ne=X.removed[k],Se=M.indexOf(ne);Se>=0&&(M[Se]=null,_[Se].disconnect(ne))}for(let k=0;k<X.added.length;k++){let ne=X.added[k],Se=M.indexOf(ne);if(Se===-1){for(let ye=0;ye<_.length;ye++)if(ye>=M.length){M.push(ne),Se=ye;break}else if(M[ye]===null){M[ye]=ne,Se=ye;break}if(Se===-1)break}let _e=_[Se];_e&&_e.connect(ne)}}let Z=new W,U=new W;function D(X,k,ne){Z.setFromMatrixPosition(k.matrixWorld),U.setFromMatrixPosition(ne.matrixWorld);let Se=Z.distanceTo(U),_e=k.projectionMatrix.elements,ye=ne.projectionMatrix.elements,Re=_e[14]/(_e[10]-1),Le=_e[14]/(_e[10]+1),I=(_e[9]+1)/_e[5],Q=(_e[9]-1)/_e[5],ae=(_e[8]-1)/_e[0],ce=(ye[8]+1)/ye[0],de=Re*ae,Ie=Re*ce,F=Se/(-ae+ce),q=F*-ae;k.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(q),X.translateZ(F),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let le=Re+F,S=Le+F,v=de-q,V=Ie+(Se-q),J=I*Le/S*le,K=Q*Le/S*le;X.projectionMatrix.makePerspective(v,V,J,K,le,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function H(X,k){k===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(k.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;x.texture!==null&&(X.near=x.depthNear,X.far=x.depthFar),y.near=C.near=w.near=X.near,y.far=C.far=w.far=X.far,(T!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,z=y.far,w.near=T,w.far=z,C.near=T,C.far=z,w.updateProjectionMatrix(),C.updateProjectionMatrix(),X.updateProjectionMatrix());let k=X.parent,ne=y.cameras;H(y,k);for(let Se=0;Se<ne.length;Se++)H(ne[Se],k);ne.length===2?D(y,w,C):y.projectionMatrix.copy(w.projectionMatrix),oe(X,y,k)};function oe(X,k,ne){ne===null?X.matrix.copy(k.matrixWorld):(X.matrix.copy(ne.matrixWorld),X.matrix.invert(),X.matrix.multiply(k.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(k.projectionMatrix),X.projectionMatrixInverse.copy(k.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Kc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null};let re=null;function ve(X,k){if(h=k.getViewerPose(l||o),g=k,h!==null){let ne=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let Se=!1;ne.length!==y.cameras.length&&(y.cameras.length=0,Se=!0);for(let ye=0;ye<ne.length;ye++){let Re=ne[ye],Le=null;if(u!==null)Le=u.getViewport(Re);else{let Q=d.getViewSubImage(f,Re);Le=Q.viewport,ye===0&&(e.setRenderTargetTextures(b,Q.colorTexture,f.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(b))}let I=N[ye];I===void 0&&(I=new cn,I.layers.enable(ye),I.viewport=new Vt,N[ye]=I),I.matrix.fromArray(Re.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(Re.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(Le.x,Le.y,Le.width,Le.height),ye===0&&(y.matrix.copy(I.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Se===!0&&y.cameras.push(I)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let ye=d.getDepthInformation(ne[0]);ye&&ye.isValid&&ye.texture&&x.init(e,ye,s.renderState)}}for(let ne=0;ne<_.length;ne++){let Se=M[ne],_e=_[ne];Se!==null&&_e!==void 0&&_e.update(Se,k,l||o)}x.render(e,y),re&&re(X,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}let Oe=new df;Oe.setAnimationLoop(ve),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}},Hi=new bn,Hy=new ht;function Vy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,uf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,M=b.envMapRotation;if(_&&(m.envMap.value=_,Hi.copy(M),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Hi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let A=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*A,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(b,_){let M=_.program;i.uniformBlockBinding(b,M)}function l(b,_){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(b,A);let E=e.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let _=d();b.__bindingPointIndex=_;let M=n.createBuffer(),A=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],M=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,w=M.length;E<w;E++){let C=Array.isArray(M[E])?M[E]:[M[E]];for(let N=0,y=C.length;N<y;N++){let T=C[N];if(u(T,E,N,A)===!0){let z=T.__offset,G=Array.isArray(T.value)?T.value:[T.value],L=0;for(let $=0;$<G.length;$++){let Z=G[$],U=x(Z);typeof Z=="number"||typeof Z=="boolean"?(T.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,z+L,T.__data)):Z.isMatrix3?(T.__data[0]=Z.elements[0],T.__data[1]=Z.elements[1],T.__data[2]=Z.elements[2],T.__data[3]=0,T.__data[4]=Z.elements[3],T.__data[5]=Z.elements[4],T.__data[6]=Z.elements[5],T.__data[7]=0,T.__data[8]=Z.elements[6],T.__data[9]=Z.elements[7],T.__data[10]=Z.elements[8],T.__data[11]=0):(Z.toArray(T.__data,L),L+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,_,M,A){let E=b.value,w=_+"_"+M;if(A[w]===void 0)return typeof E=="number"||typeof E=="boolean"?A[w]=E:A[w]=E.clone(),!0;{let C=A[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(b){let _=b.uniforms,M=0,A=16;for(let w=0,C=_.length;w<C;w++){let N=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,T=N.length;y<T;y++){let z=N[y],G=Array.isArray(z.value)?z.value:[z.value];for(let L=0,$=G.length;L<$;L++){let Z=G[L],U=x(Z),D=M%A;D!==0&&A-D<U.boundary&&(M+=A-D),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=U.storage}}}let E=M%A;return E>0&&(M+=A-E),b.__size=M,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Tr=class{constructor(e={}){let{canvas:t=qm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let u=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this._useLegacyLights=!1,this.toneMapping=_i,this.toneMappingExposure=1;let _=this,M=!1,A=0,E=0,w=null,C=-1,N=null,y=new Vt,T=new Vt,z=null,G=new Je(0),L=0,$=t.width,Z=t.height,U=1,D=null,H=null,oe=new Vt(0,0,$,Z),re=new Vt(0,0,$,Z),ve=!1,Oe=new Er,X=!1,k=!1,ne=null,Se=new ht,_e=new Ne,ye=new W,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Le(){return w===null?U:1}let I=i;function Q(P,se){for(let ue=0;ue<P.length;ue++){let pe=P[ue],he=t.getContext(pe,se);if(he!==null)return he}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r162"),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",me,!1),I===null){let se=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&se.shift(),I=Q(se,P),I===null)throw Q(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ae,ce,de,Ie,F,q,le,S,v,V,J,K,j,Ee,we,be,Ae,Ve,Te,Ke,Xe,He,B,ie;function xe(){ae=new r_(I),ce=new Qx(I,ae,e),ae.init(ce),He=new ky(I,ae,ce),de=new Ny(I,ae,ce),Ie=new c_(I),F=new Sy,q=new Oy(I,ae,de,F,ce,He,Ie),le=new t_(_),S=new s_(_),v=new p0(I,ce),B=new Jx(I,ae,v,ce),V=new o_(I,v,Ie,B),J=new d_(I,V,v,Ie),Te=new u_(I,ce,q),be=new e_(F),K=new My(_,le,S,ae,ce,B,be),j=new Vy(_,F),Ee=new Ty,we=new Ly(ae,ce),Ve=new Zx(_,le,S,de,J,f,c),Ae=new Uy(_,J,ce),ie=new Gy(I,Ie,ce,de),Ke=new Kx(I,ae,Ie,ce),Xe=new a_(I,ae,Ie,ce),Ie.programs=K.programs,_.capabilities=ce,_.extensions=ae,_.properties=F,_.renderLists=Ee,_.shadowMap=Ae,_.state=de,_.info=Ie}xe();let fe=new pl(_,I);this.xr=fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize($,Z,!1))},this.getSize=function(P){return P.set($,Z)},this.setSize=function(P,se,ue=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=P,Z=se,t.width=Math.floor(P*U),t.height=Math.floor(se*U),ue===!0&&(t.style.width=P+"px",t.style.height=se+"px"),this.setViewport(0,0,P,se)},this.getDrawingBufferSize=function(P){return P.set($*U,Z*U).floor()},this.setDrawingBufferSize=function(P,se,ue){$=P,Z=se,U=ue,t.width=Math.floor(P*ue),t.height=Math.floor(se*ue),this.setViewport(0,0,P,se)},this.getCurrentViewport=function(P){return P.copy(y)},this.getViewport=function(P){return P.copy(oe)},this.setViewport=function(P,se,ue,pe){P.isVector4?oe.set(P.x,P.y,P.z,P.w):oe.set(P,se,ue,pe),de.viewport(y.copy(oe).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,se,ue,pe){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,se,ue,pe),de.scissor(T.copy(re).multiplyScalar(U).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(P){de.setScissorTest(ve=P)},this.setOpaqueSort=function(P){D=P},this.setTransparentSort=function(P){H=P},this.getClearColor=function(P){return P.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(P=!0,se=!0,ue=!0){let pe=0;if(P){let he=!1;if(w!==null){let Be=w.texture.format;he=Be===of||Be===rf||Be===sf}if(he){let Be=w.texture.type,R=Be===yi||Be===gi||Be===Bl||Be===qi||Be===ef||Be===tf,Y=Ve.getClearColor(),ge=Ve.getClearAlpha(),Ue=Y.r,Fe=Y.g,Ge=Y.b;R?(u[0]=Ue,u[1]=Fe,u[2]=Ge,u[3]=ge,I.clearBufferuiv(I.COLOR,0,u)):(g[0]=Ue,g[1]=Fe,g[2]=Ge,g[3]=ge,I.clearBufferiv(I.COLOR,0,g))}else pe|=I.COLOR_BUFFER_BIT}se&&(pe|=I.DEPTH_BUFFER_BIT),ue&&(pe|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ee.dispose(),we.dispose(),F.dispose(),le.dispose(),S.dispose(),J.dispose(),B.dispose(),ie.dispose(),K.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Tt),fe.removeEventListener("sessionend",dt),ne&&(ne.dispose(),ne=null),qt.stop()};function De(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Ie.autoReset,se=Ae.enabled,ue=Ae.autoUpdate,pe=Ae.needsUpdate,he=Ae.type;xe(),Ie.autoReset=P,Ae.enabled=se,Ae.autoUpdate=ue,Ae.needsUpdate=pe,Ae.type=he}function me(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function te(P){let se=P.target;se.removeEventListener("dispose",te),ee(se)}function ee(P){Me(P),F.remove(P)}function Me(P){let se=F.get(P).programs;se!==void 0&&(se.forEach(function(ue){K.releaseProgram(ue)}),P.isShaderMaterial&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,se,ue,pe,he,Be){se===null&&(se=Re);let R=he.isMesh&&he.matrixWorld.determinant()<0,Y=tc(P,se,ue,pe,he);de.setMaterial(pe,R);let ge=ue.index,Ue=1;if(pe.wireframe===!0){if(ge=V.getWireframeAttribute(ue),ge===void 0)return;Ue=2}let Fe=ue.drawRange,Ge=ue.attributes.position,ft=Fe.start*Ue,Rt=(Fe.start+Fe.count)*Ue;Be!==null&&(ft=Math.max(ft,Be.start*Ue),Rt=Math.min(Rt,(Be.start+Be.count)*Ue)),ge!==null?(ft=Math.max(ft,0),Rt=Math.min(Rt,ge.count)):Ge!=null&&(ft=Math.max(ft,0),Rt=Math.min(Rt,Ge.count));let Pt=Rt-ft;if(Pt<0||Pt===1/0)return;B.setup(he,pe,Y,ue,ge);let Zt,$e=Ke;if(ge!==null&&(Zt=v.get(ge),$e=Xe,$e.setIndex(Zt)),he.isMesh)pe.wireframe===!0?(de.setLineWidth(pe.wireframeLinewidth*Le()),$e.setMode(I.LINES)):$e.setMode(I.TRIANGLES);else if(he.isLine){let qe=pe.linewidth;qe===void 0&&(qe=1),de.setLineWidth(qe*Le()),he.isLineSegments?$e.setMode(I.LINES):he.isLineLoop?$e.setMode(I.LINE_LOOP):$e.setMode(I.LINE_STRIP)}else he.isPoints?$e.setMode(I.POINTS):he.isSprite&&$e.setMode(I.TRIANGLES);if(he.isBatchedMesh)$e.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else if(he.isInstancedMesh)$e.renderInstances(ft,Pt,he.count);else if(ue.isInstancedBufferGeometry){let qe=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ln=Math.min(ue.instanceCount,qe);$e.renderInstances(ft,Pt,Ln)}else $e.render(ft,Pt)};function Ze(P,se,ue){P.transparent===!0&&P.side===vn&&P.forceSinglePass===!1?(P.side=Wt,P.needsUpdate=!0,Di(P,se,ue),P.side=vi,P.needsUpdate=!0,Di(P,se,ue),P.side=vn):Di(P,se,ue)}this.compile=function(P,se,ue=null){ue===null&&(ue=P),m=we.get(ue),m.init(),b.push(m),ue.traverseVisible(function(he){he.isLight&&he.layers.test(se.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))}),P!==ue&&P.traverseVisible(function(he){he.isLight&&he.layers.test(se.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))}),m.setupLights(_._useLegacyLights);let pe=new Set;return P.traverse(function(he){let Be=he.material;if(Be)if(Array.isArray(Be))for(let R=0;R<Be.length;R++){let Y=Be[R];Ze(Y,ue,he),pe.add(Y)}else Ze(Be,ue,he),pe.add(Be)}),b.pop(),m=null,pe},this.compileAsync=function(P,se,ue=null){let pe=this.compile(P,se,ue);return new Promise(he=>{function Be(){if(pe.forEach(function(R){F.get(R).currentProgram.isReady()&&pe.delete(R)}),pe.size===0){he(P);return}setTimeout(Be,10)}ae.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let et=null;function ct(P){et&&et(P)}function Tt(){qt.stop()}function dt(){qt.start()}let qt=new df;qt.setAnimationLoop(ct),typeof self!="undefined"&&qt.setContext(self),this.setAnimationLoop=function(P){et=P,fe.setAnimationLoop(P),P===null?qt.stop():qt.start()},fe.addEventListener("sessionstart",Tt),fe.addEventListener("sessionend",dt),this.render=function(P,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(se),se=fe.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,se,w),m=we.get(P,b.length),m.init(),b.push(m),Se.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Oe.setFromProjectionMatrix(Se),k=this.localClippingEnabled,X=be.init(this.clippingPlanes,k),x=Ee.get(P,p.length),x.init(),p.push(x),Sn(P,se,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(D,H),this.info.render.frame++,X===!0&&be.beginShadows();let ue=m.state.shadowsArray;if(Ae.render(ue,P,se),X===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1)&&Ve.render(x,P),m.setupLights(_._useLegacyLights),se.isArrayCamera){let pe=se.cameras;for(let he=0,Be=pe.length;he<Be;he++){let R=pe[he];cr(x,P,R,R.viewport)}}else cr(x,P,se);w!==null&&(q.updateMultisampleRenderTarget(w),q.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(_,P,se),B.resetDefaultState(),C=-1,N=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Sn(P,se,ue,pe){if(P.visible===!1)return;if(P.layers.test(se.layers)){if(P.isGroup)ue=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(se);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Oe.intersectsSprite(P)){pe&&ye.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Se);let R=J.update(P),Y=P.material;Y.visible&&x.push(P,R,Y,ue,ye.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Oe.intersectsObject(P))){let R=J.update(P),Y=P.material;if(pe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ye.copy(P.boundingSphere.center)):(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)),ye.applyMatrix4(P.matrixWorld).applyMatrix4(Se)),Array.isArray(Y)){let ge=R.groups;for(let Ue=0,Fe=ge.length;Ue<Fe;Ue++){let Ge=ge[Ue],ft=Y[Ge.materialIndex];ft&&ft.visible&&x.push(P,R,ft,ue,ye.z,Ge)}}else Y.visible&&x.push(P,R,Y,ue,ye.z,null)}}let Be=P.children;for(let R=0,Y=Be.length;R<Y;R++)Sn(Be[R],se,ue,pe)}function cr(P,se,ue,pe){let he=P.opaque,Be=P.transmissive,R=P.transparent;m.setupLightsView(ue),X===!0&&be.setGlobalState(_.clippingPlanes,ue),Be.length>0&&ec(he,Be,se,ue),pe&&de.viewport(y.copy(pe)),he.length>0&&ci(he,se,ue),Be.length>0&&ci(Be,se,ue),R.length>0&&ci(R,se,ue),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ec(P,se,ue,pe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;let Be=ce.isWebGL2;ne===null&&(ne=new ti(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")?Sr:yi,minFilter:Xi,samples:Be?4:0})),_.getDrawingBufferSize(_e),Be?ne.setSize(_e.x,_e.y):ne.setSize(Qc(_e.x),Qc(_e.y));let R=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(G),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear();let Y=_.toneMapping;_.toneMapping=_i,ci(P,ue,pe),q.updateMultisampleRenderTarget(ne),q.updateRenderTargetMipmap(ne);let ge=!1;for(let Ue=0,Fe=se.length;Ue<Fe;Ue++){let Ge=se[Ue],ft=Ge.object,Rt=Ge.geometry,Pt=Ge.material,Zt=Ge.group;if(Pt.side===vn&&ft.layers.test(pe.layers)){let $e=Pt.side;Pt.side=Wt,Pt.needsUpdate=!0,En(ft,ue,pe,Rt,Pt,Zt),Pt.side=$e,Pt.needsUpdate=!0,ge=!0}}ge===!0&&(q.updateMultisampleRenderTarget(ne),q.updateRenderTargetMipmap(ne)),_.setRenderTarget(R),_.setClearColor(G,L),_.toneMapping=Y}function ci(P,se,ue){let pe=se.isScene===!0?se.overrideMaterial:null;for(let he=0,Be=P.length;he<Be;he++){let R=P[he],Y=R.object,ge=R.geometry,Ue=pe===null?R.material:pe,Fe=R.group;Y.layers.test(ue.layers)&&En(Y,se,ue,ge,Ue,Fe)}}function En(P,se,ue,pe,he,Be){P.onBeforeRender(_,se,ue,pe,he,Be),P.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),he.onBeforeRender(_,se,ue,pe,P,Be),he.transparent===!0&&he.side===vn&&he.forceSinglePass===!1?(he.side=Wt,he.needsUpdate=!0,_.renderBufferDirect(ue,se,pe,he,P,Be),he.side=vi,he.needsUpdate=!0,_.renderBufferDirect(ue,se,pe,he,P,Be),he.side=vn):_.renderBufferDirect(ue,se,pe,he,P,Be),P.onAfterRender(_,se,ue,pe,he,Be)}function Di(P,se,ue){se.isScene!==!0&&(se=Re);let pe=F.get(P),he=m.state.lights,Be=m.state.shadowsArray,R=he.state.version,Y=K.getParameters(P,he.state,Be,se,ue),ge=K.getProgramCacheKey(Y),Ue=pe.programs;pe.environment=P.isMeshStandardMaterial?se.environment:null,pe.fog=se.fog,pe.envMap=(P.isMeshStandardMaterial?S:le).get(P.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&P.envMap===null?se.environmentRotation:P.envMapRotation,Ue===void 0&&(P.addEventListener("dispose",te),Ue=new Map,pe.programs=Ue);let Fe=Ue.get(ge);if(Fe!==void 0){if(pe.currentProgram===Fe&&pe.lightsStateVersion===R)return Jr(P,Y),Fe}else Y.uniforms=K.getUniforms(P),P.onBuild(ue,Y,_),P.onBeforeCompile(Y,_),Fe=K.acquireProgram(Y,ge),Ue.set(ge,Fe),pe.uniforms=Y.uniforms;let Ge=pe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ge.clippingPlanes=be.uniform),Jr(P,Y),pe.needsLights=ic(P),pe.lightsStateVersion=R,pe.needsLights&&(Ge.ambientLightColor.value=he.state.ambient,Ge.lightProbe.value=he.state.probe,Ge.directionalLights.value=he.state.directional,Ge.directionalLightShadows.value=he.state.directionalShadow,Ge.spotLights.value=he.state.spot,Ge.spotLightShadows.value=he.state.spotShadow,Ge.rectAreaLights.value=he.state.rectArea,Ge.ltc_1.value=he.state.rectAreaLTC1,Ge.ltc_2.value=he.state.rectAreaLTC2,Ge.pointLights.value=he.state.point,Ge.pointLightShadows.value=he.state.pointShadow,Ge.hemisphereLights.value=he.state.hemi,Ge.directionalShadowMap.value=he.state.directionalShadowMap,Ge.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ge.spotShadowMap.value=he.state.spotShadowMap,Ge.spotLightMatrix.value=he.state.spotLightMatrix,Ge.spotLightMap.value=he.state.spotLightMap,Ge.pointShadowMap.value=he.state.pointShadowMap,Ge.pointShadowMatrix.value=he.state.pointShadowMatrix),pe.currentProgram=Fe,pe.uniformsList=null,Fe}function ds(P){if(P.uniformsList===null){let se=P.currentProgram.getUniforms();P.uniformsList=Os.seqWithValue(se.seq,P.uniforms)}return P.uniformsList}function Jr(P,se){let ue=F.get(P);ue.outputColorSpace=se.outputColorSpace,ue.batching=se.batching,ue.instancing=se.instancing,ue.instancingColor=se.instancingColor,ue.instancingMorph=se.instancingMorph,ue.skinning=se.skinning,ue.morphTargets=se.morphTargets,ue.morphNormals=se.morphNormals,ue.morphColors=se.morphColors,ue.morphTargetsCount=se.morphTargetsCount,ue.numClippingPlanes=se.numClippingPlanes,ue.numIntersection=se.numClipIntersection,ue.vertexAlphas=se.vertexAlphas,ue.vertexTangents=se.vertexTangents,ue.toneMapping=se.toneMapping}function tc(P,se,ue,pe,he){se.isScene!==!0&&(se=Re),q.resetTextureUnits();let Be=se.fog,R=pe.isMeshStandardMaterial?se.environment:null,Y=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Si,ge=(pe.isMeshStandardMaterial?S:le).get(pe.envMap||R),Ue=pe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Fe=!!ue.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),Ge=!!ue.morphAttributes.position,ft=!!ue.morphAttributes.normal,Rt=!!ue.morphAttributes.color,Pt=_i;pe.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Pt=_.toneMapping);let Zt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,$e=Zt!==void 0?Zt.length:0,qe=F.get(pe),Ln=m.state.lights;if(X===!0&&(k===!0||P!==N)){let Tn=P===N&&pe.id===C;be.setState(pe,P,Tn)}let pt=!1;pe.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Ln.state.version||qe.outputColorSpace!==Y||he.isBatchedMesh&&qe.batching===!1||!he.isBatchedMesh&&qe.batching===!0||he.isInstancedMesh&&qe.instancing===!1||!he.isInstancedMesh&&qe.instancing===!0||he.isSkinnedMesh&&qe.skinning===!1||!he.isSkinnedMesh&&qe.skinning===!0||he.isInstancedMesh&&qe.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&qe.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&qe.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&qe.instancingMorph===!1&&he.morphTexture!==null||qe.envMap!==ge||pe.fog===!0&&qe.fog!==Be||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==be.numPlanes||qe.numIntersection!==be.numIntersection)||qe.vertexAlphas!==Ue||qe.vertexTangents!==Fe||qe.morphTargets!==Ge||qe.morphNormals!==ft||qe.morphColors!==Rt||qe.toneMapping!==Pt||ce.isWebGL2===!0&&qe.morphTargetsCount!==$e)&&(pt=!0):(pt=!0,qe.__version=pe.version);let Ui=qe.currentProgram;pt===!0&&(Ui=Di(pe,se,he));let fu=!1,lr=!1,sc=!1,Jt=Ui.getUniforms(),Ni=qe.uniforms;if(de.useProgram(Ui.program)&&(fu=!0,lr=!0,sc=!0),pe.id!==C&&(C=pe.id,lr=!0),fu||N!==P){Jt.setValue(I,"projectionMatrix",P.projectionMatrix),Jt.setValue(I,"viewMatrix",P.matrixWorldInverse);let Tn=Jt.map.cameraPosition;Tn!==void 0&&Tn.setValue(I,ye.setFromMatrixPosition(P.matrixWorld)),ce.logarithmicDepthBuffer&&Jt.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&Jt.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),N!==P&&(N=P,lr=!0,sc=!0)}if(he.isSkinnedMesh){Jt.setOptional(I,he,"bindMatrix"),Jt.setOptional(I,he,"bindMatrixInverse");let Tn=he.skeleton;Tn&&(ce.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),Jt.setValue(I,"boneTexture",Tn.boneTexture,q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}he.isBatchedMesh&&(Jt.setOptional(I,he,"batchingTexture"),Jt.setValue(I,"batchingTexture",he._matricesTexture,q));let rc=ue.morphAttributes;if((rc.position!==void 0||rc.normal!==void 0||rc.color!==void 0&&ce.isWebGL2===!0)&&Te.update(he,ue,Ui),(lr||qe.receiveShadow!==he.receiveShadow)&&(qe.receiveShadow=he.receiveShadow,Jt.setValue(I,"receiveShadow",he.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(Ni.envMap.value=ge,Ni.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),lr&&(Jt.setValue(I,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&nc(Ni,sc),Be&&pe.fog===!0&&j.refreshFogUniforms(Ni,Be),j.refreshMaterialUniforms(Ni,pe,U,Z,ne),Os.upload(I,ds(qe),Ni,q)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Os.upload(I,ds(qe),Ni,q),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&Jt.setValue(I,"center",he.center),Jt.setValue(I,"modelViewMatrix",he.modelViewMatrix),Jt.setValue(I,"normalMatrix",he.normalMatrix),Jt.setValue(I,"modelMatrix",he.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let Tn=pe.uniformsGroups;for(let oc=0,kp=Tn.length;oc<kp;oc++)if(ce.isWebGL2){let pu=Tn[oc];ie.update(pu,Ui),ie.bind(pu,Ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ui}function nc(P,se){P.ambientLightColor.needsUpdate=se,P.lightProbe.needsUpdate=se,P.directionalLights.needsUpdate=se,P.directionalLightShadows.needsUpdate=se,P.pointLights.needsUpdate=se,P.pointLightShadows.needsUpdate=se,P.spotLights.needsUpdate=se,P.spotLightShadows.needsUpdate=se,P.rectAreaLights.needsUpdate=se,P.hemisphereLights.needsUpdate=se}function ic(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,se,ue){F.get(P.texture).__webglTexture=se,F.get(P.depthTexture).__webglTexture=ue;let pe=F.get(P);pe.__hasExternalTextures=!0,pe.__autoAllocateDepthBuffer=ue===void 0,pe.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,se){let ue=F.get(P);ue.__webglFramebuffer=se,ue.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(P,se=0,ue=0){w=P,A=se,E=ue;let pe=!0,he=null,Be=!1,R=!1;if(P){let ge=F.get(P);ge.__useDefaultFramebuffer!==void 0?(de.bindFramebuffer(I.FRAMEBUFFER,null),pe=!1):ge.__webglFramebuffer===void 0?q.setupRenderTarget(P):ge.__hasExternalTextures&&q.rebindTextures(P,F.get(P.texture).__webglTexture,F.get(P.depthTexture).__webglTexture);let Ue=P.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(R=!0);let Fe=F.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Fe[se])?he=Fe[se][ue]:he=Fe[se],Be=!0):ce.isWebGL2&&P.samples>0&&q.useMultisampledRTT(P)===!1?he=F.get(P).__webglMultisampledFramebuffer:Array.isArray(Fe)?he=Fe[ue]:he=Fe,y.copy(P.viewport),T.copy(P.scissor),z=P.scissorTest}else y.copy(oe).multiplyScalar(U).floor(),T.copy(re).multiplyScalar(U).floor(),z=ve;if(de.bindFramebuffer(I.FRAMEBUFFER,he)&&ce.drawBuffers&&pe&&de.drawBuffers(P,he),de.viewport(y),de.scissor(T),de.setScissorTest(z),Be){let ge=F.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge.__webglTexture,ue)}else if(R){let ge=F.get(P.texture),Ue=se||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.__webglTexture,ue||0,Ue)}C=-1},this.readRenderTargetPixels=function(P,se,ue,pe,he,Be,R){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Y=F.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&R!==void 0&&(Y=Y[R]),Y){de.bindFramebuffer(I.FRAMEBUFFER,Y);try{let ge=P.texture,Ue=ge.format,Fe=ge.type;if(Ue!==On&&He.convert(Ue)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=Fe===Sr&&(ae.has("EXT_color_buffer_half_float")||ce.isWebGL2&&ae.has("EXT_color_buffer_float"));if(Fe!==yi&&He.convert(Fe)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===Gn&&(ce.isWebGL2||ae.has("OES_texture_float")||ae.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=P.width-pe&&ue>=0&&ue<=P.height-he&&I.readPixels(se,ue,pe,he,He.convert(Ue),He.convert(Fe),Be)}finally{let ge=w!==null?F.get(w).__webglFramebuffer:null;de.bindFramebuffer(I.FRAMEBUFFER,ge)}}},this.copyFramebufferToTexture=function(P,se,ue=0){let pe=Math.pow(2,-ue),he=Math.floor(se.image.width*pe),Be=Math.floor(se.image.height*pe);q.setTexture2D(se,0),I.copyTexSubImage2D(I.TEXTURE_2D,ue,0,0,P.x,P.y,he,Be),de.unbindTexture()},this.copyTextureToTexture=function(P,se,ue,pe=0){let he=se.image.width,Be=se.image.height,R=He.convert(ue.format),Y=He.convert(ue.type);q.setTexture2D(ue,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ue.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ue.unpackAlignment),se.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,P.x,P.y,he,Be,R,Y,se.image.data):se.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,P.x,P.y,se.mipmaps[0].width,se.mipmaps[0].height,R,se.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,pe,P.x,P.y,R,Y,se.image),pe===0&&ue.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),de.unbindTexture()},this.copyTextureToTexture3D=function(P,se,ue,pe,he=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Be=Math.round(P.max.x-P.min.x),R=Math.round(P.max.y-P.min.y),Y=P.max.z-P.min.z+1,ge=He.convert(pe.format),Ue=He.convert(pe.type),Fe;if(pe.isData3DTexture)q.setTexture3D(pe,0),Fe=I.TEXTURE_3D;else if(pe.isDataArrayTexture||pe.isCompressedArrayTexture)q.setTexture2DArray(pe,0),Fe=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,pe.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,pe.unpackAlignment);let Ge=I.getParameter(I.UNPACK_ROW_LENGTH),ft=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Rt=I.getParameter(I.UNPACK_SKIP_PIXELS),Pt=I.getParameter(I.UNPACK_SKIP_ROWS),Zt=I.getParameter(I.UNPACK_SKIP_IMAGES),$e=ue.isCompressedTexture?ue.mipmaps[he]:ue.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,$e.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,P.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,P.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,P.min.z),ue.isDataTexture||ue.isData3DTexture?I.texSubImage3D(Fe,he,se.x,se.y,se.z,Be,R,Y,ge,Ue,$e.data):pe.isCompressedArrayTexture?I.compressedTexSubImage3D(Fe,he,se.x,se.y,se.z,Be,R,Y,ge,$e.data):I.texSubImage3D(Fe,he,se.x,se.y,se.z,Be,R,Y,ge,Ue,$e),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ge),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt),he===0&&pe.generateMipmaps&&I.generateMipmap(Fe),de.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?q.setTextureCube(P,0):P.isData3DTexture?q.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?q.setTexture2DArray(P,0):q.setTexture2D(P,0),de.unbindTexture()},this.resetState=function(){A=0,E=0,w=null,de.reset(),B.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Vl?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===pa?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ml=class extends Tr{};ml.prototype.isWebGL1Renderer=!0;var Zo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jo=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var gl=class extends dn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=$t,h=$t,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=class extends kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new ht,Vd=new ht,So=[],Gd=new ni,Wy=new ht,xr=new rt,_r=new Mi,Vs=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),Gd.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),_r.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(i),e.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Vd.multiplyMatrices(i,Rs),xr.matrixWorld=Vd,xr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let c=So[o];c.instanceId=r,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gl(new Float32Array(s*this.count),s,this.count,nf,Gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var wr=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new ht,xl=new Ho,Eo=new Mi,To=new W,Gs=class extends Xt{constructor(e=new Et,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;Wd.copy(s).invert(),xl.copy(e.ray).applyMatrix4(Wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=f,x=u;g<x;g++){let m=l.getX(g);To.fromBufferAttribute(d,m),Xd(To,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,x=u;g<x;g++)To.fromBufferAttribute(d,g),Xd(To,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xd(n,e,t,i,s,r,o){let a=xl.distanceSqToPoint(n);if(a<t){let c=new W;xl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var si=class extends dn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ne:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new W,s=[],r=[],o=[],a=new W,c=new ht;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(en(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ar=class extends Rn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_l=class extends Ar{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var wo=new W,Hc=new Wl,Vc=new Wl,Gc=new Wl,yl=class extends Rn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),l=wo);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,x,m),Vc.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,x,m),Gc.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Vc.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Gc.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return i.set(Hc.calc(c),Vc.calc(c),Gc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Xy(n,e){let t=1-n;return t*t*e}function qy(n,e){return 2*(1-n)*n*e}function $y(n,e){return n*n*e}function vr(n,e,t,i){return Xy(n,e)+qy(n,t)+$y(n,i)}function Yy(n,e){let t=1-n;return t*t*t*e}function jy(n,e){let t=1-n;return 3*t*t*n*e}function Zy(n,e){return 3*(1-n)*n*n*e}function Jy(n,e){return n*n*n*e}function br(n,e,t,i,s){return Yy(n,e)+jy(n,t)+Zy(n,i)+Jy(n,s)}var Qo=class extends Rn{constructor(e=new Ne,t=new Ne,i=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(br(e,s.x,r.x,o.x,a.x),br(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Rn{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(br(e,s.x,r.x,o.x,a.x),br(e,s.y,r.y,o.y,a.y),br(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Rn{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Rn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Rn{constructor(e=new Ne,t=new Ne,i=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(vr(e,s.x,r.x,o.x),vr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Rn{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(vr(e,s.x,r.x,o.x),vr(e,s.y,r.y,o.y),vr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(qd(a,c.x,l.x,h.x,d.x),qd(a,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:yl,CubicBezierCurve:Qo,CubicBezierCurve3:vl,EllipseCurve:Ar,LineCurve:ea,LineCurve3:bl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Ml,SplineCurve:na}),El=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Sl[s.type]().fromJSON(s))}return this}},ia=class extends El{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ea(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ta(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Qo(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Ar(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var sa=class n extends Et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new W,h=new Ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=i+d/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ws=class n extends Et{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(u,2));function b(){let M=new W,A=new W,E=0,w=(t-e)/i;for(let C=0;C<=r;C++){let N=[],y=C/r,T=y*(t-e)+e;for(let z=0;z<=s;z++){let G=z/s,L=G*c+a,$=Math.sin(L),Z=Math.cos(L);A.x=T*$,A.y=-y*i+m,A.z=T*Z,d.push(A.x,A.y,A.z),M.set($,w,Z).normalize(),f.push(M.x,M.y,M.z),u.push(G,1-y),N.push(g++)}x.push(N)}for(let C=0;C<s;C++)for(let N=0;N<r;N++){let y=x[N][C],T=x[N+1][C],z=x[N+1][C+1],G=x[N][C+1];h.push(y,T,G),h.push(T,z,G),E+=6}l.addGroup(p,E,0),p+=E}function _(M){let A=g,E=new Ne,w=new W,C=0,N=M===!0?e:t,y=M===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*y,0),f.push(0,y,0),u.push(.5,.5),g++;let T=g;for(let z=0;z<=s;z++){let L=z/s*c+a,$=Math.cos(L),Z=Math.sin(L);w.x=N*Z,w.y=m*y,w.z=N*$,d.push(w.x,w.y,w.z),f.push(0,y,0),E.x=$*.5+.5,E.y=Z*.5*y+.5,u.push(E.x,E.y),g++}for(let z=0;z<s;z++){let G=A+z,L=T+z;M===!0?h.push(L,L+1,G):h.push(L+1,L,G),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tl=class n extends Et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new W,M=new W,A=new W;for(let E=0;E<t.length;E+=3)u(t[E+0],_),u(t[E+1],M),u(t[E+2],A),c(_,M,A,b)}function c(b,_,M,A){let E=A+1,w=[];for(let C=0;C<=E;C++){w[C]=[];let N=b.clone().lerp(M,C/E),y=_.clone().lerp(M,C/E),T=E-C;for(let z=0;z<=T;z++)z===0&&C===E?w[C][z]=N:w[C][z]=N.clone().lerp(y,z/T)}for(let C=0;C<E;C++)for(let N=0;N<2*(E-C)-1;N++){let y=Math.floor(N/2);N%2===0?(f(w[C][y+1]),f(w[C+1][y]),f(w[C][y])):(f(w[C][y+1]),f(w[C+1][y+1]),f(w[C+1][y]))}}function l(b){let _=new W;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(b),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let b=new W;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let M=m(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(M,1-A)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let _=o[b+0],M=o[b+2],A=o[b+4],E=Math.max(_,M,A),w=Math.min(_,M,A);E>.9&&w<.1&&(_<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,_){let M=b*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function g(){let b=new W,_=new W,M=new W,A=new W,E=new Ne,w=new Ne,C=new Ne;for(let N=0,y=0;N<r.length;N+=9,y+=6){b.set(r[N+0],r[N+1],r[N+2]),_.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),E.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),A.copy(b).add(_).add(M).divideScalar(3);let T=m(A);x(E,y+0,b,T),x(w,y+2,_,T),x(C,y+4,M,T)}}function x(b,_,M,A){A<0&&b.x===1&&(o[_]=b.x-1),M.x===0&&M.z===0&&(o[_]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ji=class extends ia{constructor(e){super(e),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ia().fromJSON(s))}return this}},Ky={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_f(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,f,u;if(i&&(r=iv(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let g=t;g<s;g+=t)d=n[g],f=n[g+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Cr(r,o,t,a,c,u,0),o}};function _f(n,e,t,i,s){let r,o;if(s===pv(n,e,t,i)>0)for(r=e;r<t;r+=i)o=$d(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=$d(r,n[r],n[r+1],o);return o&&ga(o,o.next)&&(Pr(o),o=o.next),o}function Zi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ga(t,t.next)||wt(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&cv(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ev(n,i,s,r):Qy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Pr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=tv(Zi(n),e,t),Cr(n,e,t,i,s,r,2)):o===2&&nv(n,e,t,i,s,r):Cr(Zi(n),e,t,i,s,r,1);break}}}function Qy(n){let e=n.prev,t=n,i=n.next;if(wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Ds(s,a,r,c,o,l,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ev(n,e,t,i){let s=n.prev,r=n,o=n.next;if(wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,f=o.y,u=a<c?a<l?a:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,x=a>c?a>l?a:l:c>l?c:l,m=h>d?h>f?h:f:d>f?d:f,p=wl(u,g,e,t,i),b=wl(x,m,e,t,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=b;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ds(a,h,c,d,l,f,_.x,_.y)&&wt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ds(a,h,c,d,l,f,M.x,M.y)&&wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ds(a,h,c,d,l,f,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=b;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ds(a,h,c,d,l,f,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function tv(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ga(s,r)&&yf(s,i,i.next,r)&&Rr(s,r)&&Rr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Pr(i),Pr(i.next),i=n=r),i=i.next}while(i!==n);return Zi(i)}function nv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uv(o,a)){let c=vf(o,a);o=Zi(o,o.next),c=Zi(c,c.next),Cr(o,e,t,i,s,r,0),Cr(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function iv(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=_f(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(hv(l));for(s.sort(sv),r=0;r<s.length;r++)t=rv(s[r],t);return t}function sv(n,e){return n.x-e.x}function rv(n,e){let t=ov(n,e);if(!t)return e;let i=vf(t,n);return Zi(i,i.next),Zi(t,t.next)}function ov(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ds(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Rr(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&av(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function av(n,e){return wt(n.prev,n,e.prev)<0&&wt(e.next,n,n.next)<0}function cv(n,e,t,i){let s=n;do s.z===0&&(s.z=wl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function wl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ds(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function uv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!dv(n,e)&&(Rr(n,e)&&Rr(e,n)&&fv(n,e)&&(wt(n.prev,n,e.prev)||wt(n,e.prev,e))||ga(n,e)&&wt(n.prev,n,n.next)>0&&wt(e.prev,e,e.next)>0)}function wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ga(n,e){return n.x===e.x&&n.y===e.y}function yf(n,e,t,i){let s=Co(wt(n,e,t)),r=Co(wt(n,e,i)),o=Co(wt(t,i,n)),a=Co(wt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ao(n,t,e)||r===0&&Ao(n,i,e)||o===0&&Ao(t,n,i)||a===0&&Ao(t,e,i))}function Ao(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Co(n){return n>0?1:n<0?-1:0}function dv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&yf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Rr(n,e){return wt(n.prev,n,n.next)<0?wt(n,e,n.next)>=0&&wt(n,n.prev,e)>=0:wt(n,e,n.prev)<0||wt(n,n.next,e)<0}function fv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vf(n,e){let t=new Al(n.i,n.x,n.y),i=new Al(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $d(n,e,t,i){let s=new Al(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Al(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Mr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Yd(e),jd(i,e);let o=e.length;t.forEach(Yd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,jd(i,t[c]);let a=Ky.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Yd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function jd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xs=class n extends Et{constructor(e=new ji([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:mv,_,M=!1,A,E,w,C;p&&(_=p.getSpacedPoints(h),M=!0,f=!1,A=p.computeFrenetFrames(h,!1),E=new W,w=new W,C=new W),f||(m=0,u=0,g=0,x=0);let N=a.extractPoints(l),y=N.shape,T=N.holes;if(!Mr.isClockWise(y)){y=y.reverse();for(let I=0,Q=T.length;I<Q;I++){let ae=T[I];Mr.isClockWise(ae)&&(T[I]=ae.reverse())}}let G=Mr.triangulateShape(y,T),L=y;for(let I=0,Q=T.length;I<Q;I++){let ae=T[I];y=y.concat(ae)}function $(I,Q,ae){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(Q,ae)}let Z=y.length,U=G.length;function D(I,Q,ae){let ce,de,Ie,F=I.x-Q.x,q=I.y-Q.y,le=ae.x-I.x,S=ae.y-I.y,v=F*F+q*q,V=F*S-q*le;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(v),K=Math.sqrt(le*le+S*S),j=Q.x-q/J,Ee=Q.y+F/J,we=ae.x-S/K,be=ae.y+le/K,Ae=((we-j)*S-(be-Ee)*le)/(F*S-q*le);ce=j+F*Ae-I.x,de=Ee+q*Ae-I.y;let Ve=ce*ce+de*de;if(Ve<=2)return new Ne(ce,de);Ie=Math.sqrt(Ve/2)}else{let J=!1;F>Number.EPSILON?le>Number.EPSILON&&(J=!0):F<-Number.EPSILON?le<-Number.EPSILON&&(J=!0):Math.sign(q)===Math.sign(S)&&(J=!0),J?(ce=-q,de=F,Ie=Math.sqrt(v)):(ce=F,de=q,Ie=Math.sqrt(v/2))}return new Ne(ce/Ie,de/Ie)}let H=[];for(let I=0,Q=L.length,ae=Q-1,ce=I+1;I<Q;I++,ae++,ce++)ae===Q&&(ae=0),ce===Q&&(ce=0),H[I]=D(L[I],L[ae],L[ce]);let oe=[],re,ve=H.concat();for(let I=0,Q=T.length;I<Q;I++){let ae=T[I];re=[];for(let ce=0,de=ae.length,Ie=de-1,F=ce+1;ce<de;ce++,Ie++,F++)Ie===de&&(Ie=0),F===de&&(F=0),re[ce]=D(ae[ce],ae[Ie],ae[F]);oe.push(re),ve=ve.concat(re)}for(let I=0;I<m;I++){let Q=I/m,ae=u*Math.cos(Q*Math.PI/2),ce=g*Math.sin(Q*Math.PI/2)+x;for(let de=0,Ie=L.length;de<Ie;de++){let F=$(L[de],H[de],ce);Se(F.x,F.y,-ae)}for(let de=0,Ie=T.length;de<Ie;de++){let F=T[de];re=oe[de];for(let q=0,le=F.length;q<le;q++){let S=$(F[q],re[q],ce);Se(S.x,S.y,-ae)}}}let Oe=g+x;for(let I=0;I<Z;I++){let Q=f?$(y[I],ve[I],Oe):y[I];M?(w.copy(A.normals[0]).multiplyScalar(Q.x),E.copy(A.binormals[0]).multiplyScalar(Q.y),C.copy(_[0]).add(w).add(E),Se(C.x,C.y,C.z)):Se(Q.x,Q.y,0)}for(let I=1;I<=h;I++)for(let Q=0;Q<Z;Q++){let ae=f?$(y[Q],ve[Q],Oe):y[Q];M?(w.copy(A.normals[I]).multiplyScalar(ae.x),E.copy(A.binormals[I]).multiplyScalar(ae.y),C.copy(_[I]).add(w).add(E),Se(C.x,C.y,C.z)):Se(ae.x,ae.y,d/h*I)}for(let I=m-1;I>=0;I--){let Q=I/m,ae=u*Math.cos(Q*Math.PI/2),ce=g*Math.sin(Q*Math.PI/2)+x;for(let de=0,Ie=L.length;de<Ie;de++){let F=$(L[de],H[de],ce);Se(F.x,F.y,d+ae)}for(let de=0,Ie=T.length;de<Ie;de++){let F=T[de];re=oe[de];for(let q=0,le=F.length;q<le;q++){let S=$(F[q],re[q],ce);M?Se(S.x,S.y+_[h-1].y,_[h-1].x+ae):Se(S.x,S.y,d+ae)}}}X(),k();function X(){let I=s.length/3;if(f){let Q=0,ae=Z*Q;for(let ce=0;ce<U;ce++){let de=G[ce];_e(de[2]+ae,de[1]+ae,de[0]+ae)}Q=h+m*2,ae=Z*Q;for(let ce=0;ce<U;ce++){let de=G[ce];_e(de[0]+ae,de[1]+ae,de[2]+ae)}}else{for(let Q=0;Q<U;Q++){let ae=G[Q];_e(ae[2],ae[1],ae[0])}for(let Q=0;Q<U;Q++){let ae=G[Q];_e(ae[0]+Z*h,ae[1]+Z*h,ae[2]+Z*h)}}i.addGroup(I,s.length/3-I,0)}function k(){let I=s.length/3,Q=0;ne(L,Q),Q+=L.length;for(let ae=0,ce=T.length;ae<ce;ae++){let de=T[ae];ne(de,Q),Q+=de.length}i.addGroup(I,s.length/3-I,1)}function ne(I,Q){let ae=I.length;for(;--ae>=0;){let ce=ae,de=ae-1;de<0&&(de=I.length-1);for(let Ie=0,F=h+m*2;Ie<F;Ie++){let q=Z*Ie,le=Z*(Ie+1),S=Q+ce+q,v=Q+de+q,V=Q+de+le,J=Q+ce+le;ye(S,v,V,J)}}}function Se(I,Q,ae){c.push(I),c.push(Q),c.push(ae)}function _e(I,Q,ae){Re(I),Re(Q),Re(ae);let ce=s.length/3,de=b.generateTopUV(i,s,ce-3,ce-2,ce-1);Le(de[0]),Le(de[1]),Le(de[2])}function ye(I,Q,ae,ce){Re(I),Re(Q),Re(ce),Re(Q),Re(ae),Re(ce);let de=s.length/3,Ie=b.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);Le(Ie[0]),Le(Ie[1]),Le(Ie[3]),Le(Ie[1]),Le(Ie[2]),Le(Ie[3])}function Re(I){s.push(c[I*3+0]),s.push(c[I*3+1]),s.push(c[I*3+2])}function Le(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return gv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sl[s.type]().fromJSON(s)),new n(i,e.options)}},mv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Ne(r,o),new Ne(a,c),new Ne(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],f=e[s*3],u=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ne(o,1-c),new Ne(l,1-d),new Ne(f,1-g),new Ne(x,1-p)]:[new Ne(a,1-c),new Ne(h,1-d),new Ne(u,1-g),new Ne(m,1-p)]}};function gv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ra=class n extends Tl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var oa=class n extends Et{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=e,f=(t-e)/s,u=new W,g=new Ne;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let b=p+m,_=b,M=b+i+1,A=b+i+2,E=b+1;a.push(_,M,E),a.push(M,A,E)}}this.setIndex(a),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var aa=class n extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new W,f=new W,u=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],_=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let E=A/t;d.x=-e*Math.cos(s+E*r)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(E+M,1-_),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let _=h[p][b+1],M=h[p][b],A=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&u.push(_,M,E),(p!==i-1||c<Math.PI)&&u.push(M,A,E)}this.setIndex(u),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class extends ii{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tn=class extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ro(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:r=e,a=2*t-i;break;case Ku:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ju:o=e,c=2*i-t;break;case Ku:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-u)*m+(1.5+u)*x+.5*g,M=u*m-u*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+b*o[l+A]+_*o[c+A]+M*o[d+A];return r}},Rl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},Pl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Io;var Ji=class extends kn{};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Lo;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends kn{};Ll.prototype.ValueTypeName="color";var Il=class extends kn{};Il.prototype.ValueTypeName="number";var Dl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lr=class extends kn{InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.DefaultInterpolation=Io;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends kn{};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Lo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends kn{};Ul.prototype.ValueTypeName="vector";var Nl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},_v=new Nl,Ol=class{constructor(e){this.manager=e!==void 0?e:_v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},la=class extends ca{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wc=new ht,Zd=new W,Jd=new W,kl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Fl=class extends kl{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xl="\\[\\]\\.:\\/",yv=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",vv="[^"+Xl.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",ql),Mv=/(WCOD+)?/.source.replace("WCOD",vv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),Tv=new RegExp("^"+bv+Mv+Sv+Ev+"$"),wv=["material","materials","bones","map"],zl=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=zl;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ib=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var ut=n=>-210+n*60,js=["RRCCCRR","RPCDCPR","CCDDDCC","CDDZDDC","CCDDDCC","RPCWCPR","RRCCCRR"],yt=[{id:"hatch",name:"Zippy Hatch",blurb:"The trusty first ride. Nimble enough, forgiving enough.",level:1,price:0,speed:18,accel:10.5,turn:2.35,grip:9,armor:1,cargo:1,length:4,width:2.1,boost:1,engine:1},{id:"scooter",name:"Dash Scooter",blurb:"Tiny, twitchy and quick off the line. Handle crashes with care.",level:2,price:400,speed:20.2,accel:15.8,turn:3,grip:10,armor:.65,cargo:1,length:2.4,width:1,boost:1,engine:1.7},{id:"pickup",name:"Haul Pickup",blurb:"Carry two orders at once and shrug off fender benders.",level:3,price:1200,speed:20.9,accel:12,turn:2.3,grip:8.5,armor:1.45,cargo:2,length:4.8,width:2.25,boost:1.1,engine:.85},{id:"truck",name:"Big Mover",blurb:"Three orders in the back. Heavy, steady, nearly unbreakable.",level:4,price:2800,speed:20.2,accel:10.1,turn:2.1,grip:9.5,armor:2.1,cargo:3,length:5.8,width:2.4,boost:1.2,engine:.7},{id:"gt",name:"Velocity GT",blurb:"A courier with a racing licence. Very fast, very drifty.",level:5,price:5e3,speed:26.6,accel:16.5,turn:2.6,grip:7.5,armor:1,cargo:2,length:4.4,width:2.2,boost:1.25,engine:1.25},{id:"comet",name:"Comet EV",blurb:"Next-generation electric hauler. The best of everything.",level:7,price:9e3,speed:28.8,accel:19.5,turn:2.75,grip:10,armor:1.5,cargo:3,length:4.6,width:2.25,boost:1.4,engine:2.1}],Qi=[16734798,16757278,3129201,2074848,8019199,16740277,15922424,2830402],Ei=[{id:"engine",name:"Engine",desc:"Higher top speed and sharper acceleration",max:5,base:180},{id:"handling",name:"Handling",desc:"Tighter turning and more tyre grip",max:5,base:150},{id:"armor",name:"Suspension",desc:"Packages take less damage in crashes",max:5,base:130},{id:"boost",name:"Nitro",desc:"Longer boost that recharges faster",max:5,base:160},{id:"cargo",name:"Cargo Rack",desc:"Carry one more order per level",max:2,base:700}];function Dr(n,e,t){let i=1+yt.indexOf(n)*.3;return Math.round(e.base*(t+1)*i/10)*10}function Ti(n,e){return{speed:n.speed*(1+.055*e.engine),accel:n.accel*(1+.09*e.engine),turn:n.turn*(1+.05*e.handling),grip:n.grip*(1+.08*e.handling),armor:n.armor*(1+.2*e.armor),boostTime:2.2*n.boost*(1+.16*e.boost),boostRegen:.035*(1+.22*e.boost),cargo:n.cargo+e.cargo}}var xa=n=>200*(n-1)*n;function oi(n){let e=1;for(;n>=xa(e+1);)e++;return e}var Mn={standard:{label:"Standard",color:16757278,css:"#ffb21e",pay:1,damage:1},express:{label:"Express",color:16732067,css:"#ff4fa3",pay:1.55,damage:1},fragile:{label:"Fragile",color:3528447,css:"#35d6ff",pay:1.45,damage:2.2},gold:{label:"Golden",color:16773222,css:"#ffe14d",pay:2.5,damage:1}},$l=30,bf=50,wi=25,Mf=1500,Sf=90,_a=45,ya=6,va=n=>Math.min(2.5,1+.2*Math.max(0,n-1));var es=null,Ef=!1,Av="";async function Cv(n,e){let t=Uint8Array.from(atob(e),h=>h.charCodeAt(0)),i=crypto.getRandomValues(new Uint8Array(12)),s={name:"AES-GCM",iv:i},r=await crypto.subtle.importKey("raw",t,s,!1,["encrypt"]),o=new TextEncoder().encode(n.toString()),a=new Uint8Array(await crypto.subtle.encrypt(s,r,o)),c=new Uint8Array(i.length+a.length);c.set(i),c.set(a,i.length);let l="";for(let h of c)l+=String.fromCharCode(h);return btoa(l)}var Xn=(n,e)=>{var t;if(!es)return e;try{return n(es)}catch(i){return console.info("CrazyGames SDK call skipped:",(t=i==null?void 0:i.message)!=null?t:i),e}},Yt={async init(){var e,t;let n=(e=window.CrazyGames)==null?void 0:e.SDK;if(n)try{await Promise.race([n.init(),new Promise((i,s)=>setTimeout(()=>s(new Error("init timed out")),4e3))]),n.environment!=="disabled"&&(es=n)}catch(i){console.info("CrazyGames SDK unavailable:",(t=i==null?void 0:i.message)!=null?t:i)}},get active(){return!!es},loadingStart:()=>Xn(n=>n.game.loadingStart()),loadingStop:()=>Xn(n=>n.game.loadingStop()),setPlaying(n){n!==Ef&&(Ef=n,Xn(e=>n?e.game.gameplayStart():e.game.gameplayStop()))},happytime:()=>Xn(n=>n.game.happytime()),async submitScore(n,e=Av){var t,i,s;if(!es||!e||typeof((t=es.user)==null?void 0:t.submitScore)!="function"||!((i=window.crypto)!=null&&i.subtle))return!1;try{let r=await Cv(n,e);return await es.user.submitScore({encryptedScore:r,score:n}),!0}catch(r){return console.info("Leaderboard score not sent:",(s=r==null?void 0:r.message)!=null?s:r),!1}},inviteLink:n=>Xn(e=>e.game.inviteLink({roomId:n}),null),invitedRoom:()=>Xn(n=>n.game.getInviteParam("roomId"),null),watchMute(n){Xn(e=>{var t;n(!!((t=e.game.settings)!=null&&t.muteAudio)),e.game.addSettingsChangeListener(i=>n(!!(i!=null&&i.muteAudio)))})},get device(){return Xn(n=>{var e,t;return(t=(e=n.user.systemInfo)==null?void 0:e.device)==null?void 0:t.type},null)},getItem(n){let e=Xn(t=>t.data.getItem(n),void 0);return e!=null?e:localStorage.getItem(n)},setItem(n,e){Xn(t=>t.data.setItem(n,e)),localStorage.setItem(n,e)}};var Tf=[100,150,200,250,300,400,500],ba=[{id:"deliveries",text:n=>`Make ${n} deliveries`,targets:[6,8,10],reward:150},{id:"combo",text:n=>`Reach a ${n}\xD7 combo chain`,targets:[3,4,5],reward:150},{id:"express",text:n=>`Deliver ${n} express parcels`,targets:[2,3],reward:180},{id:"air",text:n=>`Get big air ${n} times`,targets:[2,3,4],reward:160},{id:"near",text:n=>`Get ${n} near misses`,targets:[4,6,8],reward:160},{id:"shift",text:n=>`Earn $${n} in one shift`,targets:[500,700,900],reward:200},{id:"star",text:()=>"Find a hidden star",targets:[1],reward:150}],Af=ba.map(n=>n.id);function wf(n=new Date){return Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5)}var Zs=n=>Tf[Math.min(Math.max(n,1),Tf.length)-1];function Cf(n,{allStarsFound:e=()=>!1}={}){let t=()=>n.data.daily;function i(){let s=t(),r=wf();if(s.challengeDay!==r||s.challenges.length!==3){let o=r*2654435761>>>0,a=()=>(o=o*1664525+1013904223>>>0,o/4294967296),c=ba.filter(h=>h.id!=="star"||!e()),l=[];for(;l.length<3;){let h=c[Math.floor(a()*c.length)];l.some(d=>d.id===h.id)||l.push(h)}s.challengeDay=r,s.challenges=l.map(h=>({id:h.id,target:h.targets[Math.floor(a()*h.targets.length)],progress:0,done:!1})),n.write()}return s.challenges.map(o=>{let a=ba.find(c=>c.id===o.id);return Lt(lt({},o),{text:a.text(o.target),reward:a.reward})})}return{challenges:i,get streak(){return t().streak},bonusFor:Zs,collected:!0,get tomorrow(){return Zs(t().streak+1)},checkIn(s,{welcome:r=!0}={}){let o=t(),a=wf();return o.day===a||(o.streak=o.day===a-1?o.streak+1:1,o.day=a,n.write(),s&&!r)?null:{amount:Zs(o.streak),streak:o.streak,tomorrow:Zs(o.streak+1)}},takeDeferred(){let s=t();return s.deferred?(s.deferred=!1,n.write(),{amount:Zs(s.streak),streak:s.streak,tomorrow:Zs(s.streak+1)}):null},progress(s,r=1,o="add"){i();let a=[];for(let c of t().challenges)if(!(c.id!==s||c.done)&&(c.progress=o==="max"?Math.max(c.progress,r):c.progress+r,c.progress>=c.target)){c.progress=c.target,c.done=!0;let l=ba.find(h=>h.id===s);a.push({text:l.text(c.target),reward:l.reward})}return(a.length||o==="add")&&n.write(),a}}}var Rf="deliveryRush3D.v1",Rv=()=>Object.fromEntries(Ei.map(n=>[n.id,0]));function Ma(){return{money:0,xp:0,owned:["hatch"],selected:"hatch",upgrades:Object.fromEntries(yt.map(n=>[n.id,Rv()])),paint:Object.fromEntries(yt.map((n,e)=>[n.id,e%Qi.length])),tokens:[],onlineName:"",board:{shifts:[],online:{races:0,wins:0,best:0}},daily:{day:-1,streak:0,challengeDay:-1,challenges:[],deferred:!1},stats:{deliveries:0,shifts:0,bestEarnings:0,bestCombo:0,bestDeliveries:0,distance:0},settings:{sfx:.8,music:.45,quality:"auto",time:"auto",camera:0,shake:!0,muted:!1,steer:"slider",touchSize:"normal",autoGas:null,swap:!1,controlsChosen:!1}}}var nn=(n,e,t=0,i=1e12)=>Number.isFinite(n)?Math.min(i,Math.max(t,n)):e;function Pv(n){var r,o,a,c,l;let e=Ma();if(!n||typeof n!="object")return e;e.money=Math.floor(nn(n.money,0)),e.xp=Math.floor(nn(n.xp,0)),Array.isArray(n.owned)&&(e.owned=yt.map(h=>h.id).filter(h=>h==="hatch"||n.owned.includes(h))),e.owned.includes(n.selected)&&(e.selected=n.selected);for(let h of yt){for(let d of Ei)e.upgrades[h.id][d.id]=Math.floor(nn((o=(r=n.upgrades)==null?void 0:r[h.id])==null?void 0:o[d.id],0,0,d.max));e.paint[h.id]=Math.floor(nn((a=n.paint)==null?void 0:a[h.id],e.paint[h.id],0,Qi.length-1))}Array.isArray(n.tokens)&&(e.tokens=[...new Set(n.tokens.filter(h=>Number.isInteger(h)&&h>=0&&h<wi))]);for(let h of Object.keys(e.stats))e.stats[h]=nn((c=n.stats)==null?void 0:c[h],0);let t=n.settings||{};e.settings.sfx=nn(t.sfx,e.settings.sfx,0,1),e.settings.music=nn(t.music,e.settings.music,0,1),["auto","low","medium","high"].includes(t.quality)&&(e.settings.quality=t.quality),["auto","day","sunset","night"].includes(t.time)&&(e.settings.time=t.time),e.settings.camera=Math.floor(nn(t.camera,0,0,2)),typeof t.shake=="boolean"&&(e.settings.shake=t.shake),typeof t.muted=="boolean"&&(e.settings.muted=t.muted),typeof n.onlineName=="string"&&(e.onlineName=n.onlineName.slice(0,40));let i=n.board||{};Array.isArray(i.shifts)?e.board.shifts=i.shifts.filter(h=>h&&Number.isFinite(h.money)&&h.money>0).map(h=>({money:Math.round(nn(h.money,0)),deliveries:Math.floor(nn(h.deliveries,0,0,1e4)),vehicle:yt.some(d=>d.id===h.vehicle)?h.vehicle:"hatch",at:nn(h.at,0,0,1e15)})).sort((h,d)=>d.money-h.money).slice(0,5):e.stats.bestEarnings>0&&(e.board.shifts=[{money:Math.round(e.stats.bestEarnings),deliveries:e.stats.bestDeliveries,vehicle:e.selected,at:1}]);for(let h of["races","wins","best"])e.board.online[h]=Math.floor(nn((l=i.online)==null?void 0:l[h],0));["slider","wheel","tilt"].includes(t.steer)&&(e.settings.steer=t.steer),["small","normal","large"].includes(t.touchSize)&&(e.settings.touchSize=t.touchSize),typeof t.autoGas=="boolean"&&(e.settings.autoGas=t.autoGas),typeof t.swap=="boolean"&&(e.settings.swap=t.swap),typeof t.controlsChosen=="boolean"&&(e.settings.controlsChosen=t.controlsChosen);let s=n.daily||{};return e.daily.day=Math.floor(nn(s.day,-1,-1)),e.daily.streak=Math.floor(nn(s.streak,0,0,1e4)),e.daily.challengeDay=Math.floor(nn(s.challengeDay,-1,-1)),e.daily.deferred=s.deferred===!0,Array.isArray(s.challenges)&&(e.daily.challenges=s.challenges.filter(h=>h&&Af.includes(h.id)&&Number.isFinite(h.target)&&h.target>0).slice(0,3).map(h=>({id:h.id,target:h.target,progress:nn(h.progress,0,0,h.target),done:h.done===!0}))),e}function Lv(){try{return Pv(JSON.parse(Yt.getItem(Rf)))}catch(n){return Ma()}}var Pe={data:Ma(),reload(){this.data=Lv()},write(){try{Yt.setItem(Rf,JSON.stringify(this.data))}catch(n){}},reset(){let{settings:n}=this.data;this.data=Ma(),this.data.settings=n,this.write()}};var Ye=(n,e,t)=>n<e?e:n>t?t:n,Js=(n,e,t)=>n+(e-n)*t,vt=(n,e)=>1-Math.exp(-n*e),pn=Math.PI*2,mn=n=>Math.atan2(Math.sin(n),Math.cos(n));function Ks(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var It=(n,e)=>e[Math.floor(n()*e.length)],it=(n,e,t)=>e+(t-e)*n(),tt=n=>"$"+Math.round(n).toLocaleString("en-US");function Qs(n){let e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}var Iv={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],handbrake:["Space"],boost:["ShiftLeft","ShiftRight"]},Dv=[{up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],handbrake:["Space"],boost:["ShiftLeft"]},{up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],handbrake:["Enter","NumpadEnter","ControlRight","Numpad0"],boost:["ShiftRight","Slash"]}];function Pf(){var n;try{return Array.from(((n=navigator.getGamepads)==null?void 0:n.call(navigator))||[]).filter(e=>e&&e.connected)}catch(e){return[]}}function Lf(n){var r;let e=o=>{var a,c;return(c=(a=n.buttons[o])==null?void 0:a.value)!=null?c:0},t=o=>{var a;return!!((a=n.buttons[o])!=null&&a.pressed)||e(o)>.4},i=(r=n.axes[0])!=null?r:0,s=Math.abs(i)>.18?(i-Math.sign(i)*.18)/.82:0;return t(14)&&(s=-1),t(15)&&(s=1),{throttle:e(7)>.15||t(0)?1:0,brake:e(6)>.15||t(1)?1:0,steer:s,handbrake:t(2)||t(5),boost:t(3)||t(4)}}var If=(n,e)=>({throttle:Math.max(n.throttle,e.throttle),brake:Math.max(n.brake,e.brake),steer:Ye(n.steer+e.steer,-1,1),handbrake:n.handbrake||e.handbrake,boost:n.boost||e.boost}),Yl=(n,e)=>{var t;try{(t=n.setPointerCapture)==null||t.call(n,e)}catch(i){}};function Df(n){let e=new Set,t={gas:!1,brake:!1,drift:!1,boost:!1,horn:!1,steer:0},i=y=>Iv[y].some(T=>e.has(T));window.addEventListener("keydown",y=>{if((y.target instanceof HTMLInputElement||y.target instanceof HTMLSelectElement)&&y.code!=="Escape")return;let T=y.code==="Space"||y.code.startsWith("Arrow"),z=n.isDriving()&&["Enter","NumpadEnter","Slash","ControlRight"].includes(y.code);(T&&(n.isDriving()||!(y.target instanceof HTMLButtonElement))||z)&&y.preventDefault(),e.add(y.code),y.repeat||n.press(y.code,y)}),window.addEventListener("keyup",y=>{e.delete(y.code),y.code==="Space"&&n.isDriving()&&y.preventDefault()});let s=()=>{e.clear();for(let T of["gas","brake","drift","boost","horn"])t[T]=!1;t.steer=0,document.querySelectorAll(".touch-btn.on").forEach(T=>T.classList.remove("on"));let y=document.getElementById("steer-knob");y&&(y.style.transform=""),d=null,m(0,!0)};window.addEventListener("blur",s),window.addEventListener("wheel",y=>{var T,z;(z=(T=y.target).closest)!=null&&z.call(T,".garage-scroll, .scroll, .dialog, #menu")||y.preventDefault()},{passive:!1});for(let y of document.querySelectorAll("[data-touch]")){let T=y.dataset.touch,z=new Set,G=()=>{t[T]=z.size>0,y.classList.toggle("on",t[T])};y.addEventListener("pointerdown",L=>{L.preventDefault(),Yl(y,L.pointerId),z.add(L.pointerId),G(),T==="horn"&&n.press("KeyH",L)});for(let L of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(L,$=>{z.delete($.pointerId),G()})}let r=document.getElementById("steer-pad"),o=document.getElementById("steer-knob"),a=null,c=y=>{let T=r.getBoundingClientRect(),z=Ye((y.clientX-(T.left+T.width/2))/(T.width*.34),-1,1);t.steer=Math.abs(z)<.08?0:z,o.style.transform=`translateX(${z*T.width*.3}px)`};r.addEventListener("pointerdown",y=>{y.preventDefault(),a=y.pointerId,Yl(r,y.pointerId),c(y)}),r.addEventListener("pointermove",y=>{y.pointerId===a&&c(y)});for(let y of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(y,T=>{T.pointerId===a&&(a=null,t.steer=0,o.style.transform="")});let l=document.getElementById("steer-wheel"),h=l.firstElementChild,d=null,f=0,u=0,g=2.1,x=y=>{let T=l.getBoundingClientRect();return Math.atan2(y.clientX-(T.left+T.width/2),T.top+T.height/2-y.clientY)};function m(y,T=!1){f=Ye(y,-g,g);let z=Ye(f/1.5,-1,1);C==="wheel"&&(t.steer=Math.abs(z)<.04?0:z),h.style.transition=T?"transform 0.18s ease-out":"none",h.style.transform=`rotate(${f}rad)`}l.addEventListener("pointerdown",y=>{y.preventDefault(),d=y.pointerId,Yl(l,y.pointerId),u=x(y)}),l.addEventListener("pointermove",y=>{if(y.pointerId!==d)return;let T=x(y),z=T-u;z>Math.PI&&(z-=Math.PI*2),z<-Math.PI&&(z+=Math.PI*2),u=T,m(f+z)});for(let y of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(y,T=>{T.pointerId===d&&(d=null,m(0,!0))});let p=0,b=0,_=!1,M=!1,A=y=>{var z,G,L;if(y.beta==null&&y.gamma==null)return;let T=(((L=(G=(z=screen.orientation)==null?void 0:z.angle)!=null?G:window.orientation)!=null?L:0)%360+360)%360;p=T===90?y.beta:T===270?-y.beta:y.gamma,_=!0},E=()=>{let y=p-b;return Math.abs(y)<3?0:Ye((y-Math.sign(y)*3)/24,-1,1)},w=()=>{b=Ye(p,-40,40)};document.getElementById("tilt-center").addEventListener("pointerdown",y=>{y.preventDefault(),w()});let C="slider",N=!1;return{releaseAll:s,calibrate:w,setOptions(y){C=y.mode,N=y.autoGas,t.steer=0},enableTilt(){var z;let y=(z=window.DeviceOrientationEvent)==null?void 0:z.requestPermission;return(typeof y=="function"?y.call(window.DeviceOrientationEvent).then(G=>G==="granted",()=>!1):Promise.resolve(!0)).then(G=>G?(M||window.addEventListener("deviceorientation",A),M=!0,_?!0:new Promise(L=>setTimeout(()=>L(_),1200))):!1)},read(){let y=(i("right")?1:0)-(i("left")?1:0),T=C==="tilt"?E():t.steer,z=N&&document.body.classList.contains("touch")&&!t.brake&&!i("down"),G={throttle:i("up")||t.gas||z?1:0,brake:i("down")||t.brake?1:0,steer:Ye(y+T,-1,1),handbrake:i("handbrake")||t.drift,boost:i("boost")||t.boost},L=Pf()[0];return L?If(G,Lf(L)):G},readPlayer(y){let T=Dv[y],z=Z=>T[Z].some(U=>e.has(U)),G={throttle:z("up")?1:0,brake:z("down")?1:0,steer:(z("right")?1:0)-(z("left")?1:0),handbrake:z("handbrake"),boost:z("boost")},L=Pf(),$=L.length>=2?L[y]:L.length===1&&y===1?L[0]:null;return $?If(G,Lf($)):G}}}var er=n=>440*2**((n-69)/12),Uf=.9,Uv=[{root:48,notes:[64,67,71,72]},{root:45,notes:[64,67,69,72]},{root:41,notes:[64,65,69,72]},{root:43,notes:[62,64,67,71]}],Nv=[{root:41,notes:[65,69,72,76]},{root:40,notes:[64,67,71,74]},{root:50,notes:[62,65,69,72]},{root:43,notes:[62,65,67,71]}],Ov=[[0,76,2],[3,79,2],[6,81,3],[10,79,2],[12,76,2],[14,74,2],[16,72,3],[20,74,2],[22,76,6]],kv=[[0,81,2],[2,79,2],[4,76,3],[8,79,3],[12,81,2],[14,84,2],[16,79,4],[22,76,2],[24,74,3],[28,72,4]],Nf={0:0,3:0,6:12,8:7,10:0,14:7};function Of(){let n=null,e=null,t=0,i={sfx:.8,music:.45},s=!1,r=!1,o="menu",a=0,c=0,l=0,h=!1,d=(U,D)=>{let H=n.createGain();return H.gain.value=U,H.connect(D),H},f=(U,D,H,oe)=>{let re=n.createBiquadFilter();return re.type=U,re.frequency.value=D,re.Q.value=H,oe&&re.connect(oe),re},u=(U,D,H=.05)=>U.setTargetAtTime(D,n.currentTime,H),g=(U,D,H,oe,re)=>{U.setValueAtTime(1e-4,D),U.exponentialRampToValueAtTime(Math.max(2e-4,H),D+oe),U.exponentialRampToValueAtTime(1e-4,D+oe+re)};function x(U,{at:D=0,attack:H=.004,decay:oe=.2,type:re="sine",gain:ve=.2,to:Oe=0,out:X,echo:k=0}={}){if(!n)return;let ne=n.currentTime+D,Se=n.createOscillator(),_e=n.createGain();Se.type=re,Se.frequency.setValueAtTime(U,ne),Oe&&Se.frequency.exponentialRampToValueAtTime(Oe,ne+H+oe),g(_e.gain,ne,ve,H,oe),Se.connect(_e),_e.connect(X||e.sfx),k&&_e.connect(d(k,X===e.music?e.musicEcho:e.sfxEcho)),Se.start(ne),Se.stop(ne+H+oe+.05)}function m({at:U=0,attack:D=.002,decay:H=.2,type:oe="lowpass",freq:re=1e3,to:ve=0,q:Oe=.8,gain:X=.3,out:k}={}){if(!n)return;let ne=n.currentTime+U,Se=n.createBufferSource();Se.buffer=e.noise;let _e=f(oe,re,Oe);_e.frequency.setValueAtTime(re,ne),ve&&_e.frequency.exponentialRampToValueAtTime(ve,ne+D+H);let ye=n.createGain();g(ye.gain,ne,X,D,H),Se.connect(_e),_e.connect(ye),ye.connect(k||e.sfx),Se.start(ne,Math.random()*1.2),Se.stop(ne+D+H+.05)}function p(U,{at:D=0,gain:H=.2,decay:oe=.4,partial:re=4,out:ve,echo:Oe=0}={}){let X=er(U);x(X,{at:D,decay:oe,gain:H,out:ve,echo:Oe}),x(X*re,{at:D,decay:oe*.22,gain:H*.2,out:ve})}let b=(U,D={})=>p(U,lt({partial:2.76},D)),_=U=>x(150,{at:U,to:44,decay:.2,gain:.6,out:e.music});function M(U,D=.22){m({at:U,type:"bandpass",freq:1900,q:.7,decay:.15,gain:D,out:e.music}),x(196,{at:U,type:"triangle",decay:.08,gain:D*.6,out:e.music})}let A=(U,D,H=.035)=>m({at:U,type:"highpass",freq:7800,decay:H,gain:D,out:e.music});function E(U,D,H,oe){x(er(U),{at:D,type:"triangle",attack:.01,decay:H,gain:oe,out:e.music}),x(er(U+12),{at:D,attack:.01,decay:H*.6,gain:oe*.22,out:e.music})}function w(U,D,H){let oe=n.currentTime+D,re=n.createGain();re.gain.setValueAtTime(1e-4,oe),re.gain.exponentialRampToValueAtTime(.032,oe+H*.3),re.gain.setValueAtTime(.032,oe+H*.7),re.gain.exponentialRampToValueAtTime(1e-4,oe+H*1.15),re.connect(f("lowpass",1100,.5,e.music));for(let ve of U)for(let Oe of[-7,7]){let X=n.createOscillator();X.type="sawtooth",X.frequency.value=er(ve-12),X.detune.value=Oe,X.connect(re),X.start(oe),X.stop(oe+H*1.2)}}function C(U,D,H){let oe=Math.floor(U/16),re=U%16,ve=Math.floor(oe/8)%4,Oe=(ve===2?Nv:Uv)[oe%4],X=o!=="menu",k=e.music;if(X){if((re===0||re===8||re===11&&oe%2)&&_(D),(re===4||re===12)&&M(D),oe%8===7&&re>12&&M(D,.12),re%2===0?A(D,re%4===2?.085:.04):a&&A(D,.05),re===14&&oe%4===3&&A(D,.06,.2),re in Nf&&E(Oe.root+Nf[re],D,H*2.2,.27),re===2||re===7||re===10||re===15)for(let ne of Oe.notes)x(er(ne),{at:D,type:"triangle",decay:H*1.6,gain:.04,out:k})}else re===0&&w(Oe.notes,D,H*16),(re===0||re===10)&&E(Oe.root,D,H*5,.18),(re===4||re===12)&&A(D,.03),re%4===2&&p(Oe.notes[(re>>2)%4],{at:D,gain:.06,decay:.3,out:k,echo:.25});if(ve!==0)for(let[ne,Se,_e]of ve===2?kv:Ov)ne===U%32&&p(Se,{at:D,gain:X?.15:.1,decay:H*_e*1.4+.12,out:k,echo:.3})}function N(){if(!n||n.state!=="running")return;let U=60/(a?116:104)/4;for(l<n.currentTime&&(l=n.currentTime+.05);l<n.currentTime+.3;){if(i.music>0&&!s&&!r){let D=c%2?U*.12:0;C(c,l-n.currentTime+D,U)}c=(c+1)%512,l+=U}}function y(U=.4,D=.4){if(!n)return;let H=e.duck.gain;H.cancelScheduledValues(n.currentTime),H.setTargetAtTime(U,n.currentTime,.03),H.setTargetAtTime(o==="paused"?.35:1,n.currentTime+D,.35)}function T(U,D){let H=n.createDelay(1);H.delayTime.value=D;let oe=f("lowpass",2400,.5,U);return H.connect(oe),oe.connect(d(.3,H)),H}function z(U){let D=n.createBufferSource();D.buffer=e.noise,D.loop=!0;let H=d(0,e.sfx);for(let[oe,re,ve]of U)D.connect(f(oe,re,ve,H));return D.start(),H.gain}function G(){let U=d(0,e.sfx),D=d(1,U),H=f("lowpass",500,.9,D),oe=n.createWaveShaper(),re=new Float32Array(257);for(let k=0;k<re.length;k++)re[k]=Math.tanh((k/128-1)*2.2);oe.curve=re,oe.connect(H);let ve=[["sawtooth",1,.5],["square",.5,.3],["triangle",2.01,.28]].map(([k,ne,Se])=>{let _e=n.createOscillator();return _e.type=k,_e.frequency.value=45*ne,_e.connect(d(Se,oe)),_e.start(),{o:_e,type:k,ratio:ne}}),Oe=n.createOscillator();Oe.frequency.value=11;let X=d(.2,D.gain);return Oe.connect(X),Oe.start(),{output:U,lowpass:H,voices:ve,lfo:Oe,depth:X}}function L(){let U=window.AudioContext||window.webkitAudioContext;if(!U)return;n=new U;let D=n.createDynamicsCompressor();D.threshold.value=-12,D.knee.value=18,D.ratio.value=6,D.attack.value=.004,D.release.value=.22,D.connect(n.destination);let H=d(s||r?0:1,D),oe=d(i.sfx,H),re=d(1,H),ve=d(i.music*Uf,re),Oe=n.createBuffer(1,n.sampleRate*2,n.sampleRate),X=Oe.getChannelData(0);for(let k=0;k<X.length;k++)X[k]=Math.random()*2-1;e={master:H,sfx:oe,music:ve,duck:re,noise:Oe},e.sfxEcho=T(oe,.16),e.musicEcho=T(ve,.43),e.engine=G(),e.wind=z([["bandpass",650,.7]]),e.skid=z([["bandpass",2100,9],["bandpass",3300,12]]),e.boost=z([["lowpass",900,1.2]]),t=window.setInterval(N,60)}function $(){var U,D;try{n?n.state!=="running"&&!document.hidden&&((D=(U=n.resume())==null?void 0:U.catch)==null||D.call(U,()=>{})):L()}catch(H){console.info("Sound unavailable:",H.message),n=null}}let Z=()=>{n&&u(e.master.gain,s||r?0:1,.03)};return{unlock:$,setVolumes(U,D){i.sfx=U,i.music=D,n&&(u(e.sfx.gain,U),u(e.music.gain,D*Uf))},setMuted(U){s=U,Z()},setPlatformMute(U){r=U,Z()},setScene(U){U!==o&&(U==="drive"&&o!=="paused"&&(c=0),o=U,n&&u(e.duck.gain,o==="paused"?.35:1,.15))},setIntensity(U){a=U},suspend(){n==null||n.suspend()},resume(){(n==null?void 0:n.state)==="suspended"&&n.resume()},dispose(){clearInterval(t),n==null||n.close()},drive(U,{speed:D=0,top:H=25,throttle:oe=0,drift:re=0,boosting:ve=!1,pitch:Oe=1}={}){if(!n)return;let X=Ye(Math.abs(D)/H,0,1.35),k=Oe>1.9,ne=Math.min(3,Math.floor(X*4)),Se=X*4-ne,_e=k?130+X*420:(44+Se*40+ne*12)*Oe,{engine:ye}=e;for(let Le of ye.voices){let I=k?"sine":Le.type;Le.o.type!==I&&(Le.o.type=I),u(Le.o.frequency,_e*Le.ratio,.07)}u(ye.lfo.frequency,_e/4,.1),u(ye.depth.gain,k?0:.2*(1-Math.min(1,X))+.04,.1),u(ye.lowpass.frequency,k?2600:240+Se*380+oe*520+X*260,.08);let Re=k?.017+X*.023:.028+oe*.024+X*.012;u(ye.output.gain,U?Re:0,.09),u(e.wind,U?X*X*.075:0,.2),u(e.skid,U?Ye(re,0,1)*.28:0,.04),u(e.boost,U&&ve?.24:0,.06),U&&ve&&!h&&(m({type:"bandpass",freq:300,to:3200,q:.9,attack:.08,decay:.45,gain:.32}),x(90,{to:260,type:"sawtooth",attack:.05,decay:.4,gain:.07})),h=U&&ve},click(){m({type:"highpass",freq:3200,decay:.02,gain:.12}),x(520,{to:780,type:"triangle",decay:.06,gain:.2})},hover:()=>x(1250,{decay:.03,gain:.04}),denied(){x(233,{type:"triangle",decay:.13,gain:.25}),x(175,{at:.11,type:"triangle",decay:.2,gain:.25})},pickup(){x(280,{to:920,decay:.09,gain:.3}),p(72,{at:.07,gain:.24,decay:.25}),p(79,{at:.15,gain:.24,decay:.4,echo:.25})},deliver(U){let D=Math.min(Math.max(0,U-1),7);y(.35,.6),m({type:"highpass",freq:6e3,decay:.14,gain:.2}),x(196,{type:"triangle",decay:.18,gain:.25}),[72,76,79,84].forEach((H,oe)=>p(H+D,{at:oe*.065,gain:.2,decay:.35,echo:.3})),b(91+D,{at:.3,gain:.17,decay:.5}),b(96+D,{at:.37,gain:.15,decay:.7,echo:.35})},coin(){b(88,{gain:.2,decay:.18}),b(95,{at:.07,gain:.2,decay:.4})},star(){y(.4,.7),[76,79,83,86,91].forEach((U,D)=>b(U,{at:D*.06,gain:.19,decay:.45,echo:.45})),m({at:.25,type:"highpass",freq:8e3,attack:.1,decay:.5,gain:.09})},nearMiss(){m({type:"bandpass",freq:450,to:3600,q:1.6,attack:.1,decay:.22,gain:.55}),b(93,{at:.08,gain:.11,decay:.2})},crash(U){let D=Ye(U/16,.15,1);if(x(135,{to:36,decay:.28,gain:.7*D}),m({freq:2600,to:260,decay:.2+D*.18,gain:.65*D}),!(D<.45)){y(.5,.25);for(let H of[523,787,1187])x(H*(.92+Math.random()*.16),{type:"square",decay:.09+Math.random()*.1,gain:.05*D});m({at:.04,type:"highpass",freq:4200,decay:.35,gain:.18*D})}},thud(){x(155,{to:70,type:"triangle",decay:.12,gain:.32}),m({freq:900,decay:.08,gain:.28})},horn(U=1){if(!n)return;let D=n.currentTime,H=n.createGain();H.gain.setValueAtTime(1e-4,D),H.gain.exponentialRampToValueAtTime(.13*U,D+.02),H.gain.setValueAtTime(.13*U,D+.28),H.gain.exponentialRampToValueAtTime(1e-4,D+.38),H.connect(f("lowpass",1900,.7,e.sfx));for(let oe of[370,371.5,466,468]){let re=n.createOscillator();re.type="sawtooth",re.frequency.value=oe,re.connect(H),re.start(D),re.stop(D+.42)}},countdown(U){U?[79,84,88].forEach(D=>b(D,{gain:.18,decay:.6,echo:.3})):x(523,{type:"triangle",decay:.2,gain:.3})},tick:()=>x(1500,{to:1050,type:"triangle",decay:.06,gain:.24}),comboLost(){x(440,{type:"triangle",decay:.16,gain:.2}),x(311,{at:.13,type:"triangle",decay:.3,gain:.2})},gameOver(){y(.2,1.4),[76,72,69,64].forEach((U,D)=>p(U,{at:D*.17,gain:.24,decay:.5,echo:.3}));for(let U of[48,55,60])x(er(U),{at:.68,type:"triangle",attack:.03,decay:.9,gain:.13})},levelUp(){y(.25,1.2),[60,64,67,72,76,79].forEach((U,D)=>p(U,{at:D*.065,gain:.2,decay:.3}));for(let U of[72,76,79,84])b(U,{at:.42,gain:.11,decay:.9,echo:.35})}}}var je=n=>document.getElementById(n),Fv=n=>`#${n.toString(16).padStart(6,"0")}`,kf=(n,e="")=>`<svg class="i ${e}"><use href="#i-${n}"/></svg>`,Sa=[3,7,12];function Ff(){let n=[...document.querySelectorAll(".screen")],e=new Map,t=(o,a,c="textContent")=>{let l=o+c;e.get(l)!==a&&(e.set(l,a),c==="width"?je(o).style.width=a:je(o)[c]=a)},i=0,s="";return{show(...o){var c,l;for(let h of n)h.classList.toggle("show",o.includes(h.id));let a=o[o.length-1];(l=(c=document.activeElement)==null?void 0:c.blur)==null||l.call(c),a&&matchMedia("(pointer: fine)").matches&&setTimeout(()=>{var h;return(h=je(a).querySelector(".btn.primary"))==null?void 0:h.focus({preventScroll:!0})},60)},isShown:o=>je(o).classList.contains("show"),setDriving(o){je("hud").classList.toggle("show",o),document.body.classList.toggle("driving",o)},refreshCareer(){let o=Pe.data,a=oi(o.xp),c=xa(a),l=xa(a+1),h=(g,x)=>document.querySelectorAll(`[data-bind="${g}"]`).forEach(x);h("level",g=>g.textContent=a),h("bank",g=>g.textContent=tt(o.money)),h("xpbar",g=>g.style.width=`${(o.xp-c)/(l-c)*100}%`),h("xptext",g=>g.textContent=`${(l-o.xp).toLocaleString("en-US")} XP to level ${a+1}`),h("best",g=>g.textContent=tt(o.stats.bestEarnings)),h("totaldeliveries",g=>g.textContent=o.stats.deliveries),h("startotal",g=>g.textContent=`${o.tokens.length}/${wi}`);let d=yt.find(g=>g.id===o.selected),f=d&&o.owned.includes(d.id)&&Ei.some(g=>{let x=o.upgrades[d.id][g.id];return x<g.max&&o.money>=Dr(d,g,x)}),u=yt.some(g=>!o.owned.includes(g.id)&&a>=g.level&&o.money>=g.price);document.querySelectorAll('[data-action="garage"]').forEach(g=>g.classList.toggle("notify",!!(f||u)))},renderDaily(o){let a=o.challenges(),c=a.filter(g=>g.done).length,l=a.map(g=>`<li class="${g.done?"done":""}">
          <div class="row between"><span>${g.done?"\u2713 ":""}${g.text}</span><b>${tt(g.reward)}</b></div>
          <div class="bar"><i style="width:${g.progress/g.target*100}%"></i></div></li>`).join("");document.querySelectorAll('[data-bind="challenges"]').forEach(g=>g.innerHTML=l),document.querySelectorAll('[data-bind="streak"]').forEach(g=>g.textContent=`Day ${Math.max(1,o.streak)}`),document.querySelectorAll('[data-bind="challenge-count"]').forEach(g=>g.textContent=`${c}/3`),document.querySelectorAll('[data-bind="tomorrow"]').forEach(g=>g.textContent=tt(o.tomorrow));let h=Math.max(1,o.streak),d=Math.floor((h-1)/7)*7,f=[1,2,3,4,5,6,7].map(g=>{let x=d+g;return`<i class="${x<h||x===h&&o.collected?"got":x===h?"today":""}"><small>Day ${x}</small>${tt(o.bonusFor(x))}</i>`}).join("");document.querySelectorAll('[data-bind="days"]').forEach(g=>g.innerHTML=f),je("r-daily").textContent=`Daily challenges ${c}/3 \xB7 come back tomorrow for ${tt(o.tomorrow)}`;let u=je("daily-bonus");u.dataset.fresh||(u.classList.add("quiet"),u.innerHTML=`<b>Day ${Math.max(1,o.streak)} streak</b><span>Today's bonus is collected. Come back tomorrow for ${tt(o.tomorrow)}!</span>`,u.hidden=!1)},clearBonus(){delete je("daily-bonus").dataset.fresh},showBonus(o){let a=je("daily-bonus");a.dataset.fresh="1",a.classList.remove("quiet"),a.innerHTML=`<b>+${tt(o.amount)}</b><span>Your day ${o.streak} bonus is ready! Come back tomorrow for ${tt(o.tomorrow)}.</span>`,a.hidden=!1},renderGarage(o){let a=Pe.data,c=oi(a.xp),l=yt.find(x=>x.id===o),h=a.owned.includes(l.id),d=a.upgrades[l.id];je("vehicle-tabs").innerHTML=yt.map(x=>{let m=a.owned.includes(x.id),p=a.selected===x.id?`${kf("check")}Driving`:m?"Owned":c<x.level?`${kf("lock")}Level ${x.level}`:tt(x.price);return`<button class="tab ${x.id===l.id?"active":""} ${m?"owned":""}" data-action="view-vehicle" data-id="${x.id}">${x.name}<small>${p}</small></button>`}).join(""),je("v-name").textContent=l.name,je("v-blurb").textContent=l.blurb;let f=Ti(l,d),u=[["Top speed",f.speed/37],["Acceleration",f.accel/29],["Handling",(f.turn-1.5)/2.3],["Toughness",f.armor/4.2],["Nitro",f.boostTime/5.6],[`Cargo \xD7 ${f.cargo}`,f.cargo/5]];je("v-stats").innerHTML=u.map(([x,m])=>`<div class="stat"><span>${x}</span><div class="bar"><i style="width:${Ye(m,.06,1)*100}%"></i></div></div>`).join(""),je("v-paint").innerHTML=Qi.map((x,m)=>`<button class="swatch ${a.paint[l.id]===m?"active":""}" style="background:${Fv(x)}" data-action="paint" data-id="${m}" aria-label="Paint colour ${m+1}"></button>`).join(""),je("v-upgrades").innerHTML=h?Ei.map(x=>{let m=d[x.id],p=m>=x.max,b=p?0:Dr(l,x,m),_=Array.from({length:x.max},(M,A)=>`<i class="${A<m?"on":""}"></i>`).join("");return`<div class="upgrade"><div class="grow"><b>${x.name}</b><div class="hint">${x.desc}</div><div class="pips">${_}</div></div>
              <button class="btn ${!p&&a.money>=b?"primary":""}" data-action="upgrade" data-id="${x.id}" ${p||a.money<b?"disabled":""}>${p?"Max":tt(b)}</button></div>`}).join(""):'<p class="hint">Buy this vehicle to upgrade it.</p>';let g=je("v-action");g.disabled=!1,a.selected===l.id?(g.textContent="Selected",g.disabled=!0):h?g.textContent="Select":c<l.level?(g.textContent=`Level ${l.level} needed`,g.disabled=!0):(g.textContent=`Buy ${tt(l.price)}`,g.disabled=a.money<l.price),this.refreshCareer()},resetHud(o){e.clear(),s="",je("orders").innerHTML="",je("popups").innerHTML="",je("toast").classList.remove("show"),je("countdown").textContent="",je("combo").classList.remove("show"),je("hud-timer").classList.remove("low","gain"),je("hud-timer").style.display=o?"none":"",je("goal").style.display=o?"none":"",je("coins").innerHTML=""},hud(o,a,c){t("hud-money",tt(o.earnings));let l=Sa.filter(u=>o.deliveries>=u).length;e.get("stars")!==l&&(e.set("stars",l),je("goal").querySelectorAll(".i").forEach((u,g)=>u.classList.toggle("on",g<l))),t("hud-count",l<3?`${o.deliveries}/${Sa[l]}`:String(o.deliveries)),o.freeRoam||(t("hud-time",Qs(o.timeLeft)),je("hud-timer").classList.toggle("low",o.active&&o.timeLeft<11)),t("hud-speed",String(Math.round(a.speed*4.2))),t("nitro-bar",`${Math.round(a.boost*100)}%`,"width");let h=o.combo>0&&o.comboTime>0;if(je("combo").classList.toggle("show",h),h){let u=va(o.combo+1);t("combo-text",`Combo ${o.combo} \xB7 \xD7${u.toFixed(1)}`),t("combo-bar",`${o.comboTime/_a*100}%`,"width")}je("target").classList.toggle("hidden",!c),c&&(t("target-label",`${c.drop?"Deliver to":"Pick up at"} ${c.spot.name}`),t("target-dist",`${Math.round(c.distance)} m`));let d=o.carried.map(u=>u.job.id).join();d!==s&&(s=d,je("orders").innerHTML=o.carried.map(u=>{let g=Mn[u.job.type];return`<div class="order" data-job="${u.job.id}"><svg class="i" style="color:${g.css}"><use href="#i-box"/></svg>
            <div class="grow"><div class="row"><span>${u.job.drop.name}</span><b>${tt(u.job.pay)}</b></div>
            <small></small><div class="bar"><i></i></div></div></div>`}).join(""));let f=je("orders").children;o.carried.forEach((u,g)=>{let x=f[g];if(!x)return;let m=u.par-u.age,p=`${Mn[u.job.type].label} \xB7 ${m>0?`tip ${Math.ceil(m)}s`:"no tip"} \xB7 ${Math.round(u.condition*100)}%`,b=x.querySelector("small");b.textContent!==p&&(b.textContent=p);let _=x.querySelector(".bar > i");_.style.width=`${u.condition*100}%`,_.style.background=u.condition>.6?"#8fe394":u.condition>.3?"var(--yellow)":"var(--red)"})},popup(o,a="",c=!1){let l=document.createElement("div");l.className=`popup${c?" small":""}`;let h=document.createElement("b");h.textContent=o;let d=document.createElement("span");d.textContent=a,l.append(h,d);let f=je("popups");f.querySelectorAll(c?".popup.small":".popup:not(.small)").forEach(u=>u.remove()),f.append(l),l.addEventListener("animationend",()=>l.remove())},toast(o,a=2.8){let c=je("toast");c.textContent=o,c.classList.add("show"),clearTimeout(i),i=setTimeout(()=>c.classList.remove("show"),a*1e3)},countdown(o){let a=je("countdown");a.textContent=o,a.classList.remove("tick"),o&&(a.offsetWidth,a.classList.add("tick"))},setSound(o){document.body.classList.toggle("muted",o)},keyHint(o){je("keyhint").classList.toggle("show",o)},coins(o){let a=je("coins"),c=je("hud-money").getBoundingClientRect();for(let l=0;l<o;l++){let h=document.createElement("div");h.innerHTML='<svg class="coin"><use href="#i-coin"/></svg>';let d=h.firstChild;a.append(d);let f=window.innerWidth/2+(Math.random()-.5)*160,u=window.innerHeight*.45+(Math.random()-.5)*100,g=d.animate([{transform:`translate(${window.innerWidth/2}px, ${window.innerHeight*.55}px) scale(0.4)`},{transform:`translate(${f}px, ${u}px) scale(1.15)`,offset:.35},{transform:`translate(${c.left}px, ${c.top}px) scale(0.7)`}],{duration:650+l*45,easing:"cubic-bezier(0.4, 0, 0.7, 1)",fill:"both"});g.onfinish=()=>d.remove()}},bumpMoney(){let o=je("hud-money").parentElement;o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump")},hurt(){let o=je("vignette");o.classList.remove("hurt"),o.offsetWidth,o.classList.add("hurt")},speedLines(o){let a=o.toFixed(1);e.get("lines")!==a&&(e.set("lines",a),je("speedlines").style.opacity=a)},results(o,{isBest:a,levelBefore:c,ended:l}){let h=oi(Pe.data.xp);je("r-title").textContent=o.freeRoam?"Drive over":l?"Shift over":"Time's up!";let d=Sa.filter(p=>o.deliveries>=p).length;je("r-rating").innerHTML=[0,1,2].map(p=>`<svg class="i ${p<d?"on":""}" style="animation-delay:${.25+p*.22}s"><use href="#i-star"/></svg>`).join(""),je("r-rating").title="Stars at 3, 7 and 12 deliveries",je("r-best").classList.toggle("show",a),je("r-deliveries").textContent=o.deliveries,je("r-combo").textContent=o.bestCombo,je("r-near").textContent=o.nearMisses,je("r-stars").textContent=o.stars;let f=yt.filter(p=>p.level>c&&p.level<=h).map(p=>p.name),u=Sa[d];je("r-unlock").textContent=f.length?`Level up! New in the garage: ${f.join(", ")}`:h>c?"Level up!":u?`Make ${u} deliveries for ${d+1} star${d?"s":""}`:"Three-star shift!",this.refreshCareer();let g=je("r-earn"),x=performance.now(),m=p=>{let b=Ye((p-x)/900,0,1);g.textContent=tt(o.earnings*(1-(1-b)**3)),b<1&&requestAnimationFrame(m)};g.textContent=tt(0),requestAnimationFrame(m)},loaded(){je("loading").classList.add("done")},fail(o){var a;je("loading-text").textContent=o,(a=document.querySelector(".loader"))==null||a.remove()}}}var zf=new Map;function tr(n,e){let t=zf.get(n);if(!t){let i=e();t=i.index?i.toNonIndexed():i,t.computeVertexNormals(),zf.set(n,t)}return t}var zv=()=>tr("box",()=>new Yi(1,1,1)),Ea=new ht,Bf=new Qe,Bv=new Wn,Hv=new bn,Vv=new W,Gv=new W,Ai=new W,Ta=new Je,st=class{constructor(){this.pos=[],this.norm=[],this.col=[],this.base=null}add(e,t,i,s,r,o,a,c,l=0,h=0,d=0){Ea.compose(Vv.set(t,i,s),Bv.setFromEuler(Hv.set(l,h,d,"YXZ")),Gv.set(r,o,a)),this.base&&Ea.premultiply(this.base),Bf.getNormalMatrix(Ea),Ta.set(c);let f=e.attributes.position,u=e.attributes.normal;for(let g=0;g<f.count;g++)Ai.fromBufferAttribute(f,g).applyMatrix4(Ea),this.pos.push(Ai.x,Ai.y,Ai.z),Ai.fromBufferAttribute(u,g).applyMatrix3(Bf).normalize(),this.norm.push(Ai.x,Ai.y,Ai.z),this.col.push(Ta.r,Ta.g,Ta.b);return this}box(e,t,i,s,r,o,a,c=0,l=0,h=0){return this.add(zv(),e,t,i,s,r,o,a,l,c,h)}cyl(e,t,i,s,r,o,a,c=8,l=0,h=0,d=0){let f=s/r,u=tr(`cyl${f.toFixed(2)}_${c}`,()=>new Ws(f,1,1,c));return this.add(u,e,t,i,r,o,r,a,l,h,d)}ball(e,t,i,s,r,o=1,a=0){let c=tr(`ico${a}`,()=>new ra(1,a));return this.add(c,e,t,i,s,s*o,s,r,0,e*1.7+i,0)}plane(e,t,i,s,r,o,a=0){let c=tr("plane",()=>new Cn(1,1).rotateX(-Math.PI/2));return this.add(c,e,t,i,s,1,r,o,0,a,0)}quad(e,t,i,s,r,o,a=0){let c=tr("quad",()=>new Cn(1,1));return this.add(c,e,t,i,s,r,1,o,0,a,0)}roof(e,t,i,s,r,o,a,c=0){let l=tr("roof",()=>{let h=[-.5,0,.5],d=[.5,0,.5],f=[.5,0,-.5],u=[-.5,0,-.5],g=[-.5,1,0],x=[.5,1,0],m=[h,d,x,h,x,g,f,u,g,f,g,x,d,f,x,u,h,g],p=new Et;return p.setAttribute("position",new at(m.flat(),3)),p});return this.add(l,e,t,i,s,r,o,a,0,c,0)}get empty(){return this.pos.length===0}build(){let e=new Et;e.setAttribute("position",new at(this.pos,3));let t=new Int8Array(this.norm.length);for(let s=0;s<t.length;s++)t[s]=Math.round(this.norm[s]*127);let i=new Uint8Array(this.col.length);for(let s=0;s<i.length;s++)i[s]=Math.round(Math.min(1,this.col[s])*255);return e.setAttribute("normal",new kt(t,3,!0)),e.setAttribute("color",new kt(i,3,!0)),e.computeBoundingSphere(),this.pos=[],this.norm=[],this.col=[],e}mesh(e,{cast:t=!1,receive:i=!1}={}){let s=new rt(this.build(),e);return s.castShadow=t,s.receiveShadow=i,s}};var jt=46/2,ts=.16+.012,ze={asphalt:4869987,line:16052710,yellow:16763196,sidewalk:14275788,curb:12169896,grass:8177242,grassDark:6532425,path:15324069,paving:15255974,concrete:12567500,sand:15915417,water:3519704,trunk:9067067,pole:4936038,white:16513781,glass:4091806,door:5913395,wood:12618324},Wv=[9418974,15906208,11064762,16175494,12825057,10474454,15262422,15769228],Xv=[16747109,16765286,8117429,8565247,16027569,11771355,16773584,8440772],wa=[15022416,2001125,3055195,16088064,9323693,35195],qv=[16774112,16766914,13625599,14283472,16773032,15325437],$v=[13062470,9064317,4026254,5991255,11887919],Vf=[5810500,7323466,4166741,9225791,16752237],Ca=["Bean Machine","Pixel Pizza","Noodle Nest","Book Burrow","Petal Pushers","Sushi Sprint","Toy Rocket","Daily Crumb","Vinyl Vault","Gadget Garage","Taco Orbit","Scoop City","Fresh Basket","Paws & Co","Thread Theory","Burger Bloom","Clockwork Cafe","Kite Shop","Sunny Pharmacy","Donut Den","Paint Parlour","Cycle Works","Cheese Wheel","Mango Juice Bar"],Aa=["Apex Tower","Meridian Plaza","Orchid Offices","Summit House","Lumen Building","Harbor Exchange","Cobalt Center","Atlas Suites","Nimbus Tower","Quartz Court","Beacon Hall","Vertex Labs","Juniper Heights","Solstice One","Keystone Bank","Halcyon Hotel"],Gf=["Maple Lane","Willow Way","Clover Close","Birch Avenue","Poppy Row","Cedar Walk"],jl=[{ry:Math.PI,at:(n,e)=>[n,-jt+e],out:[0,-1]},{ry:Math.PI/2,at:(n,e)=>[jt-e,n],out:[1,0]},{ry:0,at:(n,e)=>[-n,jt-e],out:[0,1]},{ry:-Math.PI/2,at:(n,e)=>[-jt+e,-n],out:[-1,0]}];function Yv(){var r;let n=document.createElement("canvas");n.width=1024,n.height=1024;let e=n.getContext("2d"),t=12,i=()=>{Ca.forEach((o,a)=>{let c=a%2*512,l=Math.floor(a/2)*(1024/t),h=1024/t,d=["#23284a","#8f2346","#0f6b62","#5b2a86","#b4531a","#1d4f8c"][a%6];e.fillStyle=d,e.fillRect(c,l,512,h),e.strokeStyle="#ffe9a8",e.lineWidth=5,e.strokeRect(c+7,l+7,498,h-14),e.fillStyle="#fffaf0",e.textAlign="center",e.textBaseline="middle",e.font='50px "Lilita One", "Trebuchet MS", sans-serif',e.fillText(o.toUpperCase(),c+256,l+h/2+3,470)})};i();let s=new si(n);return s.colorSpace=An,s.anisotropy=4,(r=document.fonts)==null||r.load('50px "Lilita One"').then(()=>{i(),s.needsUpdate=!0},()=>{}),{texture:s,rows:t}}function jv(n="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,2,32,32,31);return s.addColorStop(0,n),s.addColorStop(1,e),i.fillStyle=s,i.fillRect(0,0,64,64),new si(t)}var Zl=class{constructor(e=20){this.size=e,this.cells=new Map,this.stamp=0,this.result=[]}insert(e,t,i,s,r){let o=this.size;for(let a=Math.floor(t/o);a<=Math.floor(i/o);a++)for(let c=Math.floor(s/o);c<=Math.floor(r/o);c++){let l=a*1e3+c;this.cells.has(l)||this.cells.set(l,[]),this.cells.get(l).push(e)}}box(e,t,i,s,r=10){let o={box:!0,minX:e-i/2,maxX:e+i/2,minZ:t-s/2,maxZ:t+s/2,h:r};this.insert(o,o.minX,o.maxX,o.minZ,o.maxZ)}circle(e,t,i,s){this.insert({box:!1,x:e,z:t,r:i,h:s},e-i,e+i,t-i,t+i)}query(e,t,i){let s=this.size,r=this.result;r.length=0;let o=++this.stamp;for(let a=Math.floor((e-i)/s);a<=Math.floor((e+i)/s);a++)for(let c=Math.floor((t-i)/s);c<=Math.floor((t+i)/s);c++){let l=this.cells.get(a*1e3+c);if(l)for(let h of l)h.stamp!==o&&(h.stamp=o,r.push(h))}return r}blocked(e,t,i){return this.query(e,t,i).some(s=>{if(!s.box)return Math.hypot(e-s.x,t-s.z)<i+s.r;let r=e-Math.max(s.minX,Math.min(e,s.maxX)),o=t-Math.max(s.minZ,Math.min(t,s.maxZ));return r*r+o*o<i*i})}};function Wf(n){let e=Ks(20240517),t=new Zl,i=[],s=[],r=[],o=[],a=[],c={solid:new tn({vertexColors:!0,flatShading:!0}),ground:new tn({vertexColors:!0}),glass:new ri({vertexColors:!0,shininess:90,specular:8952251}),lit:new Ct({color:5013422}),lamp:new Ct({color:16774869})},l=Array.from({length:9},()=>({solid:new st,glass:new st,lit:new st})),h=(F,q)=>{let le=Math.min(2,Math.max(0,Math.floor((F+210)/420*3))),S=Math.min(2,Math.max(0,Math.floor((q+210)/420*3)));return l[S*3+le]},d=new st,f=new st,u=new st,g=[],x=Yv(),m=[],p=[],b=(F,q,le,S,v,V)=>{let J=Ca.indexOf(q),K=J%2*.5,j=1-Math.floor(J/2)/x.rows,Ee=j-1/x.rows,we=[[-S/2,le-v/2,K,Ee],[S/2,le-v/2,K+.5,Ee],[S/2,le+v/2,K+.5,j],[-S/2,le-v/2,K,Ee],[S/2,le+v/2,K+.5,j],[-S/2,le+v/2,K,j]],be=new W;for(let[Ae,Ve,Te,Ke]of we)be.set(Ae,Ve,V).applyMatrix4(F),m.push(be.x,be.y,be.z),p.push(Te,Ke)},_=(F,q,le=1,S=!0)=>{let v=h(F,q).solid,V=It(e,Vf);v.cyl(F,1.1*le,q,.22*le,.32*le,2.2*le,ze.trunk,6),e()<.35?(v.cyl(F,2.8*le,q,.05,1.7*le,2.2*le,V,7),v.cyl(F,3.9*le,q,.05,1.3*le,1.9*le,V,7)):(v.ball(F,3.1*le,q,1.65*le,V,.9),v.ball(F+.6*le,3.9*le,q-.3*le,1.05*le,V)),S&&t.circle(F,q,.42*le)},M=(F,q)=>{let le=h(F,q).solid,S=it(e,-.15,.15);le.cyl(F,2.4,q,.18,.3,4.8,ze.wood,6,0,0,S);let v=F-Math.sin(S)*2.4;for(let V=0;V<6;V++){let J=V/6*pn;le.box(v+Math.cos(J)*1.1,4.75,q+Math.sin(J)*1.1,2.3,.1,.6,4171866,-J,0,-.28)}},A=(F,q,le=.7)=>h(F,q).solid.ball(F,le*.6,q,le,It(e,Vf),.75),E=(F,q,le)=>{let S=h(F,q).solid;S.box(F,.65,q,2,.12,.6,ze.wood,le),S.box(F-Math.sin(le)*.3,1.05,q-Math.cos(le)*.3,2,.5,.1,ze.wood,le),S.box(F,.4,q,1.8,.4,.1,ze.pole,le),t.circle(F,q,.7)},w=(F,q,le)=>{let S=h(F,q).solid;S.cyl(F,1.3,q,.06,.06,2.6,ze.white,5),S.cyl(F,2.75,q,.05,1.7,.7,le,8),S.cyl(F,.85,q,.75,.75,.1,ze.white,8),t.circle(F,q,.5)},C=(F,q,le,S=.16)=>a.push({type:F,x:q,z:le,y:S}),N=(F,q,le,S)=>{let v=h(F,q).solid;v.cyl(F,2.9,q,.1,.16,5.8,ze.pole,6);let V=F+le*1.2,J=q+S*1.2;v.box(F+le*.6,5.75,q+S*.6,le?1.3:.12,.12,S?1.3:.12,ze.pole),v.box(V,5.66,J,.7,.22,.7,ze.pole),u.box(V,5.52,J,.52,.12,.52,16777215),g.push([V,J]),t.circle(F,q,.22)},y=(F,q,le,S,v,V,J,K,j=2.6)=>{let Ee=[[0,v/2+.03,S,0],[0,-v/2-.03,S,Math.PI],[S/2+.03,0,v,Math.PI/2],[-S/2-.03,0,v,-Math.PI/2]];for(let[we,be,Ae,Ve]of Ee){let Te=Math.max(1,Math.floor(Ae/j)),Ke=Ae/Te;for(let Xe=0;Xe<J;Xe++)for(let He=0;He<Te;He++){let B=-Ae/2+Ke*(He+.5),ie=q+we+Math.cos(Ve)*B,xe=le+be-Math.sin(Ve)*B;(e()<.42?F.lit:F.glass).quad(ie,V+Xe*K,xe,Ke*.62,K*.55,ze.glass,Ve)}}},T=(F,q,le,S)=>{let v=h(F,q),V=v.solid,J=It(e,Wv),K=4+Math.floor(e()*8),j=3.6+K*2.8;if(V.box(F,.16+1.7,q,le+.4,3.4,S+.4,6054780),V.box(F,.16+3.4+(j-3.4)/2,q,le,j-3.4,S,J),y(v,F,q,le+.4,S+.4,1.8,1,3,3.4),y(v,F,q,le,S,5.4,K-1,2.8),V.box(F,j+.35,q,le+.5,.5,S+.5,ze.white),e()<.6){let Ee=le*.55,we=it(e,2,6);V.box(F,j+.6+we/2,q,Ee,we,S*.55,J),y(v,F,q,Ee,S*.55,j+.6+we/2,1,2.6),V.cyl(F,j+we+2.2,q,.06,.12,3,ze.pole,5),u.box(F,j+we+3.8,q,.3,.3,.3,16777215)}else V.box(F-le*.22,j+1.2,q+S*.18,2.4,1.2,2.4,ze.concrete),V.cyl(F+le*.22,j+1.6,q-S*.2,1.1,1.1,2,11887919,8);return t.box(F,q,le+.4,S+.4,j),i.push({x:F,z:q,w:le,d:S,color:J}),j},z=(F,q,le,S,v)=>{let V=new ht().makeRotationY(S).setPosition(q,0,le);F.solid.base=F.glass.base=F.lit.base=V,v(F.solid,V),F.solid.base=F.glass.base=F.lit.base=null},G=0,L=(F,q,le,S)=>{let v=jl[le],V=9,J=8,[K,j]=v.at(S,5+V/2),Ee=F+K,we=q+j,be=h(Ee,we),Ae=It(e,Xv),Ve=It(e,wa),Te=Ca[G++%Ca.length],Ke=it(e,5.4,8.6);z(be,Ee,we,v.ry,(ie,xe)=>{let fe=V/2;ie.box(0,.16+Ke/2,0,J,Ke,V,Ae),ie.box(0,Ke+.4,0,J+.3,.45,V+.3,ze.white),ie.box(0,Ke+.85,-1,2.2,.6,1.6,ze.concrete),be.lit.quad(-2.2,1.6,fe+.03,2.8,2.2,16777215),be.lit.quad(2.2,1.6,fe+.03,2.8,2.2,16777215),ie.box(0,1.3,fe+.02,1.2,2.4,.12,ze.door),ie.box(-2.2,.36,fe+.1,3.1,.36,.25,ze.white),ie.box(2.2,.36,fe+.1,3.1,.36,.25,ze.white);for(let De=0;De<8;De++)ie.box(-3.5+De,3.15,fe+.65,1,.14,1.45,De%2?ze.white:Ve,0,.32);if(Ke>6.2)for(let De of[-2.4,0,2.4])(e()<.5?be.lit:be.glass).quad(De,Ke-1.1,fe+.03,1.4,1.2,ze.glass);b(xe,Te,4.15,6.6,1.15,fe+.12)});let Xe=le%2===1;t.box(Ee,we,Xe?V:J,Xe?J:V,Ke),i.push({x:Ee,z:we,w:Xe?V:J,d:Xe?J:V,color:Ae});let[He,B]=v.at(S,-3.4);r.push({name:Te,x:F+He,z:q+B,kind:"shop"})},$=3,Z=(F,q,le,S,v)=>{let V=jl[le],[J,K]=V.at(S,10.5),j=F+J,Ee=q+K,we=h(j,Ee),be=It(e,qv),Ae=It(e,$v),Ve=8.4,Te=7.4,Ke=it(e,3.6,4.8);z(we,j,Ee,V.ry,fe=>{let De=Te/2;fe.box(0,.16+Ke/2,0,Ve,Ke,Te,be),fe.roof(0,Ke+.16,0,Ve+.9,2.6,Te+.9,Ae),fe.box(2.2,Ke+1.9,-1,.8,1.8,.8,10902088),fe.box(0,1.3,De+.02,1.2,2.3,.14,Ae),fe.box(0,2.65,De+.45,2,.14,1.1,ze.white);for(let O of[-2.6,2.6])fe.box(O,1.9,De+.02,1.75,1.55,.08,ze.white),(e()<.55?we.lit:we.glass).quad(O,1.9,De+.08,1.45,1.25,ze.glass),fe.box(O,.95,De+.25,1.8,.3,.4,ze.wood),fe.ball(O-.4,1.2,De+.25,.26,16740241),fe.ball(O+.4,1.2,De+.25,.26,16765503);for(let O of[-1,1])(e()<.4?we.lit:we.glass).quad(O*(Ve/2+.03),1.9,0,1.6,1.3,ze.glass,O*Math.PI/2)});let Xe=le%2===1;t.box(j,Ee,Xe?Te:Ve,Xe?Ve:Te,Ke+2),i.push({x:j,z:Ee,w:Xe?Te:Ve,d:Xe?Ve:Te,color:Ae});for(let fe=4.4;fe<6.9;fe+=.8){let[De,O]=V.at(S,fe);h(j,Ee).solid.box(F+De,ts+.02,q+O,Xe?.6:1.2,.05,Xe?1.2:.6,ze.path)}for(let fe=-4;fe<=4;fe++){if(Math.abs(fe)<2)continue;let[De,O]=V.at(S+fe,4.3);h(j,Ee).solid.box(F+De,.55,q+O,Xe?.1:.22,.8,Xe?.22:.1,ze.white)}for(let fe of[-3.4,3.4]){let[De,O]=V.at(S+fe,5.6);A(F+De,q+O,.6)}let[He,B]=V.at(S+1.8,3);C("mailbox",F+He,q+B);let[ie,xe]=V.at(S,-3.4);r.push({name:`${$+=4} ${v}`,x:F+ie,z:q+xe,kind:"home"})},U={R:ze.grass,P:ze.grass,C:ze.paving,D:ze.concrete,Z:ze.paving,W:9278115},D=0,H=0;for(let F=0;F<7;F++)for(let q=0;q<7;q++){let le=js[F][q],S=ut(q)+60/2,v=ut(F)+60/2,J=h(S,v).solid;d.box(S,.16/2,v,jt*2,.16,jt*2,ze.sidewalk),d.plane(S,ts,v,(jt-4)*2,(jt-4)*2,U[le]);for(let K of[-1,1])d.box(S,.16/2+.005,v+K*(jt-.15),jt*2,.16,.3,ze.curb),d.box(S+K*(jt-.15),.16/2+.006,v,.3,.16,jt*2,ze.curb);if(jl.forEach((K,j)=>{for(let Ee of[-11.5,11.5]){let[we,be]=K.at(Ee,.8);N(S+we,v+be,K.out[0],K.out[1])}if(e()<.5){let[Ee,we]=K.at(it(e,-7,7),1.1);C("hydrant",S+Ee,v+we)}if(e()<.45){let[Ee,we]=K.at(it(e,-17,-14),2.6);C("bin",S+Ee,v+we)}if((le==="D"||le==="C")&&j%2===0)for(let Ee of[-5,5]){let[we,be]=K.at(Ee,1.8);J.box(S+we,.45,v+be,1.3,.6,1.3,ze.concrete),_(S+we,v+be,.75)}}),le==="D")if(e()<.22){T(S,v,24,24),r.push({name:Aa[D++%Aa.length],x:S,z:v+jt+3.4,kind:"office"});for(let[K,j]of[[-16,-16],[16,16],[-16,16],[16,-16]])_(S+K,v+j,.9);o.push([S+15.5,v])}else{for(let K of[-1,1])for(let j of[-1,1])T(S+K*10.6,v+j*10.6,it(e,11,13.5),it(e,11,13.5)),K===j&&r.push({name:Aa[D++%Aa.length],x:S+K*10.6,z:v+j*(jt+3.4),kind:"office"});C("crate",S+2,v+6),C("crate",S-2.2,v-7),C("bin",S+7,v+2),o.push([S,v])}else if(le==="C"){let K=Math.floor(e()*4);for(let j=0;j<4;j++)j===K?L(S,v,j,0):(L(S,v,j,-4.2),L(S,v,j,4.2));for(let[j,Ee]of[[-1,-1],[1,-1],[-1,1],[1,1]])e()<.5?w(S+j*13.5,v+Ee*13.5,It(e,wa)):_(S+j*14,v+Ee*14,1),A(S+j*11,v+Ee*17,.8);C("crate",S-4,v+3),C("crate",S-4,v+4.4),C("crate",S+4,v-4),o.push([S,v])}else if(le==="R"){let K=Gf[H++%Gf.length];for(let j of[0,2])for(let Ee of[-9.6,9.6])Z(S,v,j,Ee,K);for(let j of[1,3])Z(S,v,j,0,K);s.push({x:S,z:v,w:38,d:38}),_(S,v,1.25);for(let j=0;j<5;j++)A(S+it(e,-5,5),v+it(e,-5,5),it(e,.5,.9));o.push([S+3.5,v-3.5])}else if(le==="P"){s.push({x:S,z:v,w:38,d:38}),d.plane(S,ts+.008,v,38,6,ze.path),d.plane(S,ts+.012,v,6,38,ze.path);let K=S+10,j=v-10;d.add(new sa(1,20).rotateX(-Math.PI/2).toNonIndexed(),K,ts+.016,j,6.4,1,6.4,ze.water);for(let Ee=0;Ee<18;Ee++){let we=Ee/18*pn;J.ball(K+Math.cos(we)*6.5,.3,j+Math.sin(we)*6.5,.55,11120056,.7)}t.circle(K,j,6.6,.5);for(let[Ee,we]of[[-15,-15],[-8,-13],[-14,-7],[-16,12],[-9,16],[-8,8],[8,9],[15,15],[16,7],[7,16],[17,-17],[-17,-1.5-3]])_(S+Ee,v+we,it(e,.9,1.35));E(S-4.2,v+9,Math.PI/2),E(S+9,v+4.2,Math.PI),E(S-10,v-4.2,0);for(let Ee=0;Ee<40;Ee++){let we=it(e,4,18)*(e()<.5?-1:1),be=it(e,4,18);J.ball(S+we,.3,v+be,.16,It(e,[16740241,16765503,16777215,11766015]))}o.push([S-13,v+3.5],[S+3.5,v-16]),r.push({name:"Greenleaf Park",x:S,z:v+jt+3.4,kind:"park"})}else if(le==="Z"){for(let K=-3;K<=3;K++)for(let j=-3;j<=3;j++)(K+j)%2&&d.plane(S+K*5.4,ts+.006,v+j*5.4,5.4,5.4,15982013);J.cyl(S,.6,v,5.4,5.8,1,ze.white,12),J.cyl(S,1.12,v,4.8,4.8,.12,ze.water,12),J.cyl(S,2.4,v,.7,1,2.6,ze.white,8),J.cyl(S,3.8,v,2.2,1,.55,ze.white,10),J.cyl(S,4.12,v,1.9,1.9,.1,ze.water,10),J.cyl(S,4.9,v,.25,.4,1.5,ze.white,6),J.ball(S,5.9,v,.55,ze.yellow,1,1),t.circle(S,v,5.8),i.push({x:S,z:v,w:9,d:9,color:ze.water});for(let[K,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])_(S+K*16,v+j*16,1.2),w(S+K*12,v+j*14.5,It(e,wa)),E(S+K*10,v+j*4,K*Math.PI/-2);o.push([S+9,v],[S-9,v]),r.push({name:"Fountain Plaza",x:S,z:v-jt-3.4,kind:"park"})}else if(le==="W"){let K=v-10.5;J.box(S,4.2,K,30,8.4,13,5793702),J.roof(S,8.4,K,31,2.4,14,3489126);for(let j of[-9,0,9]){J.box(S+j,2.4,K+6.55,6,4.6,.15,14146534);for(let Ee=0;Ee<6;Ee++)J.box(S+j,.8+Ee*.75,K+6.65,6,.08,.06,10133941);u.box(S+j,5.2,K+6.75,1.4,.22,.2,16777215)}J.box(S,6.6,K+6.6,15,1.9,.2,ze.yellow),J.box(S,6.6,K+6.75,1.35,1.35,.15,ze.wood),J.box(S,6.6,K+6.84,.24,1.35,.05,ze.white);for(let j of[-1,1])for(let Ee=0;Ee<3;Ee++)J.box(S+j*(2.2+Ee*1.5),6.6,K+6.75,1,.35,.1,3489126);t.box(S,K,30,13,11),i.push({x:S,z:K,w:30,d:13,color:5793702});for(let j=-2;j<=2;j++)d.plane(S+j*5.2-2.6,ts+.008,v+3.5,.18,7,ze.line);for(let j=0;j<9;j++){let Ee=S+14+j%3*1.6-1,we=v-1+Math.floor(j/3)*1.7;J.box(Ee,.85,we,1.35,1.35,1.35,ze.wood),J.box(Ee,1.54,we,.25,.04,1.36,ze.white)}t.box(S+14.6,v+.7,4.8,5),C("cone",S-12,v+6),C("cone",S-12,v+9),C("cone",S-12,v+12),C("crate",S-15,v),_(S-17,v+17,1),_(S+17,v+17,1),r.push({name:"Rush Depot",x:S,z:v+jt+3.4,kind:"depot"})}}let oe=434;d.plane(0,0,0,oe,oe,ze.asphalt);for(let F=0;F<=7;F++){let q=ut(F);for(let le=0;le<7;le++){let S=ut(le)+14/2,v=46;for(let V=5;V<v-4;V+=4)f.plane(q,.025,S+V+.5,.28,2.2,ze.yellow),f.plane(S+V+.5,.025,q,2.2,.28,ze.yellow);for(let V of[-6.4,6.4])f.plane(q+V,.024,S+v/2,.16,v,ze.line),f.plane(S+v/2,.024,q+V,v,.16,ze.line);for(let[V,J]of[[S,1],[S+v,-1]]){for(let K=-5.2;K<=5.3;K+=1.3)f.plane(q+K,.027,V+J*1.7,.7,2.6,ze.line),f.plane(V+J*1.7,.027,q+K,2.6,.7,ze.line);f.plane(q+J*3.4,.028,V+J*4,6,.4,ze.line),f.plane(V+J*4,.028,q-J*3.4,.4,6,ze.line)}}}let re={z:new Ct({color:3407735}),x:new Ct({color:16726843})},ve=new st,Oe=new st;for(let F=1;F<7;F++)for(let q=1;q<7;q++)for(let le of[-1,1]){let S=ut(F)+le*7.6,v=ut(q)+le*7.6,V=h(S,v).solid;V.cyl(S,2.2,v,.12,.16,4.4,ze.pole,6),V.box(S,4.7,v,.7,.95,.7,2303546);for(let J of[-1,1])ve.box(S,4.7,v+J*.37,.34,.34,.08,16777215),Oe.box(S+J*.37,4.7,v,.08,.34,.34,16777215);t.circle(S,v,.2)}let X=210+14/2;for(let F of[-1,1]){d.box(0,.06,F*(X+3.5),(X+7)*2,.12,7,ze.sidewalk),d.box(F*(X+3.5),.061,0,7,.12,X*2,ze.sidewalk);for(let q=-224;q<224;q+=4){let le=Math.round((q+224)/4)%2?ze.white:15225418;h(q,F*224).solid.box(q+2,.55,F*(224+.4),3.96,.9,.8,le),h(F*224,q).solid.box(F*(224+.4),.55,q+2,.8,.9,3.96,le)}d.box(0,-.4,F*236,496,.6,22,ze.sand),d.box(F*236,-.401,0,22,.6,450,ze.sand);for(let q=-200;q<=200;q+=27)M(q+it(e,-6,6),F*(224+it(e,6,16))),M(F*(224+it(e,6,16)),q+it(e,-6,6))}o.push([X+3,X+3],[-X-3,X+3],[X+3,-X-3],[-X-3,-X-3],[0,-X-3.5],[X+3.5,30],[-X-3.5,-30]);let k=new st;for(let F=0;F<26;F++){let q=F/26*pn+it(e,-.1,.1),le=it(e,430,560),S=it(e,14,36),v=Math.cos(q)*le,V=Math.sin(q)*le;k.cyl(v,S/2-3,V,S*.7,S*2.4,S,6263160,9),k.ball(v,S-5,V,S*.75,6988655,.55,1),k.ball(v+S*1.1,S*.3,V-S*.6,S*.9,5604703,.6,1)}for(let F=0;F<12;F++){let q=it(e,0,pn),le=it(e,285,360),S=Math.cos(q)*le,v=Math.sin(q)*le;k.box(S,0,v,7,1.6,2.8,It(e,wa),q),k.cyl(S,3.6,v,.12,.12,6,ze.white,5),k.cyl(S+Math.cos(q),4,v-Math.sin(q),.05,1.9,4.6,ze.white,3)}let ne=new Gt;for(let F of l)F.solid.empty||ne.add(F.solid.mesh(c.solid,{cast:!0,receive:!0})),F.glass.empty||ne.add(F.glass.mesh(c.glass)),F.lit.empty||ne.add(F.lit.mesh(c.lit));ne.add(d.mesh(c.ground,{receive:!0}));let Se=new tn({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});ne.add(f.mesh(Se,{receive:!0})),ne.add(k.mesh(c.solid)),ne.add(u.mesh(c.lamp)),ne.add(ve.mesh(re.z)),ne.add(Oe.mesh(re.x));let _e=new Et;_e.setAttribute("position",new at(m,3)),_e.setAttribute("uv",new at(p,2)),_e.computeVertexNormals();let ye=new Ct({map:x.texture});ne.add(new rt(_e,ye));let Re=new Ct({map:jv("rgba(255,214,140,0.85)"),transparent:!0,opacity:0,depthWrite:!1,blending:ks}),Le=new Vs(new Cn(11,11).rotateX(-Math.PI/2),Re,g.length),I=new ht;g.forEach(([F,q],le)=>Le.setMatrixAt(le,I.makeTranslation(F,.16+.06,q))),Le.visible=!1,ne.add(Le),ne.matrixAutoUpdate=!1,ne.traverse(F=>{F.updateMatrix(),F.matrixAutoUpdate=!1}),n.add(ne);let Q={value:0},ae=new ri({color:ze.water,flatShading:!0,shininess:70,specular:5601177});ae.onBeforeCompile=F=>{F.uniforms.uTime=Q,F.vertexShader=`uniform float uTime;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       transformed.y += sin(position.x * 0.09 + uTime * 1.3) * 0.28 + cos(position.z * 0.11 + uTime) * 0.28;`)};let ce=new rt(new Cn(1800,1800,130,130).rotateX(-Math.PI/2),ae);ce.position.y=-1.15,n.add(ce);let de=o.filter(([F,q])=>!t.blocked(F,q,1.2));for(let F=de.length-1;F>0;F--){let q=Math.floor(e()*(F+1));[de[F],de[q]]=[de[q],de[F]]}let Ie=de.slice(0,wi);return{group:ne,colliders:t,footprints:i,greens:s,addresses:r,tokenSpots:Ie,knockables:a,lightMats:re,materials:c,pools:Le,signMaterial:ye,spawn:{x:0,z:ut(5)+60/2+9,heading:0},update(F){Q.value=F}}}function Zv(){let n=new st().box(0,.06,0,.75,.12,.75,2830402).cyl(0,.62,0,.07,.3,1,16742938,8).cyl(0,.66,0,.16,.21,.2,16777215,8),e=new st().cyl(0,.45,0,.24,.28,.9,15221311,8).ball(0,.92,0,.26,15221311).box(0,.55,0,.75,.2,.2,12857390).cyl(0,.07,0,.36,.36,.14,12857390,8),t=new st().cyl(0,.55,0,.42,.34,1.1,4034411,9).cyl(0,1.16,0,.47,.47,.13,2910799,9),i=new st().box(0,.6,0,1.15,1.15,1.15,13209426).box(0,1.19,0,.22,.03,1.16,16181185).box(0,.6,.585,1.16,.18,.02,10250808).box(0,.6,-.585,1.16,.18,.02,10250808),s=new st().box(0,.45,0,.12,.9,.12,7031350).box(0,1.05,0,.5,.42,.75,3108817).box(.28,1.25,.1,.05,.34,.12,15221311);return{cone:n,hydrant:e,bin:t,crate:i,mailbox:s}}function Xf(n,e){let t=Zv(),i=new tn({vertexColors:!0,flatShading:!0}),s={},r={},o=e.map(l=>{var d;let h=r[l.type]=((d=r[l.type])!=null?d:-1)+1;return Lt(lt({},l),{index:h,hx:l.x,hy:l.y,hz:l.z,vx:0,vy:0,vz:0,rx:0,ry:(l.x*7.3+l.z)%6.28,rz:0,wx:0,wz:0,state:0,t:0})});for(let[l,h]of Object.entries(r)){let d=new Vs(t[l].build(),i,h+1);d.instanceMatrix.setUsage(Ir),d.castShadow=!0,d.frustumCulled=!1,s[l]=d,n.add(d)}let a=new Xt,c=l=>{a.position.set(l.x,l.y,l.z),a.rotation.set(l.rx,l.ry,l.rz),a.scale.setScalar(l.state===2?0:1),a.updateMatrix(),s[l.type].setMatrixAt(l.index,a.matrix),s[l.type].instanceMatrix.needsUpdate=!0};return o.forEach(c),{items:o,collide(l,h,d,f,u){let g=[];for(let x of o){if(x.state!==0)continue;let m=x.x-l,p=x.z-h,b=d+.45;if(m*m+p*p>b*b)continue;let _=Math.hypot(f,u),M=Math.hypot(m,p)||1;x.state=1,x.t=0,x.vx=f*.75+m/M*4,x.vz=u*.75+p/M*4,x.vy=3+_*.22,x.wx=(Math.random()-.5)*14,x.wz=(Math.random()-.5)*14,g.push(x)}return g},update(l,h,d){for(let f of o)f.state!==0&&(f.t+=l,f.state===1?(f.vy-=22*l,f.x+=f.vx*l,f.y+=f.vy*l,f.z+=f.vz*l,f.rx+=f.wx*l,f.rz+=f.wz*l,f.y<.25&&(f.y=.25,f.vy=Math.abs(f.vy)*.35,f.vx*=.65,f.vz*=.65,f.wx*=.6,f.wz*=.6),f.t>3.5&&(f.state=2),c(f)):f.t>25&&Math.hypot(f.hx-h,f.hz-d)>60&&(Object.assign(f,{x:f.hx,y:f.hy,z:f.hz,rx:0,rz:0,state:0}),c(f)))},reset(){for(let l of o)Object.assign(l,{x:l.hx,y:l.hy,z:l.hz,rx:0,rz:0,state:0,t:0}),c(l)}}}var Jv={day:{top:4038640,horizon:12905727,sun:16773848,sunIntensity:2.3,sunDir:[.45,.82,.35],hemiSky:13625599,hemiGround:9273198,hemi:1.45,window:5013422,lamp:16052710,pools:0,fog:[150,460],cloud:16777215,stars:0},sunset:{top:4934302,horizon:16756858,sun:16753756,sunIntensity:2.35,sunDir:[.78,.4,.25],hemiSky:16763328,hemiGround:6967930,hemi:1.35,window:16761707,lamp:16769697,pools:.3,fog:[140,440],cloud:16764868,stars:0},night:{top:725040,horizon:3490170,sun:10204415,sunIntensity:.85,sunDir:[-.4,.75,.4],hemiSky:7833560,hemiGround:2828872,hemi:1.05,window:16767352,lamp:16773304,pools:.85,fog:[110,390],cloud:4015996,stars:1}};function qf(n,e){let t=new ha(16777215,2);t.shadow.mapSize.set(2048,2048);let i=t.shadow.camera;i.left=i.bottom=-70,i.right=i.top=70,i.near=10,i.far=260,t.shadow.bias=-4e-4,t.shadow.normalBias=.04,n.add(t,t.target);let s=new la(16777215,4473924,1.4);n.add(s),n.fog=new Zo(16777215,150,460);let r={top:{value:new Je},horizon:{value:new Je}},o=new rt(new aa(800,24,12),new fn({uniforms:r,vertexShader:`varying vec3 vPos; void main() {
        vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 horizon; varying vec3 vPos;
        void main() {
          float h = clamp(normalize(vPos).y * 2.2, 0.0, 1.0);
          gl_FragColor = vec4(mix(horizon, top, pow(h, 0.7)), 1.0);
          #include <colorspace_fragment>
        }`,side:Wt,depthWrite:!1,fog:!1}));o.renderOrder=-2,n.add(o);let a=Ks(77),c=[];for(let p=0;p<500;p++){let b=a()*pn,_=it(a,.12,1),M=Math.sqrt(1-_*_);c.push(Math.cos(b)*M*700,_*700,Math.sin(b)*M*700)}let l=new Et;l.setAttribute("position",new at(c,3));let h=new Gs(l,new wr({color:16777215,size:2,sizeAttenuation:!1,fog:!1}));n.add(h);let d=new st;for(let p=0;p<30;p++){let b=a()*pn,_=it(a,90,520),M=Math.cos(b)*_,A=Math.sin(b)*_,E=it(a,85,140);for(let w=0;w<5;w++)d.ball(M+it(a,-14,14),E+it(a,-2,3),A+it(a,-6,6),it(a,6,13),16777215,.55,1)}let f=new tn({flatShading:!0,emissive:3355448,fog:!1}),u=d.mesh(f);n.add(u);let g=new W,x="day",m=p=>{let b=Jv[p];x=p,r.top.value.set(b.top),r.horizon.value.set(b.horizon),n.fog.color.set(b.horizon),n.fog.near=b.fog[0],n.fog.far=b.fog[1],t.color.set(b.sun),t.intensity=b.sunIntensity,g.fromArray(b.sunDir).normalize(),s.color.set(b.hemiSky),s.groundColor.set(b.hemiGround),s.intensity=b.hemi,e.materials.lit.color.set(b.window),e.materials.lamp.color.set(b.lamp),e.pools.material.opacity=b.pools,e.pools.visible=b.pools>0,e.signMaterial.color.set(p==="day"?15263976:16777215),f.color.set(b.cloud),f.emissive.set(b.cloud).multiplyScalar(.55),h.visible=b.stars>0};return m("day"),{sun:t,apply:m,get preset(){return x},setShadows(p){var b;t.castShadow=p>0,p&&t.shadow.mapSize.x!==p&&(t.shadow.mapSize.set(p,p),(b=t.shadow.map)==null||b.dispose(),t.shadow.map=null)},update(p,b,_){let M=140/t.shadow.mapSize.x,A=Math.round(b.x/M)*M,E=Math.round(b.z/M)*M;t.target.position.set(A,0,E),t.position.set(A+g.x*120,g.y*120,E+g.z*120),o.position.copy(_.position),h.position.copy(_.position),u.rotation.y=p*.004}}}var Mt=2501437,zn=6272733,Jl=10476789,Bn=16250608,Nr=13226204,Ur;function Kl(){return Ur!=null||(Ur={paint:new ri({vertexColors:!0,flatShading:!0,shininess:55,specular:4473941}),head:new Ct({color:16774084})}),Ur}var $f={hatch:{r:.46,wx:.98,front:1.3,rear:-1.3},scooter:{r:.42,wx:0,front:.86,rear:-.8},pickup:{r:.56,wx:1.04,front:1.55,rear:-1.55},truck:{r:.58,wx:1.1,front:1.95,rear:-1.75},gt:{r:.46,wx:1.04,front:1.42,rear:-1.4},comet:{r:.5,wx:1.06,front:1.45,rear:-1.45},sedan:{r:.46,wx:.96,front:1.3,rear:-1.3},van:{r:.5,wx:1,front:1.45,rear:-1.45},bus:{r:.58,wx:1.15,front:2.6,rear:-2.4}};function Yf(n,e,t,i,s){let r=(a,c,l,h=.42,d=.2)=>{t.box(-a,c,l,h,d,.08,16777215),t.box(a,c,l,h,d,.08,16777215)},o=(a,c,l,h=.4,d=.2)=>{i.box(-a,c,l,h,d,.08,16777215),i.box(a,c,l,h,d,.08,16777215)};switch(n){case"hatch":case"sedan":{let a=n==="sedan";e.box(0,.78,0,2.05,.66,3.95,s),e.box(0,1.15,1.35,1.95,.18,1.2,s,0,.09),e.box(0,1.47,a?-.2:-.45,1.86,.72,a?1.9:2.25,zn),e.box(0,1.88,a?-.25:-.5,1.92,.14,a?1.75:2.15,s);for(let l of[.6,-.5,a?-1.1:-1.55])e.box(0,1.47,l,1.92,.74,.13,s);e.box(0,1.49,a?.77:.69,1.68,.52,.04,Jl),e.box(0,.55,2.02,2.1,.32,.18,Mt),e.box(0,.55,-2.02,2.1,.32,.18,Mt),e.box(0,.84,2,.8,.22,.05,Mt),e.box(-1.1,1.25,.75,.2,.18,.28,s),e.box(1.1,1.25,.75,.2,.18,.28,s);let c=a?-1.18:-1.63;return e.box(0,1.52,c,1.62,.48,.04,zn),e.box(0,.86,-1.995,.66,.24,.03,Bn),e.box(0,1.08,-1.99,2.07,.06,.02,Mt),e.box(0,1.95,c+.12,1.2,.08,.3,Mt),r(.7,.88,1.99),o(.76,.9,-1.99),{cargo:[0,1.95,-.6]}}case"scooter":{e.box(0,.62,-.15,.45,.24,1.5,Mt),e.box(0,.86,-.62,.66,.46,.95,s),e.box(0,1.15,-.48,.5,.13,.85,Mt),e.box(0,.9,.68,.66,.85,.22,s,0,-.22),e.box(0,.86,.86,.3,.16,.5,s),e.cyl(0,1.43,.6,.06,.06,.55,Nr,6,-.22),e.box(0,1.69,.52,.95,.09,.09,Mt),e.box(0,1.62,-.22,.55,.75,.38,3108817,0,.24),e.ball(0,2.25,-.08,.29,15845283,1,1),e.ball(0,2.36,-.1,.34,s,.75,1),e.box(0,2.27,.18,.42,.12,.08,zn);for(let a of[-.33,.33])e.box(a,1.7,.14,.13,.13,.75,3108817,0,.12),e.box(a*.65,1.2,.05,.17,.17,.62,Mt),e.box(a*.65,.92,.36,.16,.55,.17,Mt);return r(.1,1.22,.84,.18,.2),o(.2,.92,-1.12,.18,.14),{cargo:[0,1.1,-1.05],cargoScale:.65}}case"pickup":{e.box(0,.98,0,2.2,.62,4.7,s),e.box(0,1.33,1.65,2.12,.28,1.35,s),e.box(0,1.75,.35,2.05,.85,1.45,zn),e.box(0,2.24,.3,2.14,.16,1.5,s);for(let a of[1.07,.3,-.38])e.box(0,1.75,a,2.11,.87,.13,s);e.box(0,1.79,1.15,1.82,.62,.04,Jl);for(let a of[-1.02,1.02])e.box(a,1.55,-1.45,.16,.55,1.8,s);return e.box(0,1.55,-2.28,2.2,.55,.16,s),e.box(0,1.31,-1.42,1.9,.05,1.75,Mt),e.box(0,.72,2.4,2.3,.4,.24,Nr),e.box(0,.72,-2.4,2.3,.36,.2,Mt),e.box(0,1.15,2.36,1.05,.34,.05,Mt),e.box(0,2.42,.3,1.2,.18,.3,16757278),e.box(0,1.88,-.46,1.75,.5,.04,zn),e.box(0,1.5,-2.37,.85,.12,.03,Mt),e.box(0,.98,-2.36,.66,.22,.03,Bn),r(.78,1.18,2.36),o(.9,1.5,-2.37,.22,.38),{cargo:[0,1.4,-1.45]}}case"truck":{e.box(0,.84,-.1,2,.34,5.5,Mt),e.box(0,1.75,2.05,2.35,1.5,1.65,s),e.box(0,2.15,2.6,2.2,.66,.62,zn),e.box(0,2.17,1.95,2.38,.6,.85,zn),e.box(0,2.58,2.03,2.4,.18,1.72,s),e.box(0,2.35,-.85,2.45,2.45,3.9,Bn);for(let a of[-1.24,1.24])e.box(a,1.85,-.85,.03,.5,3.9,s),e.box(a,2.75,-.85,.03,.9,.9,12618324),e.box(a*1.003,2.75,-.85,.035,.9,.18,16773583);e.box(0,3.62,-.85,2.5,.12,3.95,s),e.box(0,.9,2.92,2.4,.42,.2,Nr),e.box(0,1.45,2.89,1.2,.46,.05,Mt),e.box(0,2.35,-2.81,.06,2.3,.02,Nr),e.box(0,1.3,-2.81,2.3,.22,.02,s);for(let a of[-.16,.16])e.box(a,2.2,-2.83,.07,.5,.03,Mt);return r(.82,1.4,2.89),o(.9,.86,-2.87,.36,.22),{cargo:[0,3.68,-1.1]}}case"gt":{e.box(0,.66,0,2.15,.48,4.35,s),e.box(0,.94,1.3,2.05,.18,1.6,s,0,.1),e.box(0,1,-1.45,2.12,.28,1.35,s),e.box(0,1.2,-.25,1.7,.5,1.75,zn),e.box(0,1.48,-.42,1.55,.13,1.15,s),e.box(0,1.2,.6,1.76,.12,.18,s),e.box(0,1.25,.7,1.5,.36,.04,Jl),e.box(0,1.2,-1.02,1.76,.5,.2,s),e.box(0,1.5,-2.02,2.2,.09,.5,Mt);for(let a of[-.7,.7])e.box(a,1.28,-1.98,.12,.38,.2,Mt);for(let a of[-.32,.32])e.box(a,.912,.35,.24,.02,4,Bn);for(let a of[-.32,.32])e.box(a,1.56,-.42,.24,.02,1.16,Bn);return e.box(0,.45,2.2,2.2,.22,.3,Mt),e.box(0,.48,-2.2,2.1,.26,.2,Mt),r(.72,.76,2.18,.55,.13),o(.66,.92,-2.19,.66,.12),{cargo:[0,1.58,-.45],cargoScale:.8}}case"comet":{e.box(0,.82,0,2.2,.68,4.3,Bn),e.box(0,.6,0,2.26,.26,3.2,s),e.box(0,1.22,1.55,2.05,.28,1.2,Bn,0,.24),e.box(0,1.53,-.2,2,.76,2.5,2439779),e.box(0,1.98,-.4,1.86,.17,2.15,Bn),e.box(0,1.53,-1.55,2.08,.8,.35,s);for(let a of[-1.12,1.12])e.box(a,1.12,-.1,.05,.12,3.9,s);return e.box(0,2.13,-1.3,1.5,.12,.34,s),e.box(0,.5,2.18,2,.24,.14,Mt),t.box(0,.98,2.17,1.9,.11,.06,16777215),i.box(0,1.06,-2.17,2,.11,.06,16777215),{cargo:[0,2.08,-.2],cargoScale:.85}}case"van":return e.box(0,1.45,-.35,2.15,1.9,3.5,s),e.box(0,1.05,1.8,2.1,1.1,.95,s),e.box(0,1.9,1.55,2,.65,.65,zn),e.box(0,1.75,-.35,2.18,.22,3.5,Bn),e.box(0,.62,2.32,2.18,.34,.16,Mt),e.box(0,.62,-2.14,2.18,.34,.16,Mt),r(.72,1.15,2.3),o(.85,1,-2.12,.24,.5),{cargo:[0,2.45,-.4]};case"bus":{e.box(0,1.85,0,2.5,2.4,7.6,s),e.box(0,2.25,0,2.53,.85,7,zn);for(let a=-2.6;a<=2.7;a+=1.3)e.box(0,2.25,a,2.56,.88,.14,s);return e.box(0,2.15,3.79,2.3,1.15,.08,zn),e.box(0,3.12,0,2.35,.2,7.3,Bn),e.box(0,1.2,0,2.54,.2,7.6,Bn),r(.85,1.05,3.82),o(.95,1.2,-3.82,.24,.5),{cargo:[0,3.2,0]}}default:throw new Error(`Unknown vehicle ${n}`)}}function jf(n,e,t,i,s,r){n.cyl(e,t,i,s,s,r,Mt,12,0,0,Math.PI/2),n.cyl(e,t,i,s*.56,s*.56,r+.04,Nr,8,0,0,Math.PI/2),n.box(e,t,i,r+.07,s*.9,s*.17,9015715)}function Ra(n,e){var _;let t=$f[n],{paint:i,head:s}=Kl(),r=new Gt,o=new Gt;r.add(o);let a=new st,c=new st,l=new st,h=Yf(n,a,c,l,e);o.add(a.mesh(i,{cast:!0,receive:!0})),o.add(c.mesh(s));let d=new Ct({color:10033954});o.add(l.mesh(d));let f=[],u=new st,g=n==="scooter"?.24:.36;jf(u,0,0,0,t.r,g);let x=u.build();for(let[M,A]of[[t.front,!0],[t.rear,!1]])for(let E of t.wx?[-t.wx,t.wx]:[0]){let w=new Gt;w.position.set(E,t.r,M);let C=new rt(x,i);C.castShadow=!0,w.add(C),r.add(w),f.push({pivot:w,mesh:C,front:A,x:E,z:M})}let m=new rt(new st().box(0,.34,0,.82,.66,.82,13867612).box(0,.675,0,.16,.02,.84,16773583).box(0,.34,.412,.16,.66,.01,16773583).build(),i),p=(_=h.cargoScale)!=null?_:1,b=[];for(let M=0;M<5;M++){let A=m.clone(),[E,w,C]=h.cargo,N=M>=3,y=N?M-3:M,T=n==="scooter"?[[0,0],[0,0],[0,0]]:[[0,.1],[-.42,-.75],[.42,-.75]];A.position.set(E+T[y][0],w+(N?.68*p:0)+(n==="scooter"?M*.66*p:0),C+T[y][1]),A.scale.setScalar(p),A.rotation.y=(M%2?1:-1)*.12,A.castShadow=!0,A.visible=!1,o.add(A),b.push(A)}return{root:r,body:o,wheels:f,parcels:b,tailMat:d,spec:t}}function Pa(n){let e=new Set;n.root.traverse(t=>{t.isMesh&&e.add(t.geometry)});for(let t of e)t.dispose();n.tailMat.dispose()}function Zf(n,e){let t=$f[n],{paint:i,head:s}=Kl(),r=new Gt,o=new st,a=new st,c=new st;Yf(n,o,a,c,e);let l=c.build(),h=new Je(14232628),d=l.attributes.color;for(let u=0;u<d.count;u++)d.setXYZ(u,h.r,h.g,h.b);o.add(l,0,0,0,1,1,1,14232628),l.dispose(),r.add(o.mesh(i,{cast:!0})),r.add(a.mesh(s));let f=[];for(let u of[t.front,t.rear]){let g=new st;for(let m of[-t.wx,t.wx])jf(g,m,0,0,t.r,.34);let x=g.mesh(i);x.position.set(0,t.r,u),r.add(x),f.push(x)}return{root:r,axles:f,spec:t}}function Jf(n,e,t,i){let{paint:s}=Kl(),r=new st;return r.box(-.17,.34,0,.22,.68,.26,e),r.box(.17,.34,0,.22,.68,.26,e),r.box(0,1.02,0,.66,.72,.4,n),r.box(-.43,1.06,0,.16,.6,.2,n),r.box(.43,1.06,0,.16,.6,.2,n),r.ball(0,1.68,0,.29,t,1,1),r.ball(0,1.82,-.04,.31,i,.65,1),r.mesh(s,{cast:!0})}var Kf={sedan:4,hatch:4,van:4.4,pickup:4.8,bus:7.7};var gn=7.5,Hn=2,Ci=4.6,Ql=[];function eh(n,e){for(let t of Ql){let i=n-t.x,s=e-t.z,r=i*t.dx+s*t.dz;if(r<0||r>gn||Math.abs(s*t.dx-i*t.dz)>Ci/2)continue;let o=r/gn;return{h:.16+Hn*o,t:o,slope:Hn/gn,dx:t.dx,dz:t.dz}}return null}function Kv(){let n=[];return js.forEach((e,t)=>[...e].forEach((i,s)=>{let r=ut(s)+60/2,o=ut(t)+60/2;i==="P"?n.push([r-15.5,o,1,0],[r,o-15.5,0,1]):i==="Z"&&n.push([r-17.5,o+9.5,1,0],[r+17.5,o-9.5,-1,0])})),n}function Qf(n,e){let t=new st,i=Math.hypot(gn,Hn),s=-Math.atan2(Hn,gn);for(let[o,a,c,l]of Kv()){Ql.push({x:o,z:a,dx:c,dz:l}),t.base=new ht().makeRotationY(Math.atan2(c,l)).setPosition(o,.16,a),t.box(0,Hn/2-.08,gn/2,Ci,.22,i,16762161,0,s);for(let f of[.2,.45,.7,.92])t.box(0,Hn*f+.05,gn*f,Ci*.92,.04,.34,1910579,0,s);t.box(0,Hn/2-.1,gn-.12,Ci,Hn-.1,.18,3885662);for(let f of[-1,1])t.box(f*(Ci/2-.15),Hn/4,gn*.5,.25,Hn/2,.25,3885662),t.box(f*(Ci/2+.05),Hn*.45,gn*.55,.12,.12,i*.9,15262422,0,s);t.base=null;let h=o+c*gn/2,d=a+l*gn/2;e.footprints.push({x:h,z:d,w:c?gn:Ci,d:c?Ci:gn,color:16762161})}let r=t.mesh(new tn({vertexColors:!0,flatShading:!0}),{cast:!0,receive:!0});return r.matrixAutoUpdate=!1,n.add(r),{list:Ql,mesh:r}}var Qv=18;function Pn(n,e){let t=Math.floor((n+210)/60),i=Math.floor((e+210)/60);if(t<0||i<0||t>=7||i>=7)return Math.max(Math.abs(n),Math.abs(e))>210+14/2?.12:0;let s=n+210-t*60,r=e+210-i*60;if(!(s>14/2&&s<60-14/2&&r>14/2&&r<60-14/2))return 0;let a=eh(n,e);return a?a.h:.16}function eb(n,e){var r;if(Pn(n,e)===0)return!1;let t=Math.floor((n+210)/60),i=Math.floor((e+210)/60),s=(r=js[i])==null?void 0:r[t];return s==="P"||s==="R"}var nr=class{constructor(e,t){this.scene=e,this.colliders=t,this.model=null,this.stats=null,this.vehicle=null,this.x=0,this.z=0,this.y=0,this.heading=0,this.vx=0,this.vz=0,this.yawRate=0,this.boost=1,this.roll=0,this.pitch=0,this.bump=0,this.bumpVel=0,this.steerVisual=0,this.forwardSpeed=0,this.lateralSpeed=0,this.boosting=!1,this.drifting=!1,this.braking=!1,this.air=!1,this.onRamp=!1,this.height=0,this.vy=0,this.lift=0,this.rampPitch=0,this.airTime=0,this.lastAirTime=0,this.landing=0}setVehicle(e,t,i){this.model&&(this.scene.remove(this.model.root),Pa(this.model)),this.vehicle=e,this.stats=t,this.model=Ra(e.id,i),this.scene.add(this.model.root),this.syncModel(0)}place(e,t,i){Object.assign(this,{x:e,z:t,heading:i,vx:0,vz:0,yawRate:0,roll:0,pitch:0,bump:0,bumpVel:0}),this.forwardSpeed=this.lateralSpeed=this.steerVisual=0,this.boosting=this.drifting=this.braking=!1,this.y=Pn(e,t),Object.assign(this,{air:!1,onRamp:!1,height:this.y,vy:0,lift:0,airTime:0,landing:0}),this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}get radius(){return this.vehicle.width/2}circles(){let e=this.vehicle.width/2,t=Math.max(0,this.vehicle.length/2-e),i=Math.sin(this.heading),s=Math.cos(this.heading),r=[],o=t>1.4?3:2;for(let a=0;a<o;a++){let c=-t+2*t*a/(o-1);r.push({x:this.x+i*c,z:this.z+s*c,o:c,r:e})}return r}step(e,t){this.air&&(t={throttle:0,brake:0,steer:t.steer*.3,handbrake:!1,boost:!1});let i=this.stats,s=Math.sin(this.heading),r=Math.cos(this.heading),o=-r,a=s,c=this.vx*s+this.vz*r,l=this.vx*o+this.vz*a,h=eb(this.x,this.z);this.boosting=t.boost&&this.boost>.02&&c>-1;let d=i.speed*(this.boosting?1.3:1)*(h?.82:1);this.braking=!1,t.throttle&&(c<-.5?(c+=32*e,this.braking=!0):c<d&&(c+=i.accel*(1-.65*Ye(c/d,0,1)**2)*e)),t.brake&&(c>.6?(c-=30*e,this.braking=!0):c>-8&&(c-=i.accel*.65*e)),this.boosting?(c<d&&(c+=14*e),this.boost=Math.max(0,this.boost-e/i.boostTime)):this.boost=Math.min(1,this.boost+i.boostRegen*e),c>d&&(c-=(c-d)*vt(1.6,e)),!t.throttle&&!t.brake&&(c*=Math.exp(-.45*e),Math.abs(c)<2&&(c-=Ye(c,-3*e,3*e)));let f=this.air?.05:t.handbrake?1.7:i.grip*(h?.75:1),u=Math.abs(l);l*=Math.exp(-f*e),t.handbrake?c*=Math.exp(-.5*e):c+=Math.sign(c)*(u-Math.abs(l))*.35;let g=Ye(Math.abs(c)/8,0,1),x=1-.32*Ye(Math.abs(c)/i.speed,0,1),m=-t.steer*i.turn*g*x*Math.sign(c||1)*(t.handbrake?1.45:1);this.yawRate+=(m-this.yawRate)*vt(t.handbrake?7:12,e),this.heading=mn(this.heading+this.yawRate*e),this.vx=s*c+o*l,this.vz=r*c+a*l;let p=this.x,b=this.z;this.x+=this.vx*e,this.z+=this.vz*e;let _=this.vertical(e,p,b),M=this.vx*Math.sin(this.heading)+this.vz*Math.cos(this.heading),A=-this.vx*Math.cos(this.heading)+this.vz*Math.sin(this.heading);return this.forwardSpeed=M,this.lateralSpeed=A,this.drifting=Math.abs(A)>3.2&&Math.abs(M)>6,this.drifting&&(this.boost=Math.min(1,this.boost+.16*e)),this.collide()||_}vertical(e,t,i){if(this.air){this.airTime+=e,this.vy-=Qv*e,this.height+=this.vy*e;let r=Pn(this.x,this.z);return this.height<=r&&(this.landing=Math.max(.5,-this.vy),this.bumpVel+=Math.min(3,-this.vy*.12),this.lastAirTime=this.airTime,this.air=!1,this.height=r,this.vy=0),null}let s=eh(this.x,this.z);if(s){if(!this.onRamp&&s.t>.35){let a=Math.hypot(this.vx,this.vz);return this.x=t,this.z=i,this.vx*=-.2,this.vz*=-.2,a>1?{speed:a,x:this.x,z:this.z}:null}this.onRamp=!0,this.height=s.h;let r=this.vx*s.dx+this.vz*s.dz;this.lift=Math.max(0,r)*s.slope;let o=Math.sin(this.heading)*s.dx+Math.cos(this.heading)*s.dz;return this.rampPitch=-Math.atan(s.slope)*Ye(o,-1,1),null}return this.onRamp&&(this.onRamp=!1,this.height>Pn(this.x,this.z)+.25&&this.lift>1)?(this.air=!0,this.airTime=0,this.vy=this.lift,null):(this.height=Pn(this.x,this.z),null)}collide(){let e=0,t=null;for(let i=0;i<2;i++)for(let s of this.circles()){for(let o of this.colliders.query(s.x,s.z,s.r)){if(this.air&&o.h!==void 0&&this.height>o.h)continue;let a,c,l;if(o.box){let d=Ye(s.x,o.minX,o.maxX),f=Ye(s.z,o.minZ,o.maxZ),u=s.x-d,g=s.z-f,x=u*u+g*g;if(x>=s.r*s.r)continue;if(x>1e-8){let m=Math.sqrt(x);a=u/m,c=g/m,l=s.r-m}else[l,a,c]=[[s.x-o.minX,-1,0],[o.maxX-s.x,1,0],[s.z-o.minZ,0,-1],[o.maxZ-s.z,0,1]].sort((p,b)=>p[0]-b[0])[0],l+=s.r}else{let d=s.x-o.x,f=s.z-o.z,u=s.r+o.r,g=d*d+f*f;if(g>=u*u)continue;let x=Math.sqrt(g)||1e-4;a=d/x,c=f/x,l=u-x}let h=this.push(s,a,c,l);h>e&&(e=h,t={x:s.x-a*s.r,z:s.z-c*s.r})}let r=224-s.r;for(let[o,a,c]of[[s.x,-1,0],[-s.x,1,0],[s.z,0,-1],[-s.z,0,1]]){if(o<=r)continue;let l=this.push(s,a,c,o-r);l>e&&(e=l,t={x:s.x-a*s.r,z:s.z-c*s.r})}}return e?lt({speed:e},t):null}push(e,t,i,s){this.x+=t*s,this.z+=i*s,e.x+=t*s,e.z+=i*s;let r=this.vx*t+this.vz*i;if(r>=0)return 0;let o=r<-8?.35:.05;this.vx-=(1+o)*r*t,this.vz-=(1+o)*r*i,this.vx*=.992,this.vz*=.992;let a=Math.sin(this.heading),c=Math.cos(this.heading);return this.heading+=Ye((c*t-a*i)*e.o*-r*.004,-.05,.05),-r}syncModel(e){var s;let t=this.model;if(!t)return;let i=Pn(this.x,this.z);if(e){Math.abs(i-this.y)>.05&&this.speed>6&&(this.bumpVel+=.9),this.air||this.onRamp?this.y=this.height:this.y+=(i-this.y)*vt(25,e),this.bumpVel+=(-this.bump*180-this.bumpVel*12)*e,this.bump=Ye(this.bump+this.bumpVel*e,-.2,.25);let r=(this.forwardSpeed-((s=this.lastForward)!=null?s:this.forwardSpeed))/e;this.lastForward=this.forwardSpeed;let a=this.vehicle.id==="scooter"?.42:-.075,c=Ye(this.yawRate*this.forwardSpeed/50,-1,1);this.roll+=(c*a-this.roll)*vt(8,e);let l=this.air?Ye(-this.vy*.03,-.4,.4):this.onRamp?this.rampPitch:Ye(-r*.0022,-.07,.07);this.pitch+=(l-this.pitch)*vt(this.air||this.onRamp?10:7,e)}else this.y=i,this.lastForward=this.forwardSpeed;t.root.position.set(this.x,this.y,this.z),t.root.rotation.y=this.heading,t.body.position.y=this.bump*.5,t.body.rotation.set(this.pitch,0,this.roll)}updateVisuals(e,t){let i=this.model;this.steerVisual+=(-t*.5-this.steerVisual)*vt(12,e);let s=this.forwardSpeed/i.spec.r*e;for(let r of i.wheels)r.mesh.rotation.x+=s,r.pivot.rotation.y=r.front?this.steerVisual:0,r.pivot.rotation.z=this.vehicle.id==="scooter"?this.roll:0;i.tailMat.color.setHex(this.braking?16726832:10033954),this.syncModel(e)}setParcels(e){this.model.parcels.forEach((t,i)=>t.visible=i<e)}unstick(){let e=r=>ut(Ye(Math.round((r+210)/60),0,7)),t=e(this.x),i=e(this.z),s=210;if(Math.abs(this.x-t)<Math.abs(this.z-i)){let r=Math.cos(this.heading)>=0;this.place(t+(r?-3.4:3.4),Ye(this.z,-s,s),r?0:Math.PI)}else{let r=Math.sin(this.heading)>=0;this.place(Ye(this.x,-s,s),i+(r?3.4:-3.4),r?Math.PI/2:-Math.PI/2)}}};var tb=["sedan","sedan","hatch","hatch","van","pickup","bus"],nb=[15291983,4952034,5947790,15921902,10185683,16229440,3651759,6318207,15911244],tp=[[1,0],[-1,0],[0,1],[0,-1]],th=20;function nh(n,e){let t=n%th;return e==="x"&&(t=(t+th/2)%th),t<8?"green":t<10?"yellow":"red"}var ep={green:3534970,yellow:16762158,red:16726855};function ib(n,e,t){let i=tp.filter(([r,o])=>{if(r===-t[0]&&o===-t[1])return!1;let a=e[0]+r,c=e[1]+o;return a>=0&&c>=0&&a<=7&&c<=7}),s=i.find(([r,o])=>r===t[0]&&o===t[1]);return s&&n()<.55?s:It(n,i)}var ih=(n,e,t)=>[ut(n[0])+e[0]*t-e[1]*3.4,ut(n[1])+e[1]*t+e[0]*3.4];function np(n,e){let t=Ks(991),i=[],s=0,r=u=>{let g=[u.from[0]+u.dir[0],u.from[1]+u.dir[1]];u.to=g,u.next=ib(t,g,u.dir),u.p0=ih(u.from,u.dir,14/2),u.p1=ih(g,u.dir,-14/2),u.q2=ih(g,u.next,14/2);let x=u.next[0]===u.dir[0]&&u.next[1]===u.dir[1];u.q1=x?[(u.p1[0]+u.q2[0])/2,(u.p1[1]+u.q2[1])/2]:[ut(g[0])-(u.dir[1]+u.next[1])*3.4,ut(g[1])+(u.dir[0]+u.next[0])*3.4],u.turnLength=Math.hypot(u.q1[0]-u.p1[0],u.q1[1]-u.p1[1])+Math.hypot(u.q2[0]-u.q1[0],u.q2[1]-u.q1[1])},o=u=>{if(u.phase==="road"){let g=u.s/46;u.bx=u.p0[0]+(u.p1[0]-u.p0[0])*g,u.bz=u.p0[1]+(u.p1[1]-u.p0[1])*g,u.bh=Math.atan2(u.dir[0],u.dir[1])}else{let g=Ye(u.s/u.turnLength,0,1),x=1-g;u.bx=x*x*u.p1[0]+2*x*g*u.q1[0]+g*g*u.q2[0],u.bz=x*x*u.p1[1]+2*x*g*u.q1[1]+g*g*u.q2[1];let m=x*(u.q1[0]-u.p1[0])+g*(u.q2[0]-u.q1[0]),p=x*(u.q1[1]-u.p1[1])+g*(u.q2[1]-u.q1[1]);u.bh=Math.atan2(m,p)}u.x=u.bx+u.ox,u.z=u.bz+u.oz,u.heading=u.bh+u.spin},a=new Set;for(;i.length<30;){let u=[Math.floor(t()*8),Math.floor(t()*8)],g=It(t,tp),x=[u[0]+g[0],u[1]+g[1]];if(x[0]<0||x[1]<0||x[0]>7||x[1]>7)continue;let m=`${u}|${g}`;if(a.has(m))continue;a.add(m);let p=i.length<3?"bus":It(t,tb),b=Zf(p,p==="bus"?16103470:It(t,nb));n.add(b.root);let _={kind:p,model:b,from:u,dir:g,length:Kf[p],phase:"road",s:it(t,4,30),speed:6,cruise:it(t,8.5,12.5)*(p==="bus"?.8:1),ox:0,oz:0,ovx:0,ovz:0,spin:0,vspin:0,stun:0,waiting:0,ghost:0,near:!1,wasHit:!1,cooldown:0,honk:0,active:!0};r(_),o(_),i.push(_)}let c=[],l=46/2-3.3,h=[16740193,5220607,5425547,16763973,12026623,16777215,16748481];for(let u=0;u<56;u++){let g=Jf(It(t,h),It(t,[3359068,6048317,2829634,4878245]),It(t,[15977899,14262388,11038535,7292464]),It(t,[2826263,7029286,14263361,9187119]));n.add(g);let x=Math.floor(t()*7),m=Math.floor(t()*7);c.push({mesh:g,cx:ut(x)+60/2,cz:ut(m)+60/2,s:t()*l*8,dir:t()<.5?1:-1,speed:it(t,1.2,2.2),ox:0,oz:0,jump:0,phase:t()*pn,x:0,z:0})}let d=u=>{let g=2*l,x=(u%(4*g)+4*g)%(4*g);return x<g?[-l+x,-l,1,0]:x<2*g?[l,-l+(x-g),0,1]:x<3*g?[l-(x-2*g),l,-1,0]:[-l,l-(x-3*g),0,-1]},f=(u,g,x,m)=>{u.cooldown-=g,u.honk-=g,u.ghost-=g,(u.ox||u.oz||u.spin||u.ovx||u.ovz)&&(u.ovx+=(-u.ox*5-u.ovx*3.5)*g,u.ovz+=(-u.oz*5-u.ovz*3.5)*g,u.ox+=u.ovx*g,u.oz+=u.ovz*g,u.vspin+=(-u.spin*9-u.vspin*4)*g,u.spin+=u.vspin*g,Math.abs(u.ox)+Math.abs(u.oz)+Math.abs(u.ovx)+Math.abs(u.ovz)<.02&&Math.abs(u.spin)<.005&&(u.ox=u.oz=u.ovx=u.ovz=u.spin=u.vspin=0));let p=u.phase==="turn"?u.cruise*.7:u.cruise,b=!1;u.stun>0&&(u.stun-=g,p=0);let _=u.to,M=_[0]>0&&_[1]>0&&_[0]<7&&_[1]<7;if(u.phase==="road"&&M){let z=43-u.length/2-u.s;z>-.8&&nh(s,u.dir[0]?"x":"z")!=="green"&&(p=Math.min(p,z<.3?0:z*1.2))}let A=Math.sin(u.bh),E=Math.cos(u.bh),w=(T,z,G)=>{let L=T-u.x,$=z-u.z,Z=L*A+$*E;return Z<=0||Z>16||Math.abs(L*E-$*A)>2.3?1/0:Z-u.length/2-G};if(u.ghost<=0)for(let T of i){if(T===u||!T.active)continue;let z=w(T.x,T.z,T.length/2);z<6&&(p=Math.min(p,Math.max(0,(z-1.6)*2)),b=p<.5)}for(let T of x){let z=w(T.x,T.z,T.vehicle.length/2);z<7&&(p=Math.min(p,Math.max(0,(z-1.8)*2)),p<1&&u.honk<=0&&(u.honk=5+t()*4,m(u)))}u.waiting=b?u.waiting+g:0,u.waiting>4&&(u.ghost=2.5,u.waiting=0),u.speed+=Ye(p-u.speed,-22*g,6*g),u.s+=u.speed*g,u.phase==="road"&&u.s>=46?(u.s-=46,u.phase="turn"):u.phase==="turn"&&u.s>=u.turnLength&&(u.s-=u.turnLength,u.phase="road",u.from=u.to,u.dir=u.next,r(u)),o(u);let{root:C,axles:N,spec:y}=u.model;C.position.set(u.x,0,u.z),C.rotation.y=u.heading;for(let T of N)T.rotation.x+=u.speed/y.r*g};return{cars:i,walkers:c,get time(){return s},setDensity(u){i.forEach((g,x)=>{g.active=x<u,g.model.root.visible=g.active})},update(u,g,x,m){s+=u;let p=Array.isArray(g)?g:g?[g]:[],b=Array.isArray(x)?x:[x],_=(M,A,E)=>b.some(w=>Math.abs(M-w.position.x)<E&&Math.abs(A-w.position.z)<E);e.z.color.setHex(ep[nh(s,"z")]),e.x.color.setHex(ep[nh(s,"x")]);for(let M of i)M.active&&(f(M,u,p,m),M.model.root.visible=b.some(A=>Math.hypot(M.x-A.position.x,M.z-A.position.z)<260));for(let M of c){M.s+=M.speed*M.dir*u;let[A,E,w,C]=d(M.s),N=M.cx+A+M.ox,y=M.cz+E+M.oz,T=!1;for(let G of p){let L=N-G.x,$=y-G.z,Z=Math.hypot(L,$);if(Z<7&&G.speed>4){let U=(7-Z)*vt(14,u)*1.4+6*u;M.ox+=L/(Z||1)*U,M.oz+=$/(Z||1)*U,M.jump<=0&&(M.jump=.55),T=!0}}p.length&&!T&&(M.ox*=Math.exp(-.8*u),M.oz*=Math.exp(-.8*u)),N=M.cx+A+M.ox,y=M.cz+E+M.oz,M.x=N,M.z=y,M.jump-=u,M.phase+=M.speed*u*5;let z=M.jump>0?Math.sin(M.jump/.55*Math.PI)*1.1:Math.abs(Math.sin(M.phase))*.09;M.mesh.visible=_(N,y,150),M.mesh.position.set(N,.16+z,y),M.mesh.rotation.set(0,Math.atan2(w*M.dir,C*M.dir),M.jump>0?0:Math.sin(M.phase)*.05)}},collide(u,g){if(u.air&&u.height>2.2)return{impact:null,nearMisses:0};let x=null,m=0,p=u.circles();for(let b of i){if(!b.active)continue;if(Math.abs(b.x-u.x)>14||Math.abs(b.z-u.z)>14){b.near=b.wasHit=!1;continue}let _=b.kind==="bus"?1.25:1.05,M=b.length/2-_,A=Math.sin(b.heading),E=Math.cos(b.heading),w=b.kind==="bus"?4:2,C=1/0,N=null;for(let y of p)for(let T=0;T<w;T++){let z=-M+2*M*T/(w-1),G=b.x+A*z,L=b.z+E*z,$=Math.hypot(y.x-G,y.z-L),Z=$-y.r-_;Z<C&&(C=Z,N={nx:(y.x-G)/($||1),nz:(y.z-L)/($||1),x:(y.x+G)/2,z:(y.z+L)/2})}if(C<0){b.wasHit=!0;let{nx:y,nz:T}=N;u.x+=y*-C*.85,u.z+=T*-C*.85,b.ox-=y*-C*.15,b.oz-=T*-C*.15;let z=A*b.speed+b.ovx,G=E*b.speed+b.ovz,L=(u.vx-z)*y+(u.vz-G)*T;if(L<0){let $=b.kind==="bus"?3.5:1.2,Z=u.vehicle.length/4.2,U=-L*1.25/(1/Z+1/$);u.vx+=y*U/Z,u.vz+=T*U/Z,b.ovx-=y*U/$,b.ovz-=T*U/$,b.vspin+=Ye(mn(Math.atan2(y,T)-b.heading),-1,1)*Math.min(3,-L*.15),-L>3&&(b.stun=1.4,b.speed*=.3,(!x||-L>x.speed)&&(x={speed:-L,x:N.x,z:N.z}))}}else C<1.5&&u.speed>12?b.near=!0:C>2.5&&(b.near&&!b.wasHit&&b.cooldown<=0&&(m++,b.cooldown=4),b.near=b.wasHit=!1)}return{impact:x,nearMisses:m}},clearAround(u,g,x){for(let m of i){let p=0;for(;Math.hypot(m.x-u,m.z-g)<x&&p++<20;)m.from=[Math.floor(t()*7),Math.floor(t()*3)],m.dir=[1,0],m.phase="road",m.s=t()*30,r(m),o(m);m.ox=m.oz=m.ovx=m.ovz=m.spin=m.vspin=m.stun=0}},limit:210}}var ip=5.2,sb=4711034,sn=(n,e)=>Math.abs(n.x-e.x)+Math.abs(n.z-e.z);function rb(){let n=document.createElement("canvas");n.width=4,n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,64,0,0);return t.addColorStop(0,"rgba(255,255,255,0.75)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,4,64),new si(n)}function kr(n){let e=rb(),t=new Ws(3.2,3.2,15,24,1,!0).translate(0,7.5,0),i=new oa(3.4,4.5,36).rotateX(-Math.PI/2),s=new tn({vertexColors:!0,flatShading:!0,emissive:3355443}),r=new st().box(0,0,0,1.7,1.5,1.7,14260821).box(0,.76,0,.34,.03,1.72,16774102).box(0,0,.86,.34,1.52,.02,16774102).box(0,0,-.86,.34,1.52,.02,16774102).build(),o=new st().box(0,-.25,0,1.6,1.1,1.3,16447470).roof(0,.3,0,2,.9,1.7,3127394).box(0,-.45,.67,.45,.7,.03,3127394).build();return()=>{let a=new Gt,c=f=>new Ct({transparent:!0,opacity:f,depthWrite:!1,side:vn,fog:!1}),l=new rt(t,c(.75));l.material.map=e;let h=new rt(i,c(.95));h.position.y=.22;let d=new rt(r,s);return a.add(l,h,d),a.visible=!1,n.add(a),{group:a,show(f,u,g){a.visible=!0,a.position.set(f.x,0,f.z),l.material.color.setHex(u),h.material.color.setHex(u),d.geometry=g?o:r},hide(){a.visible=!1},update(f,u){a.visible&&(d.position.y=4.2+Math.sin(f*3)*.4,d.rotation.y=f*1.4,h.scale.setScalar(1+Math.sin(f*5)*.08),l.material.opacity=.2+.55*Ye((u-4)/30,0,1))}}}}function ob(n,e){let t=new ji;for(let r=0;r<10;r++){let o=r%2?.42:1,a=r/10*pn+Math.PI/2;t[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}let i=new Xs(t,{depth:.24,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.12),s=new ri({color:16765503,emissive:9067008,shininess:100,flatShading:!0});return e.map(([r,o],a)=>{let c=new rt(i,s);return c.position.set(r,1.6,o),c.castShadow=!0,n.add(c),{id:a,x:r,z:o,mesh:c}})}function sp(n,e,t){let i=kr(n),s=[i(),i(),i()],r=Array.from({length:5},i),o=ob(n,e.tokenSpots),a=e.addresses,c=1,l=0,h={active:!1,freeRoam:!1,jobs:[],carried:[],timeLeft:0,elapsed:0,capacity:1,armor:1,combo:0,comboTime:0,earnings:0,deliveries:0,bestCombo:0,nearMisses:0,stars:0},d=()=>{for(let _ of o)_.mesh.visible=!Pe.data.tokens.includes(_.id)},f=_=>{let M=a.filter(_);return M[Math.floor(Math.random()*M.length)]},u=_=>h.jobs.some(M=>sn(M.pickup,_)<70)||h.carried.some(M=>sn(M.job.drop,_)<40),g=(_,M,A=null)=>{let E=h.tutorial&&h.deliveries===0&&!h.carried.length&&M,w=E&&f(G=>G.kind!=="home"&&sn(G,_)>20&&sn(G,_)<75&&!u(G))||M&&f(G=>G.kind!=="home"&&sn(G,_)>30&&sn(G,_)<120&&!u(G))||f(G=>G.kind!=="home"&&sn(G,_)>55&&sn(G,_)<260&&!u(G))||f(G=>sn(G,_)>40),C=190+Math.min(150,h.deliveries*14),N=E&&f(G=>G!==w&&sn(G,w)>80&&sn(G,w)<150)||f(G=>G!==w&&sn(G,w)>100&&sn(G,w)<C)||f(G=>sn(G,w)>100),y=Math.random(),T=A||(h.deliveries<1||y<.55?"standard":y<.78?"express":"fragile"),z=sn(w,N);return{id:c++,pickup:w,drop:N,type:T,distance:z,pay:Math.round((22+z*.24)*Mn[T].pay)}},x=_=>{for(;h.jobs.length<3;)h.jobs.push(g(_,h.jobs.length===0))},m=()=>{let _=h.carried.length<h.capacity;s.forEach((M,A)=>{let E=h.jobs[A];h.active&&E&&_?M.show(E.pickup,Mn[E.type].color,!1):M.hide()}),r.forEach((M,A)=>{let E=h.carried[A];h.active&&E?M.show(E.job.drop,sb,!0):M.hide()})},p=_=>{let M=_.distance/11+(_.type==="express"?5:10);h.jobs.splice(h.jobs.indexOf(_),1),h.carried.push({job:_,condition:1,age:0,par:M}),h.freeRoam||(h.timeLeft+=ya),t("pickup",{job:_,count:h.carried.length})},b=(_,M)=>{let{job:A,condition:E,age:w,par:C}=_;h.carried.splice(h.carried.indexOf(_),1),h.combo=h.comboTime>0?h.combo+1:1,h.comboTime=_a,h.bestCombo=Math.max(h.bestCombo,h.combo),h.deliveries++;let N=va(h.combo),y=w<=C,T=A.pay*(.45+.55*E);A.type==="express"&&!y&&(T*=.6),h.freeRoam&&(T*=.5);let z=y?Math.round(A.pay*.25):0,G=Math.round(T*N+z),L=Math.max(.42,1-h.deliveries*.035),$=h.freeRoam?0:Math.round((A.distance/14+8)*L)+(A.type==="gold"?8:0);h.timeLeft+=$,h.earnings+=G,t("deliver",{job:A,total:G,tip:z,fast:y,condition:E,multiplier:N,combo:h.combo,bonusTime:$}),x(M)};return d(),{state:h,tokens:o,refreshTokens:d,refresh:m,start(_,{freeRoam:M=!1,capacity:A,armor:E,tutorial:w=!1}){Object.assign(h,{active:!0,freeRoam:M,tutorial:w,jobs:[],carried:[],timeLeft:M?0:Sf+(w?30:0),elapsed:0,capacity:A,armor:E,combo:0,comboTime:0,earnings:0,deliveries:0,bestCombo:0,nearMisses:0,stars:0,overtimeUsed:!1,goldTimer:35}),d(),x(_),m()},stop(){h.active=!1,h.jobs=[],h.carried=[],m()},resume(_){h.active=!0,h.overtimeUsed=!0,h.timeLeft=_,m()},damage(_){if(_<7||!h.carried.length)return 0;let M=0;for(let A of h.carried){let E=(_-6)*.013*Mn[A.job.type].damage/h.armor;A.condition=Math.max(0,A.condition-E),M=Math.max(M,E)}return M},nearMiss(){let _=5+Math.min(10,h.combo*2);return h.nearMisses++,h.earnings+=_,_},target(_){let M=h.carried.length?h.carried.map(E=>({spot:E.job.drop,entry:E,job:E.job,drop:!0})):h.jobs.map(E=>({spot:E.pickup,job:E,drop:!1})),A=null;for(let E of M){let C=sn(E.spot,_)*(E.drop&&E.job.type==="express"?.55:!E.drop&&E.job.type==="gold"?.35:1);(!A||C<A.score)&&(A=Lt(lt({},E),{score:C,distance:Math.hypot(E.spot.x-_.x,E.spot.z-_.z)}))}return A},update(_,M){l+=_;for(let C of o)C.mesh.visible&&(C.mesh.rotation.y=l*2+C.id,C.mesh.position.y=1.6+Math.sin(l*2.5+C.id)*.25);let A=[...s,...r];for(let C of A)C.update(l,Math.hypot(C.group.position.x-M.x,C.group.position.z-M.z));if(!h.active)return;h.elapsed+=_,h.comboTime>0&&(h.comboTime-=_,h.comboTime<=0&&(h.combo>1&&t("comboLost",{}),h.combo=0));for(let C of h.carried)C.age+=_;let E=!1,w=h.jobs.find(C=>C.type==="gold");if(w)w.expires-=_,w.expires<=0&&(h.jobs.splice(h.jobs.indexOf(w),1),x(M),h.goldTimer=40+Math.random()*20,E=!0,t("goldGone",{}));else if(h.deliveries>0&&!h.carried.some(C=>C.job.type==="gold")&&(h.goldTimer-=_,h.goldTimer<=0)){let C=g(M,!0,"gold");C.expires=30,h.jobs[h.jobs.length-1]=C,h.goldTimer=40+Math.random()*20,E=!0,t("gold",{job:C})}for(let C of[...h.jobs]){if(h.carried.length>=h.capacity)break;Math.hypot(C.pickup.x-M.x,C.pickup.z-M.z)<ip&&(p(C),x(M),E=!0)}for(let C of[...h.carried]){let{drop:N}=C.job;C.age>.5&&Math.hypot(N.x-M.x,N.z-M.z)<ip&&(b(C,M),E=!0)}E&&m();for(let C of o){if(!C.mesh.visible||Math.hypot(C.x-M.x,C.z-M.z)>2.6)continue;C.mesh.visible=!1,Pe.data.tokens.push(C.id);let N=Pe.data.tokens.length>=Math.min(wi,o.length),y=bf+(N?Mf:0);h.stars++,h.earnings+=y,h.freeRoam||(h.timeLeft+=3),t("token",{value:y,found:Pe.data.tokens.length,total:o.length,all:N,x:C.x,z:C.z})}if(!h.freeRoam){let C=Math.ceil(h.timeLeft);h.timeLeft-=_;let N=Math.ceil(h.timeLeft);N!==C&&N<=10&&N>0&&t("countdown",{after:N}),h.timeLeft<=0&&(h.timeLeft=0,h.active=!1,m(),t("timeup",{}))}}}}var Ut=8;function rp(n,e){let t=c=>Ye(Math.round((c+210)/60),0,7),i=c=>Ye(Math.floor((c+210)/60),0,6),s=t(n),r=t(e);if(Math.abs(n-ut(s))<Math.abs(e-ut(r))){let c=Ye(e,-210,210),l=i(c);return{x:ut(s),z:c,ends:[l*Ut+s,(l+1)*Ut+s]}}let o=Ye(n,-210,210),a=i(o);return{x:o,z:ut(r),ends:[r*Ut+a,r*Ut+a+1]}}var sh=n=>[ut(n%Ut),ut(Math.floor(n/Ut))];function ir(n,e){let t=rp(n.x,n.z),i=rp(e.x,e.z);if(t.ends[0]===i.ends[0]&&t.ends[1]===i.ends[1])return[[n.x,n.z],[t.x,t.z],[i.x,i.z],[e.x,e.z]];let r=new Float64Array(Ut*Ut).fill(1/0),o=new Int16Array(Ut*Ut).fill(-1),a=new Uint8Array(Ut*Ut);for(let d of t.ends){let[f,u]=sh(d);r[d]=Math.abs(f-t.x)+Math.abs(u-t.z)}for(;;){let d=-1;for(let g=0;g<Ut*Ut;g++)!a[g]&&(d<0||r[g]<r[d])&&(d=g);if(d<0||r[d]===1/0)break;a[d]=1;let f=d%Ut,u=Math.floor(d/Ut);for(let[g,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=f+g,p=u+x;if(m<0||p<0||m>=Ut||p>=Ut)continue;let b=p*Ut+m,_=o[d],M=_>=0&&b-d!==d-_?2:0;r[d]+60+M<r[b]&&(r[b]=r[d]+60+M,o[b]=d)}}let c=d=>{let[f,u]=sh(d);return r[d]+Math.abs(f-i.x)+Math.abs(u-i.z)},l=c(i.ends[0])<=c(i.ends[1])?i.ends[0]:i.ends[1],h=[];for(let d=0;l>=0&&d<Ut*Ut;d++)h.push(sh(l)),l=o[l];return h.reverse(),[[n.x,n.z],[t.x,t.z],...h,[i.x,i.z],[e.x,e.z]]}function ns(n,e){let t=n.getContext("2d"),i=246,s=2,r=document.createElement("canvas");r.width=r.height=i*2*s;let o=r.getContext("2d");o.scale(s,s),o.translate(i,i);let a=(h,d,f,u,g)=>{o.fillStyle=g,o.fillRect(h-f/2,d-u/2,f,u)};a(0,0,i*2,i*2,"#e8d29a"),a(0,0,448,448,"#9aa0b4"),a(0,0,434,434,"#3d4259");for(let h=0;h<7;h++)for(let d=0;d<7;d++)a(ut(h)+60/2,ut(d)+60/2,46,46,"#b9bfd0");for(let h of e.greens)a(h.x,h.z,h.w,h.d,"#8ccf74");for(let h of e.footprints)a(h.x,h.z,h.w,h.d,`#${h.color.toString(16).padStart(6,"0")}`);let c=0,l=()=>{let h=Math.round(n.clientWidth*Math.min(2,window.devicePixelRatio||1));h&&h!==c&&(c=h,n.width=n.height=h)};return{draw(h,d,f,u,g,x,m){var y,T;if(l(),!c)return;let p=c/2,b=c/190,_=Math.cos(h.heading),M=Math.sin(h.heading),A=(z,G)=>{let L=z-h.x,$=G-h.z;return[p+b*(-_*L+M*$),p-b*(M*L+_*$)]};t.setTransform(1,0,0,1,0,0),t.fillStyle="#4fbfe0",t.fillRect(0,0,c,c),t.setTransform(-b*_,-b*M,b*M,-b*_,p,p),t.drawImage(r,-i-h.x,-i-h.z,i*2,i*2),t.setTransform(1,0,0,1,0,0);let E=c/190;f&&(t.beginPath(),f.forEach(([z,G],L)=>t[L?"lineTo":"moveTo"](...A(z,G))),t.lineJoin=t.lineCap="round",t.strokeStyle="rgba(20,24,48,0.75)",t.lineWidth=7*E,t.stroke(),t.strokeStyle=u!=null&&u.drop?"#47e27a":(T=(y=Mn[u==null?void 0:u.job.type])==null?void 0:y.css)!=null?T:"#ffd23f",t.lineWidth=3.8*E,t.stroke()),t.fillStyle="#ffffff";for(let z of x){if(!z.active)continue;let[G,L]=A(z.x,z.z);G<0||L<0||G>c||L>c||(t.globalAlpha=.8,t.fillRect(G-1.6*E,L-1.6*E,3.2*E,3.2*E))}t.globalAlpha=1;for(let z of g){if(!z.mesh.visible)continue;let[G,L]=A(z.x,z.z);if(!(Math.hypot(G-p,L-p)>p-8*E)){t.fillStyle="#ffd23f",t.strokeStyle="#7a5200",t.lineWidth=E,t.beginPath();for(let $=0;$<10;$++){let Z=($%2?2.4:5.4)*E,U=$/10*Math.PI*2-Math.PI/2;t[$?"lineTo":"moveTo"](G+Math.cos(U)*Z,L+Math.sin(U)*Z)}t.closePath(),t.fill(),t.stroke()}}let w=(z,G,L)=>{let[$,Z]=A(z.x,z.z),U=$-p,D=Z-p,H=Math.hypot(U,D),oe=p-9*E;H>oe&&($=p+U/H*oe,Z=p+D/H*oe);let ve=(u&&u.spot===z?7+Math.sin(m*7)*1.2:5.5)*E;t.fillStyle=G,t.strokeStyle="#ffffff",t.lineWidth=2*E,t.beginPath(),L?t.rect($-ve*.9,Z-ve*.9,ve*1.8,ve*1.8):t.arc($,Z,ve,0,Math.PI*2),t.fill(),t.stroke()};if(d.carried.length<d.capacity)for(let z of d.jobs)w(z.pickup,Mn[z.type].css,!1);for(let z of d.carried)w(z.job.drop,"#2fc45f",!0);t.fillStyle="#ffffff",t.strokeStyle="#1a1f3d",t.lineWidth=2.2*E,t.beginPath(),t.moveTo(p,p-9*E),t.lineTo(p+6.5*E,p+7*E),t.lineTo(p,p+3.5*E),t.lineTo(p-6.5*E,p+7*E),t.closePath(),t.fill(),t.stroke();let C=p-M*(p-11*E),N=p+_*(p-11*E);t.fillStyle="#1a1f3d",t.beginPath(),t.arc(C,N,8*E,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.font=`${11*E}px "Lilita One", sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText("N",C,N+E*.5)}}}var is=700;function ap(n){let e=new Float32Array(is*3),t=new Float32Array(is*3),i=new Float32Array(is),s=new Float32Array(is),r=new Et,o=(x,m,p)=>{let b=new kt(m,p);return b.setUsage(Ir),r.setAttribute(x,b),b},a=[o("position",e,3),o("pColor",t,3),o("pSize",i,1),o("pAlpha",s,1)],c=new fn({uniforms:{uScale:{value:400}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1}),l=new Gs(r,c);l.frustumCulled=!1,n.add(l);let h=Array.from({length:is},()=>({life:0})),d=0,f=new Je,u=(x,m,p,b)=>{var A,E,w,C,N,y,T;let _=d;d=(d+1)%is;let M=h[_];Object.assign(M,{x,y:m,z:p,vx:(A=b.vx)!=null?A:0,vy:(E=b.vy)!=null?E:0,vz:(w=b.vz)!=null?w:0,life:b.life,max:b.life,size:b.size,grow:(C=b.grow)!=null?C:0,gravity:(N=b.gravity)!=null?N:0,drag:(y=b.drag)!=null?y:0,alpha:(T=b.alpha)!=null?T:1}),f.set(b.color),t.set([f.r,f.g,f.b],_*3)},g=x=>(Math.random()-.5)*x;return{smoke(x,m,p,b=15263982,_=1){u(x+g(.4),m,p+g(.4),{color:b,size:.7*_,grow:2.4*_,life:.75,alpha:.5,vx:g(1.5),vy:.6+Math.random(),vz:g(1.5),drag:1.5})},flame(x,m,p,b,_){u(x+g(.15),m+g(.1),p+g(.15),{color:Math.random()<.5?5232895:16753182,size:.75,grow:-1.8,life:.25,vx:b+g(2),vy:g(1),vz:_+g(2)})},sparks(x,m,p,b=18){for(let _=0;_<b;_++)u(x,m,p,{color:Math.random()<.5?16765503:16742938,size:.25,life:.3+Math.random()*.4,vx:g(14),vy:2+Math.random()*7,vz:g(14),gravity:22})},burst(x,m,p,b,_=50,M=1){for(let A=0;A<_;A++){let E=Math.random()*pn,w=(2+Math.random()*7)*M;u(x,m,p,{color:b[A%b.length],size:.28+Math.random()*.25,life:.8+Math.random()*.8,vx:Math.cos(E)*w,vy:(5+Math.random()*10)*M,vz:Math.sin(E)*w,gravity:17,drag:1.1})}},sparkle(x,m,p,b){u(x+g(5),m+Math.random()*2,p+g(5),{color:b,size:.3,life:1,vy:2+Math.random()*2,alpha:.9})},update(x,m){c.uniforms.uScale.value=m*.85;for(let p=0;p<is;p++){let b=h[p];if(b.life<=0){s[p]=0;continue}b.life-=x;let _=Math.exp(-b.drag*x);b.vx*=_,b.vz*=_,b.vy=b.vy*_-b.gravity*x,b.x+=b.vx*x,b.y+=b.vy*x,b.z+=b.vz*x,b.y<.1&&b.gravity&&(b.y=.1,b.vy*=-.35,b.vx*=.7,b.vz*=.7),e[p*3]=b.x,e[p*3+1]=b.y,e[p*3+2]=b.z,i[p]=Math.max(.05,b.size+b.grow*(b.max-b.life)),s[p]=Math.max(0,b.alpha*Math.min(1,b.life/b.max*1.8))}for(let p of a)p.needsUpdate=!0},clear(){for(let x of h)x.life=0}}}var op=500;function ss(n){let e=new Float32Array(op*18),t=new Et,i=new kt(e,3);i.setUsage(Ir),t.setAttribute("position",i);let s=new Ct({color:1447972,transparent:!0,opacity:.42,depthWrite:!1,side:vn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),r=new rt(t,s);r.frustumCulled=!1,n.add(r);let o=0,a=[null,null];return{add(c,l,h,d){let f=a[c],u={x:l,y:h+.045,z:d};if(f){let g=l-f.x,x=d-f.z,m=Math.hypot(g,x);if(m<.35)return;if(m<3){let p=-x/m*.17,b=g/m*.17,_=[f.x+p,f.y,f.z+b],M=[f.x-p,f.y,f.z-b],A=[l+p,u.y,d+b],E=[l-p,u.y,d-b];e.set([..._,...M,...A,...M,...E,...A],o*18),o=(o+1)%op,i.needsUpdate=!0}}a[c]=u},lift(c){a[c]=null},clear(){e.fill(0),i.needsUpdate=!0,a[0]=a[1]=null}}}var ab=[{distance:10.5,height:5.4,look:1.6,ahead:3.5},{distance:15,height:11,look:1,ahead:5},{distance:9,height:42,look:0,ahead:7}];function rs(n){let e=new cn(60,1,.5,1600),t=new W(0,60,120),i=new W,s=new W,r=new W,o=0,a=0,c=60,l=1,h="",d=()=>e.aspect<1?(1-e.aspect)*26:0,f=(x,m)=>{let p=window.innerWidth,b=window.innerHeight,_=`${x},${m},${p},${b}`;_!==h&&(h=_,x||m?e.setViewOffset(p,b,x*p,m*b,p,b):e.clearViewOffset())},u=(x,m,p,b,_)=>{for(let M=3;M<=10;M++){let A=M/10,E=Js(x,p,A),w=Js(m,b,A),C=Js(1.5,_,A);for(let N of n.query(E,w,.6))if(N.box&&N.h>C&&E>N.minX-.5&&E<N.maxX+.5&&w>N.minZ-.5&&w<N.maxZ+.5)return Math.max(.3,(M-1)/10)}return 1},g=x=>{e.position.copy(t),a>.001&&(e.position.x+=(Math.random()-.5)*a,e.position.y+=(Math.random()-.5)*a,e.position.z+=(Math.random()-.5)*a,a*=Math.exp(-7*x)),e.lookAt(i);let m=c+d();Math.abs(e.fov-m)>.05&&(e.fov=m,e.updateProjectionMatrix())};return{camera:e,get heading(){return o},addShake(x){a=Math.min(1.4,a+x)},snap(x,m){o=x.heading,l=1,this.follow(1,x,m,!0)},follow(x,m,p,b=!1){f(0,0);let _=ab[p],M=m.speed,A=m.heading;m.forwardSpeed>6&&(A+=mn(Math.atan2(m.vx,m.vz)-m.heading)*.35),o=mn(o+mn(A-o)*(b?1:vt(p===2?3:5,x)));let E=Math.sin(o),w=Math.cos(o),C=Math.max(0,m.vehicle.length-4)*1.1,N=_.distance+C+M*.045,y=_.height+C*.6,T=m.x-E*N,z=m.z-w*N,G=p===2?1:u(m.x,m.z,T,z,y);l=b?G:l+(G-l)*vt(G<l?14:2.5,x),T=Js(m.x,T,l),z=Js(m.z,z,l),s.set(T,y+(1-l)*3.5+m.y,z),r.set(m.x+E*_.ahead,_.look+m.y,m.z+w*_.ahead);let L=b?1:vt(11,x);t.lerp(s,L),i.lerp(r,b?1:vt(18,x));let $=(p===2?52:60)+Ye(M/40,0,1.2)*11+(m.boosting?6:0);c=b?$:c+($-c)*vt(5,x),g(x)},menu(x,m){f(window.innerWidth>window.innerHeight?-.12:0,0);let p=m*.045+.6;s.set(Math.sin(p)*112,48+Math.sin(m*.09)*9,Math.cos(p)*112),t.lerp(s,vt(2,x)),i.lerp(r.set(0,4,0),vt(3,x)),c+=(52-c)*vt(4,x),a=0,g(x)},garage(x,m,p){let b=window.innerWidth<=700&&window.innerHeight>window.innerWidth,_=Math.min(400,window.innerWidth*.46)/window.innerWidth;f(b?0:_/2,b?.3:0);let M=p.heading+Math.sin(m*.25)*1.15,A=5.5+p.vehicle.length*1.15+(b?3:0);s.set(p.x+Math.sin(M)*A,3.6+p.vehicle.length*.2,p.z+Math.cos(M)*A),t.lerp(s,vt(4,x)),i.lerp(r.set(p.x,1.2,p.z),vt(5,x)),c+=(46-c)*vt(5,x),a=0,g(x)},resize(){h="",e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix()}}}function os(n,e=0){let t=new ji([[0,1.15],[.95,-.75],[0,-.3],[-.95,-.75]].map(([h,d])=>new Ne(h,d))),i=new Xs(t,{depth:.22,bevelEnabled:!0,bevelThickness:.09,bevelSize:.08,bevelSegments:2}).translate(0,0,-.11).rotateX(Math.PI/2),s=new tn,r=new rt(i,s),o=new rt(i,new Ct({color:1318958,side:Wt}));o.scale.set(1.14,1.5,1.14),r.add(o);let a=new Gt;a.add(r);let c=new Gt;c.add(a),c.visible=!1,n.add(c),e&&c.traverse(h=>h.layers.set(e));let l=0;return{hide(){c.visible=!1},get heading(){return l},update(h,{player:d,target:f,tint:u,cameraHeading:g,topDown:x,time:m}){if(!f||f.distance<7){c.visible=!1;return}let p=Math.atan2(f.spot.x-d.x,f.spot.z-d.z);l=c.visible?mn(l+mn(p-l)*vt(14,h)):p,c.visible=!0;let b=Math.max(4.2,d.vehicle.length*.55+2.4);c.position.set(d.x,b+Math.sin(m*3)*.08,d.z),c.rotation.set(x?0:-.5,g,0,"YXZ"),a.rotation.y=l-g,r.scale.setScalar(x?1.6:.62),s.color.setHex(u),s.emissive.setHex(u).multiplyScalar(.25)}}}var cb=180,La=1/120,cp=5.2,rh=16762161,sr=[{name:"Player 1",paint:16734780},{name:"Player 2",paint:2989311}],lp={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1},lb={engine:0,handling:0,armor:0,boost:0,cargo:0},Ri=(n,e)=>Math.abs(n.x-e.x)+Math.abs(n.z-e.z),ai=n=>document.getElementById(n);function hb(n,e){let t=0;for(let i of n.circles())for(let s of e.circles()){let r=i.x-s.x,o=i.z-s.z,a=Math.hypot(r,o),c=i.r+s.r;if(a>=c||a<1e-4)continue;let l=r/a,h=o/a,d=(c-a)/2;n.x+=l*d,n.z+=h*d,e.x-=l*d,e.z-=h*d;let f=(n.vx-e.vx)*l+(n.vz-e.vz)*h;if(f<0){let u=-f*1.3/2;n.vx+=l*u,n.vz+=h*u,e.vx-=l*u,e.vz-=h*u,t=Math.max(t,-f)}}return t}function hp({scene:n,city:e,renderer:t,traffic:i,props:s,particles:r,environment:o,audio:a,input:c,save:l,firstPlayer:h,onFinish:d}){let f=kr(n),u=Array.from({length:4},f),g=[f(),f()],x=[rs(e.colliders),rs(e.colliders)];x.forEach((k,ne)=>k.camera.layers.enable(ne+1));let m=[os(n,1),os(n,2)],p=[ss(n),ss(n)],b=[ns(ai("vs-map-0"),e),ns(ai("vs-map-1"),e)],_=null,M=[],A=[],E=[],w=!1,C=0,N=0,y=0,T=0,z=0,G=0,L=0,$=new Map,Z=(k,ne)=>{$.get(k)!==ne&&($.set(k,ne),ai(k).textContent=ne)},U=k=>{let ne=e.addresses.filter(k);return ne[Math.floor(Math.random()*ne.length)]};function D(){for(let k=0;E.length<4&&k<20;k++){let ne=U(ye=>ye.kind!=="home"&&M.every(Re=>Ri(ye,Re)>40)&&E.every(Re=>Ri(Re.pickup,ye)>60)&&A.every(Re=>!Re.carried||Ri(Re.carried.drop,ye)>30))||U(ye=>M.every(Re=>Ri(ye,Re)>25)&&E.every(Re=>Re.pickup!==ye));if(!ne)break;let Se=U(ye=>ye!==ne&&Ri(ye,ne)>110&&Ri(ye,ne)<260)||U(ye=>ye!==ne&&Ri(ye,ne)>70),_e=Ri(ne,Se);E.push({pickup:ne,drop:Se,distance:_e,type:"standard",pay:Math.round(30+_e*.25)})}}function H(){u.forEach((k,ne)=>w&&E[ne]?k.show(E[ne].pickup,rh,!1):k.hide()),g.forEach((k,ne)=>{var _e;let Se=w&&((_e=A[ne])==null?void 0:_e.carried);Se?k.show(Se.drop,sr[ne].paint,!0):k.hide()})}function oe(k){let ne=ai("vs-countdown");ne.textContent=k,ne.classList.remove("tick"),k&&(ne.offsetWidth,ne.classList.add("tick"))}function re(k,ne,Se){let _e=ai(`vs-pop-${k}`);_e.innerHTML="";let ye=document.createElement("div");ye.className="popup";let Re=document.createElement("b");Re.textContent=ne;let Le=document.createElement("span");Le.textContent=Se,ye.append(Re,Le),_e.append(ye),ye.addEventListener("animationend",()=>ye.remove())}function ve(k,ne,Se,_e){let ye=Math.sin(k.heading),Re=Math.cos(k.heading),Le=N<=0&&(k.drifting||Se.handbrake&&k.speed>8||k.braking&&k.speed>13);if(k.model.wheels.filter(I=>!I.front).forEach((I,Q)=>{let ae=k.x+Math.cos(k.heading)*I.x+ye*I.z,ce=k.z-Math.sin(k.heading)*I.x+Re*I.z;Le?(p[ne].add(Q,ae,Pn(ae,ce),ce),Math.random()<_e*22&&r.smoke(ae,.35,ce)):p[ne].lift(Q)}),k.boosting){let I=k.vehicle.length/2;r.flame(k.x-ye*I,.65+k.y,k.z-Re*I,k.vx*.7-ye*6,k.vz*.7-Re*6)}return Le?Ye(Math.abs(k.lateralSpeed)/9+.15,0,1):0}function Oe(){return A.map((k,ne)=>Lt(lt({},sr[ne]),{money:k.money,deliveries:k.deliveries}))}function X(){w=!1,H(),m.forEach(k=>k.hide()),d(Oe())}return{get players(){return M},get cameras(){return x.map(k=>k.camera)},get state(){return{active:w,timeLeft:C,countdown:N,jobs:E,racers:A}},start(){let k=yt.find(Re=>Re.id===l.data.selected)||yt[0],ne=Ti(k,lb);_!=null||(_=new nr(n,e.colliders)),h.setVehicle(k,ne,sr[0].paint),_.setVehicle(k,ne,sr[1].paint),M=[h,_];let{x:Se,z:_e,heading:ye}=e.spawn;M.forEach((Re,Le)=>{Re.place(Se+(Le?3.2:-3.2),_e,ye),Re.boost=1,Re.setParcels(0),Re.updateVisuals(0,0)}),A=M.map(Re=>({player:Re,carried:null,age:0,money:0,deliveries:0,route:null,routeTimer:0,target:null})),E=[],D(),w=!0,C=cb,N=3,y=0,T=0,$.clear(),x.forEach((Re,Le)=>Re.snap(M[Le],l.data.settings.camera)),p.forEach(Re=>Re.clear()),i.clearAround(Se,_e,35),s.reset(),r.clear();for(let Re of[0,1])ai(`vs-pop-${Re}`).innerHTML="";oe(""),H()},stop(){w=!1,H(),m.forEach(k=>k.hide()),p.forEach(k=>k.clear()),_!=null&&_.model&&(_.model.root.visible=!1),document.body.classList.remove("vs-wide","vs-tall")},finish:X,unstickAll(){M.forEach((k,ne)=>{k.unstick(),p[ne].clear(),x[ne].snap(k,l.data.settings.camera)})},update(k){L+=k;let ne=l.data.settings,Se=N>0?[lp,lp]:[c.readPlayer(0),c.readPlayer(1)];if(N>0){let Q=Math.ceil(N);Q!==y&&(y=Q,oe(String(Q)),a.countdown(!1)),N-=k,N<=0&&(N=0,oe("GO!"),a.countdown(!0),setTimeout(()=>oe(""),800))}T=Math.min(T+k,.1);let _e=0;for(;T>=La;)T-=La,!(N>0)&&(M.forEach((Q,ae)=>{let ce=Q.step(La,Se[ae]);ce&&(_e=Math.max(_e,ce.speed));let de=i.collide(Q,La);de.impact&&(_e=Math.max(_e,de.impact.speed))}),_e=Math.max(_e,hb(M[0],M[1])));z-=k,_e>4&&z<=0&&(z=.25,a.crash(_e));let ye=0;if(M.forEach((Q,ae)=>{let ce=Math.sin(Q.heading)*Q.vehicle.length*.35,de=Math.cos(Q.heading)*Q.vehicle.length*.35,Ie=s.collide(Q.x+ce,Q.z+de,Q.radius,Q.vx,Q.vz).concat(s.collide(Q.x,Q.z,Q.radius,Q.vx,Q.vz));for(let F of Ie)a.thud(),r.burst(F.x,.8,F.z,[14672618],14,.45),Q.vx*=.94,Q.vz*=.94;Q.landing&&(Q.landing=0,a.thud(),r.burst(Q.x,.3,Q.z,[14275788,12564136],18,.5),Q.lastAirTime>.6&&(Q.boost=Math.min(1,Q.boost+.3),re(ae,"Big air!",`${Q.lastAirTime.toFixed(1)}s \xB7 nitro`))),Q.updateVisuals(k,Se[ae].steer),ye=Math.max(ye,ve(Q,ae,Se[ae],k))}),w&&N<=0){let Q=!1;A.forEach((ce,de)=>{let Ie=ce.player;if(ce.carried){ce.age+=k;let{drop:F}=ce.carried;if(ce.age>.5&&Math.hypot(F.x-Ie.x,F.z-Ie.z)<cp){let q=ce.age<=ce.carried.distance/11+10,le=ce.carried.pay+(q?Math.round(ce.carried.pay*.25):0);ce.money+=le,ce.deliveries++,ce.carried=null,Ie.setParcels(0),a.deliver(1),r.burst(F.x,1.5,F.z,[sr[de].paint,16763196,16777215],70),re(de,`+${tt(le)}`,q?"Speed tip!":"Delivered"),Q=!0}}else{let F=E.find(q=>Math.hypot(q.pickup.x-Ie.x,q.pickup.z-Ie.z)<cp);F&&(E.splice(E.indexOf(F),1),ce.carried=F,ce.age=0,Ie.setParcels(1),a.pickup(),r.burst(Ie.x,2,Ie.z,[rh,16777215],24,.6),re(de,"Picked up",`Take it to ${F.drop.name}`),Q=!0)}}),Q&&(D(),H());let ae=Math.ceil(C);if(C-=k,Math.ceil(C)!==ae&&ae<=10&&C>0&&a.tick(),C<=0){C=0,X();return}}A.forEach((Q,ae)=>{var F;let ce=Q.player,de=null,Ie=Q.carried;if(Ie)de=Ie.drop;else{let q=1/0;for(let le of E){let S=Math.hypot(le.pickup.x-ce.x,le.pickup.z-ce.z);S<q&&(q=S,de=le.pickup,Ie=le)}}Q.target=de?{spot:de,job:Ie,drop:!!Q.carried,distance:Math.hypot(de.x-ce.x,de.z-ce.z)}:null,Q.routeTimer-=k,Q.routeTimer<=0&&(Q.routeTimer=.25,Q.route=Q.target?ir(ce,Q.target.spot):null),m[ae].update(k,{player:ce,target:Q.target,tint:(F=Q.target)!=null&&F.drop?sr[ae].paint:rh,cameraHeading:x[ae].heading,topDown:ne.camera===2,time:L}),x[ae].follow(k,ce,ne.camera),Z(`vs-money-${ae}`,tt(Q.money)),Z(`vs-count-${ae}`,`${Q.deliveries} delivered`),Z(`vs-target-${ae}`,Q.target?`${Q.target.drop?"Deliver to":"Pick up at"} ${Q.target.spot.name} \xB7 ${Math.round(Q.target.distance)} m`:""),Z(`vs-speed-${ae}`,String(Math.round(ce.speed*4.2))),ai(`vs-nitro-${ae}`).style.width=`${Math.round(ce.boost*100)}%`});let Re=A[0].money===A[1].money?-1:A[0].money>A[1].money?0:1;for(let Q of[0,1])ai(`vs-panel-${Q}`).classList.toggle("leading",Re===Q);Z("vs-time",Qs(C)),ai("vs-timer").classList.toggle("low",C<11),G-=k,G<=0&&(G=1/20,A.forEach((Q,ae)=>{let ce={jobs:E,carried:Q.carried?[{job:Q.carried}]:[],capacity:1};b[ae].draw(Q.player,ce,Q.route,Q.target,[],i.cars,L)}));let Le=M[0].speed>=M[1].speed?0:1;a.drive(!0,{speed:M[Le].forwardSpeed,top:M[Le].stats.speed,throttle:Se[Le].throttle,drift:ye,boosting:M.some(Q=>Q.boosting),pitch:M[Le].vehicle.engine}),a.setIntensity(C<15?1:0);let I=[...u,...g];for(let Q of I){let ae=Math.min(...M.map(ce=>Math.hypot(Q.group.position.x-ce.x,Q.group.position.z-ce.z)));Q.update(L,ae)}},render(){if(!M.length)return;let k=Math.max(1,window.innerWidth),ne=Math.max(1,window.innerHeight),Se=k/ne>=1.1;document.body.classList.toggle("vs-wide",Se),document.body.classList.toggle("vs-tall",!Se),t.setScissorTest(!0);for(let _e of[0,1]){let ye=Se?[_e*(k/2),0,k/2,ne]:[0,_e===0?ne/2:0,k,ne/2];t.setViewport(...ye),t.setScissor(...ye);let Re=x[_e].camera;Re.aspect=ye[2]/ye[3],Re.updateProjectionMatrix(),o.update(L,M[_e],Re),t.render(n,Re)}t.setScissorTest(!1),t.setViewport(0,0,k,ne)}}}var oh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return ub(e).buffer}};function ub(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function lh(n){return new ah(n).unpack()}function hh(n){let e=new ch,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var ah=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},ch=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new oh,this._textEncoder=new TextEncoder}};var dp=!0,fp=!0;function rr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function qn(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Fr("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let d=t(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function pp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(dp=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function mp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(fp=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Fr(){if(typeof window=="object"){if(dp)return;typeof console!="undefined"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function or(n,e){fp&&console.warn(n+" is deprecated, please use "+e+" instead.")}function gp(n){let e={browser:null,version:null};if(typeof n=="undefined"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(rr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(rr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(rr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=rr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function up(n){return Object.prototype.toString.call(n)==="[object Object]"}function dh(n){return up(n)?Object.keys(n).reduce(function(e,t){let i=up(n[t]),s=i?dh(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function uh(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?uh(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{uh(n,n.get(s),t)})}))}function fh(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&uh(n,a,s)})}),s}var Ua={};eo(Ua,{fixNegotiationNeeded:()=>yh,shimAddTrackRemoveTrack:()=>_h,shimAddTrackRemoveTrackWithNative:()=>_p,shimGetSendersWithDtmf:()=>gh,shimGetUserMedia:()=>Ia,shimMediaStream:()=>ph,shimOnTrack:()=>mh,shimPeerConnection:()=>Da,shimSenderReceiverGetStats:()=>xh});var xp=Fr;function Ia(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let d=function(f,u){return f?f+u.charAt(0).toUpperCase()+u.slice(1):u==="deviceId"?"sourceId":u};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[d("min",l)]=h.ideal,c.optional.push(f),f={},f[d("max",l)]=h.ideal,c.optional.push(f)):(f[d("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,d,f){d in h&&!(f in h)&&(h[f]=h[d],delete h[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let u=f.find(g=>d.some(x=>g.label.toLowerCase().includes(x)));return!u&&f.length&&d.includes("back")&&(u=f[f.length-1]),u&&(a.video.deviceId=l.exact?{exact:u.deviceId}:{ideal:u.deviceId}),a.video=i(a.video),xp("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return xp("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function ph(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function mh(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else qn(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function gh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function xh(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>fh(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),qn(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>fh(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function _p(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function _h(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return _p(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(u=>u.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let d=new n.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[d.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([h]);this._streams[d.id]=x,this._reverseStreams[x.id]=d,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let u=l._reverseStreams[f],g=l._streams[u.id];d=d.replace(new RegExp(g.id,"g"),u.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function o(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let u=l._reverseStreams[f],g=l._streams[u.id];d=d.replace(new RegExp(u.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],d={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let x=r(this,g);f[0].apply(null,[x])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[l]=d[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(u=>{this._streams[u].getTracks().find(x=>h.track===x)&&(f=this._streams[u])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Da(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function yh(n,e){e.version>102||qn(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var ka={};eo(ka,{shimAddTransceiver:()=>wh,shimCreateAnswer:()=>Rh,shimCreateOffer:()=>Ch,shimGetDisplayMedia:()=>yp,shimGetParameters:()=>Ah,shimGetStats:()=>bh,shimGetUserMedia:()=>Na,shimOnTrack:()=>vh,shimPeerConnection:()=>Oa,shimRTCDataChannel:()=>Th,shimReceiverGetStats:()=>Sh,shimRemoveStream:()=>Eh,shimSenderGetStats:()=>Mh});function Na(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){or("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function yp(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function vh(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Oa(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function bh(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Mh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Sh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),qn(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Eh(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){or("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Th(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function wh(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Ah(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Ch(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Rh(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Fa={};eo(Fa,{shimAudioContext:()=>kh,shimCallbacksAPI:()=>Ih,shimConstraints:()=>vp,shimCreateOfferLegacy:()=>Oh,shimGetUserMedia:()=>Dh,shimLocalStreamsAPI:()=>Ph,shimRTCIceServerUrls:()=>Uh,shimRemoteStreamsAPI:()=>Lh,shimTrackEventTransceiver:()=>Nh});function Ph(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Lh(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Ih(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let d=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[d]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let d=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[d]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let d=s.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};e.setLocalDescription=a,a=function(c,l,h){let d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.setRemoteDescription=a,a=function(c,l,h){let d=o.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.addIceCandidate=a}function Dh(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(vp(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function vp(n){return n&&n.video!==void 0?Object.assign({},n,{video:dh(n.video)}):n}function Uh(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(or("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Nh(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Oh(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio!="undefined"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo!="undefined"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function kh(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Bh={};eo(Bh,{removeExtmapAllowMixed:()=>Ha,shimAddIceCandidateNullOrEmpty:()=>Vr,shimConnectionState:()=>Ba,shimMaxMessageSize:()=>Br,shimParameterlessSetLocalDescription:()=>Gr,shimRTCIceCandidate:()=>zr,shimRTCIceCandidateRelayProtocol:()=>za,shimSendThrowTypeError:()=>Hr});var ar=_u(zh());function zr(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=ar.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,qn(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function za(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||qn(n,"icecandidate",e=>{if(e.candidate){let t=ar.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Br(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=ar.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=ar.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=ar.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return d}}),this._sctp=f}return o.apply(this,arguments)}}function Hr(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},qn(n,"datachannel",s=>(t(s.channel,s.target),s))}function Ba(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Ha(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Vr(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Gr(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var db=_u(zh());function bp({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Fr,i=gp(n),s={browserDetails:i,commonShim:Bh,extractVersion:rr,disableLog:pp,disableWarnings:mp,sdp:db};switch(i.browser){case"chrome":if(!Ua||!Da||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Ua,Vr(n,i),Gr(n,i),Ia(n,i),ph(n,i),Da(n,i),mh(n,i),_h(n,i),gh(n,i),xh(n,i),yh(n,i),zr(n,i),za(n,i),Ba(n,i),Br(n,i),Hr(n,i),Ha(n,i);break;case"firefox":if(!ka||!Oa||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=ka,Vr(n,i),Gr(n,i),Na(n,i),Oa(n,i),bh(n,i),vh(n,i),Eh(n,i),Mh(n,i),Sh(n,i),Th(n,i),wh(n,i),Ah(n,i),Ch(n,i),Rh(n,i),zr(n,i),Ba(n,i),Br(n,i),Hr(n,i);break;case"safari":if(!Fa||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Fa,Vr(n,i),Gr(n,i),Uh(n,i),Oh(n,i),Ih(n,i),Ph(n,i),Lh(n,i),Nh(n,i),Dh(n,i),kh(n,i),zr(n,i),za(n,i),Br(n,i),Hr(n,i),Ha(n,i);break;default:t("Unsupported browser!");break}return s}var fb=bp({window:typeof window=="undefined"?void 0:window}),Hh=fb;function ls(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Ga=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function pb(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Vh=Hh.default||Hh,Wr=new class{isWebRTCSupported(){return typeof RTCPeerConnection!="undefined"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Vh.browserDetails.browser}getVersion(){return Vh.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Vh.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch(s){}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},mb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Sp=()=>Math.random().toString(36).slice(2),Mp={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Gh=class extends Ga{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Mp,this.browser=Wr.getBrowser(),this.browserVersion=Wr.getVersion(),this.pack=hh,this.unpack=lh,this.supports=(function(){let t={browser:Wr.isBrowserSupported(),webRTC:Wr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Mp),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Wr.isIOS}catch(r){}}catch(r){}finally{s&&s.close()}}catch(s){}finally{i&&i.close()}return t})(),this.validateId=mb,this.randomToken=Sp}},xn=new Gh,gb="PeerJS: ";var Wh=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[gb,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},We=new Wh,nu={},xb=Object.prototype.hasOwnProperty,ln="~";function Yr(){}Object.create&&(Yr.prototype=Object.create(null),new Yr().__proto__||(ln=!1));function _b(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Ep(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new _b(t,i||n,s),o=ln?ln+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function Va(n,e){--n._eventsCount===0?n._events=new Yr:delete n._events[e]}function on(){this._events=new Yr,this._eventsCount=0}on.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)xb.call(t,i)&&e.push(ln?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};on.prototype.listeners=function(e){var t=ln?ln+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};on.prototype.listenerCount=function(e){var t=ln?ln+e:e,i=this._events[t];return i?i.fn?1:i.length:0};on.prototype.emit=function(e,t,i,s,r,o){var a=ln?ln+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var f=c.length,u;for(d=0;d<f;d++)switch(c[d].once&&this.removeListener(e,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,t);break;case 3:c[d].fn.call(c[d].context,t,i);break;case 4:c[d].fn.call(c[d].context,t,i,s);break;default:if(!h)for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c[d].fn.apply(c[d].context,h)}}return!0};on.prototype.on=function(e,t,i){return Ep(this,e,t,i,!1)};on.prototype.once=function(e,t,i){return Ep(this,e,t,i,!0)};on.prototype.removeListener=function(e,t,i,s){var r=ln?ln+e:e;if(!this._events[r])return this;if(!t)return Va(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&Va(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Va(this,r)}return this};on.prototype.removeAllListeners=function(e){var t;return e?(t=ln?ln+e:e,this._events[t]&&Va(this,t)):(this._events=new Yr,this._eventsCount=0),this};on.prototype.off=on.prototype.removeListener;on.prototype.addListener=on.prototype.on;on.prefixed=ln;on.EventEmitter=on;nu=on;var hs={};ls(hs,"ConnectionType",()=>Li);ls(hs,"PeerErrorType",()=>Ot);ls(hs,"BaseConnectionErrorType",()=>Xh);ls(hs,"DataConnectionErrorType",()=>iu);ls(hs,"SerializationType",()=>ja);ls(hs,"SocketEventType",()=>Pi);ls(hs,"ServerMessageType",()=>rn);var Li=(function(n){return n.Data="data",n.Media="media",n})({}),Ot=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Xh=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),iu=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),ja=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Pi=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),rn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Tp="1.5.5",qh=class extends nu.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Tp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),We.log("Server message received:",r)}catch(o){We.log("Invalid server message",s.data);return}this.emit(Pi.Message,r)},this._socket.onclose=s=>{this._disconnected||(We.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Pi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),We.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){We.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:rn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Pi.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Wa=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Li.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){We.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;We.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(We.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:rn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":We.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Xh.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":We.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Xh.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":We.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},We.log("Listening for data channel"),e.ondatachannel=o=>{We.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},We.log("Listening for remote stream"),e.ontrack=o=>{We.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===Li.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){We.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);We.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),We.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Li.Data){let r=this.connection;s=Lt(lt({},s),{label:r.label,reliable:r.reliable,serialization:r.serialization})}t.socket.send({type:rn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Ot.WebRTC,s),We.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Ot.WebRTC,i),We.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();We.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),We.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:rn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Ot.WebRTC,s),We.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Ot.WebRTC,i),We.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;We.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),We.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Ot.WebRTC,o),We.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){We.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),We.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Ot.WebRTC,t),We.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(We.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return We.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){We.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Xa=class extends nu.EventEmitter{emitError(e,t){We.error("Error:",t),this.emit("error",new $h(`${e}`,t))}},$h=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},qa=class extends Xa{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Kh,qr=class qr extends qa{get type(){return Li.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||qr.ID_PREFIX+xn.randomToken(),this._negotiator=new Wa(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{We.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{We.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){We.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case rn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case rn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:We.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){We.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection(Lt(lt({},this.options._payload),{_stream:e}));let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Kh=new WeakMap,hr(qr,Kh,qr.ID_PREFIX="mc_");var $a=qr,Yh=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Tp),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){We.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==xn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===xn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw We.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Qh,eu,cs=class cs extends qa{get type(){return Li.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||cs.ID_PREFIX+Sp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Wa(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{We.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{We.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{We.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(iu.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case rn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case rn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:We.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Qh=new WeakMap,eu=new WeakMap,hr(cs,Qh,cs.ID_PREFIX="dc_"),hr(cs,eu,cs.MAX_BUFFERED_AMOUNT=8388608);var Ya=cs,jr=class extends Ya{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ya.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return We.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Xr=class extends jr{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Ga,this.serialization=ja.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=lh(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=pb(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=hh(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);We.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},jh=class extends jr{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ja.None}},Zh=class extends jr{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=xn.chunkedMTU){this.emitError(iu.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=ja.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var tu,$r=class $r extends Xa{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:jh,json:Zh,binary:Xr,"binary-utf8":Xr,default:Xr},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t=lt({debug:0,host:xn.CLOUD_HOST,port:xn.CLOUD_PORT,path:"/",key:$r.DEFAULT_KEY,token:xn.randomToken(),config:xn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{}},t),this._options=t,this._serializers=lt(lt({},this._serializers),this.options.serializers),this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==xn.CLOUD_HOST?this._options.secure=xn.isSecure():this._options.host==xn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&We.setLogFunction(this._options.logFunction),We.logLevel=this._options.debug||0,this._api=new Yh(t),this._socket=this._createServerConnection(),!xn.supports.audioVideo&&!xn.supports.data){this._delayedAbort(Ot.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!xn.validateId(i)){this._delayedAbort(Ot.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Ot.ServerError,s))}_createServerConnection(){let e=new qh(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Pi.Message,t=>{this._handleMessage(t)}),e.on(Pi.Error,t=>{this._abort(Ot.SocketError,t)}),e.on(Pi.Disconnected,()=>{this.disconnected||(this.emitError(Ot.Network,"Lost connection to server."),this.disconnect())}),e.on(Pi.Close,()=>{this.disconnected||this._abort(Ot.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case rn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case rn.Error:this._abort(Ot.ServerError,i.msg);break;case rn.IdTaken:this._abort(Ot.UnavailableID,`ID "${this.id}" is taken`);break;case rn.InvalidKey:this._abort(Ot.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case rn.Leave:We.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case rn.Expire:this.emitError(Ot.PeerUnavailable,`Could not connect to peer ${s}`);break;case rn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),We.warn(`Offer received for existing Connection ID:${r}`)),i.type===Li.Media){let c=new $a(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Li.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{We.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){We.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):We.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t=lt({serialization:"default"},t),this.disconnected){We.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ot.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){We.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ot.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){We.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new $a(e,this,Lt(lt({},i),{_stream:t}));return this._addConnection(e,s),s}_addConnection(e,t){We.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){We.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(We.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;We.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)We.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)We.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Ot.ServerError,t))}};tu=new WeakMap,hr($r,tu,$r.DEFAULT_KEY="peerjs");var Jh=$r;var su=Jh;var wp="delivery-rush-3d-room-",Ap="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Cp={},yb=2e3,Rp=15e3,vb=()=>Array.from({length:5},()=>Ap[Math.floor(Math.random()*Ap.length)]).join(""),ru=n=>String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5),Za=n=>{let e=(n==null?void 0:n.type)||"";return e==="peer-unavailable"?"Couldn't find that room. Check the code.":e==="network"||e==="server-error"||e==="socket-error"||e==="socket-closed"?"Could not reach the online service. Check your connection and try again.":e==="browser-incompatible"?"This browser does not support online play.":"Connection problem. Please try again."};function Pp(n){let e=null,t=!1,i=null,s=new Map,r="",o=new Map,a=()=>{let h=[...s.values(),...i?[i]:[]],d=e;for(let f of h)try{f.open&&f.send({t:"bye"})}catch(u){}s.clear(),o.clear(),i=null,e=null,setTimeout(()=>{for(let f of h)f.close();d==null||d.destroy()},250)},c=()=>{i&&(i=null,n({type:"closed"}))},l=h=>{let d=s.get(h);d&&(s.delete(h),o.delete(d),d.close(),n({type:"left",from:h}))};return setInterval(()=>{var d,f;let h=Date.now();for(let[u,g]of s)h-((d=o.get(g))!=null?d:h)>Rp?l(u):g.open&&g.send({t:"ping"});i&&(h-((f=o.get(i))!=null?f:h)>Rp?c():i.open&&i.send({t:"ping"}))},yb),window.addEventListener("pagehide",()=>{e&&a()}),{get isHost(){return t},get code(){return r},get open(){return!!e&&(t||!!(i!=null&&i.open))},get guestCount(){return s.size},hostRoom(h=0){return a(),t=!0,r=vb(),new Promise((d,f)=>{e=new su(wp+r,Lt(lt({},Cp),{debug:0})),e.on("open",()=>d(r)),e.on("error",u=>{u.type==="unavailable-id"&&h<4?this.hostRoom(h+1).then(d,f):e!=null&&e.open?n({type:"error",message:Za(u)}):f(new Error(Za(u)))}),e.on("connection",u=>{u.on("open",()=>{s.set(u.peer,u),o.set(u,Date.now()),n({type:"joined",from:u.peer})}),u.on("data",g=>{s.get(u.peer)===u&&(o.set(u,Date.now()),(g==null?void 0:g.t)==="bye"?l(u.peer):(g==null?void 0:g.t)!=="ping"&&n(Lt(lt({},g),{from:u.peer})))}),u.on("close",()=>{s.get(u.peer)===u&&l(u.peer)}),u.on("error",()=>{})}),e.on("disconnected",()=>{var u;return(u=e==null?void 0:e.reconnect)==null?void 0:u.call(e)})})},joinRoom(h){return a(),t=!1,r=ru(h),new Promise((d,f)=>{let u=!1,g=m=>{u||(u=!0,a(),f(new Error(m)))},x=setTimeout(()=>g("Couldn't reach that room. Check the code and try again."),12e3);e=new su(Lt(lt({},Cp),{debug:0})),e.on("error",m=>{u?n({type:"error",message:Za(m)}):(clearTimeout(x),g(Za(m)))}),e.on("open",()=>{let m=e.connect(wp+r,{reliable:!0});i=m,m.on("open",()=>{u=!0,clearTimeout(x),o.set(m,Date.now()),d(e.id)}),m.on("data",p=>{i===m&&(o.set(m,Date.now()),(p==null?void 0:p.t)==="bye"?c():(p==null?void 0:p.t)!=="ping"&&n(Lt(lt({},p),{from:"host"})))}),m.on("close",()=>{u&&i===m&&c()}),m.on("error",()=>{})})})},send(h){i!=null&&i.open&&i.send(h)},broadcast(h,d=null){for(let[f,u]of s)(!d||f===d)&&u.open&&u.send(h)},kick(h){let d=s.get(h);s.delete(h),o.delete(d),d==null||d.close()},leave:a}}var Lp=4,bb=180,Ip=5,Dp=5.2,Ja=1/120,Mb=1/15,Zr=[16734780,2989311,4177754,11758591],Ka=["#ff5a3c","#2d9cff","#3fbf5a","#b36bff"],ou=16762161,Sb={engine:0,handling:0,armor:0,boost:0,cargo:0},au={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1},cu=[-4.8,-1.6,1.6,4.8],At=n=>document.getElementById(n),us=(n,e)=>Math.abs(n.x-e.x)+Math.abs(n.z-e.z),lu=n=>String(n).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),hu=["Turbo","Swift","Lucky","Rapid","Zippy","Speedy","Rocket","Nimble","Sunny","Brave","Jolly","Mighty"],uu=["Courier","Driver","Rider","Runner","Hauler","Dasher","Wheels","Express"],du=()=>`${hu[Math.floor(Math.random()*hu.length)]} ${uu[Math.floor(Math.random()*uu.length)]} ${10+Math.floor(Math.random()*90)}`,Eb=n=>{let e=String(n||"").split(" ");return e.length===3&&hu.includes(e[0])&&uu.includes(e[1])&&/^\d{2}$/.test(e[2])?n:du()};function Up({scene:n,city:e,renderer:t,traffic:i,props:s,particles:r,environment:o,audio:a,input:c,save:l,player:h,onRaceStart:d,onRaceEnd:f,onClosed:u,onResult:g=()=>{}}){let x=Pp(Ke),m=kr(n),p=Array.from({length:Ip},m),b=m(),_=rs(e.colliders);_.camera.layers.enable(3);let M=os(n,3),A=ss(n),E=ns(At("on-map"),e),w=e.addresses,C=null,N="idle",y=new Map,T=[],z=1,G="hatch",L=0,$=0,Z=0,U=0,D=0,H=0,oe=0,re=0,ve=0,Oe=null,X=0,k=null,ne=0,Se=new Map,_e=(B,ie)=>{Se.get(B)!==ie&&(Se.set(B,ie),At(B).textContent=ie)},ye=()=>y.get(C),Re=()=>[...y.values()].map(B=>({id:B.id,name:B.name,slot:B.slot,money:B.money,deliveries:B.deliveries})).sort((B,ie)=>ie.money-B.money||ie.deliveries-B.deliveries),Le=()=>[...y.values()].map(B=>({id:B.id,name:B.name,slot:B.slot})),I=()=>[...y.values()].map(B=>({id:B.id,money:B.money,deliveries:B.deliveries,carried:B.carried}));function Q(B,ie,xe=!0){let fe=At("on-pop");fe.querySelectorAll(xe?".popup.small":".popup:not(.small)").forEach(te=>te.remove());let De=document.createElement("div");De.className=`popup${xe?" small":""}`;let O=document.createElement("b");O.textContent=B;let me=document.createElement("span");me.textContent=ie,De.append(O,me),fe.append(De),De.addEventListener("animationend",()=>De.remove())}function ae(B){let ie=At("on-countdown");ie.textContent=B,ie.classList.remove("tick"),B&&(ie.offsetWidth,ie.classList.add("tick"))}function ce(B,ie=!1){let xe=At("on-status");xe.textContent=B||"",xe.classList.toggle("error",ie)}function de(){let B=N==="lobby"&&x.open;if(At("on-start-view").hidden=B,At("on-room-view").hidden=!B,At("on-name").textContent=l.data.onlineName,!B)return;At("on-code").textContent=x.code,At("on-players").innerHTML=[...y.values()].sort((xe,fe)=>xe.slot-fe.slot).map(xe=>`
      <li><i style="background:${Ka[xe.slot]}"></i>${lu(xe.name)}${xe.id===C?" <small>(you)</small>":""}${xe.id==="host"?" <small>host</small>":""}</li>`).join("")+Array.from({length:Lp-y.size},()=>'<li class="empty"><i></i>Waiting for a player\u2026</li>').join("");let ie=x.isHost&&y.size>=2;At("on-begin").hidden=!x.isHost,At("on-begin").disabled=!ie,At("on-wait").hidden=x.isHost,At("on-hint").textContent=x.isHost?y.size<2?"Share the code with friends. Start when at least one has joined.":"Everyone ready? Start the race!":"Waiting for the host to start the race\u2026"}function Ie(B){B.id===C||B.model||(B.model=Ra(G,Zr[B.slot]),B.model.parcels.forEach(ie=>ie.visible=!1),n.add(B.model.root))}function F(B){B.model&&(n.remove(B.model.root),Pa(B.model),B.model=null)}function q(){for(let B of y.values())F(B);y=new Map}function le(){for(let B=0;T.length<Ip&&B<40;B++){let ie=w.map((te,ee)=>[te,ee]).filter(([te])=>te.kind!=="home"&&[...y.values()].every(ee=>us(te,ee)>35)&&T.every(ee=>us(w[ee.p],te)>55));if(!ie.length)break;let[xe,fe]=ie[Math.floor(Math.random()*ie.length)],De=w.map((te,ee)=>[te,ee]).filter(([te])=>te!==xe&&us(te,xe)>110&&us(te,xe)<260),[O,me]=De[Math.floor(Math.random()*De.length)]||[w[(fe+7)%w.length],(fe+7)%w.length];T.push({id:z++,p:fe,d:me,pay:Math.round(30+us(xe,O)*.25)})}}function S(B=null){let ie={t:"state",jobs:T,players:I(),left:L,event:B};x.broadcast(ie),be(ie)}function v(){var xe;if(!x.isHost||y.size<2)return;G=l.data.selected,T=[];let B=0;for(let fe of y.values())Object.assign(fe,{money:0,deliveries:0,carried:null,slot:(xe=fe.slot)!=null?xe:B++});for(let fe of y.values())fe.x=e.spawn.x+cu[fe.slot],fe.z=e.spawn.z;le();let ie={t:"start",vehicle:G,jobs:T,players:Le(),seconds:bb};x.broadcast(ie),Ve(ie)}function V(B,ie){let xe=y.get(B),fe=T.find(De=>De.id===ie);N!=="race"||!xe||xe.carried||!fe||us(xe,w[fe.p])>12||(xe.carried=fe,T=T.filter(De=>De!==fe),le(),S({kind:"take",id:B,job:fe}))}function J(B){let ie=y.get(B);if(N!=="race"||!ie||!ie.carried||us(ie,w[ie.carried.d])>12)return;let xe=ie.carried.pay;ie.money+=xe,ie.deliveries++;let fe=ie.carried;ie.carried=null,S({kind:"drop",id:B,pay:xe,job:fe})}function K(B,ie){if(N!=="lobby"||y.size>=Lp){x.broadcast({t:"refused",reason:N==="lobby"?"That room is full.":"That race has already started."},B),setTimeout(()=>x.kick(B),300);return}let xe=new Set([...y.values()].map(De=>De.slot)),fe=[0,1,2,3].find(De=>!xe.has(De));y.set(B,{id:B,name:Eb(ie),slot:fe,money:0,deliveries:0,carried:null,x:0,z:0,h:0,y:0}),x.broadcast({t:"lobby",players:Le()}),x.broadcast({t:"you",id:B},B),de(),a.coin()}function j(B){let ie=y.get(B);ie&&(F(ie),ie.carried&&T.push(ie.carried),y.delete(B),x.broadcast({t:"lobby",players:Le()}),(N==="race"||N==="countdown")&&(le(),S({kind:"left",name:ie.name}),y.size<2&&Ee()),de())}function Ee(){if(N!=="race"&&N!=="countdown")return;let B={t:"end",ranking:Re()};x.broadcast(B),Te(B)}function we(B){let ie=new Map;for(let xe of B){let fe=y.get(xe.id);ie.set(xe.id,lt(lt({money:0,deliveries:0,carried:null,x:0,z:0,h:0,y:0},fe),xe))}for(let[xe,fe]of y)ie.has(xe)||F(fe);y=ie,de()}function be({jobs:B,players:ie,left:xe,event:fe}){T=B,L=xe;for(let me of ie){let te=y.get(me.id);te&&Object.assign(te,{money:me.money,deliveries:me.deliveries,carried:me.carried})}let De=ye();if(De&&h.setParcels(De.carried?1:0),Ae(),!fe)return;let O=y.get(fe.id);if(fe.kind==="take")fe.id===C?(ve=0,a.pickup(),r.burst(h.x,2,h.z,[ou,16777215],24,.6),Q("Picked up",`Take it to ${w[fe.job.d].name}`)):O&&Q(`${O.name} grabbed a parcel`,"");else if(fe.kind==="drop")if(fe.id===C){ve=0,a.deliver(1);let me=w[fe.job.d];r.burst(me.x,1.5,me.z,[Zr[O.slot],16763196,16777215],70),Q(`+${tt(fe.pay)}`,"Delivered!",!1)}else O&&Q(`${O.name} delivered`,`+${tt(fe.pay)}`);else fe.kind==="left"&&Q(`${fe.name} left the race`,"")}function Ae(){let B=N==="race"||N==="countdown",ie=ye();p.forEach((xe,fe)=>{let De=T[fe];B&&De&&!(ie!=null&&ie.carried)?xe.show(w[De.p],ou,!1):xe.hide()}),B&&(ie!=null&&ie.carried)?b.show(w[ie.carried.d],Zr[ie.slot],!0):b.hide()}function Ve({vehicle:B,jobs:ie,players:xe,seconds:fe}){G=yt.some(me=>me.id===B)?B:"hatch",we(xe),T=ie,L=fe,N="countdown",$=3,Z=0,U=0,ve=0,Se.clear();let De=yt.find(me=>me.id===G),O=ye();if(O){h.setVehicle(De,Ti(De,Sb),Zr[O.slot]),h.place(e.spawn.x+cu[O.slot],e.spawn.z,e.spawn.heading),h.boost=1,h.setParcels(0);for(let me of y.values())Object.assign(me,{money:0,deliveries:0,carried:null,x:e.spawn.x+cu[me.slot],z:e.spawn.z,h:0,y:0}),Object.assign(me,{tx:me.x,tz:me.z,th:0,ty:0}),F(me),Ie(me);_.snap(h,l.data.settings.camera),A.clear(),i.clearAround(e.spawn.x,e.spawn.z,35),s.reset(),r.clear(),At("on-pop").innerHTML="",At("on-you").style.background=Ka[O.slot],Ae(),d()}}function Te({ranking:B}){var fe,De;N="results",Ae(),M.hide();let ie=B.findIndex(O=>O.id===C);At("on-winner").textContent=ie===0?"You win!":`${(De=(fe=B[0])==null?void 0:fe.name)!=null?De:"Nobody"} wins!`,At("on-ranking").innerHTML=B.map((O,me)=>`
      <li class="${O.id===C?"me":""}"><b>${me+1}</b><i style="background:${Ka[O.slot]}"></i>
        <span>${lu(O.name)}${O.id===C?" (you)":""}</span><small>${O.deliveries} delivered</small><b>${tt(O.money)}</b></li>`).join(""),At("on-again").hidden=!x.isHost,At("on-again-wait").hidden=x.isHost;let xe=B[ie];xe&&g(ie===0,xe.money),ie===0?a.levelUp():a.gameOver(),f()}function Ke(B){switch(B.type||B.t){case"joined":break;case"left":x.isHost&&j(B.from);break;case"closed":Xe(),u("The host closed the room.");break;case"error":ce(B.message,!0);break;case"hello":x.isHost&&K(B.from,B.name);break;case"take":x.isHost&&V(B.from,B.job);break;case"drop":x.isHost&&J(B.from);break;case"pos":if(x.isHost&&B.from!=="host"){let ie=y.get(B.from);ie&&Object.assign(ie,{tx:B.x,tz:B.z,th:B.h,ty:B.y,x:B.x,z:B.z,h:B.h,y:B.y})}else if(!x.isHost)for(let ie of B.list){if(ie.id===C)continue;let xe=y.get(ie.id);xe&&Object.assign(xe,{tx:ie.x,tz:ie.z,th:ie.h,ty:ie.y,x:ie.x,z:ie.z})}break;case"you":C=B.id,de();break;case"lobby":we(B.players);break;case"refused":Xe(),u(B.reason);break;case"start":Ve(B);break;case"state":be(B);break;case"end":Te(B);break;default:}}function Xe(){x.leave(),N="idle",T=[],Ae(),M.hide(),A.clear(),q(),C=null}function He(B,ie){let xe=h,fe=Math.sin(xe.heading),De=Math.cos(xe.heading),O=$<=0&&(xe.drifting||B.handbrake&&xe.speed>8||xe.braking&&xe.speed>13);if(xe.model.wheels.filter(me=>!me.front).forEach((me,te)=>{let ee=xe.x+Math.cos(xe.heading)*me.x+fe*me.z,Me=xe.z-Math.sin(xe.heading)*me.x+De*me.z;O?(A.add(te,ee,Pn(ee,Me),Me),Math.random()<ie*22&&r.smoke(ee,.35,Me)):A.lift(te)}),xe.boosting){let me=xe.vehicle.length/2;r.flame(xe.x-fe*me,.65+xe.y,xe.z-De*me,xe.vx*.7-fe*6,xe.vz*.7-De*6)}return O?Ye(Math.abs(xe.lateralSpeed)/9+.15,0,1):0}return{get phase(){return N},get camera(){return _.camera},get code(){return x.code},get isHost(){return x.isHost},get state(){return{me:C,phase:N,jobs:T,timeLeft:L,players:[...y.values()].map(xe=>{var fe=xe,{model:B}=fe,ie=xu(fe,["model"]);return ie})}},remotes(){return[...y.values()].filter(B=>B.id!==C)},openLobby(){l.data.onlineName||(l.data.onlineName=du()),N=x.open?N:"idle",ce(""),de()},status:ce,shuffleName(){l.data.onlineName=du(),l.write(),de()},async create(){ce("Creating a room\u2026");try{return await x.hostRoom(),C="host",N="lobby",q(),y.set("host",{id:"host",name:l.data.onlineName,slot:0,money:0,deliveries:0,carried:null,x:0,z:0,h:0,y:0}),ce(""),de(),x.code}catch(B){return N="idle",ce(B.message,!0),null}},async join(B){let ie=ru(B);if(ie.length!==5)return ce("Room codes have 5 letters and numbers.",!0),!1;ce("Joining\u2026");try{return await x.joinRoom(ie),N="lobby",q(),x.send({t:"hello",name:l.data.onlineName}),ce(""),de(),!0}catch(xe){return N="idle",ce(xe.message,!0),!1}},start:v,again(){x.isHost&&v()},leave:Xe,finish:Ee,update(B,ie){ne+=B;let xe=l.data.settings,fe=ie?au:c.read();if(N==="countdown"){let ee=Math.ceil($);ee!==Z&&(Z=ee,ae(String(ee)),a.countdown(!1)),$-=B,fe=au,$<=0&&($=0,N="race",ae("GO!"),a.countdown(!0),setTimeout(()=>ae(""),800),Ae())}N==="results"&&(fe=au),U=Math.min(U+B,.1);let De=0;for(;U>=Ja;){if(U-=Ja,N!=="race")continue;let ee=h.step(Ja,fe);ee&&(De=Math.max(De,ee.speed));let Me=i.collide(h,Ja);Me.impact&&(De=Math.max(De,Me.impact.speed))}re-=B,De>4&&re<=0&&(re=.25,a.crash(De));for(let ee of s.collide(h.x,h.z,h.radius,h.vx,h.vz))a.thud(),r.burst(ee.x,.8,ee.z,[14672618],14,.45);h.landing&&(h.landing=0,a.thud(),r.burst(h.x,.3,h.z,[14275788,12564136],18,.5)),h.updateVisuals(B,fe.steer);let O=He(fe,B),me=ye();if(ve-=B,N==="race"&&me&&ve<=0)if(me.carried){let ee=w[me.carried.d];Math.hypot(ee.x-h.x,ee.z-h.z)<Dp&&(ve=1,x.isHost?(Object.assign(me,{x:h.x,z:h.z}),J(C)):x.send({t:"drop"}))}else{let ee=T.find(Me=>Math.hypot(w[Me.p].x-h.x,w[Me.p].z-h.z)<Dp);ee&&(ve=1,x.isHost?(Object.assign(me,{x:h.x,z:h.z}),V(C,ee.id)):x.send({t:"take",job:ee.id}))}if(D-=B,D<=0){D=Mb;let ee={x:+h.x.toFixed(2),z:+h.z.toFixed(2),h:+h.heading.toFixed(3),y:+h.y.toFixed(2)};x.isHost?(me&&Object.assign(me,ee),x.broadcast({t:"pos",list:[...y.values()].map(Me=>{var Ze,et,ct,Tt;return{id:Me.id,x:Me.x,z:Me.z,h:(et=(Ze=Me.h)!=null?Ze:Me.th)!=null?et:0,y:(Tt=(ct=Me.y)!=null?ct:Me.ty)!=null?Tt:0}})})):x.send(lt({t:"pos"},ee))}x.isHost&&N==="race"?(L=Math.max(0,L-B),H-=B,H<=0&&(H=1,S()),L<=0&&Ee()):N==="race"&&(L=Math.max(0,L-B));for(let ee of y.values()){if(ee.id===C||!ee.model)continue;let Me=vt(12,B);ee.cx=ee.cx===void 0?ee.tx:ee.cx+(ee.tx-ee.cx)*Me,ee.cz=ee.cz===void 0?ee.tz:ee.cz+(ee.tz-ee.cz)*Me,ee.cy=ee.cy===void 0?ee.ty:ee.cy+((ee.ty||0)-ee.cy)*Me,ee.ch=ee.ch===void 0?ee.th:mn(ee.ch+mn((ee.th||0)-ee.ch)*Me),ee.model.root.position.set(ee.cx||0,ee.cy||0,ee.cz||0),ee.model.root.rotation.y=ee.ch||0,ee.model.parcels[0].visible=!!ee.carried}if(N==="race"||N==="countdown"){let ee=null;if(me!=null&&me.carried)ee=w[me.carried.d];else{let Me=1/0;for(let Ze of T){let et=w[Ze.p],ct=Math.hypot(et.x-h.x,et.z-h.z);ct<Me&&(Me=ct,ee=et)}}k=ee?{spot:ee,drop:!!(me!=null&&me.carried),job:{type:"standard"},distance:Math.hypot(ee.x-h.x,ee.z-h.z)}:null,X-=B,X<=0&&(X=.25,Oe=k?ir(h,k.spot):null),M.update(B,{player:h,target:k,tint:k!=null&&k.drop?Zr[me.slot]:ou,cameraHeading:_.heading,topDown:xe.camera===2,time:ne})}else M.hide();_.follow(B,h,xe.camera),me&&(_e("on-money",tt(me.money)),_e("on-count",`${me.deliveries} delivered`)),_e("on-target",k?`${k.drop?"Deliver to":"Pick up at"} ${k.spot.name} \xB7 ${Math.round(k.distance)} m`:""),_e("on-speed",String(Math.round(h.speed*4.2))),At("on-nitro").style.width=`${Math.round(h.boost*100)}%`,_e("on-time",Qs(L)),At("on-timer").classList.toggle("low",N==="race"&&L<11);let te=Re().map((ee,Me)=>`<li class="${ee.id===C?"me":""}"><b>${Me+1}</b><i style="background:${Ka[ee.slot]}"></i><span>${lu(ee.name)}</span><b>${tt(ee.money)}</b></li>`).join("");if(Se.get("board")!==te&&(Se.set("board",te),At("on-board").innerHTML=te),oe-=B,oe<=0&&me){oe=1/20;let ee={jobs:T.map(Ze=>({pickup:w[Ze.p],drop:w[Ze.d],type:"standard"})),carried:me.carried?[{job:{drop:w[me.carried.d]}}]:[],capacity:1},Me=[...i.cars,...this.remotes().map(Ze=>{var et,ct;return{active:!0,x:(et=Ze.cx)!=null?et:Ze.tx,z:(ct=Ze.cz)!=null?ct:Ze.tz}})];E.draw(h,ee,Oe,k,[],Me,ne)}for(let ee of[...p,b])ee.update(ne,Math.hypot(ee.group.position.x-h.x,ee.group.position.z-h.z));a.drive(N==="race",{speed:h.forwardSpeed,top:h.stats.speed,throttle:fe.throttle,drift:O,boosting:h.boosting,pitch:h.vehicle.engine})},render(){let B=Math.max(1,window.innerWidth),ie=Math.max(1,window.innerHeight),xe=_.camera;Math.abs(xe.aspect-B/ie)>.001&&(xe.aspect=B/ie,xe.updateProjectionMatrix()),o.update(ne,h,xe),t.render(n,xe)}}}var Tb=[{name:"Rita Rocket",money:3600},{name:"Big Sal",money:2900},{name:"Nina Two-Wheels",money:2300},{name:"Captain Cargo",money:1800},{name:"Dez the Dasher",money:1400},{name:"Lulu Lightfoot",money:1050},{name:"Marco Miles",money:780},{name:"Old Pete",money:560},{name:"Zoe Zoom",money:380},{name:"Benny Brakes",money:220}],wb=5,Np=n=>String(n).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Ii=n=>document.getElementById(n);function Op(n,e){let t=()=>n.data.board.shifts,i=null,s=()=>[...Tb.map(r=>Lt(lt({},r),{you:!1})),...t().map(r=>Lt(lt({},r),{you:!0}))].sort((r,o)=>o.money-r.money||Number(o.you)-Number(r.you));return{table:s,record({earnings:r,deliveries:o},a){if(i=null,!(r>0))return null;let c={money:Math.round(r),deliveries:o,vehicle:a,at:Date.now()},l=[...t(),c].sort((u,g)=>g.money-u.money).slice(0,wb);if(n.data.board.shifts=l,n.write(),!l.includes(c))return null;i=c;let h=s(),d=h.findIndex(u=>u.you&&u.at===c.at)+1,f=h.slice(0,d-1).reverse().find(u=>!u.you)||null;return{place:d,next:f,top:d===1}},recordOnline(r,o){let a=n.data.board.online;a.races++,r&&a.wins++,a.best=Math.max(a.best,Math.round(o)),n.write()},render(r="city"){document.querySelectorAll('#board [data-action="board-tab"]').forEach(l=>l.classList.toggle("on",l.dataset.id===r)),Ii("board-city").hidden=r!=="city",Ii("board-online").hidden=r!=="online",Ii("board-list").innerHTML=s().map((l,h)=>`
        <li class="${l.you?"you":""}${l===i||l.you&&i&&l.at===i.at?" new":""}">
          <b>${h+1}</b><span>${l.you?`You <small>${Np(e(l.vehicle))} \xB7 ${l.deliveries} delivered</small>`:Np(l.name)}</span>
          <b>${tt(l.money)}</b></li>`).join("");let o=Ii("board-list"),a=o.querySelector("li.new")||o.querySelector("li.you");o.scrollTop=a?Math.max(0,a.offsetTop-o.offsetTop-o.clientHeight/2+a.offsetHeight/2):0;let c=n.data.board.online;Ii("board-races").textContent=c.races,Ii("board-wins").textContent=c.wins,Ii("board-rate").textContent=c.races?`${Math.round(c.wins/c.races*100)}%`:"\u2013",Ii("board-obest").textContent=tt(c.best)},describe(r){return r?r.top?"#1 in the city! You beat every courier in town.":`#${r.place} in the city. Next: beat ${r.next.name} (${tt(r.next.money)})`:""}}}var Qa=1/120,Ab={low:{ratio:1,pixels:1e6,shadows:0,cars:16},medium:{ratio:1.5,pixels:21e5,shadows:1024,cars:23},high:{ratio:2,pixels:42e5,shadows:2048,cars:30}},Cb=["day","sunset","night"];function Rb(){let n=document.createElement("div");n.style.cssText="display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden",n.append(document.createElement("div"),document.createElement("div")),document.body.append(n);let e=n.scrollHeight===1;return n.remove(),e}async function Pb(){var Be;document.body.classList.toggle("no-flexgap",!Rb()),await Yt.init(),Yt.loadingStart(),Pe.reload();let n=Ff(),e=document.getElementById("game"),t;try{let R=Math.min(window.screen.width,window.screen.height)<820&&window.devicePixelRatio>1.5;t=new Tr({canvas:e,antialias:!R,powerPreference:"high-performance"})}catch(R){console.warn(R),n.fail("This game needs WebGL. Enable hardware acceleration or try another browser.");return}t.shadowMap.enabled=!0,t.shadowMap.type=ua;let i=new Jo,s=Of(),r=Wf(i),o=Qf(i,r),a=qf(i,r),c=Xf(i,r.knockables),l=new nr(i,r.colliders),h=np(i,r.lightMats),d=ap(i),f=ss(i),u=rs(r.colliders),g=ns(document.getElementById("minimap"),r),x=sp(i,r,dt),m=Op(Pe,R=>{var Y,ge;return(ge=(Y=yt.find(Ue=>Ue.id===R))==null?void 0:Y.name)!=null?ge:""}),p="city",b=null,_=Cf(Pe,{allStarsFound:()=>Pe.data.tokens.length>=x.tokens.length}),M=os(i),A=(()=>{let R=document.createElement("canvas");R.width=R.height=128;let Y=R.getContext("2d"),ge=Y.createRadialGradient(64,100,4,64,64,62);ge.addColorStop(0,"rgba(255,240,190,0.9)"),ge.addColorStop(1,"rgba(255,240,190,0)"),Y.fillStyle=ge,Y.fillRect(0,0,128,128);let Ue=new rt(new Cn(9,15).rotateX(-Math.PI/2),new Ct({map:new si(R),transparent:!0,depthWrite:!1,blending:ks}));return i.add(Ue),Ue})(),E="menu",w="playing",C=[],N=!1,y=0,T=0,z=1,G=0,L=!1,$=Pe.data.selected,Z=null,U=0,D=null,H=0,oe=0,re=!1,ve=0,Oe=0,X=0,k=null,ne=0,Se=1/60,_e=0,ye=null,Re=!1,Le=Yt.device?Yt.device!=="desktop":matchMedia("(pointer: coarse)").matches;Le&&document.body.classList.add("touch"),window.addEventListener("touchstart",()=>document.body.classList.add("touch"),{passive:!0});let I=Df({isDriving:()=>(E==="playing"||E==="versus")&&!C.length,press:ec}),Q=hp({scene:i,city:r,renderer:t,traffic:h,props:c,particles:d,environment:a,audio:s,input:I,save:Pe,firstPlayer:l,onFinish:R=>Xe(R)}),ae=!1,ce=Up({scene:i,city:r,renderer:t,traffic:h,props:c,particles:d,environment:a,audio:s,input:I,save:Pe,player:l,onRaceStart(){L&&Me(),E="online",C.length=0,I.releaseAll(),x.stop(),n.setDriving(!1),K()},onRaceEnd(){E="onresults",C.length=0,s.drive(!1),K()},onResult:(R,Y)=>m.recordOnline(R,Y),onClosed(R){ce.leave(),de(),ce.status(R,!0)}});function de(){L&&Me(),Te(),x.stop(),E="lobby",C.length=0,n.setDriving(!1),v(Pe.data.selected),V(),ce.openLobby(),K()}function Ie(){ce.leave(),He()}function F(){let R=Pe.data.settings.quality;return R!=="auto"?R:!k&&Le&&(navigator.deviceMemory||8)<=3?"low":k!=null?k:Le||(navigator.hardwareConcurrency||4)<=4?"medium":"high"}function q(){let R=Ab[F()],Y=Math.max(1,window.innerWidth*window.innerHeight)/(ae?.7:1);t.setPixelRatio(Math.min(window.devicePixelRatio||1,R.ratio,Math.sqrt(R.pixels/Y))),t.setSize(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight),!1),a.setShadows(R.shadows),h.setDensity(R.cars)}function le(){let R=Pe.data.settings.time,Y=R==="auto"?Cb[Pe.data.stats.shifts%3]:R;a.apply(Y),A.material.opacity=Y==="night"?.65:Y==="sunset"?.3:0,A.visible=Y!=="day"}function S(){q(),u.resize()}function v(R){let Y=yt.find(ge=>ge.id===R);l.setVehicle(Y,Ti(Y,Pe.data.upgrades[R]),Qi[Pe.data.paint[R]])}function V(){l.place(r.spawn.x,r.spawn.z,r.spawn.heading),l.boost=1,l.setParcels(0),l.updateVisuals(0,0)}function J(){return{menu:"menu",garage:"garage",paused:"pause",results:"results",vsresults:"vs-results",overtime:"overtime",lobby:"online",onresults:"online-results"}[E]}function K(){let R=E==="playing"||E==="versus"||E==="online";Yt.setPlaying(R&&!C.length),s.setScene(R?"drive":E==="paused"?"paused":"menu"),document.body.classList.toggle("versus",E==="versus"||E==="paused"&&w==="versus"),document.body.classList.toggle("online",E==="online"),E==="online"&&document.body.classList.add("driving"),n.show(...[J(),...C].filter(Boolean))}function j(){var ge;let R=Pe.data.settings,Y=document.body.classList;Y.toggle("ctl-wheel",R.steer==="wheel"),Y.toggle("ctl-tilt",R.steer==="tilt"),Y.toggle("ctl-small",R.touchSize==="small"),Y.toggle("ctl-large",R.touchSize==="large"),Y.toggle("ctl-swap",R.swap),I.setOptions({mode:R.steer,autoGas:(ge=R.autoGas)!=null?ge:!0})}function Ee(){I.enableTilt().then(R=>{R||Pe.data.settings.steer!=="tilt"||(Pe.data.settings.steer="wheel",Pe.write(),j(),be(),n.toast("Tilt steering isn't available here, so the steering wheel is on instead.",4))})}function we(R){var Y;if(R==="settings"){let ge=Pe.data.settings;document.getElementById("s-sfx").value=ge.sfx,document.getElementById("s-music").value=ge.music,document.getElementById("s-quality").value=ge.quality,document.getElementById("s-time").value=ge.time,document.getElementById("s-camera").value=ge.camera,document.getElementById("s-shake").checked=ge.shake,document.getElementById("s-reset").style.display=L?"none":""}if(R==="controls"){let ge=Pe.data.settings;document.getElementById("s-size").value=ge.touchSize,document.getElementById("s-autogas").checked=(Y=ge.autoGas)!=null?Y:!0,document.getElementById("s-swap").checked=ge.swap,document.getElementById("controls-done").textContent=ye?"Let's drive":"Done",be()}C.push(R),K()}function be(){for(let R of document.querySelectorAll(".steer-card"))R.classList.toggle("active",R.dataset.id===Pe.data.settings.steer)}function Ae(R){Pe.data.settings.steer==="tilt"&&Ee(),me(R)}function Ve(){let R=C.pop();R==="daily"&&De(),K(),R==="daily"&&ie&&(ie=!1,Ae(!1))}function Te(){ae&&(Q.stop(),ae=!1,q())}function Ke(){L&&Me(),E="versus",C.length=0,x.stop(),I.releaseAll(),le(),ae=!0,q(),n.setDriving(!1),Q.start(),K()}function Xe(R){E="vsresults",C.length=0,I.releaseAll(),s.drive(!1);let[Y,ge]=R,Ue=Y.money===ge.money?-1:Y.money>ge.money?0:1;document.getElementById("vs-winner").textContent=Ue<0?"It's a draw!":`${R[Ue].name} wins!`,R.forEach((Fe,Ge)=>{document.getElementById(`vs-r-money-${Ge}`).textContent=tt(Fe.money),document.getElementById(`vs-r-count-${Ge}`).textContent=`${Fe.deliveries} delivered`,document.getElementById(`vs-r-card-${Ge}`).classList.toggle("won",Ue===Ge)}),Ue<0?s.gameOver():s.levelUp(),K()}function He(){Te(),E="menu",C.length=0,x.stop(),v(Pe.data.selected),V(),le(),n.setDriving(!1),n.refreshCareer(),n.renderDaily(_),K();let R=_.takeDeferred();R&&fe(R)}let B=null,ie=!1,xe=R=>document.getElementById("daily-go").textContent=R;function fe(R,{drive:Y=!1}={}){B=R,ie=Y,_.collected=!1,n.showBonus(R),n.renderDaily(_),xe(Y?`Collect ${tt(R.amount)} & drive`:`Collect ${tt(R.amount)}`),we("daily")}function De(){if(!B)return;let R=B;B=null,_.collected=!0,ct(R.amount),s.coin(),n.refreshCareer(),n.renderDaily(_),xe("Let's drive")}function O(){E="garage",C.length=0,x.stop(),$=Pe.data.selected,v($),V(),h.clearAround(l.x,l.z,25),le(),n.setDriving(!1),n.renderGarage($),K()}function me(R){L&&Me(),N=R,E="playing",C.length=0,z=oi(Pe.data.xp),G=Pe.data.stats.bestEarnings,L=!0,le(),v(Pe.data.selected),V(),c.reset(),d.clear(),f.clear(),I.releaseAll(),I.calibrate(),h.clearAround(l.x,l.z,35),Re=!R&&Pe.data.stats.deliveries===0,x.start(l,{freeRoam:N,capacity:l.stats.cargo,armor:l.stats.armor,tutorial:Re}),u.snap(l,Pe.data.settings.camera),n.resetHud(N),n.setDriving(!0),K(),y=R?0:3,_e=!Le&&Pe.data.stats.shifts<2?11:0,n.keyHint(_e>0),T=0,Z=null,U=0,oe=0,n.toast(R?"Free drive: no timer. Explore and find the stars.":Re?Le?"Steer toward the arrow: your car drives itself. Grab the parcel in the beam!":"Follow the arrow to the glowing beam to pick up your first parcel.":"Drive into a beam to pick up a parcel.",Re?6:4)}function te(){E!=="playing"&&E!=="versus"||(w=E,E="paused",C.length=0,I.releaseAll(),s.drive(!1),K())}function ee(){E==="paused"&&(E=w,C.length=0,K())}function Me(){if(!L)return!1;L=!1;let R=x.state,Y=Pe.data.stats;!R.freeRoam&&(R.deliveries||R.earnings||R.elapsed>15)&&Y.shifts++;let ge=!R.freeRoam&&R.earnings>G;return R.freeRoam||(Y.bestEarnings=Math.max(Y.bestEarnings,R.earnings),Y.bestDeliveries=Math.max(Y.bestDeliveries,R.deliveries)),Y.bestCombo=Math.max(Y.bestCombo,R.bestCombo),Pe.write(),b=R.freeRoam?null:m.record(R,Pe.data.selected),ge}function Ze(){E="overtime",C.length=0,I.releaseAll(),s.drive(!1),s.tick(),document.getElementById("ot-earned").textContent=tt(x.state.earnings),document.getElementById("ot-count").textContent=String(x.state.deliveries),K()}function et(R){let Y=Me();Y&&x.state.deliveries>=3&&Yt.happytime(),!x.state.freeRoam&&x.state.earnings>0&&Yt.submitScore(Math.round(x.state.earnings)),E="results",C.length=0,I.releaseAll(),s.drive(!1),x.stop(),n.setDriving(!1),n.results(x.state,{isBest:Y,levelBefore:z,ended:R});let ge=document.getElementById("r-rank");ge.textContent=m.describe(b),ge.hidden=!b,n.renderDaily(_),K(),R||s.gameOver()}function ct(R){let Y=oi(Pe.data.xp);Pe.data.money+=R,Pe.data.xp+=R,Pe.write(),n.bumpMoney();let ge=oi(Pe.data.xp);if(ge>Y){s.levelUp(),Yt.happytime();let Ue=yt.find(Fe=>Fe.level===ge);n.toast(`Level ${ge}!${Ue?` ${Ue.name} unlocked in the garage.`:""}`,4)}}function Tt(R,Y,ge){for(let Ue of _.progress(R,Y,ge))ct(Ue.reward),s.star(),n.toast(`Daily challenge complete: ${Ue.text}! +${tt(Ue.reward)}`,4)}function dt(R,Y){switch(R){case"pickup":{s.pickup(),d.burst(l.x,2,l.z,[Mn[Y.job.type].color,16777215],24,.6),l.setParcels(Y.count),l.bumpVel+=1.6,n.popup("Picked up",`Take it to ${Y.job.drop.name}${N?"":`, +${ya}s`}`,!0),Re&&x.state.deliveries===0&&n.toast("Got it! Now follow the arrow to the green beam.",5),U=0;break}case"deliver":{Pe.data.stats.deliveries++,ct(Y.total),s.deliver(Y.combo),n.coins(Math.min(10,3+Y.combo)),d.burst(Y.job.drop.x,1.5,Y.job.drop.z,[4711034,16763196,16732067,3528447],80),l.setParcels(x.state.carried.length),u.addShake(.3);let ge=[];Y.combo>1&&ge.push(`Combo \xD7${Y.multiplier.toFixed(2)}`),Y.tip&&ge.push(`Speed tip ${tt(Y.tip)}`),Y.condition<.75&&ge.push(`Damaged ${Math.round(Y.condition*100)}%`),Y.bonusTime&&ge.push(`+${Y.bonusTime}s`),n.popup(`+${tt(Y.total)}`,ge.join(" \xB7 ")||"Delivered!"),Tt("deliveries",1),Y.job.type==="express"&&Tt("express",1),Tt("combo",Y.combo,"max"),N||Tt("shift",x.state.earnings,"max"),Re&&x.state.deliveries===1?n.toast("Delivered! Every drop adds time, so grab the next parcel.",5):Re&&x.state.deliveries===2&&Le&&n.toast("Tip: pause to switch to a steering wheel or tilt steering.",5),qt(),U=0;break}case"token":{ct(Y.value),s.star(),d.burst(Y.x,1.6,Y.z,[16765503,16774064],45,.8),Tt("star",1),n.popup(Y.all?"All stars found!":`Star ${Y.found} of ${Y.total}`,`+${tt(Y.value)}${N?"":", +3s"}`,!Y.all);break}case"countdown":s.tick();break;case"comboLost":s.comboLost(),n.popup("Combo lost","",!0);break;case"timeup":!N&&!x.state.overtimeUsed?Ze():et(!1);break;case"gold":s.star(),n.toast(`Golden parcel at ${Y.job.pickup.name}! Grab it within 30 seconds for big pay.`,4);break;case"goldGone":n.popup("Golden parcel gone","Another will turn up soon",!0);break}}function qt(){let R=document.getElementById("hud-timer");R.classList.add("gain"),setTimeout(()=>R.classList.remove("gain"),900)}function Sn(R){var ge;s.crash(R.speed),d.sparks(R.x,.8,R.z,Math.min(30,6+R.speed)),Pe.data.settings.shake&&u.addShake(Ye(R.speed*.035,.1,.9));let Y=x.damage(R.speed);R.speed>10&&n.hurt(),Y>.04&&n.popup("Careful!",`Parcel damaged ${Math.round(Y*100)}%`,!0),R.speed>6&&((ge=navigator.vibrate)==null||ge.call(navigator,Math.min(90,R.speed*4)))}function cr(R){Pe.data.settings.muted=R,Pe.write(),s.setMuted(R),n.setSound(R)}function ec(R,Y){if(s.unlock(),!Le&&(Y==null?void 0:Y.type)==="keydown"&&document.body.classList.remove("touch"),R==="KeyM"&&(cr(!Pe.data.settings.muted),E==="playing"&&n.toast(Pe.data.settings.muted?"Sound off":"Sound on",1.4)),R==="Escape"||R==="KeyP"){ye=null,C.length?Ve():E==="online"?we("online-menu"):R==="Escape"&&(E==="lobby"||E==="onresults")?Ie():E==="playing"||E==="versus"?te():E==="paused"?ee():R==="Escape"&&E==="overtime"?et(!1):R==="Escape"&&(E==="garage"||E==="results"||E==="vsresults")&&He();return}if(!(E!=="playing"&&E!=="versus"&&E!=="online"||C.length)){if(R==="KeyH"){s.horn();for(let ge of h.walkers){let Ue=ge.x-l.x,Fe=ge.z-l.z,Ge=Math.hypot(Ue,Fe);Ge<12&&(ge.ox+=Ue/(Ge||1)*2,ge.oz+=Fe/(Ge||1)*2,ge.jump=.55)}}if(R==="KeyC"){let ge=Pe.data.settings;ge.camera=(ge.camera+1)%3,Pe.write(),n.toast(["Chase camera","High camera","Top-down camera"][ge.camera],1.4)}R==="KeyR"&&y<=0&&(l.unstick(),f.clear(),u.snap(l,Pe.data.settings.camera))}}let ci={sound:()=>cr(!Pe.data.settings.muted),start:()=>Ae(!1),freeroam:()=>Ae(!0),controls:()=>we("controls"),daily(){n.clearBonus(),n.renderDaily(_),we("daily")},"pick-steer"(R){Pe.data.settings.steer=R,Pe.write(),j(),be(),R==="tilt"&&Ee()},"controls-done"(){Ve();let R=ye;ye=null,R&&Ae(R.free)},garage:O,"garage-back":He,menu:He,howto:()=>we("howto"),board(){p="city",m.render(p),we("board")},"board-tab"(R){p=R,m.render(p)},settings:()=>we("settings"),"close-modal"(){ye=null,Ve()},pause:te,resume:ee,versus:Ke,online:de,"on-shuffle":()=>ce.shuffleName(),"on-create":()=>ce.create(),"on-join":()=>ce.join(document.getElementById("on-code-input").value),"on-begin":()=>ce.start(),"on-again":()=>ce.again(),"on-leave":Ie,"on-menu":()=>we("online-menu"),"on-copy"(){let R=ce.code,Y=Yt.inviteLink(R)||(location.protocol.startsWith("http")?`${location.origin}${location.pathname}?room=${R}`:null),ge=()=>ce.status(Y?"Invite link copied! Send it to your friends.":`Code ${R} copied!`),Ue=()=>ce.status(`Your room code is ${R}. Friends tap Online, then Join.`);try{navigator.clipboard.writeText(Y||R).then(ge,Ue)}catch(Fe){Ue()}},"overtime-yes"(){E==="overtime"&&(x.resume($l),E="playing",K(),s.countdown(!0),n.toast(`Overtime! ${$l} more seconds.`,2.5))},"overtime-no"(){E==="overtime"&&et(!1)},"vs-again":Ke,unstick(){if(w==="versus"){ee(),Q.unstickAll();return}ee(),l.unstick(),f.clear(),u.snap(l,Pe.data.settings.camera)},restart(){if(w==="versus")return Ke();Pe.data.settings.steer==="tilt"&&Ee(),me(N)},end:()=>w==="versus"&&E==="paused"?Q.finish():et(!0),again(){Pe.data.settings.steer==="tilt"&&Ee(),me(N)},reset:()=>we("confirm"),"confirm-no":Ve,"confirm-yes"(){Pe.reset(),x.refreshTokens(),He()},"view-vehicle"(R){$=R,v(R),V(),n.renderGarage(R)},paint(R){Pe.data.paint[$]=Number(R),Pe.write(),v($),V(),n.renderGarage($)},upgrade(R){let Y=yt.find(Ge=>Ge.id===$),ge=Ei.find(Ge=>Ge.id===R),Ue=Pe.data.upgrades[$][R],Fe=Dr(Y,ge,Ue);if(!Pe.data.owned.includes($)||Ue>=ge.max||Pe.data.money<Fe)return s.denied();Pe.data.money-=Fe,Pe.data.upgrades[$][R]=Ue+1,Pe.write(),s.coin(),d.burst(l.x,2,l.z,[4711034,16763196],30,.5),v($),V(),n.renderGarage($)},"vehicle-action"(){let R=Pe.data,Y=yt.find(ge=>ge.id===$);if(!R.owned.includes(Y.id)){if(oi(R.xp)<Y.level||R.money<Y.price)return s.denied();R.money-=Y.price,R.owned.push(Y.id),s.levelUp(),d.burst(l.x,2,l.z,[4711034,16763196,3528447],70,.7)}R.selected=Y.id,Pe.write(),n.renderGarage($)}};document.addEventListener("click",R=>{var ge;let Y=R.target.closest("[data-action]");!Y||Y.disabled||(s.unlock(),s.click(),(ge=ci[Y.dataset.action])==null||ge.call(ci,Y.dataset.id))}),document.addEventListener("pointerover",R=>{let Y=R.target.closest(".btn, .tab");Y&&!Y.contains(R.relatedTarget)&&R.pointerType==="mouse"&&s.hover()});for(let R of["pointerdown","touchend"])window.addEventListener(R,()=>s.unlock());window.addEventListener("contextmenu",R=>R.preventDefault());let En=(R,Y,ge)=>{document.getElementById(R).addEventListener("input",Ue=>{Pe.data.settings[Y]=ge(Ue.target),Pe.write(),s.unlock(),s.setVolumes(Pe.data.settings.sfx,Pe.data.settings.music),Y==="sfx"&&s.coin(),Y==="quality"&&(k=null,S()),Y==="time"&&le(),["steer","touchSize","autoGas","swap"].includes(Y)&&j()})};En("s-sfx","sfx",R=>Number(R.value)),En("s-music","music",R=>Number(R.value)),En("s-quality","quality",R=>R.value),En("s-time","time",R=>R.value),En("s-camera","camera",R=>Number(R.value)),En("s-shake","shake",R=>R.checked),En("s-size","touchSize",R=>R.value),En("s-autogas","autoGas",R=>R.checked),En("s-swap","swap",R=>R.checked),document.addEventListener("visibilitychange",()=>{document.hidden?(te(),s.suspend(),Pe.write()):s.resume()}),window.addEventListener("blur",te);let Di=0,ds=()=>{S(),clearTimeout(Di),Di=setTimeout(S,350)};window.addEventListener("resize",ds),window.addEventListener("orientationchange",ds),(Be=window.visualViewport)==null||Be.addEventListener("resize",ds);for(let R of["gesturestart","gesturechange","dblclick"])document.addEventListener(R,Y=>Y.preventDefault(),{passive:!1});window.addEventListener("pagehide",()=>{L&&Me()}),e.addEventListener("webglcontextlost",R=>{R.preventDefault(),te(),Pe.write(),document.body.classList.add("context-lost")}),e.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("context-lost"),S()});let Jr={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1};function tc(R,Y){let{model:ge,vehicle:Ue}=l,Fe=Math.sin(l.heading),Ge=Math.cos(l.heading),ft=Math.abs(l.lateralSpeed),Rt=(l.drifting||Y.handbrake&&l.speed>8||l.braking&&l.speed>13)&&y<=0;ge.wheels.filter($e=>!$e.front).forEach(($e,qe)=>{let Ln=l.x+Math.cos(l.heading)*$e.x+Fe*$e.z,pt=l.z-Math.sin(l.heading)*$e.x+Ge*$e.z;Rt?(f.add(qe,Ln,Pn(Ln,pt),pt),Math.random()<R*22&&d.smoke(Ln,.35,pt)):f.lift(qe)});let Zt=Ue.length/2;if(l.boosting){for(let $e=0;$e<2;$e++){let qe=Ue.width*.28*($e?1:-1);d.flame(l.x-Fe*Zt+Math.cos(l.heading)*qe,.65+l.y,l.z-Ge*Zt-Math.sin(l.heading)*qe,l.vx*.7-Fe*6,l.vz*.7-Ge*6)}!re&&Pe.data.settings.shake&&u.addShake(.25)}else Y.throttle&&l.speed<10&&Math.random()<R*12&&d.smoke(l.x-Fe*Zt,.55,l.z-Ge*Zt,12172491,.55);return re=l.boosting,Rt?Ye(ft/9+(l.braking?.4:.15),0,1):0}function nc(R){let Y=I.read();if(y>0){let $e=Math.ceil(y);$e!==T&&(T=$e,n.countdown(String($e)),s.countdown(!1)),y-=R,y<=0&&(y=0,n.countdown("GO!"),I.calibrate(),s.countdown(!0),setTimeout(()=>n.countdown(""),800)),Y=Jr}_e>0&&(_e-=R,_e<=0&&n.keyHint(!1)),oe=Math.min(oe+R,.1);let ge=null,Ue=null,Fe=0,Ge=l.x,ft=l.z;for(;oe>=Qa;){if(oe-=Qa,y>0)continue;let $e=l.step(Qa,Y);$e&&(!ge||$e.speed>ge.speed)&&(ge=$e);let qe=h.collide(l,Qa);qe.impact&&(!Ue||qe.impact.speed>Ue.speed)&&(Ue=qe.impact),Fe+=qe.nearMisses}if(l.landing){let $e=l.landing,qe=l.lastAirTime;if(l.landing=0,s.thud(),d.burst(l.x,.3,l.z,[14275788,12564136],18,.5),Pe.data.settings.shake&&u.addShake(Ye($e*.04,.1,.5)),qe>.6&&y<=0){let Ln=Math.round(qe*15);x.state.earnings+=Ln,ct(Ln),l.boost=Math.min(1,l.boost+.3),n.popup("Big air!",`+${tt(Ln)} \xB7 ${qe.toFixed(1)}s`,!0),Tt("air",1)}}ve-=R;let Rt=Ue&&(!ge||Ue.speed>ge.speed)?Ue:ge;if(Rt&&Rt.speed>3&&ve<=0&&(ve=.25,Sn(Rt)),Fe&&y<=0){let $e=x.nearMiss();ct($e),s.nearMiss(),l.boost=Math.min(1,l.boost+.18),n.popup("Near miss",`+${tt($e)}`,!0),Tt("near",1)}let Pt=c.collide(l.x+Math.sin(l.heading)*l.vehicle.length*.35,l.z+Math.cos(l.heading)*l.vehicle.length*.35,l.radius,l.vx,l.vz).concat(c.collide(l.x,l.z,l.radius,l.vx,l.vz));for(let $e of Pt){s.thud();let qe=$e.type==="hydrant"?8377599:$e.type==="crate"?14262363:14672618;d.burst($e.x,.8,$e.z,[qe],14,.45),l.vx*=.94,l.vz*=.94}Pe.data.stats.distance+=Math.hypot(l.x-Ge,l.z-ft),Oe+=R,Oe>10&&(Oe=0,Pe.write()),l.updateVisuals(R,Y.steer);let Zt=tc(R,Y);x.update(y>0?0:R,l),E==="playing"&&(D=x.target(l),U-=R,(U<=0||!Z)&&(U=.25,Z=D?ir(l,D.spot):null),s.drive(!0,{speed:l.forwardSpeed,top:l.stats.speed,throttle:y>0?I.read().throttle:Y.throttle,drift:Zt,boosting:l.boosting,pitch:l.vehicle.engine}),s.setIntensity(!N&&x.state.timeLeft<15?1:0))}function ic(R){var Y,ge;if(E!=="playing"&&E!=="paused")return M.hide();E!=="paused"&&M.update(R,{player:l,target:D,tint:D!=null&&D.drop?4711034:(ge=(Y=Mn[D==null?void 0:D.job.type])==null?void 0:Y.color)!=null?ge:16762161,cameraHeading:u.heading,topDown:Pe.data.settings.camera===2,time:H})}function P(R){if(Pe.data.settings.quality!=="auto"||E!=="playing"||R>.25)return;Se+=(R-Se)*.04,ne=Se>1/38?ne+R:0;let Y=F();ne>4&&Y!=="low"&&(k=Y==="high"?"medium":"low",ne=0,Se=1/60,S())}function se(R,Y=!0){H+=R;let ge=Pe.data.settings,Ue=E==="paused"||E==="results"||E==="vsresults"||E==="overtime";if(E==="playing"&&!C.length?nc(R):E==="versus"&&!C.length?Q.update(R):E==="online"||E==="onresults"?ce.update(R,C.length>0||E==="onresults"):s.drive(!1),!Ue){let Fe=E==="versus",Ge=E==="online"||E==="onresults";h.update(R,E==="playing"||Ge?l:Fe?Q.players:null,Fe?Q.cameras:Ge?ce.camera:u.camera,ft=>{Math.hypot(ft.x-l.x,ft.z-l.z)<30&&s.horn(.5)}),E!=="playing"&&x.update(R,l),c.update(R,l.x,l.z),d.update(R,t.domElement.height),r.update(H)}if(E==="playing"||E==="paused"||E==="overtime"?E==="playing"&&u.follow(R,l,ge.camera):E==="garage"?u.garage(R,H,l):(E==="menu"||E==="lobby")&&u.menu(R,H),E==="playing"){for(let Fe=0;Fe<x.state.carried.length;Fe++){let{drop:Ge}=x.state.carried[Fe].job;Math.random()<R*6&&d.sparkle(Ge.x,.4,Ge.z,9306032)}n.hud(x.state,l,D),X-=R,X<=0&&(X=1/30,g.draw(l,x.state,Z,D,x.tokens,h.cars,H))}if(n.speedLines(E==="playing"&&l.boosting?.8:0),ic(R),A.visible){let Fe=l.vehicle.length/2+6;A.position.set(l.x+Math.sin(l.heading)*Fe,l.y+.09,l.z+Math.cos(l.heading)*Fe),A.rotation.y=l.heading}ae?Y&&Q.render():E==="online"||E==="onresults"?Y&&ce.render():(a.update(H,E==="menu"?{x:0,z:0}:l,u.camera),Y&&t.render(i,u.camera)),P(R)}s.setVolumes(Pe.data.settings.sfx,Pe.data.settings.music),s.setMuted(Pe.data.settings.muted),n.setSound(Pe.data.settings.muted),j(),S(),He();{let R=new URLSearchParams(location.search),Y=Pe.data.stats.deliveries===0&&Pe.data.stats.shifts===0,ge=!R.has("debug")||R.has("autostart"),Ue=Yt.invitedRoom()||R.get("room"),Fe=_.checkIn(Y,{welcome:ge});Fe&&fe(Fe,{drive:Y&&!Ue}),Ue?(de(),ce.join(Ue)):Y&&ge&&!Fe&&Ae(!1)}u.resize(),t.compile(i,u.camera);let ue=performance.now(),pe=!1,he=!1;t.setAnimationLoop(R=>{if(pe)return;let Y=Math.min(.05,Math.max(0,(R-ue)/1e3));ue=R;try{se(Y)}catch(ge){he||console.error(ge),he=!0}}),Yt.watchMute(R=>s.setPlatformMute(R)),requestAnimationFrame(()=>{n.loaded(),Yt.loadingStop()}),new URLSearchParams(location.search).has("debug")&&(window.__game={player:l,missions:x,traffic:h,city:r,save:Pe,renderer:t,scene:i,rig:u,props:c,environment:a,particles:d,guide:M,audio:s,versus:Q,ramps:o,daily:_,online:ce,board:m,platform:Yt,get target(){return D},freeze(R){pe=R},step(R){se(R)},get route(){return Z},get mode(){return E},get countdown(){return y},advance(R){for(let Y=0;Y<R;Y+=1/60)se(1/60,Y+1/60>=R)}})}Pb().catch(n=>{console.error(n);let e=document.getElementById("loading-text");e&&(e.textContent=`Something went wrong while loading: ${n.message}`)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
