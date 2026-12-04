(()=>{var Fp=Object.create;var eo=Object.defineProperty,zp=Object.defineProperties,Bp=Object.getOwnPropertyDescriptor,Hp=Object.getOwnPropertyDescriptors,Vp=Object.getOwnPropertyNames,Qr=Object.getOwnPropertySymbols,Gp=Object.getPrototypeOf,ac=Object.prototype.hasOwnProperty,gu=Object.prototype.propertyIsEnumerable;var Wp=n=>{throw TypeError(n)};var mu=(n,e,t)=>e in n?eo(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,ft=(n,e)=>{for(var t in e||(e={}))ac.call(e,t)&&mu(n,t,e[t]);if(Qr)for(var t of Qr(e))gu.call(e,t)&&mu(n,t,e[t]);return n},Dt=(n,e)=>zp(n,Hp(e));var xu=(n,e)=>{var t={};for(var i in n)ac.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&Qr)for(var i of Qr(n))e.indexOf(i)<0&&gu.call(n,i)&&(t[i]=n[i]);return t};var Xp=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},to=(n,e)=>{for(var t in e)eo(n,t,{get:e[t],enumerable:!0})},qp=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Vp(e))!ac.call(n,s)&&s!==t&&eo(n,s,{get:()=>e[s],enumerable:!(i=Bp(e,s))||i.enumerable});return n};var _u=(n,e,t)=>(t=n!=null?Fp(Gp(n)):{},qp(e||!n||!n.__esModule?eo(t,"default",{value:n,enumerable:!0}):t,n));var ur=(n,e,t)=>e.has(n)?Wp("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var zh=Xp((nS,Fh)=>{"use strict";var Ee={};Ee.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Ee.localCName=Ee.generateIdentifier();Ee.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};Ee.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};Ee.getDescription=function(n){let e=Ee.splitSections(n);return e&&e[0]};Ee.getMediaSections=function(n){let e=Ee.splitSections(n);return e.shift(),e};Ee.matchPrefix=function(n,e){return Ee.splitLines(n).filter(t=>t.indexOf(e)===0)};Ee.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};Ee.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};Ee.parseIceOptions=function(n){return n.substring(14).split(" ")};Ee.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};Ee.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};Ee.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};Ee.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};Ee.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};Ee.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};Ee.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};Ee.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};Ee.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};Ee.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};Ee.getMid=function(n){let e=Ee.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};Ee.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};Ee.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:Ee.matchPrefix(n+e,"a=fingerprint:").map(Ee.parseFingerprint)}};Ee.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};Ee.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};Ee.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?Ee.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};Ee.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};Ee.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};Ee.getCryptoParameters=function(n,e){return Ee.matchPrefix(n+e,"a=crypto:").map(Ee.parseCryptoLine)};Ee.getIceParameters=function(n,e){let t=Ee.matchPrefix(n+e,"a=ice-ufrag:")[0],i=Ee.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};Ee.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};Ee.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=Ee.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=Ee.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=Ee.parseRtpMap(a),l=Ee.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?Ee.parseFmtp(l[0]):{},c.rtcpFeedback=Ee.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(Ee.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}Ee.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(Ee.parseExtmap(r))});let s=Ee.matchPrefix(n,"a=rtcp-fb:* ").map(Ee.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};Ee.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=Ee.writeRtpMap(s),t+=Ee.writeFmtp(s),t+=Ee.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=Ee.writeExtmap(s)}),t};Ee.parseRtpEncodingParameters=function(n){let e=[],t=Ee.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=Ee.matchPrefix(n,"a=ssrc:").map(h=>Ee.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=Ee.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let d={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(d.rtx={ssrc:a}),e.push(d),i&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(d))}}),e.length===0&&o&&e.push({ssrc:o});let l=Ee.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};Ee.parseRtcpParameters=function(n){let e={},t=Ee.matchPrefix(n,"a=ssrc:").map(r=>Ee.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=Ee.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=Ee.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};Ee.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};Ee.parseMsid=function(n){let e,t=Ee.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=Ee.matchPrefix(n,"a=ssrc:").map(s=>Ee.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};Ee.parseSctpDescription=function(n){let e=Ee.parseMLine(n),t=Ee.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=Ee.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=Ee.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};Ee.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};Ee.generateSessionId=function(){return Math.random().toString().substr(2,22)};Ee.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=Ee.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Ee.getDirection=function(n,e){let t=Ee.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?Ee.getDirection(e):"sendrecv"};Ee.getKind=function(n){return Ee.splitLines(n)[0].split(" ")[0].substring(2)};Ee.isRejected=function(n){return n.split(" ",2)[1]==="0"};Ee.parseMLine=function(n){let t=Ee.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};Ee.parseOLine=function(n){let t=Ee.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};Ee.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=Ee.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Fh=="object"&&(Fh.exports=Ee)});var $p=0,yu=1,Yp=2;var da=1,jp=2,ti=3,Mi=0,qt=1,Sn=2,yi=0,Os=1,zs=2,vu=3,bu=4,Zp=5,Xi=100,Jp=101,Kp=102,Mu=103,Su=104,Qp=200,em=201,tm=202,nm=203,Xc=204,qc=205,im=206,sm=207,rm=208,om=209,am=210,cm=211,lm=212,hm=213,um=214,dm=0,fm=1,pm=2,Lo=3,mm=4,gm=5,xm=6,_m=7,fa=0,ym=1,vm=2,vi=0,bm=1,Mm=2,Sm=3,Em=4,Tm=5,wm=6,Am=7;var Kd=300,Bs=301,Hs=302,$c=303,Yc=304,pa=306,jc=1e3,kn=1001,Zc=1002,Yt=1003,Eu=1004;var dr=1005;var pn=1006,cc=1007;var $i=1008;var bi=1009,Cm=1010,Rm=1011,Bl=1012,Qd=1013,_i=1014,qn=1015,Er=1016,ef=1017,tf=1018,Yi=1020,Pm=1021,Fn=1023,Lm=1024,Im=1025,ji=1026,Vs=1027,nf=1028,sf=1029,Dm=1030,rf=1031,of=1033,lc=33776,hc=33777,uc=33778,dc=33779,Tu=35840,wu=35841,Au=35842,Cu=35843,af=36196,Ru=37492,Pu=37496,Lu=37808,Iu=37809,Du=37810,Uu=37811,Nu=37812,Ou=37813,ku=37814,Fu=37815,zu=37816,Bu=37817,Hu=37818,Vu=37819,Gu=37820,Wu=37821,fc=36492,Xu=36494,qu=36495,Um=36283,$u=36284,Yu=36285,ju=36286;var Io=2300,Do=2301,pc=2302,Zu=2400,Ju=2401,Ku=2402;var Nm=3200,Om=3201,Hl=0,km=1,xi="",Rn="srgb",Ti="srgb-linear",Vl="display-p3",ma="display-p3-linear",Uo="linear",bt="srgb",No="rec709",Oo="p3";var ms=7680;var Qu=519,Fm=512,zm=513,Bm=514,cf=515,Hm=516,Vm=517,Gm=518,Wm=519,ed=35044,Dr=35048;var td="300 es",Jc=1035,ii=2e3,ko=2001,Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Kc=180/Math.PI;function js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function tn(n,e,t){return Math.max(e,Math.min(t,n))}function Xm(n,e){return(n%e+e)%e}function gc(n,e,t){return(1-t)*n+t*e}function nd(n){return(n&n-1)===0&&n!==0}function Qc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],M=s[7],A=s[2],E=s[5],w=s[8];return r[0]=o*x+a*v+c*A,r[3]=o*m+a*_+c*E,r[6]=o*p+a*M+c*w,r[1]=l*x+h*v+d*A,r[4]=l*m+h*_+d*E,r[7]=l*p+h*M+d*w,r[2]=f*x+u*v+g*A,r[5]=f*m+u*_+g*E,r[8]=f*p+u*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,g=t*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xc.makeScale(e,t)),this}rotate(e){return this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xc=new st;function lf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qm(){let n=Fo("canvas");return n.style.display="block",n}var id={};function $m(n){n in id||(id[n]=!0,console.warn(n))}var sd=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rd=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),no={[Ti]:{transfer:Uo,primaries:No,toReference:n=>n,fromReference:n=>n},[Rn]:{transfer:bt,primaries:No,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ma]:{transfer:Uo,primaries:Oo,toReference:n=>n.applyMatrix3(rd),fromReference:n=>n.applyMatrix3(sd)},[Vl]:{transfer:bt,primaries:Oo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(rd),fromReference:n=>n.applyMatrix3(sd).convertLinearToSRGB()}},Ym=new Set([Ti,ma]),_t={enabled:!0,_workingColorSpace:Ti,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ym.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=no[e].toReference,s=no[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return no[n].primaries},getTransfer:function(n){return n===xi?Uo:no[n].transfer}};function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _c(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,zo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=Fo("canvas")),gs.width=e.width,gs.height=e.height;let i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ks(t[i]/255)*255):t[i]=ks(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jm=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zm=0,mn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=kn,s=kn,r=pn,o=$i,a=Fn,c=bi,l=n.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=js(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jc:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jc:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Kd;mn.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(u+1)/2,A=(p+1)/2,E=(h+f)/4,w=(d+x)/4,C=(g+m)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=w/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=C/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Si{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends el{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ho=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tl=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==f||l!==u||h!==g){let m=1-a,p=c*f+l*u+h*g+d*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),E=Math.atan2(A,p*v);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let M=a*v;if(c=c*m+f*M,l=l*m+u*M,h=h*m+g*M,d=d*m+x*M,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*u-l*f,e[t+1]=c*g+h*f+l*d-a*u,e[t+2]=l*g+h*u+a*f-c*d,e[t+3]=h*g-a*d-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),f=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new X,od=new $n,ri=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),so.subVectors(this.max,pr),xs.subVectors(e.a,pr),_s.subVectors(e.b,pr),ys.subVectors(e.c,pr),ui.subVectors(_s,xs),di.subVectors(ys,_s),Fi.subVectors(xs,ys);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Fi.z,Fi.y,ui.z,0,-ui.x,di.z,0,-di.x,Fi.z,0,-Fi.x,-ui.y,ui.x,0,-di.y,di.x,0,-Fi.y,Fi.x,0];return!bc(t,xs,_s,ys,so)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,xs,_s,ys,so))?!1:(ro.crossVectors(ui,di),t=[ro.x,ro.y,ro.z],bc(t,xs,_s,ys,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zn=[new X,new X,new X,new X,new X,new X,new X,new X],Un=new X,io=new ri,xs=new X,_s=new X,ys=new X,ui=new X,di=new X,Fi=new X,pr=new X,so=new X,ro=new X,zi=new X;function bc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=e.dot(zi),l=t.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Jm=new ri,mr=new X,Mc=new X,Ei=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(Mc)),this.expandByPoint(mr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new X,Sc=new X,oo=new X,fi=new X,Ec=new X,ao=new X,Tc=new X,Vo=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oo),a=fi.dot(this.direction),c=-fi.dot(oo),l=fi.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sc).addScaledVector(oo,f),u}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,s,r){Ec.subVectors(t,e),ao.subVectors(i,e),Tc.crossVectors(Ec,ao);let o=this.direction.dot(Tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,e);let c=a*this.direction.dot(ao.crossVectors(fi,ao));if(c<0)return null;let l=a*this.direction.dot(Ec.cross(fi));if(l<0||c+l>o)return null;let h=-a*fi.dot(Tc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class n{constructor(e,t,i,s,r,o,a,c,l,h,d,f,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,d,f,u,g,x,m)}set(e,t,i,s,r,o,a,c,l,h,d,f,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f+x*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,u=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=g*l-u,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*d,t[8]=g*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=o*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,Qm)}lookAt(e,t,i){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),pi.crossVectors(i,bn),pi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),pi.crossVectors(i,bn)),pi.normalize(),co.crossVectors(bn,pi),s[0]=pi.x,s[4]=co.x,s[8]=bn.x,s[1]=pi.y,s[5]=co.y,s[9]=bn.y,s[2]=pi.z,s[6]=co.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],_=i[7],M=i[11],A=i[15],E=s[0],w=s[4],C=s[8],U=s[12],y=s[1],T=s[5],z=s[9],W=s[13],I=s[2],$=s[6],J=s[10],O=s[14],N=s[3],B=s[7],re=s[11],te=s[15];return r[0]=o*E+a*y+c*I+l*N,r[4]=o*w+a*T+c*$+l*B,r[8]=o*C+a*z+c*J+l*re,r[12]=o*U+a*W+c*O+l*te,r[1]=h*E+d*y+f*I+u*N,r[5]=h*w+d*T+f*$+u*B,r[9]=h*C+d*z+f*J+u*re,r[13]=h*U+d*W+f*O+u*te,r[2]=g*E+x*y+m*I+p*N,r[6]=g*w+x*T+m*$+p*B,r[10]=g*C+x*z+m*J+p*re,r[14]=g*U+x*W+m*O+p*te,r[3]=v*E+_*y+M*I+A*N,r[7]=v*w+_*T+M*$+A*B,r[11]=v*C+_*z+M*J+A*re,r[15]=v*U+_*W+M*O+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*a*f+i*l*f+s*a*u-i*c*u)+x*(+t*c*u-t*l*f+r*o*f-s*o*u+s*l*h-r*c*h)+m*(+t*l*d-t*a*u-r*o*d+i*o*u+r*a*h-i*l*h)+p*(-s*a*h-t*c*d+t*a*f+s*o*d-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=d*m*l-x*f*l+x*c*u-a*m*u-d*c*p+a*f*p,_=g*f*l-h*m*l-g*c*u+o*m*u+h*c*p-o*f*p,M=h*x*l-g*d*l+g*a*u-o*x*u-h*a*p+o*d*p,A=g*d*c-h*x*c-g*a*f+o*x*f+h*a*m-o*d*m,E=t*v+i*_+s*M+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=v*w,e[1]=(x*f*r-d*m*r-x*s*u+i*m*u+d*s*p-i*f*p)*w,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*w,e[3]=(d*c*r-a*f*r-d*s*l+i*f*l+a*s*u-i*c*u)*w,e[4]=_*w,e[5]=(h*m*r-g*f*r+g*s*u-t*m*u-h*s*p+t*f*p)*w,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*w,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*u+t*c*u)*w,e[8]=M*w,e[9]=(g*d*r-h*x*r-g*i*u+t*x*u+h*i*p-t*d*p)*w,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*w,e[11]=(h*a*r-o*d*r-h*i*l+t*d*l+o*i*u-t*a*u)*w,e[12]=A*w,e[13]=(h*x*s-g*d*s+g*i*f-t*x*f-h*i*m+t*d*m)*w,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*w,e[15]=(o*d*s-h*a*s+h*i*c-t*d*c-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,g=r*d,x=o*h,m=o*d,p=a*d,v=c*l,_=c*h,M=c*d,A=i.x,E=i.y,w=i.z;return s[0]=(1-(x+p))*A,s[1]=(u+M)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(f+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+_)*w,s[9]=(m-v)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let l=1/r,h=1/o,d=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ii){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),u,g;if(a===ii)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ko)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ii){let c=this.elements,l=1/(t-e),h=1/(i-s),d=1/(o-r),f=(t+e)*l,u=(i+s)*h,g,x;if(a===ii)g=(o+r)*d,x=-2*d;else if(a===ko)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vs=new X,Nn=new pt,Km=new X(0,0,0),Qm=new X(1,1,1),pi=new X,co=new X,bn=new X,ad=new pt,cd=new $n,En=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e0=0,ld=new X,bs=new $n,Kn=new pt,lo=new X,gr=new X,t0=new X,n0=new $n,hd=new X(1,0,0),ud=new X(0,1,0),dd=new X(0,0,1),i0={type:"added"},s0={type:"removed"},wc={type:"childadded",child:null},Ac={type:"childremoved",child:null},$t=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new En,i=new $n,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new st}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lo.copy(e):lo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(gr,lo,this.up):Kn.lookAt(lo,gr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(Kn),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(i0),wc.child=e,this.dispatchEvent(wc),wc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s0),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,t0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,n0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};$t.DEFAULT_UP=new X(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new X,Qn=new X,Cc=new X,ei=new X,Ms=new X,Ss=new X,fd=new X,Rc=new X,Pc=new X,Lc=new X,Is=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),Qn.subVectors(i,t),Cc.subVectors(e,t);let o=On.dot(On),a=On.dot(Qn),c=On.dot(Cc),l=Qn.dot(Qn),h=Qn.dot(Cc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(o,ei.y),c.addScaledVector(a,ei.z),c)}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),Qn.subVectors(e,t),On.cross(Qn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),On.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ms.subVectors(s,i),Ss.subVectors(r,i),Rc.subVectors(e,i);let c=Ms.dot(Rc),l=Ss.dot(Rc);if(c<=0&&l<=0)return t.copy(i);Pc.subVectors(e,s);let h=Ms.dot(Pc),d=Ss.dot(Pc);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Ms,o);Lc.subVectors(e,r);let u=Ms.dot(Lc),g=Ss.dot(Lc);if(g>=0&&u<=g)return t.copy(r);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ss,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return fd.subVectors(r,s),a=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(fd,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Ms,o).addScaledVector(Ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=Xm(e,1),t=tn(t,0,1),i=tn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ic(o,r,e+1/3),this.g=Ic(o,r,e),this.b=Ic(o,r,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=_c(e.r),this.g=_c(e.g),this.b=_c(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return _t.fromWorkingColorSpace(en.copy(this),e),Math.round(tn(en.r*255,0,255))*65536+Math.round(tn(en.g*255,0,255))*256+Math.round(tn(en.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Rn){_t.fromWorkingColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(ho);let i=gc(mi.h,ho.h,t),s=gc(mi.s,ho.s,t),r=gc(mi.l,ho.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new tt;tt.NAMES=hf;var r0=0,oi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Os,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xc&&(i.blendSrc=this.blendSrc),this.blendDst!==qc&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new X,uo=new Le,zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ed,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return $m("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ed&&(e.usage=this.usage),e}};var Wo=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},o0=0,Cn=new pt,Dc=new $t,Es=new X,Mn=new ri,xr=new ri,Gt=new X,At=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lf(e)?Xo:Wo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new dt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(Mn.min,xr.min),Mn.expandByPoint(Gt),Gt.addVectors(Mn.max,xr.max),Mn.expandByPoint(Gt)):(Mn.expandByPoint(xr.min),Mn.expandByPoint(xr.max))}Mn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Gt.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(e,l),Gt.add(Es)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new X,c[C]=new X;let l=new X,h=new X,d=new X,f=new Le,u=new Le,g=new Le,x=new X,m=new X;function p(C,U,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,y),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,U),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let T=1/(u.x*g.y-g.x*u.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(T),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(T),a[C].add(x),a[U].add(x),a[y].add(x),c[C].add(m),c[U].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,U=v.length;C<U;++C){let y=v[C],T=y.start,z=y.count;for(let W=T,I=T+z;W<I;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let _=new X,M=new X,A=new X,E=new X;function w(C){A.fromBufferAttribute(s,C),E.copy(A);let U=a[C];_.copy(U),_.sub(A.multiplyScalar(A.dot(U))).normalize(),M.crossVectors(E,U);let T=M.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,U=v.length;C<U;++C){let y=v[C],T=y.start,z=y.count;for(let W=T,I=T+z;W<I;W+=3)w(e.getX(W+0)),w(e.getX(W+1)),w(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,d=new X;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new zt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=e(f,i);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new pt,Bi=new Vo,fo=new Ei,md=new X,Ts=new X,ws=new X,As=new X,Uc=new X,po=new X,mo=new Le,go=new Le,xo=new Le,gd=new X,xd=new X,_d=new X,_o=new X,yo=new X,lt=class extends $t{constructor(e=new At,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Uc.fromBufferAttribute(d,e),o?po.addScaledVector(Uc,h):po.addScaledVector(Uc.sub(t),h))}t.add(po)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(fo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(fo,md)===null||Bi.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(pd),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),_=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,A=_;M<A;M+=3){let E=a.getX(M),w=a.getX(M+1),C=a.getX(M+2);s=vo(this,p,e,i,l,h,d,E,w,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=vo(this,o,e,i,l,h,d,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),_=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,A=_;M<A;M+=3){let E=M,w=M+1,C=M+2;s=vo(this,p,e,i,l,h,d,E,w,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,M=m+2;s=vo(this,o,e,i,l,h,d,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function a0(n,e,t,i,s,r,o,a){let c;if(e.side===qt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Mi,a),c===null)return null;yo.copy(a),yo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(yo);return l<t.near||l>t.far?null:{distance:l,point:yo.clone(),object:n}}function vo(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ts),n.getVertexPosition(c,ws),n.getVertexPosition(l,As);let h=a0(n,e,t,i,Ts,ws,As,_o);if(h){s&&(mo.fromBufferAttribute(s,a),go.fromBufferAttribute(s,c),xo.fromBufferAttribute(s,l),h.uv=Is.getInterpolation(_o,Ts,ws,As,mo,go,xo,new Le)),r&&(mo.fromBufferAttribute(r,a),go.fromBufferAttribute(r,c),xo.fromBufferAttribute(r,l),h.uv1=Is.getInterpolation(_o,Ts,ws,As,mo,go,xo,new Le)),o&&(gd.fromBufferAttribute(o,a),xd.fromBufferAttribute(o,c),_d.fromBufferAttribute(o,l),h.normal=Is.getInterpolation(_o,Ts,ws,As,gd,xd,_d,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new X,materialIndex:0};Is.getNormal(Ts,ws,As,d.normal),h.face=d}return h}var Zi=class n extends At{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function g(x,m,p,v,_,M,A,E,w,C,U){let y=M/w,T=A/C,z=M/2,W=A/2,I=E/2,$=w+1,J=C+1,O=0,N=0,B=new X;for(let re=0;re<J;re++){let te=re*T-W;for(let ge=0;ge<$;ge++){let Ie=ge*y-z;B[x]=Ie*v,B[m]=te*_,B[p]=I,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=E>0?1:-1,h.push(B.x,B.y,B.z),d.push(ge/w),d.push(1-re/C),O+=1}}for(let re=0;re<C;re++)for(let te=0;te<w;te++){let ge=f+te+$*re,Ie=f+te+$*(re+1),q=f+(te+1)+$*(re+1),k=f+(te+1)+$*re;c.push(ge,Ie,k),c.push(Ie,q,k),N+=6}a.addGroup(u,N,U),u+=N,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function c0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uf(n){return n.getRenderTarget()===null?n.outputColorSpace:_t.workingColorSpace}var l0={clone:Gs,merge:ln},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},qo=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new X,yd=new Le,vd=new Le,hn=class extends qo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,yd,vd),t.subVectors(vd,yd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Rs=1,nl=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let r=new hn(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let o=new hn(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let a=new hn(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let c=new hn(Cs,Rs,e,t);c.layers=this.layers,this.add(c);let l=new hn(Cs,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},$o=class extends mn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Bs,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $o(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:yi});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=pn),new nl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Nc=new X,d0=new X,f0=new st,ni=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nc.subVectors(i,t).cross(d0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||f0.getNormalMatrix(e),s=this.coplanarPoint(Nc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Ei,bo=new X,Tr=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],M=s[15];if(i[0].setComponents(c-r,f-l,m-u,M-p).normalize(),i[1].setComponents(c+r,f+l,m+u,M+p).normalize(),i[2].setComponents(c+o,f+h,m+g,M+v).normalize(),i[3].setComponents(c-o,f-h,m-g,M-v).normalize(),i[4].setComponents(c-a,f-d,m-x,M-_).normalize(),t===ii)i[5].setComponents(c+a,f+d,m+x,M+_).normalize();else if(t===ko)i[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function df(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function p0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,f=l.usage,u=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,d){let f=h.array,u=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,l),u.count===-1&&g.length===0&&n.bufferSubData(d,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}u.count!==-1&&(t?n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count):n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Pn=class n extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=e/a,f=t/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<l;_++){let M=_*d-r;g.push(M,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,M=v+l*(p+1),A=v+1+l*(p+1),E=v+1+l*p;u.push(_,M,E),u.push(M,A,E)}this.setIndex(u),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},m0=`#ifdef USE_ALPHAHASH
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
}`,ot={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:_0,alphatest_fragment:y0,alphatest_pars_fragment:v0,aomap_fragment:b0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:A0,iridescence_fragment:C0,bumpmap_pars_fragment:R0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:N0,color_pars_vertex:O0,color_vertex:k0,common:F0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:B0,displacementmap_pars_vertex:H0,displacementmap_vertex:V0,emissivemap_fragment:G0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:$0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:j0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:cg,envmap_vertex:J0,fog_vertex:K0,fog_pars_vertex:Q0,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:bg,map_fragment:Mg,map_pars_fragment:Sg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Rg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ig,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Og,normal_vertex:kg,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:$g,dithering_pars_fragment:Yg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Kg,shadowmap_vertex:Qg,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:cx,transmission_fragment:lx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:dx,uv_vertex:fx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:yx,cube_frag:vx,depth_vert:bx,depth_frag:Mx,distanceRGBA_vert:Sx,distanceRGBA_frag:Ex,equirect_vert:Tx,equirect_frag:wx,linedashed_vert:Ax,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Px,meshlambert_vert:Lx,meshlambert_frag:Ix,meshmatcap_vert:Dx,meshmatcap_frag:Ux,meshnormal_vert:Nx,meshnormal_frag:Ox,meshphong_vert:kx,meshphong_frag:Fx,meshphysical_vert:zx,meshphysical_frag:Bx,meshtoon_vert:Hx,meshtoon_frag:Vx,points_vert:Gx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:$x,sprite_frag:Yx},Ne={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Xn={basic:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new tt(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:ln([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:ln([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new tt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:ln([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:ln([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:ln([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:ln([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:ln([Ne.common,Ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:ln([Ne.lights,Ne.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Xn.physical={uniforms:ln([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Mo={r:0,b:0,g:0},Vi=new En,jx=new pt;function Zx(n,e,t,i,s,r,o){let a=new tt(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===pa)?(h===void 0&&(h=new lt(new Zi(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Gs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(p.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(Vi)),h.material.toneMapped=_t.getTransfer(_.colorSpace)!==bt,(d!==_||f!==_.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new lt(new Pn(2,2),new gn({name:"BackgroundMaterial",uniforms:Gs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(Mo,uf(n)),i.buffers.color.setClear(Mo.r,Mo.g,Mo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function Jx(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function d(I,$,J,O,N){let B=!1;if(o){let re=x(O,J,$);l!==re&&(l=re,u(l.object)),B=p(I,O,J,N),B&&v(I,O,J,N)}else{let re=$.wireframe===!0;(l.geometry!==O.id||l.program!==J.id||l.wireframe!==re)&&(l.geometry=O.id,l.program=J.id,l.wireframe=re,B=!0)}N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,C(I,$,J,O),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,$,J){let O=J.wireframe===!0,N=a[I.id];N===void 0&&(N={},a[I.id]=N);let B=N[$.id];B===void 0&&(B={},N[$.id]=B);let re=B[O];return re===void 0&&(re=m(f()),B[O]=re),re}function m(I){let $=[],J=[],O=[];for(let N=0;N<s;N++)$[N]=0,J[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:J,attributeDivisors:O,object:I,attributes:{},index:null}}function p(I,$,J,O){let N=l.attributes,B=$.attributes,re=0,te=J.getAttributes();for(let ge in te)if(te[ge].location>=0){let q=N[ge],k=B[ge];if(k===void 0&&(ge==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),ge==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),q===void 0||q.attribute!==k||k&&q.data!==k.data)return!0;re++}return l.attributesNum!==re||l.index!==O}function v(I,$,J,O){let N={},B=$.attributes,re=0,te=J.getAttributes();for(let ge in te)if(te[ge].location>=0){let q=B[ge];q===void 0&&(ge==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),ge==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let k={};k.attribute=q,q&&q.data&&(k.data=q.data),N[ge]=k,re++}l.attributes=N,l.attributesNum=re,l.index=O}function _(){let I=l.newAttributes;for(let $=0,J=I.length;$<J;$++)I[$]=0}function M(I){A(I,0)}function A(I,$){let J=l.newAttributes,O=l.enabledAttributes,N=l.attributeDivisors;J[I]=1,O[I]===0&&(n.enableVertexAttribArray(I),O[I]=1),N[I]!==$&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,$),N[I]=$)}function E(){let I=l.newAttributes,$=l.enabledAttributes;for(let J=0,O=$.length;J<O;J++)$[J]!==I[J]&&(n.disableVertexAttribArray(J),$[J]=0)}function w(I,$,J,O,N,B,re){re===!0?n.vertexAttribIPointer(I,$,J,N,B):n.vertexAttribPointer(I,$,J,O,N,B)}function C(I,$,J,O){if(i.isWebGL2===!1&&(I.isInstancedMesh||O.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let N=O.attributes,B=J.getAttributes(),re=$.defaultAttributeValues;for(let te in B){let ge=B[te];if(ge.location>=0){let Ie=N[te];if(Ie===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(Ie=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(Ie=I.instanceColor)),Ie!==void 0){let q=Ie.normalized,k=Ie.itemSize,ne=t.get(Ie);if(ne===void 0)continue;let ve=ne.buffer,me=ne.type,pe=ne.bytesPerElement,Te=i.isWebGL2===!0&&(me===n.INT||me===n.UNSIGNED_INT||Ie.gpuType===Qd);if(Ie.isInterleavedBufferAttribute){let Ae=Ie.data,D=Ae.stride,ee=Ie.offset;if(Ae.isInstancedInterleavedBuffer){for(let ae=0;ae<ge.locationSize;ae++)A(ge.location+ae,Ae.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ae=0;ae<ge.locationSize;ae++)M(ge.location+ae);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let ae=0;ae<ge.locationSize;ae++)w(ge.location+ae,k/ge.locationSize,me,q,D*pe,(ee+k/ge.locationSize*ae)*pe,Te)}else{if(Ie.isInstancedBufferAttribute){for(let Ae=0;Ae<ge.locationSize;Ae++)A(ge.location+Ae,Ie.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let Ae=0;Ae<ge.locationSize;Ae++)M(ge.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let Ae=0;Ae<ge.locationSize;Ae++)w(ge.location+Ae,k/ge.locationSize,me,q,k*pe,k/ge.locationSize*Ae*pe,Te)}}else if(re!==void 0){let q=re[te];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(ge.location,q);break;case 3:n.vertexAttrib3fv(ge.location,q);break;case 4:n.vertexAttrib4fv(ge.location,q);break;default:n.vertexAttrib1fv(ge.location,q)}}}}E()}function U(){z();for(let I in a){let $=a[I];for(let J in $){let O=$[J];for(let N in O)g(O[N].object),delete O[N];delete $[J]}delete a[I]}}function y(I){if(a[I.id]===void 0)return;let $=a[I.id];for(let J in $){let O=$[J];for(let N in O)g(O[N].object),delete O[N];delete $[J]}delete a[I.id]}function T(I){for(let $ in a){let J=a[$];if(J[I.id]===void 0)continue;let O=J[I.id];for(let N in O)g(O[N].object),delete O[N];delete J[I.id]}}function z(){W(),h=!0,l!==c&&(l=c,u(l.object))}function W(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:z,resetDefaultState:W,dispose:U,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:M,disableUnusedAttributes:E}}function Kx(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function c(h,d,f){if(f===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,d,f),t.update(d,r,f)}function l(h,d,f){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{u.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Qx(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=o||e.has("OES_texture_float"),A=_&&M,E=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:u,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:E}}function e_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,_=v*4,M=p.clippingState||null;c.value=M,M=h(g,f,_,u);for(let A=0;A!==_;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=u;_!==x;++_,M+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function t_(n){let e=new WeakMap;function t(o,a){return a===$c?o.mapping=Bs:a===Yc&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Yc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Yo=class extends qo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,bd=[.125,.215,.35,.446,.526,.582],qi=20,Oc=new Yo,Md=new tt,kc=null,Fc=0,zc=0,Wi=(1+Math.sqrt(5))/2,Ps=1/Wi,Sd=[new X(1,1,1),new X(-1,1,1),new X(1,1,-1),new X(-1,1,-1),new X(0,Wi,Ps),new X(0,Wi,-Ps),new X(Ps,0,Wi),new X(-Ps,0,Wi),new X(Wi,Ps,0),new X(-Wi,Ps,0)],jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){kc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Fc,zc),e.scissorTest=!1,So(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Er,format:Fn,colorSpace:Ti,depthBuffer:!1},s=Ed(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n_(r)),this._blurMaterial=i_(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Oc)}_sceneToCubeUV(e,t,i,s){let a=new hn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Md),h.toneMapping=vi,h.autoClear=!1;let u=new Pt({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new lt(new Zi,u),x=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,x=!0):(u.color.copy(Md),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;So(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Bs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;So(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Oc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sd[(s-1)%Sd.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new lt(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*qi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);let p=[],v=0;for(let w=0;w<qi;++w){let C=w/x,U=Math.exp(-C*C/2);p.push(U),w===0?v+=U:w<m&&(v+=2*U)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let M=this._sizeLods[s],A=3*M*(s>_-Ds?s-_+Ds:0),E=4*(this._cubeSize-M);So(t,A,E,3*M,2*M),c.setRenderTarget(t),c.render(d,Oc)}};function n_(n){let e=[],t=[],i=[],s=n,r=n-Ds+1+bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Ds?c=bd[o-n+Ds-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*u),_=new Float32Array(m*g*u),M=new Float32Array(p*g*u);for(let E=0;E<u;E++){let w=E%3*2/3-1,C=E>2?0:-1,U=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];v.set(U,x*g*E),_.set(f,m*g*E);let y=[E,E,E,E,E,E];M.set(y,p*g*E)}let A=new At;A.setAttribute("position",new zt(v,x)),A.setAttribute("uv",new zt(_,m)),A.setAttribute("faceIndex",new zt(M,p)),e.push(A),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ed(n,e,t){let i=new si(n,e,t);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function i_(n,e,t){let i=new Float32Array(qi),s=new X(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Td(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function wd(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function s_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Yc,h=c===Bs||c===Hs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new jo(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new jo(n));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function r_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function o_(n,e,t,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let x=u[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let _=0,M=v.length;_<M;_+=3){let A=v[_+0],E=v[_+1],w=v[_+2];f.push(A,E,E,w,w,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,M=v.length/3-1;_<M;_+=3){let A=_+0,E=_+1,w=_+2;f.push(A,E,E,w,w,A)}}else return;let m=new(lf(f)?Xo:Wo)(f,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function a_(n,e,t,i){let s=i.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,g){n.drawElements(r,g,a,u*c),t.update(g,r,1)}function d(u,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,u*c,x),t.update(g,r,x)}function f(u,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(u[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,u,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function c_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l_(n,e){return n[0]-e[0]}function h_(n,e){return Math.abs(e[1])-Math.abs(n[1])}function u_(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Wt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,x=r.get(h);if(x===void 0||x.count!==g){let z=function(){y.dispose(),r.delete(h),h.removeEventListener("dispose",z)};x!==void 0&&x.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],E=0;m===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let w=h.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let U=new Float32Array(w*C*4*g),y=new Ho(U,w,C,g);y.type=qn,y.needsUpdate=!0;let T=E*4;for(let W=0;W<g;W++){let I=_[W],$=M[W],J=A[W],O=w*C*4*W;for(let N=0;N<I.count;N++){let B=N*T;m===!0&&(o.fromBufferAttribute(I,N),U[O+B+0]=o.x,U[O+B+1]=o.y,U[O+B+2]=o.z,U[O+B+3]=0),p===!0&&(o.fromBufferAttribute($,N),U[O+B+4]=o.x,U[O+B+5]=o.y,U[O+B+6]=o.z,U[O+B+7]=0),v===!0&&(o.fromBufferAttribute(J,N),U[O+B+8]=o.x,U[O+B+9]=o.y,U[O+B+10]=o.z,U[O+B+11]=J.itemSize===4?o.w:1)}}x={count:g,texture:y,size:new Le(w,C)},r.set(h,x),h.addEventListener("dispose",z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",l.morphTexture,t);else{let m=0;for(let v=0;v<f.length;v++)m+=f[v];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f)}d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let u=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==u){g=[];for(let _=0;_<u;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<u;_++){let M=g[_];M[0]=_,M[1]=f[_]}g.sort(h_);for(let _=0;_<8;_++)_<u&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(l_);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let M=a[_],A=M[0],E=M[1];A!==Number.MAX_SAFE_INTEGER&&E?(x&&h.getAttribute("morphTarget"+_)!==x[A]&&h.setAttribute("morphTarget"+_,x[A]),m&&h.getAttribute("morphNormal"+_)!==m[A]&&h.setAttribute("morphNormal"+_,m[A]),s[_]=E,p+=E):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function d_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Zo=class extends mn{constructor(e,t,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:ji,h!==ji&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ji&&(i=_i),i===void 0&&h===Vs&&(i=Yi),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yt,this.minFilter=c!==void 0?c:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ff=new mn,pf=new Zo(1,1);pf.compareFunction=cf;var mf=new Ho,gf=new tl,xf=new $o,Ad=[],Cd=[],Rd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ga(n,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Ld.set(i),n.uniformMatrix2fv(this.addr,!1,Ld),Ht(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),Ht(t,i)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),Ht(t,i)}}function v_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function E_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?pf:ff;t.setTexture2D(e||r,s)}function R_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gf,s)}function P_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xf,s)}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mf,s)}function I_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return y_;case 5124:case 35670:return v_;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return E_;case 36294:return T_;case 36295:return w_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function D_(n,e){n.uniform1fv(this.addr,e)}function U_(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function N_(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function k_(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function F_(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z_(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B_(n,e){n.uniform1iv(this.addr,e)}function H_(n,e){n.uniform2iv(this.addr,e)}function V_(n,e){n.uniform3iv(this.addr,e)}function G_(n,e){n.uniform4iv(this.addr,e)}function W_(n,e){n.uniform1uiv(this.addr,e)}function X_(n,e){n.uniform2uiv(this.addr,e)}function q_(n,e){n.uniform3uiv(this.addr,e)}function $_(n,e){n.uniform4uiv(this.addr,e)}function Y_(n,e,t){let i=this.cache,s=e.length,r=ga(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ff,r[o])}function j_(n,e,t){let i=this.cache,s=e.length,r=ga(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gf,r[o])}function Z_(n,e,t){let i=this.cache,s=e.length,r=ga(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xf,r[o])}function J_(n,e,t){let i=this.cache,s=e.length,r=ga(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mf,r[o])}function K_(n){switch(n){case 5126:return D_;case 35664:return U_;case 35665:return N_;case 35666:return O_;case 35674:return k_;case 35675:return F_;case 35676:return z_;case 5124:case 35670:return B_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var sl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}},rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function Q_(n,e,t){let i=n.name,s=i.length;for(Bc.lastIndex=0;;){let r=Bc.exec(i),o=Bc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Id(t,l===void 0?new sl(a,n,e):new rl(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new ol(a),Id(t,d)),t=d}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Q_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Dd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ey=37297,ty=0;function ny(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function iy(n){let e=_t.getPrimaries(_t.workingColorSpace),t=_t.getPrimaries(n),i;switch(e===t?i="":e===Oo&&t===No?i="LinearDisplayP3ToLinearSRGB":e===No&&t===Oo&&(i="LinearSRGBToLinearDisplayP3"),n){case Ti:case ma:return[i,"LinearTransferOETF"];case Rn:case Vl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ny(n.getShaderSource(e),o)}else return s}function sy(n,e){let t=iy(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ry(n,e){let t;switch(e){case bm:t="Linear";break;case Mm:t="Reinhard";break;case Sm:t="OptimizedCineon";break;case Em:t="ACESFilmic";break;case wm:t="AgX";break;case Am:t="Neutral";break;case Tm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function oy(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Us).join(`
`)}function ay(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function cy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ly(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Us(n){return n!==""}function Nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(n){return n.replace(hy,dy)}var uy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dy(n,e){let t=ot[e];if(t===void 0){let i=uy.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(fy,py)}function py(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function my(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===da?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function gy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case Hs:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function _y(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fa:e="ENVMAP_BLENDING_MULTIPLY";break;case ym:e="ENVMAP_BLENDING_MIX";break;case vm:e="ENVMAP_BLENDING_ADD";break}return e}function yy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=my(t),l=gy(t),h=xy(t),d=_y(t),f=yy(t),u=t.isWebGL2?"":oy(t),g=ay(t),x=cy(r),m=s.createProgram(),p,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Us).join(`
`),p.length>0&&(p+=`
`),v=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Us).join(`
`),v.length>0&&(v+=`
`)):(p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),v=[u,Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ot.tonemapping_pars_fragment:"",t.toneMapping!==vi?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),o=al(o),o=Nd(o,t),o=Od(o,t),a=al(a),a=Nd(a,t),a=Od(a,t),o=kd(o),a=kd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=_+p+o,A=_+v+a,E=Dd(s,s.VERTEX_SHADER,M),w=Dd(s,s.FRAGMENT_SHADER,A);s.attachShader(m,E),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(z){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(E).trim(),$=s.getShaderInfoLog(w).trim(),J=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,w);else{let N=Ud(s,E,"vertex"),B=Ud(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+W+`
`+N+`
`+B)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(I===""||$==="")&&(O=!1);O&&(z.diagnostics={runnable:J,programLog:W,vertexShader:{log:I,prefix:p},fragmentShader:{log:$,prefix:v}})}s.deleteShader(E),s.deleteShader(w),U=new Fs(s,m),y=ly(s,m)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,ey)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=w,this}var by=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ll(e),t.set(e,i)),i}},ll=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function My(n,e,t,i,s,r,o){let a=new Go,c=new cl,l=new Set,h=[],d=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,z,W,I){let $=W.fog,J=I.geometry,O=y.isMeshStandardMaterial?W.environment:null,N=(y.isMeshStandardMaterial?t:e).get(y.envMap||O),B=N&&N.mapping===pa?N.image.height:null,re=x[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ge=te!==void 0?te.length:0,Ie=0;J.morphAttributes.position!==void 0&&(Ie=1),J.morphAttributes.normal!==void 0&&(Ie=2),J.morphAttributes.color!==void 0&&(Ie=3);let q,k,ne,ve;if(re){let ze=Xn[re];q=ze.vertexShader,k=ze.fragmentShader}else q=y.vertexShader,k=y.fragmentShader,c.update(y),ne=c.getVertexShaderID(y),ve=c.getFragmentShaderID(y);let me=n.getRenderTarget(),pe=I.isInstancedMesh===!0,Te=I.isBatchedMesh===!0,Ae=!!y.map,D=!!y.matcap,ee=!!N,ae=!!y.aoMap,le=!!y.lightMap,de=!!y.bumpMap,Re=!!y.normalMap,F=!!y.displacementMap,G=!!y.emissiveMap,oe=!!y.metalnessMap,S=!!y.roughnessMap,b=y.anisotropy>0,H=y.clearcoat>0,K=y.iridescence>0,Q=y.sheen>0,j=y.transmission>0,ye=b&&!!y.anisotropyMap,Se=H&&!!y.clearcoatMap,_e=H&&!!y.clearcoatNormalMap,we=H&&!!y.clearcoatRoughnessMap,We=K&&!!y.iridescenceMap,be=K&&!!y.iridescenceThicknessMap,nt=Q&&!!y.sheenColorMap,qe=Q&&!!y.sheenRoughnessMap,Ge=!!y.specularMap,He=!!y.specularColorMap,Fe=!!y.specularIntensityMap,it=j&&!!y.transmissionMap,Oe=j&&!!y.thicknessMap,et=!!y.gradientMap,V=!!y.alphaMap,De=y.alphaTest>0,P=!!y.alphaHash,Z=!!y.extensions,se=vi;y.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(se=n.toneMapping);let xe={isWebGL2:d,shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:k,defines:y.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Te,instancing:pe,instancingColor:pe&&I.instanceColor!==null,instancingMorph:pe&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Ti,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:D,envMap:ee,envMapMode:ee&&N.mapping,envMapCubeUVHeight:B,aoMap:ae,lightMap:le,bumpMap:de,normalMap:Re,displacementMap:u&&F,emissiveMap:G,normalMapObjectSpace:Re&&y.normalMapType===km,normalMapTangentSpace:Re&&y.normalMapType===Hl,metalnessMap:oe,roughnessMap:S,anisotropy:b,anisotropyMap:ye,clearcoat:H,clearcoatMap:Se,clearcoatNormalMap:_e,clearcoatRoughnessMap:we,iridescence:K,iridescenceMap:We,iridescenceThicknessMap:be,sheen:Q,sheenColorMap:nt,sheenRoughnessMap:qe,specularMap:Ge,specularColorMap:He,specularIntensityMap:Fe,transmission:j,transmissionMap:it,thicknessMap:Oe,gradientMap:et,opaque:y.transparent===!1&&y.blending===Os&&y.alphaToCoverage===!1,alphaMap:V,alphaTest:De,alphaHash:P,combine:y.combine,mapUv:Ae&&m(y.map.channel),aoMapUv:ae&&m(y.aoMap.channel),lightMapUv:le&&m(y.lightMap.channel),bumpMapUv:de&&m(y.bumpMap.channel),normalMapUv:Re&&m(y.normalMap.channel),displacementMapUv:F&&m(y.displacementMap.channel),emissiveMapUv:G&&m(y.emissiveMap.channel),metalnessMapUv:oe&&m(y.metalnessMap.channel),roughnessMapUv:S&&m(y.roughnessMap.channel),anisotropyMapUv:ye&&m(y.anisotropyMap.channel),clearcoatMapUv:Se&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:qe&&m(y.sheenRoughnessMap.channel),specularMapUv:Ge&&m(y.specularMap.channel),specularColorMapUv:He&&m(y.specularColorMap.channel),specularIntensityMapUv:Fe&&m(y.specularIntensityMap.channel),transmissionMapUv:it&&m(y.transmissionMap.channel),thicknessMapUv:Oe&&m(y.thicknessMap.channel),alphaMapUv:V&&m(y.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Re||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!J.attributes.uv&&(Ae||V),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:I.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ie,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&_t.getTransfer(y.map.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Sn,flipSided:y.side===qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:Z&&y.extensions.derivatives===!0,extensionFragDepth:Z&&y.extensions.fragDepth===!0,extensionDrawBuffers:Z&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:Z&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Z&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Z&&y.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function v(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)T.push(z),T.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(_(T,y),M(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function _(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function M(y,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.instancingMorph&&a.enable(4),T.matcap&&a.enable(5),T.envMap&&a.enable(6),T.normalMapObjectSpace&&a.enable(7),T.normalMapTangentSpace&&a.enable(8),T.clearcoat&&a.enable(9),T.iridescence&&a.enable(10),T.alphaTest&&a.enable(11),T.vertexColors&&a.enable(12),T.vertexAlphas&&a.enable(13),T.vertexUv1s&&a.enable(14),T.vertexUv2s&&a.enable(15),T.vertexUv3s&&a.enable(16),T.vertexTangents&&a.enable(17),T.anisotropy&&a.enable(18),T.alphaHash&&a.enable(19),T.batching&&a.enable(20),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.alphaToCoverage&&a.enable(20),y.push(a.mask)}function A(y){let T=x[y.type],z;if(T){let W=Xn[T];z=l0.clone(W.uniforms)}else z=y.uniforms;return z}function E(y,T){let z;for(let W=0,I=h.length;W<I;W++){let $=h[W];if($.cacheKey===T){z=$,++z.usedTimes;break}}return z===void 0&&(z=new vy(n,T,y,r),h.push(z)),z}function w(y){if(--y.usedTimes===0){let T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:A,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:U}}function Sy(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Ey(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,f,u,g,x,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,f,u,g,x,m){let p=o(d,f,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):t.push(p)}function c(d,f,u,g,x,m){let p=o(d,f,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||Ey),i.length>1&&i.sort(f||zd),s.length>1&&s.sort(f||zd)}function h(){for(let d=e,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ty(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Bd,n.set(i,[o])):s>=r.length?(o=new Bd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new tt};break;case"SpotLight":t={position:new X,direction:new X,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cy=0;function Ry(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Py(n,e){let t=new wy,i=Ay(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new X);let r=new X,o=new pt,a=new pt;function c(h,d){let f=0,u=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let x=0,m=0,p=0,v=0,_=0,M=0,A=0,E=0,w=0,C=0,U=0;h.sort(Ry);let y=d===!0?Math.PI:1;for(let z=0,W=h.length;z<W;z++){let I=h[z],$=I.color,J=I.intensity,O=I.distance,N=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=$.r*J*y,u+=$.g*J*y,g+=$.b*J*y;else if(I.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(I.sh.coefficients[B],J);U++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity*y),I.castShadow){let re=I.shadow,te=i.get(I);te.shadowBias=re.bias,te.shadowNormalBias=re.normalBias,te.shadowRadius=re.radius,te.shadowMapSize=re.mapSize,s.directionalShadow[x]=te,s.directionalShadowMap[x]=N,s.directionalShadowMatrix[x]=I.shadow.matrix,M++}s.directional[x]=B,x++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy($).multiplyScalar(J*y),B.distance=O,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,s.spot[p]=B;let re=I.shadow;if(I.map&&(s.spotLightMap[w]=I.map,w++,re.updateMatrices(I),I.castShadow&&C++),s.spotLightMatrix[p]=re.matrix,I.castShadow){let te=i.get(I);te.shadowBias=re.bias,te.shadowNormalBias=re.normalBias,te.shadowRadius=re.radius,te.shadowMapSize=re.mapSize,s.spotShadow[p]=te,s.spotShadowMap[p]=N,E++}p++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy($).multiplyScalar(J),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),s.rectArea[v]=B,v++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity*y),B.distance=I.distance,B.decay=I.decay,I.castShadow){let re=I.shadow,te=i.get(I);te.shadowBias=re.bias,te.shadowNormalBias=re.normalBias,te.shadowRadius=re.radius,te.shadowMapSize=re.mapSize,te.shadowCameraNear=re.camera.near,te.shadowCameraFar=re.camera.far,s.pointShadow[m]=te,s.pointShadowMap[m]=N,s.pointShadowMatrix[m]=I.shadow.matrix,A++}s.point[m]=B,m++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(J*y),B.groundColor.copy(I.groundColor).multiplyScalar(J*y),s.hemi[_]=B,_++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ne.LTC_FLOAT_1,s.rectAreaLTC2=Ne.LTC_FLOAT_2):(s.rectAreaLTC1=Ne.LTC_HALF_1,s.rectAreaLTC2=Ne.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ne.LTC_FLOAT_1,s.rectAreaLTC2=Ne.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ne.LTC_HALF_1,s.rectAreaLTC2=Ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=u,s.ambient[2]=g;let T=s.hash;(T.directionalLength!==x||T.pointLength!==m||T.spotLength!==p||T.rectAreaLength!==v||T.hemiLength!==_||T.numDirectionalShadows!==M||T.numPointShadows!==A||T.numSpotShadows!==E||T.numSpotMaps!==w||T.numLightProbes!==U)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=E+w-C,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=U,T.directionalLength=x,T.pointLength=m,T.spotLength=p,T.rectAreaLength=v,T.hemiLength=_,T.numDirectionalShadows=M,T.numPointShadows=A,T.numSpotShadows=E,T.numSpotMaps=w,T.numLightProbes=U,s.version=Cy++)}function l(h,d){let f=0,u=0,g=0,x=0,m=0,p=d.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let M=h[v];if(M.isDirectionalLight){let A=s.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=s.point[u];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let A=s.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Hd(n,e){let t=new Py(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function c(d){t.setup(i,d)}function l(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ly(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Hd(n,e),t.set(r,[c])):o>=a.length?(c=new Hd(n,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var hl=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Iy=`void main() {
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
}`;function Uy(n,e,t){let i=new Tr,s=new Le,r=new Le,o=new Wt,a=new hl({depthPacking:Om}),c=new ul,l={},h=t.maxTextureSize,d={[Mi]:qt,[qt]:Mi,[Sn]:Sn},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Iy,fragmentShader:Dy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let p=this.type;this.render=function(E,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let U=n.getRenderTarget(),y=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),z=n.state;z.setBlending(yi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let W=p!==ti&&this.type===ti,I=p===ti&&this.type!==ti;for(let $=0,J=E.length;$<J;$++){let O=E[$],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||W===!0||I===!0){let te=this.type!==ti?{minFilter:Yt,magFilter:Yt}:{};N.map!==null&&N.map.dispose(),N.map=new si(s.x,s.y,te),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let re=N.getViewportCount();for(let te=0;te<re;te++){let ge=N.getViewport(te);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),z.viewport(o),N.updateMatrices(O,te),i=N.getFrustum(),M(w,C,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===ti&&v(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(U,y,T)};function v(E,w){let C=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new si(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,C,f,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,C,u,x,null)}function _(E,w,C,U){let y=null,T=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)y=T;else if(y=C.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=y.uuid,W=w.uuid,I=l[z];I===void 0&&(I={},l[z]=I);let $=I[W];$===void 0&&($=y.clone(),I[W]=$,w.addEventListener("dispose",A)),y=$}if(y.visible=w.visible,y.wireframe=w.wireframe,U===ti?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=n.properties.get(y);z.light=C}return y}function M(E,w,C,U,y){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let W=e.update(E),I=E.material;if(Array.isArray(I)){let $=W.groups;for(let J=0,O=$.length;J<O;J++){let N=$[J],B=I[N.materialIndex];if(B&&B.visible){let re=_(E,B,U,y);E.onBeforeShadow(n,E,w,C,W,re,N),n.renderBufferDirect(C,null,W,re,E,N),E.onAfterShadow(n,E,w,C,W,re,N)}}}else if(I.visible){let $=_(E,I,U,y);E.onBeforeShadow(n,E,w,C,W,$,null),n.renderBufferDirect(C,null,W,$,E,null),E.onAfterShadow(n,E,w,C,W,$,null)}}let z=E.children;for(let W=0,I=z.length;W<I;W++)M(z[W],w,C,U,y)}function A(E){E.target.removeEventListener("dispose",A);for(let C in l){let U=l[C],y=E.target.uuid;y in U&&(U[y].dispose(),delete U[y])}}}function Ny(n,e,t){let i=t.isWebGL2;function s(){let V=!1,De=new Wt,P=null,Z=new Wt(0,0,0,0);return{setMask:function(se){P!==se&&!V&&(n.colorMask(se,se,se,se),P=se)},setLocked:function(se){V=se},setClear:function(se,xe,ze,je,Ue){Ue===!0&&(se*=je,xe*=je,ze*=je),De.set(se,xe,ze,je),Z.equals(De)===!1&&(n.clearColor(se,xe,ze,je),Z.copy(De))},reset:function(){V=!1,P=null,Z.set(-1,0,0,0)}}}function r(){let V=!1,De=null,P=null,Z=null;return{setTest:function(se){se?pe(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(se){De!==se&&!V&&(n.depthMask(se),De=se)},setFunc:function(se){if(P!==se){switch(se){case dm:n.depthFunc(n.NEVER);break;case fm:n.depthFunc(n.ALWAYS);break;case pm:n.depthFunc(n.LESS);break;case Lo:n.depthFunc(n.LEQUAL);break;case mm:n.depthFunc(n.EQUAL);break;case gm:n.depthFunc(n.GEQUAL);break;case xm:n.depthFunc(n.GREATER);break;case _m:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}P=se}},setLocked:function(se){V=se},setClear:function(se){Z!==se&&(n.clearDepth(se),Z=se)},reset:function(){V=!1,De=null,P=null,Z=null}}}function o(){let V=!1,De=null,P=null,Z=null,se=null,xe=null,ze=null,je=null,Ue=null;return{setTest:function(Ze){V||(Ze?pe(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(Ze){De!==Ze&&!V&&(n.stencilMask(Ze),De=Ze)},setFunc:function(Ze,Me,ut){(P!==Ze||Z!==Me||se!==ut)&&(n.stencilFunc(Ze,Me,ut),P=Ze,Z=Me,se=ut)},setOp:function(Ze,Me,ut){(xe!==Ze||ze!==Me||je!==ut)&&(n.stencilOp(Ze,Me,ut),xe=Ze,ze=Me,je=ut)},setLocked:function(Ze){V=Ze},setClear:function(Ze){Ue!==Ze&&(n.clearStencil(Ze),Ue=Ze)},reset:function(){V=!1,De=null,P=null,Z=null,se=null,xe=null,ze=null,je=null,Ue=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},u={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,M=null,A=null,E=null,w=null,C=null,U=new tt(0,0,0),y=0,T=!1,z=null,W=null,I=null,$=null,J=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(re)[1]),N=B>=1):re.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),N=B>=2);let te=null,ge={},Ie=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),k=new Wt().fromArray(Ie),ne=new Wt().fromArray(q);function ve(V,De,P,Z){let se=new Uint8Array(4),xe=n.createTexture();n.bindTexture(V,xe),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<P;ze++)i&&(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)?n.texImage3D(De,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(De+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return xe}let me={};me[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(me[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),pe(n.DEPTH_TEST),c.setFunc(Lo),F(!1),G(yu),pe(n.CULL_FACE),de(yi);function pe(V){f[V]!==!0&&(n.enable(V),f[V]=!0)}function Te(V){f[V]!==!1&&(n.disable(V),f[V]=!1)}function Ae(V,De){return u[V]!==De?(n.bindFramebuffer(V,De),u[V]=De,i&&(V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=De),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=De)),!0):!1}function D(V,De){let P=x,Z=!1;if(V){P=g.get(De),P===void 0&&(P=[],g.set(De,P));let se=V.textures;if(P.length!==se.length||P[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,ze=se.length;xe<ze;xe++)P[xe]=n.COLOR_ATTACHMENT0+xe;P.length=se.length,Z=!0}}else P[0]!==n.BACK&&(P[0]=n.BACK,Z=!0);if(Z)if(t.isWebGL2)n.drawBuffers(P);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(P);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ee(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let ae={[Xi]:n.FUNC_ADD,[Jp]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};if(i)ae[Mu]=n.MIN,ae[Su]=n.MAX;else{let V=e.get("EXT_blend_minmax");V!==null&&(ae[Mu]=V.MIN_EXT,ae[Su]=V.MAX_EXT)}let le={[Qp]:n.ZERO,[em]:n.ONE,[tm]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[am]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[om]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[cm]:n.CONSTANT_COLOR,[lm]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[um]:n.ONE_MINUS_CONSTANT_ALPHA};function de(V,De,P,Z,se,xe,ze,je,Ue,Ze){if(V===yi){p===!0&&(Te(n.BLEND),p=!1);return}if(p===!1&&(pe(n.BLEND),p=!0),V!==Zp){if(V!==v||Ze!==T){if((_!==Xi||E!==Xi)&&(n.blendEquation(n.FUNC_ADD),_=Xi,E=Xi),Ze)switch(V){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zs:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,A=null,w=null,C=null,U.set(0,0,0),y=0,v=V,T=Ze}return}se=se||De,xe=xe||P,ze=ze||Z,(De!==_||se!==E)&&(n.blendEquationSeparate(ae[De],ae[se]),_=De,E=se),(P!==M||Z!==A||xe!==w||ze!==C)&&(n.blendFuncSeparate(le[P],le[Z],le[xe],le[ze]),M=P,A=Z,w=xe,C=ze),(je.equals(U)===!1||Ue!==y)&&(n.blendColor(je.r,je.g,je.b,Ue),U.copy(je),y=Ue),v=V,T=!1}function Re(V,De){V.side===Sn?Te(n.CULL_FACE):pe(n.CULL_FACE);let P=V.side===qt;De&&(P=!P),F(P),V.blending===Os&&V.transparent===!1?de(yi):de(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),a.setMask(V.colorWrite);let Z=V.stencilWrite;l.setTest(Z),Z&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),S(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function F(V){z!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),z=V)}function G(V){V!==$p?(pe(n.CULL_FACE),V!==W&&(V===yu?n.cullFace(n.BACK):V===Yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),W=V}function oe(V){V!==I&&(N&&n.lineWidth(V),I=V)}function S(V,De,P){V?(pe(n.POLYGON_OFFSET_FILL),($!==De||J!==P)&&(n.polygonOffset(De,P),$=De,J=P)):Te(n.POLYGON_OFFSET_FILL)}function b(V){V?pe(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function H(V){V===void 0&&(V=n.TEXTURE0+O-1),te!==V&&(n.activeTexture(V),te=V)}function K(V,De,P){P===void 0&&(te===null?P=n.TEXTURE0+O-1:P=te);let Z=ge[P];Z===void 0&&(Z={type:void 0,texture:void 0},ge[P]=Z),(Z.type!==V||Z.texture!==De)&&(te!==P&&(n.activeTexture(P),te=P),n.bindTexture(V,De||me[V]),Z.type=V,Z.texture=De)}function Q(){let V=ge[te];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(V){k.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),k.copy(V))}function Fe(V){ne.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ne.copy(V))}function it(V,De){let P=d.get(De);P===void 0&&(P=new WeakMap,d.set(De,P));let Z=P.get(V);Z===void 0&&(Z=n.getUniformBlockIndex(De,V.name),P.set(V,Z))}function Oe(V,De){let Z=d.get(De).get(V);h.get(De)!==Z&&(n.uniformBlockBinding(De,Z,V.__bindingPointIndex),h.set(De,Z))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},te=null,ge={},u={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,M=null,A=null,E=null,w=null,C=null,U=new tt(0,0,0),y=0,T=!1,z=null,W=null,I=null,$=null,J=null,k.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:pe,disable:Te,bindFramebuffer:Ae,drawBuffers:D,useProgram:ee,setBlending:de,setMaterial:Re,setFlipSided:F,setCullFace:G,setLineWidth:oe,setPolygonOffset:S,setScissorTest:b,activeTexture:H,bindTexture:K,unbindTexture:Q,compressedTexImage2D:j,compressedTexImage3D:ye,texImage2D:qe,texImage3D:Ge,updateUBOMapping:it,uniformBlockBinding:Oe,texStorage2D:be,texStorage3D:nt,texSubImage2D:Se,texSubImage3D:_e,compressedTexSubImage2D:we,compressedTexSubImage3D:We,scissor:He,viewport:Fe,reset:et}}function Oy(n,e,t,i,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Le,d=new WeakMap,f,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function x(S,b){return g?new OffscreenCanvas(S,b):Fo("canvas")}function m(S,b,H,K){let Q=1,j=oe(S);if((j.width>K||j.height>K)&&(Q=K/Math.max(j.width,j.height)),Q<1||b===!0)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let ye=b?Qc:Math.floor,Se=ye(Q*j.width),_e=ye(Q*j.height);f===void 0&&(f=x(Se,_e));let we=H?x(Se,_e):f;return we.width=Se,we.height=_e,we.getContext("2d").drawImage(S,0,0,Se,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Se+"x"+_e+")."),we}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function p(S){let b=oe(S);return nd(b.width)&&nd(b.height)}function v(S){return a?!1:S.wrapS!==kn||S.wrapT!==kn||S.minFilter!==Yt&&S.minFilter!==pn}function _(S,b){return S.generateMipmaps&&b&&S.minFilter!==Yt&&S.minFilter!==pn}function M(S){n.generateMipmap(S)}function A(S,b,H,K,Q=!1){if(a===!1)return b;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let j=b;if(b===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),b===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),b===n.RGBA){let ye=Q?Uo:_t.getTransfer(K);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=ye===bt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function E(S,b,H){return _(S,H)===!0||S.isFramebufferTexture&&S.minFilter!==Yt&&S.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function w(S){return S===Yt||S===Eu||S===dr?n.NEAREST:n.LINEAR}function C(S){let b=S.target;b.removeEventListener("dispose",C),y(b),b.isVideoTexture&&d.delete(b)}function U(S){let b=S.target;b.removeEventListener("dispose",U),z(b)}function y(S){let b=i.get(S);if(b.__webglInit===void 0)return;let H=S.source,K=u.get(H);if(K){let Q=K[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(S),Object.keys(K).length===0&&u.delete(H)}i.remove(S)}function T(S){let b=i.get(S);n.deleteTexture(b.__webglTexture);let H=S.source,K=u.get(H);delete K[b.__cacheKey],o.memory.textures--}function z(S){let b=i.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let Q=0;Q<b.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=S.textures;for(let K=0,Q=H.length;K<Q;K++){let j=i.get(H[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(S)}let W=0;function I(){W=0}function $(){let S=W;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),W+=1,S}function J(S){let b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function O(S,b){let H=i.get(S);if(S.isVideoTexture&&F(S),S.isRenderTargetTexture===!1&&S.version>0&&H.__version!==S.version){let K=S.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(H,S,b);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function N(S,b){let H=i.get(S);if(S.version>0&&H.__version!==S.version){ne(H,S,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function B(S,b){let H=i.get(S);if(S.version>0&&H.__version!==S.version){ne(H,S,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function re(S,b){let H=i.get(S);if(S.version>0&&H.__version!==S.version){ve(H,S,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let te={[jc]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[Zc]:n.MIRRORED_REPEAT},ge={[Yt]:n.NEAREST,[Eu]:n.NEAREST_MIPMAP_NEAREST,[dr]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[cc]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Ie={[Fm]:n.NEVER,[Wm]:n.ALWAYS,[zm]:n.LESS,[cf]:n.LEQUAL,[Bm]:n.EQUAL,[Gm]:n.GEQUAL,[Hm]:n.GREATER,[Vm]:n.NOTEQUAL};function q(S,b,H){if(b.type===qn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===pn||b.magFilter===cc||b.magFilter===dr||b.magFilter===$i||b.minFilter===pn||b.minFilter===cc||b.minFilter===dr||b.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),H?(n.texParameteri(S,n.TEXTURE_WRAP_S,te[b.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,te[b.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,te[b.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,ge[b.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,ge[b.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==kn||b.wrapT!==kn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==Yt&&b.minFilter!==pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Yt||b.minFilter!==dr&&b.minFilter!==$i||b.type===qn&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===Er&&e.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function k(S,b){let H=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",C));let K=b.source,Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));let j=J(b);if(j!==S.__cacheKey){Q[j]===void 0&&(Q[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[j].usedTimes++;let ye=Q[S.__cacheKey];ye!==void 0&&(Q[S.__cacheKey].usedTimes--,ye.usedTimes===0&&T(b)),S.__cacheKey=j,S.__webglTexture=Q[j].texture}return H}function ne(S,b,H){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);let Q=k(S,b),j=b.source;t.bindTexture(K,S.__webglTexture,n.TEXTURE0+H);let ye=i.get(j);if(j.version!==ye.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);let Se=_t.getPrimaries(_t.workingColorSpace),_e=b.colorSpace===xi?null:_t.getPrimaries(b.colorSpace),we=b.colorSpace===xi||Se===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let We=v(b)&&p(b.image)===!1,be=m(b.image,We,!1,s.maxTextureSize);be=G(b,be);let nt=p(be)||a,qe=r.convert(b.format,b.colorSpace),Ge=r.convert(b.type),He=A(b.internalFormat,qe,Ge,b.colorSpace,b.isVideoTexture);q(K,b,nt);let Fe,it=b.mipmaps,Oe=a&&b.isVideoTexture!==!0&&He!==af,et=ye.__version===void 0||Q===!0,V=j.dataReady,De=E(b,be,nt);if(b.isDepthTexture)He=n.DEPTH_COMPONENT,a?b.type===qn?He=n.DEPTH_COMPONENT32F:b.type===_i?He=n.DEPTH_COMPONENT24:b.type===Yi?He=n.DEPTH24_STENCIL8:He=n.DEPTH_COMPONENT16:b.type===qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ji&&He===n.DEPTH_COMPONENT&&b.type!==Bl&&b.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=_i,Ge=r.convert(b.type)),b.format===Vs&&He===n.DEPTH_COMPONENT&&(He=n.DEPTH_STENCIL,b.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Yi,Ge=r.convert(b.type))),et&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,He,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,He,be.width,be.height,0,qe,Ge,null));else if(b.isDataTexture)if(it.length>0&&nt){Oe&&et&&t.texStorage2D(n.TEXTURE_2D,De,He,it[0].width,it[0].height);for(let P=0,Z=it.length;P<Z;P++)Fe=it[P],Oe?V&&t.texSubImage2D(n.TEXTURE_2D,P,0,0,Fe.width,Fe.height,qe,Ge,Fe.data):t.texImage2D(n.TEXTURE_2D,P,He,Fe.width,Fe.height,0,qe,Ge,Fe.data);b.generateMipmaps=!1}else Oe?(et&&t.texStorage2D(n.TEXTURE_2D,De,He,be.width,be.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,qe,Ge,be.data)):t.texImage2D(n.TEXTURE_2D,0,He,be.width,be.height,0,qe,Ge,be.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Oe&&et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,He,it[0].width,it[0].height,be.depth);for(let P=0,Z=it.length;P<Z;P++)Fe=it[P],b.format!==Fn?qe!==null?Oe?V&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,Fe.width,Fe.height,be.depth,qe,Fe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,P,He,Fe.width,Fe.height,be.depth,0,Fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,Fe.width,Fe.height,be.depth,qe,Ge,Fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,P,He,Fe.width,Fe.height,be.depth,0,qe,Ge,Fe.data)}else{Oe&&et&&t.texStorage2D(n.TEXTURE_2D,De,He,it[0].width,it[0].height);for(let P=0,Z=it.length;P<Z;P++)Fe=it[P],b.format!==Fn?qe!==null?Oe?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,P,0,0,Fe.width,Fe.height,qe,Fe.data):t.compressedTexImage2D(n.TEXTURE_2D,P,He,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?V&&t.texSubImage2D(n.TEXTURE_2D,P,0,0,Fe.width,Fe.height,qe,Ge,Fe.data):t.texImage2D(n.TEXTURE_2D,P,He,Fe.width,Fe.height,0,qe,Ge,Fe.data)}else if(b.isDataArrayTexture)Oe?(et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,He,be.width,be.height,be.depth),V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,qe,Ge,be.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,be.width,be.height,be.depth,0,qe,Ge,be.data);else if(b.isData3DTexture)Oe?(et&&t.texStorage3D(n.TEXTURE_3D,De,He,be.width,be.height,be.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,qe,Ge,be.data)):t.texImage3D(n.TEXTURE_3D,0,He,be.width,be.height,be.depth,0,qe,Ge,be.data);else if(b.isFramebufferTexture){if(et)if(Oe)t.texStorage2D(n.TEXTURE_2D,De,He,be.width,be.height);else{let P=be.width,Z=be.height;for(let se=0;se<De;se++)t.texImage2D(n.TEXTURE_2D,se,He,P,Z,0,qe,Ge,null),P>>=1,Z>>=1}}else if(it.length>0&&nt){if(Oe&&et){let P=oe(it[0]);t.texStorage2D(n.TEXTURE_2D,De,He,P.width,P.height)}for(let P=0,Z=it.length;P<Z;P++)Fe=it[P],Oe?V&&t.texSubImage2D(n.TEXTURE_2D,P,0,0,qe,Ge,Fe):t.texImage2D(n.TEXTURE_2D,P,He,qe,Ge,Fe);b.generateMipmaps=!1}else if(Oe){if(et){let P=oe(be);t.texStorage2D(n.TEXTURE_2D,De,He,P.width,P.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,qe,Ge,be)}else t.texImage2D(n.TEXTURE_2D,0,He,qe,Ge,be);_(b,nt)&&M(K),ye.__version=j.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function ve(S,b,H){if(b.image.length!==6)return;let K=k(S,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+H);let j=i.get(Q);if(Q.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+H);let ye=_t.getPrimaries(_t.workingColorSpace),Se=b.colorSpace===xi?null:_t.getPrimaries(b.colorSpace),_e=b.colorSpace===xi||ye===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,We=b.image[0]&&b.image[0].isDataTexture,be=[];for(let P=0;P<6;P++)!we&&!We?be[P]=m(b.image[P],!1,!0,s.maxCubemapSize):be[P]=We?b.image[P].image:b.image[P],be[P]=G(b,be[P]);let nt=be[0],qe=p(nt)||a,Ge=r.convert(b.format,b.colorSpace),He=r.convert(b.type),Fe=A(b.internalFormat,Ge,He,b.colorSpace),it=a&&b.isVideoTexture!==!0,Oe=j.__version===void 0||K===!0,et=Q.dataReady,V=E(b,nt,qe);q(n.TEXTURE_CUBE_MAP,b,qe);let De;if(we){it&&Oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,V,Fe,nt.width,nt.height);for(let P=0;P<6;P++){De=be[P].mipmaps;for(let Z=0;Z<De.length;Z++){let se=De[Z];b.format!==Fn?Ge!==null?it?et&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z,0,0,se.width,se.height,Ge,se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z,Fe,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z,0,0,se.width,se.height,Ge,He,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z,Fe,se.width,se.height,0,Ge,He,se.data)}}}else{if(De=b.mipmaps,it&&Oe){De.length>0&&V++;let P=oe(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,V,Fe,P.width,P.height)}for(let P=0;P<6;P++)if(We){it?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,be[P].width,be[P].height,Ge,He,be[P].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,Fe,be[P].width,be[P].height,0,Ge,He,be[P].data);for(let Z=0;Z<De.length;Z++){let xe=De[Z].image[P].image;it?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z+1,0,0,xe.width,xe.height,Ge,He,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z+1,Fe,xe.width,xe.height,0,Ge,He,xe.data)}}else{it?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Ge,He,be[P]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,Fe,Ge,He,be[P]);for(let Z=0;Z<De.length;Z++){let se=De[Z];it?et&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z+1,0,0,Ge,He,se.image[P]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,Z+1,Fe,Ge,He,se.image[P])}}}_(b,qe)&&M(n.TEXTURE_CUBE_MAP),j.__version=Q.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function me(S,b,H,K,Q,j){let ye=r.convert(H.format,H.colorSpace),Se=r.convert(H.type),_e=A(H.internalFormat,ye,Se,H.colorSpace);if(!i.get(b).__hasExternalTextures){let We=Math.max(1,b.width>>j),be=Math.max(1,b.height>>j);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,_e,We,be,b.depth,0,ye,Se,null):t.texImage2D(Q,j,_e,We,be,0,ye,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),Re(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,i.get(H).__webglTexture,0,de(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,i.get(H).__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(S,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,S),b.depthBuffer&&!b.stencilBuffer){let K=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||Re(b)){let Q=b.depthTexture;Q&&Q.isDepthTexture&&(Q.type===qn?K=n.DEPTH_COMPONENT32F:Q.type===_i&&(K=n.DEPTH_COMPONENT24));let j=de(b);Re(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,K,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,j,K,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(b.depthBuffer&&b.stencilBuffer){let K=de(b);H&&Re(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,K,n.DEPTH24_STENCIL8,b.width,b.height):Re(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let K=b.textures;for(let Q=0;Q<K.length;Q++){let j=K[Q],ye=r.convert(j.format,j.colorSpace),Se=r.convert(j.type),_e=A(j.internalFormat,ye,Se,j.colorSpace),we=de(b);H&&Re(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,_e,b.width,b.height):Re(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,_e,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,_e,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let K=i.get(b.depthTexture).__webglTexture,Q=de(b);if(b.depthTexture.format===ji)Re(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(b.depthTexture.format===Vs)Re(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ae(S){let b=i.get(S),H=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Te(b.__webglFramebuffer,S)}else if(H){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]=n.createRenderbuffer(),pe(b.__webglDepthbuffer[K],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),pe(b.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function D(S,b,H){let K=i.get(S);b!==void 0&&me(K.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ae(S)}function ee(S){let b=S.texture,H=i.get(S),K=i.get(b);S.addEventListener("dispose",U);let Q=S.textures,j=S.isWebGLCubeRenderTarget===!0,ye=Q.length>1,Se=p(S)||a;if(ye||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(a&&b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[_e]=[];for(let we=0;we<b.mipmaps.length;we++)H.__webglFramebuffer[_e][we]=n.createFramebuffer()}else H.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let _e=0;_e<b.mipmaps.length;_e++)H.__webglFramebuffer[_e]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ye)if(s.drawBuffers)for(let _e=0,we=Q.length;_e<we;_e++){let We=i.get(Q[_e]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&Re(S)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _e=0;_e<Q.length;_e++){let we=Q[_e];H.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[_e]);let We=r.convert(we.format,we.colorSpace),be=r.convert(we.type),nt=A(we.internalFormat,We,be,we.colorSpace,S.isXRRenderTarget===!0),qe=de(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,nt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,H.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(H.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),q(n.TEXTURE_CUBE_MAP,b,Se);for(let _e=0;_e<6;_e++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)me(H.__webglFramebuffer[_e][we],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we);else me(H.__webglFramebuffer[_e],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);_(b,Se)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let _e=0,we=Q.length;_e<we;_e++){let We=Q[_e],be=i.get(We);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),q(n.TEXTURE_2D,We,Se),me(H.__webglFramebuffer,S,We,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),_(We,Se)&&M(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?_e=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(_e,K.__webglTexture),q(_e,b,Se),a&&b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)me(H.__webglFramebuffer[we],S,b,n.COLOR_ATTACHMENT0,_e,we);else me(H.__webglFramebuffer,S,b,n.COLOR_ATTACHMENT0,_e,0);_(b,Se)&&M(_e),t.unbindTexture()}S.depthBuffer&&Ae(S)}function ae(S){let b=p(S)||a,H=S.textures;for(let K=0,Q=H.length;K<Q;K++){let j=H[K];if(_(j,b)){let ye=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Se=i.get(j).__webglTexture;t.bindTexture(ye,Se),M(ye),t.unbindTexture()}}}function le(S){if(a&&S.samples>0&&Re(S)===!1){let b=S.textures,H=S.width,K=S.height,Q=n.COLOR_BUFFER_BIT,j=[],ye=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(S),_e=b.length>1;if(_e)for(let we=0;we<b.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let we=0;we<b.length;we++){j.push(n.COLOR_ATTACHMENT0+we),S.depthBuffer&&j.push(ye);let We=Se.__ignoreDepthValues!==void 0?Se.__ignoreDepthValues:!1;if(We===!1&&(S.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),_e&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[we]),We===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ye]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ye])),_e){let be=i.get(b[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,Q,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let we=0;we<b.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);let We=i.get(b[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}}function de(S){return Math.min(s.maxSamples,S.samples)}function Re(S){let b=i.get(S);return a&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function F(S){let b=o.render.frame;d.get(S)!==b&&(d.set(S,b),S.update())}function G(S,b){let H=S.colorSpace,K=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Jc||H!==Ti&&H!==xi&&(_t.getTransfer(H)===bt?a===!1?e.has("EXT_sRGB")===!0&&K===Fn?(S.format=Jc,S.minFilter=pn,S.generateMipmaps=!1):b=zo.sRGBToLinear(b):(K!==Fn||Q!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function oe(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=re,this.rebindTextures=D,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Re}function ky(n,e,t){let i=t.isWebGL2;function s(r,o=xi){let a,c=_t.getTransfer(o);if(r===bi)return n.UNSIGNED_BYTE;if(r===ef)return n.UNSIGNED_SHORT_4_4_4_4;if(r===tf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Cm)return n.BYTE;if(r===Rm)return n.SHORT;if(r===Bl)return n.UNSIGNED_SHORT;if(r===Qd)return n.INT;if(r===_i)return n.UNSIGNED_INT;if(r===qn)return n.FLOAT;if(r===Er)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Pm)return n.ALPHA;if(r===Fn)return n.RGBA;if(r===Lm)return n.LUMINANCE;if(r===Im)return n.LUMINANCE_ALPHA;if(r===ji)return n.DEPTH_COMPONENT;if(r===Vs)return n.DEPTH_STENCIL;if(r===Jc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===nf)return n.RED;if(r===sf)return n.RED_INTEGER;if(r===Dm)return n.RG;if(r===rf)return n.RG_INTEGER;if(r===of)return n.RGBA_INTEGER;if(r===lc||r===hc||r===uc||r===dc)if(c===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===lc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===lc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Tu||r===wu||r===Au||r===Cu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Tu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===wu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Au)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Cu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===af)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ru||r===Pu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ru)return c===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Pu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Lu||r===Iu||r===Du||r===Uu||r===Nu||r===Ou||r===ku||r===Fu||r===zu||r===Bu||r===Hu||r===Vu||r===Gu||r===Wu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Lu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Iu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Du)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Uu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ou)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ku)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wu)return c===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fc||r===Xu||r===qu)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===fc)return c===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Um||r===$u||r===Yu||r===ju)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===fc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===$u)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ju)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Yi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var dl=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fy={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},zy=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new mn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new gn({extensions:{fragDepth:!0},vertexShader:zy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new lt(new Pn(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},pl=class extends Si{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,x=new fl,m=t.getContextAttributes(),p=null,v=null,_=[],M=[],A=new Le,E=null,w=new hn;w.layers.enable(1),w.viewport=new Wt;let C=new hn;C.layers.enable(2),C.viewport=new Wt;let U=[w,C],y=new dl;y.layers.enable(1),y.layers.enable(2);let T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let k=_[q];return k===void 0&&(k=new vr,_[q]=k),k.getTargetRaySpace()},this.getControllerGrip=function(q){let k=_[q];return k===void 0&&(k=new vr,_[q]=k),k.getGripSpace()},this.getHand=function(q){let k=_[q];return k===void 0&&(k=new vr,_[q]=k),k.getHandSpace()};function W(q){let k=M.indexOf(q.inputSource);if(k===-1)return;let ne=_[k];ne!==void 0&&(ne.update(q.inputSource,q.frame,l||o),ne.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",$);for(let q=0;q<_.length;q++){let k=M[q];k!==null&&(M[q]=null,_[q].disconnect(k))}T=null,z=null,x.reset(),e.setRenderTarget(p),u=null,f=null,d=null,s=null,v=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",I),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let k={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new si(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let k=null,ne=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=m.stencil?Vs:ji,ne=m.stencil?Yi:_i);let me={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new si(f.textureWidth,f.textureHeight,{format:Fn,type:bi,depthTexture:new Zo(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let pe=e.properties.get(v);pe.__ignoreDepthValues=f.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function $(q){for(let k=0;k<q.removed.length;k++){let ne=q.removed[k],ve=M.indexOf(ne);ve>=0&&(M[ve]=null,_[ve].disconnect(ne))}for(let k=0;k<q.added.length;k++){let ne=q.added[k],ve=M.indexOf(ne);if(ve===-1){for(let pe=0;pe<_.length;pe++)if(pe>=M.length){M.push(ne),ve=pe;break}else if(M[pe]===null){M[pe]=ne,ve=pe;break}if(ve===-1)break}let me=_[ve];me&&me.connect(ne)}}let J=new X,O=new X;function N(q,k,ne){J.setFromMatrixPosition(k.matrixWorld),O.setFromMatrixPosition(ne.matrixWorld);let ve=J.distanceTo(O),me=k.projectionMatrix.elements,pe=ne.projectionMatrix.elements,Te=me[14]/(me[10]-1),Ae=me[14]/(me[10]+1),D=(me[9]+1)/me[5],ee=(me[9]-1)/me[5],ae=(me[8]-1)/me[0],le=(pe[8]+1)/pe[0],de=Te*ae,Re=Te*le,F=ve/(-ae+le),G=F*-ae;k.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(G),q.translateZ(F),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let oe=Te+F,S=Ae+F,b=de-G,H=Re+(ve-G),K=D*Ae/S*oe,Q=ee*Ae/S*oe;q.projectionMatrix.makePerspective(b,H,K,Q,oe,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function B(q,k){k===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(k.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;x.texture!==null&&(q.near=x.depthNear,q.far=x.depthFar),y.near=C.near=w.near=q.near,y.far=C.far=w.far=q.far,(T!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,z=y.far,w.near=T,w.far=z,C.near=T,C.far=z,w.updateProjectionMatrix(),C.updateProjectionMatrix(),q.updateProjectionMatrix());let k=q.parent,ne=y.cameras;B(y,k);for(let ve=0;ve<ne.length;ve++)B(ne[ve],k);ne.length===2?N(y,w,C):y.projectionMatrix.copy(w.projectionMatrix),re(q,y,k)};function re(q,k,ne){ne===null?q.matrix.copy(k.matrixWorld):(q.matrix.copy(ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(k.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(k.projectionMatrix),q.projectionMatrixInverse.copy(k.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Kc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null};let te=null;function ge(q,k){if(h=k.getViewerPose(l||o),g=k,h!==null){let ne=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let ve=!1;ne.length!==y.cameras.length&&(y.cameras.length=0,ve=!0);for(let pe=0;pe<ne.length;pe++){let Te=ne[pe],Ae=null;if(u!==null)Ae=u.getViewport(Te);else{let ee=d.getViewSubImage(f,Te);Ae=ee.viewport,pe===0&&(e.setRenderTargetTextures(v,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(v))}let D=U[pe];D===void 0&&(D=new hn,D.layers.enable(pe),D.viewport=new Wt,U[pe]=D),D.matrix.fromArray(Te.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(Te.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),pe===0&&(y.matrix.copy(D.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ve===!0&&y.cameras.push(D)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")){let pe=d.getDepthInformation(ne[0]);pe&&pe.isValid&&pe.texture&&x.init(e,pe,s.renderState)}}for(let ne=0;ne<_.length;ne++){let ve=M[ne],me=_[ne];ve!==null&&me!==void 0&&me.update(ve,k,l||o)}x.render(e,y),te&&te(q,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}let Ie=new df;Ie.setAnimationLoop(ge),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}},Gi=new En,Hy=new pt;function Vy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,uf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,M=v.envMapRotation;if(_&&(m.envMap.value=_,Gi.copy(M),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Gi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let A=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*A,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,_){let M=_.program;i.uniformBlockBinding(v,M)}function l(v,_){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(v,A);let E=e.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){let _=d();v.__bindingPointIndex=_;let M=n.createBuffer(),A=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,w=M.length;E<w;E++){let C=Array.isArray(M[E])?M[E]:[M[E]];for(let U=0,y=C.length;U<y;U++){let T=C[U];if(u(T,E,U,A)===!0){let z=T.__offset,W=Array.isArray(T.value)?T.value:[T.value],I=0;for(let $=0;$<W.length;$++){let J=W[$],O=x(J);typeof J=="number"||typeof J=="boolean"?(T.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,z+I,T.__data)):J.isMatrix3?(T.__data[0]=J.elements[0],T.__data[1]=J.elements[1],T.__data[2]=J.elements[2],T.__data[3]=0,T.__data[4]=J.elements[3],T.__data[5]=J.elements[4],T.__data[6]=J.elements[5],T.__data[7]=0,T.__data[8]=J.elements[6],T.__data[9]=J.elements[7],T.__data[10]=J.elements[8],T.__data[11]=0):(J.toArray(T.__data,I),I+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,M,A){let E=v.value,w=_+"_"+M;if(A[w]===void 0)return typeof E=="number"||typeof E=="boolean"?A[w]=E:A[w]=E.clone(),!0;{let C=A[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(v){let _=v.uniforms,M=0,A=16;for(let w=0,C=_.length;w<C;w++){let U=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,T=U.length;y<T;y++){let z=U[y],W=Array.isArray(z.value)?z.value:[z.value];for(let I=0,$=W.length;I<$;I++){let J=W[I],O=x(J),N=M%A;N!==0&&A-N<O.boundary&&(M+=A-N),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=O.storage}}}let E=M%A;return E>0&&(M+=A-E),v.__size=M,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var wr=class{constructor(e={}){let{canvas:t=qm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let u=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;let _=this,M=!1,A=0,E=0,w=null,C=-1,U=null,y=new Wt,T=new Wt,z=null,W=new tt(0),I=0,$=t.width,J=t.height,O=1,N=null,B=null,re=new Wt(0,0,$,J),te=new Wt(0,0,$,J),ge=!1,Ie=new Tr,q=!1,k=!1,ne=null,ve=new pt,me=new Le,pe=new X,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ae(){return w===null?O:1}let D=i;function ee(L,ie){for(let he=0;he<L.length;he++){let ue=L[he],ce=t.getContext(ue,ie);if(ce!==null)return ce}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r162"),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",De,!1),D===null){let ie=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ie.shift(),D=ee(ie,L),D===null)throw ee(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ae,le,de,Re,F,G,oe,S,b,H,K,Q,j,ye,Se,_e,we,We,be,nt,qe,Ge,He,Fe;function it(){ae=new r_(D),le=new Qx(D,ae,e),ae.init(le),Ge=new ky(D,ae,le),de=new Ny(D,ae,le),Re=new c_(D),F=new Sy,G=new Oy(D,ae,de,F,le,Ge,Re),oe=new t_(_),S=new s_(_),b=new p0(D,le),He=new Jx(D,ae,b,le),H=new o_(D,b,Re,He),K=new d_(D,H,b,Re),be=new u_(D,le,G),_e=new e_(F),Q=new My(_,oe,S,ae,le,He,_e),j=new Vy(_,F),ye=new Ty,Se=new Ly(ae,le),We=new Zx(_,oe,S,de,K,f,c),we=new Uy(_,K,le),Fe=new Gy(D,Re,le,de),nt=new Kx(D,ae,Re,le),qe=new a_(D,ae,Re,le),Re.programs=Q.programs,_.capabilities=le,_.extensions=ae,_.properties=F,_.renderLists=ye,_.shadowMap=we,_.state=de,_.info=Re}it();let Oe=new pl(_,D);this.xr=Oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize($,J,!1))},this.getSize=function(L){return L.set($,J)},this.setSize=function(L,ie,he=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=L,J=ie,t.width=Math.floor(L*O),t.height=Math.floor(ie*O),he===!0&&(t.style.width=L+"px",t.style.height=ie+"px"),this.setViewport(0,0,L,ie)},this.getDrawingBufferSize=function(L){return L.set($*O,J*O).floor()},this.setDrawingBufferSize=function(L,ie,he){$=L,J=ie,O=he,t.width=Math.floor(L*he),t.height=Math.floor(ie*he),this.setViewport(0,0,L,ie)},this.getCurrentViewport=function(L){return L.copy(y)},this.getViewport=function(L){return L.copy(re)},this.setViewport=function(L,ie,he,ue){L.isVector4?re.set(L.x,L.y,L.z,L.w):re.set(L,ie,he,ue),de.viewport(y.copy(re).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(te)},this.setScissor=function(L,ie,he,ue){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,ie,he,ue),de.scissor(T.copy(te).multiplyScalar(O).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(L){de.setScissorTest(ge=L)},this.setOpaqueSort=function(L){N=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(L=!0,ie=!0,he=!0){let ue=0;if(L){let ce=!1;if(w!==null){let Ve=w.texture.format;ce=Ve===of||Ve===rf||Ve===sf}if(ce){let Ve=w.texture.type,R=Ve===bi||Ve===_i||Ve===Bl||Ve===Yi||Ve===ef||Ve===tf,Y=We.getClearColor(),fe=We.getClearAlpha(),Pe=Y.r,ke=Y.g,Xe=Y.b;R?(u[0]=Pe,u[1]=ke,u[2]=Xe,u[3]=fe,D.clearBufferuiv(D.COLOR,0,u)):(g[0]=Pe,g[1]=ke,g[2]=Xe,g[3]=fe,D.clearBufferiv(D.COLOR,0,g))}else ue|=D.COLOR_BUFFER_BIT}ie&&(ue|=D.DEPTH_BUFFER_BIT),he&&(ue|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ye.dispose(),Se.dispose(),F.dispose(),oe.dispose(),S.dispose(),K.dispose(),He.dispose(),Fe.dispose(),Q.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Ue),Oe.removeEventListener("sessionend",Ze),ne&&(ne.dispose(),ne=null),Me.stop()};function et(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Re.autoReset,ie=we.enabled,he=we.autoUpdate,ue=we.needsUpdate,ce=we.type;it(),Re.autoReset=L,we.enabled=ie,we.autoUpdate=he,we.needsUpdate=ue,we.type=ce}function De(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function P(L){let ie=L.target;ie.removeEventListener("dispose",P),Z(ie)}function Z(L){se(L),F.remove(L)}function se(L){let ie=F.get(L).programs;ie!==void 0&&(ie.forEach(function(he){Q.releaseProgram(he)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,ie,he,ue,ce,Ve){ie===null&&(ie=Te);let R=ce.isMesh&&ce.matrixWorld.determinant()<0,Y=tc(L,ie,he,ue,ce);de.setMaterial(ue,R);let fe=he.index,Pe=1;if(ue.wireframe===!0){if(fe=H.getWireframeAttribute(he),fe===void 0)return;Pe=2}let ke=he.drawRange,Xe=he.attributes.position,gt=ke.start*Pe,Lt=(ke.start+ke.count)*Pe;Ve!==null&&(gt=Math.max(gt,Ve.start*Pe),Lt=Math.min(Lt,(Ve.start+Ve.count)*Pe)),fe!==null?(gt=Math.max(gt,0),Lt=Math.min(Lt,fe.count)):Xe!=null&&(gt=Math.max(gt,0),Lt=Math.min(Lt,Xe.count));let It=Lt-gt;if(It<0||It===1/0)return;He.setup(ce,ue,Y,he,fe);let Jt,Je=nt;if(fe!==null&&(Jt=b.get(fe),Je=qe,Je.setIndex(Jt)),ce.isMesh)ue.wireframe===!0?(de.setLineWidth(ue.wireframeLinewidth*Ae()),Je.setMode(D.LINES)):Je.setMode(D.TRIANGLES);else if(ce.isLine){let Ye=ue.linewidth;Ye===void 0&&(Ye=1),de.setLineWidth(Ye*Ae()),ce.isLineSegments?Je.setMode(D.LINES):ce.isLineLoop?Je.setMode(D.LINE_LOOP):Je.setMode(D.LINE_STRIP)}else ce.isPoints?Je.setMode(D.POINTS):ce.isSprite&&Je.setMode(D.TRIANGLES);if(ce.isBatchedMesh)Je.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else if(ce.isInstancedMesh)Je.renderInstances(gt,It,ce.count);else if(he.isInstancedBufferGeometry){let Ye=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Dn=Math.min(he.instanceCount,Ye);Je.renderInstances(gt,It,Dn)}else Je.render(gt,It)};function xe(L,ie,he){L.transparent===!0&&L.side===Sn&&L.forceSinglePass===!1?(L.side=qt,L.needsUpdate=!0,Ni(L,ie,he),L.side=Mi,L.needsUpdate=!0,Ni(L,ie,he),L.side=Sn):Ni(L,ie,he)}this.compile=function(L,ie,he=null){he===null&&(he=L),m=Se.get(he),m.init(),v.push(m),he.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ie.layers)&&(m.pushLight(ce),ce.castShadow&&m.pushShadow(ce))}),L!==he&&L.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ie.layers)&&(m.pushLight(ce),ce.castShadow&&m.pushShadow(ce))}),m.setupLights(_._useLegacyLights);let ue=new Set;return L.traverse(function(ce){let Ve=ce.material;if(Ve)if(Array.isArray(Ve))for(let R=0;R<Ve.length;R++){let Y=Ve[R];xe(Y,he,ce),ue.add(Y)}else xe(Ve,he,ce),ue.add(Ve)}),v.pop(),m=null,ue},this.compileAsync=function(L,ie,he=null){let ue=this.compile(L,ie,he);return new Promise(ce=>{function Ve(){if(ue.forEach(function(R){F.get(R).currentProgram.isReady()&&ue.delete(R)}),ue.size===0){ce(L);return}setTimeout(Ve,10)}ae.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let ze=null;function je(L){ze&&ze(L)}function Ue(){Me.stop()}function Ze(){Me.start()}let Me=new df;Me.setAnimationLoop(je),typeof self!="undefined"&&Me.setContext(self),this.setAnimationLoop=function(L){ze=L,Oe.setAnimationLoop(L),L===null?Me.stop():Me.start()},Oe.addEventListener("sessionstart",Ue),Oe.addEventListener("sessionend",Ze),this.render=function(L,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(ie),ie=Oe.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,ie,w),m=Se.get(L,v.length),m.init(),v.push(m),ve.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Ie.setFromProjectionMatrix(ve),k=this.localClippingEnabled,q=_e.init(this.clippingPlanes,k),x=ye.get(L,p.length),x.init(),p.push(x),ut(L,ie,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(N,B),this.info.render.frame++,q===!0&&_e.beginShadows();let he=m.state.shadowsArray;if(we.render(he,L,ie),q===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1)&&We.render(x,L),m.setupLights(_._useLegacyLights),ie.isArrayCamera){let ue=ie.cameras;for(let ce=0,Ve=ue.length;ce<Ve;ce++){let R=ue[ce];cn(x,L,R,R.viewport)}}else cn(x,L,ie);w!==null&&(G.updateMultisampleRenderTarget(w),G.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(_,L,ie),He.resetDefaultState(),C=-1,U=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ut(L,ie,he,ue){if(L.visible===!1)return;if(L.layers.test(ie.layers)){if(L.isGroup)he=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ie);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Ie.intersectsSprite(L)){ue&&pe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ve);let R=K.update(L),Y=L.material;Y.visible&&x.push(L,R,Y,he,pe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Ie.intersectsObject(L))){let R=K.update(L),Y=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),pe.copy(L.boundingSphere.center)):(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)),pe.applyMatrix4(L.matrixWorld).applyMatrix4(ve)),Array.isArray(Y)){let fe=R.groups;for(let Pe=0,ke=fe.length;Pe<ke;Pe++){let Xe=fe[Pe],gt=Y[Xe.materialIndex];gt&&gt.visible&&x.push(L,R,gt,he,pe.z,Xe)}}else Y.visible&&x.push(L,R,Y,he,pe.z,null)}}let Ve=L.children;for(let R=0,Y=Ve.length;R<Y;R++)ut(Ve[R],ie,he,ue)}function cn(L,ie,he,ue){let ce=L.opaque,Ve=L.transmissive,R=L.transparent;m.setupLightsView(he),q===!0&&_e.setGlobalState(_.clippingPlanes,he),Ve.length>0&&Wn(ce,Ve,ie,he),ue&&de.viewport(y.copy(ue)),ce.length>0&&dn(ce,ie,he),Ve.length>0&&dn(Ve,ie,he),R.length>0&&dn(R,ie,he),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Wn(L,ie,he,ue){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;let Ve=le.isWebGL2;ne===null&&(ne=new si(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")?Er:bi,minFilter:$i,samples:Ve?4:0})),_.getDrawingBufferSize(me),Ve?ne.setSize(me.x,me.y):ne.setSize(Qc(me.x),Qc(me.y));let R=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(W),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let Y=_.toneMapping;_.toneMapping=vi,dn(L,he,ue),G.updateMultisampleRenderTarget(ne),G.updateRenderTargetMipmap(ne);let fe=!1;for(let Pe=0,ke=ie.length;Pe<ke;Pe++){let Xe=ie[Pe],gt=Xe.object,Lt=Xe.geometry,It=Xe.material,Jt=Xe.group;if(It.side===Sn&&gt.layers.test(ue.layers)){let Je=It.side;It.side=qt,It.needsUpdate=!0,wn(gt,he,ue,Lt,It,Jt),It.side=Je,It.needsUpdate=!0,fe=!0}}fe===!0&&(G.updateMultisampleRenderTarget(ne),G.updateRenderTargetMipmap(ne)),_.setRenderTarget(R),_.setClearColor(W,I),_.toneMapping=Y}function dn(L,ie,he){let ue=ie.isScene===!0?ie.overrideMaterial:null;for(let ce=0,Ve=L.length;ce<Ve;ce++){let R=L[ce],Y=R.object,fe=R.geometry,Pe=ue===null?R.material:ue,ke=R.group;Y.layers.test(he.layers)&&wn(Y,ie,he,fe,Pe,ke)}}function wn(L,ie,he,ue,ce,Ve){L.onBeforeRender(_,ie,he,ue,ce,Ve),L.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ce.onBeforeRender(_,ie,he,ue,L,Ve),ce.transparent===!0&&ce.side===Sn&&ce.forceSinglePass===!1?(ce.side=qt,ce.needsUpdate=!0,_.renderBufferDirect(he,ie,ue,ce,L,Ve),ce.side=Mi,ce.needsUpdate=!0,_.renderBufferDirect(he,ie,ue,ce,L,Ve),ce.side=Sn):_.renderBufferDirect(he,ie,ue,ce,L,Ve),L.onAfterRender(_,ie,he,ue,ce,Ve)}function Ni(L,ie,he){ie.isScene!==!0&&(ie=Te);let ue=F.get(L),ce=m.state.lights,Ve=m.state.shadowsArray,R=ce.state.version,Y=Q.getParameters(L,ce.state,Ve,ie,he),fe=Q.getProgramCacheKey(Y),Pe=ue.programs;ue.environment=L.isMeshStandardMaterial?ie.environment:null,ue.fog=ie.fog,ue.envMap=(L.isMeshStandardMaterial?S:oe).get(L.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&L.envMap===null?ie.environmentRotation:L.envMapRotation,Pe===void 0&&(L.addEventListener("dispose",P),Pe=new Map,ue.programs=Pe);let ke=Pe.get(fe);if(ke!==void 0){if(ue.currentProgram===ke&&ue.lightsStateVersion===R)return Kr(L,Y),ke}else Y.uniforms=Q.getUniforms(L),L.onBuild(he,Y,_),L.onBeforeCompile(Y,_),ke=Q.acquireProgram(Y,fe),Pe.set(fe,ke),ue.uniforms=Y.uniforms;let Xe=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xe.clippingPlanes=_e.uniform),Kr(L,Y),ue.needsLights=ic(L),ue.lightsStateVersion=R,ue.needsLights&&(Xe.ambientLightColor.value=ce.state.ambient,Xe.lightProbe.value=ce.state.probe,Xe.directionalLights.value=ce.state.directional,Xe.directionalLightShadows.value=ce.state.directionalShadow,Xe.spotLights.value=ce.state.spot,Xe.spotLightShadows.value=ce.state.spotShadow,Xe.rectAreaLights.value=ce.state.rectArea,Xe.ltc_1.value=ce.state.rectAreaLTC1,Xe.ltc_2.value=ce.state.rectAreaLTC2,Xe.pointLights.value=ce.state.point,Xe.pointLightShadows.value=ce.state.pointShadow,Xe.hemisphereLights.value=ce.state.hemi,Xe.directionalShadowMap.value=ce.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Xe.spotShadowMap.value=ce.state.spotShadowMap,Xe.spotLightMatrix.value=ce.state.spotLightMatrix,Xe.spotLightMap.value=ce.state.spotLightMap,Xe.pointShadowMap.value=ce.state.pointShadowMap,Xe.pointShadowMatrix.value=ce.state.pointShadowMatrix),ue.currentProgram=ke,ue.uniformsList=null,ke}function ps(L){if(L.uniformsList===null){let ie=L.currentProgram.getUniforms();L.uniformsList=Fs.seqWithValue(ie.seq,L.uniforms)}return L.uniformsList}function Kr(L,ie){let he=F.get(L);he.outputColorSpace=ie.outputColorSpace,he.batching=ie.batching,he.instancing=ie.instancing,he.instancingColor=ie.instancingColor,he.instancingMorph=ie.instancingMorph,he.skinning=ie.skinning,he.morphTargets=ie.morphTargets,he.morphNormals=ie.morphNormals,he.morphColors=ie.morphColors,he.morphTargetsCount=ie.morphTargetsCount,he.numClippingPlanes=ie.numClippingPlanes,he.numIntersection=ie.numClipIntersection,he.vertexAlphas=ie.vertexAlphas,he.vertexTangents=ie.vertexTangents,he.toneMapping=ie.toneMapping}function tc(L,ie,he,ue,ce){ie.isScene!==!0&&(ie=Te),G.resetTextureUnits();let Ve=ie.fog,R=ue.isMeshStandardMaterial?ie.environment:null,Y=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ti,fe=(ue.isMeshStandardMaterial?S:oe).get(ue.envMap||R),Pe=ue.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ke=!!he.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Xe=!!he.morphAttributes.position,gt=!!he.morphAttributes.normal,Lt=!!he.morphAttributes.color,It=vi;ue.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(It=_.toneMapping);let Jt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Je=Jt!==void 0?Jt.length:0,Ye=F.get(ue),Dn=m.state.lights;if(q===!0&&(k===!0||L!==U)){let An=L===U&&ue.id===C;_e.setState(ue,L,An)}let xt=!1;ue.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Dn.state.version||Ye.outputColorSpace!==Y||ce.isBatchedMesh&&Ye.batching===!1||!ce.isBatchedMesh&&Ye.batching===!0||ce.isInstancedMesh&&Ye.instancing===!1||!ce.isInstancedMesh&&Ye.instancing===!0||ce.isSkinnedMesh&&Ye.skinning===!1||!ce.isSkinnedMesh&&Ye.skinning===!0||ce.isInstancedMesh&&Ye.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ye.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ye.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ye.instancingMorph===!1&&ce.morphTexture!==null||Ye.envMap!==fe||ue.fog===!0&&Ye.fog!==Ve||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==_e.numPlanes||Ye.numIntersection!==_e.numIntersection)||Ye.vertexAlphas!==Pe||Ye.vertexTangents!==ke||Ye.morphTargets!==Xe||Ye.morphNormals!==gt||Ye.morphColors!==Lt||Ye.toneMapping!==It||le.isWebGL2===!0&&Ye.morphTargetsCount!==Je)&&(xt=!0):(xt=!0,Ye.__version=ue.version);let Oi=Ye.currentProgram;xt===!0&&(Oi=Ni(ue,ie,ce));let fu=!1,hr=!1,sc=!1,Kt=Oi.getUniforms(),ki=Ye.uniforms;if(de.useProgram(Oi.program)&&(fu=!0,hr=!0,sc=!0),ue.id!==C&&(C=ue.id,hr=!0),fu||U!==L){Kt.setValue(D,"projectionMatrix",L.projectionMatrix),Kt.setValue(D,"viewMatrix",L.matrixWorldInverse);let An=Kt.map.cameraPosition;An!==void 0&&An.setValue(D,pe.setFromMatrixPosition(L.matrixWorld)),le.logarithmicDepthBuffer&&Kt.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Kt.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),U!==L&&(U=L,hr=!0,sc=!0)}if(ce.isSkinnedMesh){Kt.setOptional(D,ce,"bindMatrix"),Kt.setOptional(D,ce,"bindMatrixInverse");let An=ce.skeleton;An&&(le.floatVertexTextures?(An.boneTexture===null&&An.computeBoneTexture(),Kt.setValue(D,"boneTexture",An.boneTexture,G)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ce.isBatchedMesh&&(Kt.setOptional(D,ce,"batchingTexture"),Kt.setValue(D,"batchingTexture",ce._matricesTexture,G));let rc=he.morphAttributes;if((rc.position!==void 0||rc.normal!==void 0||rc.color!==void 0&&le.isWebGL2===!0)&&be.update(ce,he,Oi),(hr||Ye.receiveShadow!==ce.receiveShadow)&&(Ye.receiveShadow=ce.receiveShadow,Kt.setValue(D,"receiveShadow",ce.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(ki.envMap.value=fe,ki.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),hr&&(Kt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&nc(ki,sc),Ve&&ue.fog===!0&&j.refreshFogUniforms(ki,Ve),j.refreshMaterialUniforms(ki,ue,O,J,ne),Fs.upload(D,ps(Ye),ki,G)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Fs.upload(D,ps(Ye),ki,G),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Kt.setValue(D,"center",ce.center),Kt.setValue(D,"modelViewMatrix",ce.modelViewMatrix),Kt.setValue(D,"normalMatrix",ce.normalMatrix),Kt.setValue(D,"modelMatrix",ce.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let An=ue.uniformsGroups;for(let oc=0,kp=An.length;oc<kp;oc++)if(le.isWebGL2){let pu=An[oc];Fe.update(pu,Oi),Fe.bind(pu,Oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Oi}function nc(L,ie){L.ambientLightColor.needsUpdate=ie,L.lightProbe.needsUpdate=ie,L.directionalLights.needsUpdate=ie,L.directionalLightShadows.needsUpdate=ie,L.pointLights.needsUpdate=ie,L.pointLightShadows.needsUpdate=ie,L.spotLights.needsUpdate=ie,L.spotLightShadows.needsUpdate=ie,L.rectAreaLights.needsUpdate=ie,L.hemisphereLights.needsUpdate=ie}function ic(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,ie,he){F.get(L.texture).__webglTexture=ie,F.get(L.depthTexture).__webglTexture=he;let ue=F.get(L);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=he===void 0,ue.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,ie){let he=F.get(L);he.__webglFramebuffer=ie,he.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(L,ie=0,he=0){w=L,A=ie,E=he;let ue=!0,ce=null,Ve=!1,R=!1;if(L){let fe=F.get(L);fe.__useDefaultFramebuffer!==void 0?(de.bindFramebuffer(D.FRAMEBUFFER,null),ue=!1):fe.__webglFramebuffer===void 0?G.setupRenderTarget(L):fe.__hasExternalTextures&&G.rebindTextures(L,F.get(L.texture).__webglTexture,F.get(L.depthTexture).__webglTexture);let Pe=L.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(R=!0);let ke=F.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ke[ie])?ce=ke[ie][he]:ce=ke[ie],Ve=!0):le.isWebGL2&&L.samples>0&&G.useMultisampledRTT(L)===!1?ce=F.get(L).__webglMultisampledFramebuffer:Array.isArray(ke)?ce=ke[he]:ce=ke,y.copy(L.viewport),T.copy(L.scissor),z=L.scissorTest}else y.copy(re).multiplyScalar(O).floor(),T.copy(te).multiplyScalar(O).floor(),z=ge;if(de.bindFramebuffer(D.FRAMEBUFFER,ce)&&le.drawBuffers&&ue&&de.drawBuffers(L,ce),de.viewport(y),de.scissor(T),de.setScissorTest(z),Ve){let fe=F.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe.__webglTexture,he)}else if(R){let fe=F.get(L.texture),Pe=ie||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.__webglTexture,he||0,Pe)}C=-1},this.readRenderTargetPixels=function(L,ie,he,ue,ce,Ve,R){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Y=F.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&R!==void 0&&(Y=Y[R]),Y){de.bindFramebuffer(D.FRAMEBUFFER,Y);try{let fe=L.texture,Pe=fe.format,ke=fe.type;if(Pe!==Fn&&Ge.convert(Pe)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xe=ke===Er&&(ae.has("EXT_color_buffer_half_float")||le.isWebGL2&&ae.has("EXT_color_buffer_float"));if(ke!==bi&&Ge.convert(ke)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===qn&&(le.isWebGL2||ae.has("OES_texture_float")||ae.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=L.width-ue&&he>=0&&he<=L.height-ce&&D.readPixels(ie,he,ue,ce,Ge.convert(Pe),Ge.convert(ke),Ve)}finally{let fe=w!==null?F.get(w).__webglFramebuffer:null;de.bindFramebuffer(D.FRAMEBUFFER,fe)}}},this.copyFramebufferToTexture=function(L,ie,he=0){let ue=Math.pow(2,-he),ce=Math.floor(ie.image.width*ue),Ve=Math.floor(ie.image.height*ue);G.setTexture2D(ie,0),D.copyTexSubImage2D(D.TEXTURE_2D,he,0,0,L.x,L.y,ce,Ve),de.unbindTexture()},this.copyTextureToTexture=function(L,ie,he,ue=0){let ce=ie.image.width,Ve=ie.image.height,R=Ge.convert(he.format),Y=Ge.convert(he.type);G.setTexture2D(he,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,he.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,he.unpackAlignment),ie.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,L.x,L.y,ce,Ve,R,Y,ie.image.data):ie.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,L.x,L.y,ie.mipmaps[0].width,ie.mipmaps[0].height,R,ie.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,ue,L.x,L.y,R,Y,ie.image),ue===0&&he.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),de.unbindTexture()},this.copyTextureToTexture3D=function(L,ie,he,ue,ce=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ve=Math.round(L.max.x-L.min.x),R=Math.round(L.max.y-L.min.y),Y=L.max.z-L.min.z+1,fe=Ge.convert(ue.format),Pe=Ge.convert(ue.type),ke;if(ue.isData3DTexture)G.setTexture3D(ue,0),ke=D.TEXTURE_3D;else if(ue.isDataArrayTexture||ue.isCompressedArrayTexture)G.setTexture2DArray(ue,0),ke=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,ue.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,ue.unpackAlignment);let Xe=D.getParameter(D.UNPACK_ROW_LENGTH),gt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Lt=D.getParameter(D.UNPACK_SKIP_PIXELS),It=D.getParameter(D.UNPACK_SKIP_ROWS),Jt=D.getParameter(D.UNPACK_SKIP_IMAGES),Je=he.isCompressedTexture?he.mipmaps[ce]:he.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Je.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Je.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,L.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,L.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,L.min.z),he.isDataTexture||he.isData3DTexture?D.texSubImage3D(ke,ce,ie.x,ie.y,ie.z,Ve,R,Y,fe,Pe,Je.data):ue.isCompressedArrayTexture?D.compressedTexSubImage3D(ke,ce,ie.x,ie.y,ie.z,Ve,R,Y,fe,Je.data):D.texSubImage3D(ke,ce,ie.x,ie.y,ie.z,Ve,R,Y,fe,Pe,Je),D.pixelStorei(D.UNPACK_ROW_LENGTH,Xe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,It),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Jt),ce===0&&ue.generateMipmaps&&D.generateMipmap(ke),de.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?G.setTextureCube(L,0):L.isData3DTexture?G.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?G.setTexture2DArray(L,0):G.setTexture2D(L,0),de.unbindTexture()},this.resetState=function(){A=0,E=0,w=null,de.reset(),He.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Vl?"display-p3":"srgb",t.unpackColorSpace=_t.workingColorSpace===ma?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ml=class extends wr{};ml.prototype.isWebGL1Renderer=!0;var Jo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ko=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var gl=class extends mn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Yt,h=Yt,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new pt,Vd=new pt,Eo=[],Gd=new ri,Wy=new pt,_r=new lt,yr=new Ei,Ws=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),Gd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),yr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(i),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Vd.multiplyMatrices(i,Ls),_r.matrixWorld=Vd,_r.raycast(e,Eo);for(let o=0,a=Eo.length;o<a;o++){let c=Eo[o];c.instanceId=r,c.object=this,t.push(c)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gl(new Float32Array(s*this.count),s,this.count,nf,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ar=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new pt,xl=new Vo,To=new Ei,wo=new X,Xs=class extends $t{constructor(e=new At,t=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Wd.copy(s).invert(),xl.copy(e.ray).applyMatrix4(Wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=f,x=u;g<x;g++){let m=l.getX(g);wo.fromBufferAttribute(d,m),Xd(wo,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,x=u;g<x;g++)wo.fromBufferAttribute(d,g),Xd(wo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xd(n,e,t,i,s,r,o){let a=xl.distanceSqToPoint(n);if(a<t){let c=new X;xl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var ai=class extends mn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Le:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new X,s=[],r=[],o=[],a=new X,c=new pt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(tn(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends Ln{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_l=class extends Cr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ao=new X,Hc=new Wl,Vc=new Wl,Gc=new Wl,yl=class extends Ln{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new X){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ao.subVectors(s[0],s[1]).add(s[0]),l=Ao);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,x,m),Vc.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,x,m),Gc.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Vc.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Gc.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return i.set(Hc.calc(c),Vc.calc(c),Gc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Xy(n,e){let t=1-n;return t*t*e}function qy(n,e){return 2*(1-n)*n*e}function $y(n,e){return n*n*e}function br(n,e,t,i){return Xy(n,e)+qy(n,t)+$y(n,i)}function Yy(n,e){let t=1-n;return t*t*t*e}function jy(n,e){let t=1-n;return 3*t*t*n*e}function Zy(n,e){return 3*(1-n)*n*n*e}function Jy(n,e){return n*n*n*e}function Mr(n,e,t,i,s){return Yy(n,e)+jy(n,t)+Zy(n,i)+Jy(n,s)}var ea=class extends Ln{constructor(e=new Le,t=new Le,i=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mr(e,s.x,r.x,o.x,a.x),Mr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Ln{constructor(e=new X,t=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mr(e,s.x,r.x,o.x,a.x),Mr(e,s.y,r.y,o.y,a.y),Mr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Ln{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Ln{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Ln{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(br(e,s.x,r.x,o.x),br(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Ln{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(br(e,s.x,r.x,o.x),br(e,s.y,r.y,o.y),br(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(qd(a,c.x,l.x,h.x,d.x),qd(a,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:yl,CubicBezierCurve:ea,CubicBezierCurve3:vl,EllipseCurve:Cr,LineCurve:ta,LineCurve3:bl,QuadraticBezierCurve:na,QuadraticBezierCurve3:Ml,SplineCurve:ia}),El=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Sl[s.type]().fromJSON(s))}return this}},sa=class extends El{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ta(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new na(this.currentPoint.clone(),new Le(e,t),new Le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ea(this.currentPoint.clone(),new Le(e,t),new Le(i,s),new Le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ia(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Cr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ra=class n extends At{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new X,h=new Le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=i+d/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qs=class n extends At{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(u,2));function v(){let M=new X,A=new X,E=0,w=(t-e)/i;for(let C=0;C<=r;C++){let U=[],y=C/r,T=y*(t-e)+e;for(let z=0;z<=s;z++){let W=z/s,I=W*c+a,$=Math.sin(I),J=Math.cos(I);A.x=T*$,A.y=-y*i+m,A.z=T*J,d.push(A.x,A.y,A.z),M.set($,w,J).normalize(),f.push(M.x,M.y,M.z),u.push(W,1-y),U.push(g++)}x.push(U)}for(let C=0;C<s;C++)for(let U=0;U<r;U++){let y=x[U][C],T=x[U+1][C],z=x[U+1][C+1],W=x[U][C+1];h.push(y,T,W),h.push(T,z,W),E+=6}l.addGroup(p,E,0),p+=E}function _(M){let A=g,E=new Le,w=new X,C=0,U=M===!0?e:t,y=M===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*y,0),f.push(0,y,0),u.push(.5,.5),g++;let T=g;for(let z=0;z<=s;z++){let I=z/s*c+a,$=Math.cos(I),J=Math.sin(I);w.x=U*J,w.y=m*y,w.z=U*$,d.push(w.x,w.y,w.z),f.push(0,y,0),E.x=$*.5+.5,E.y=J*.5*y+.5,u.push(E.x,E.y),g++}for(let z=0;z<s;z++){let W=A+z,I=T+z;M===!0?h.push(I,I+1,W):h.push(I+1,I,W),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tl=class n extends At{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new X,M=new X,A=new X;for(let E=0;E<t.length;E+=3)u(t[E+0],_),u(t[E+1],M),u(t[E+2],A),c(_,M,A,v)}function c(v,_,M,A){let E=A+1,w=[];for(let C=0;C<=E;C++){w[C]=[];let U=v.clone().lerp(M,C/E),y=_.clone().lerp(M,C/E),T=E-C;for(let z=0;z<=T;z++)z===0&&C===E?w[C][z]=U:w[C][z]=U.clone().lerp(y,z/T)}for(let C=0;C<E;C++)for(let U=0;U<2*(E-C)-1;U++){let y=Math.floor(U/2);U%2===0?(f(w[C][y+1]),f(w[C+1][y]),f(w[C][y])):(f(w[C][y+1]),f(w[C+1][y+1]),f(w[C+1][y]))}}function l(v){let _=new X;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new X;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;o.push(M,1-A)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let _=o[v+0],M=o[v+2],A=o[v+4],E=Math.max(_,M,A),w=Math.min(_,M,A);E>.9&&w<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,_){let M=v*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function g(){let v=new X,_=new X,M=new X,A=new X,E=new Le,w=new Le,C=new Le;for(let U=0,y=0;U<r.length;U+=9,y+=6){v.set(r[U+0],r[U+1],r[U+2]),_.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),E.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),A.copy(v).add(_).add(M).divideScalar(3);let T=m(A);x(E,y+0,v,T),x(w,y+2,_,T),x(C,y+4,M,T)}}function x(v,_,M,A){A<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ji=class extends sa{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new sa().fromJSON(s))}return this}},Ky={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_f(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,f,u;if(i&&(r=iv(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let g=t;g<s;g+=t)d=n[g],f=n[g+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Rr(r,o,t,a,c,u,0),o}};function _f(n,e,t,i,s){let r,o;if(s===pv(n,e,t,i)>0)for(r=e;r<t;r+=i)o=$d(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=$d(r,n[r],n[r+1],o);return o&&xa(o,o.next)&&(Lr(o),o=o.next),o}function Ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(xa(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Rr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&cv(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ev(n,i,s,r):Qy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Lr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=tv(Ki(n),e,t),Rr(n,e,t,i,s,r,2)):o===2&&nv(n,e,t,i,s,r):Rr(Ki(n),e,t,i,s,r,1);break}}}function Qy(n){let e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Ns(s,a,r,c,o,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ev(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ct(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,f=o.y,u=a<c?a<l?a:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,x=a>c?a>l?a:l:c>l?c:l,m=h>d?h>f?h:f:d>f?d:f,p=wl(u,g,e,t,i),v=wl(x,m,e,t,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ns(a,h,c,d,l,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ns(a,h,c,d,l,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ns(a,h,c,d,l,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ns(a,h,c,d,l,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function tv(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!xa(s,r)&&yf(s,i,i.next,r)&&Pr(s,r)&&Pr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Lr(i),Lr(i.next),i=n=r),i=i.next}while(i!==n);return Ki(i)}function nv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uv(o,a)){let c=vf(o,a);o=Ki(o,o.next),c=Ki(c,c.next),Rr(o,e,t,i,s,r,0),Rr(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function iv(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=_f(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(hv(l));for(s.sort(sv),r=0;r<s.length;r++)t=rv(s[r],t);return t}function sv(n,e){return n.x-e.x}function rv(n,e){let t=ov(n,e);if(!t)return e;let i=vf(t,n);return Ki(i,i.next),Ki(t,t.next)}function ov(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ns(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Pr(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&av(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function av(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function cv(n,e,t,i){let s=n;do s.z===0&&(s.z=wl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function wl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ns(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function uv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!dv(n,e)&&(Pr(n,e)&&Pr(e,n)&&fv(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||xa(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xa(n,e){return n.x===e.x&&n.y===e.y}function yf(n,e,t,i){let s=Ro(Ct(n,e,t)),r=Ro(Ct(n,e,i)),o=Ro(Ct(t,i,n)),a=Ro(Ct(t,i,e));return!!(s!==r&&o!==a||s===0&&Co(n,t,e)||r===0&&Co(n,i,e)||o===0&&Co(t,n,i)||a===0&&Co(t,e,i))}function Co(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ro(n){return n>0?1:n<0?-1:0}function dv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&yf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Pr(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function fv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vf(n,e){let t=new Al(n.i,n.x,n.y),i=new Al(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $d(n,e,t,i){let s=new Al(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Al(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Sr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Yd(e),jd(i,e);let o=e.length;t.forEach(Yd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,jd(i,t[c]);let a=Ky.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Yd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function jd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $s=class n extends At{constructor(e=new Ji([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mv,_,M=!1,A,E,w,C;p&&(_=p.getSpacedPoints(h),M=!0,f=!1,A=p.computeFrenetFrames(h,!1),E=new X,w=new X,C=new X),f||(m=0,u=0,g=0,x=0);let U=a.extractPoints(l),y=U.shape,T=U.holes;if(!Sr.isClockWise(y)){y=y.reverse();for(let D=0,ee=T.length;D<ee;D++){let ae=T[D];Sr.isClockWise(ae)&&(T[D]=ae.reverse())}}let W=Sr.triangulateShape(y,T),I=y;for(let D=0,ee=T.length;D<ee;D++){let ae=T[D];y=y.concat(ae)}function $(D,ee,ae){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(ee,ae)}let J=y.length,O=W.length;function N(D,ee,ae){let le,de,Re,F=D.x-ee.x,G=D.y-ee.y,oe=ae.x-D.x,S=ae.y-D.y,b=F*F+G*G,H=F*S-G*oe;if(Math.abs(H)>Number.EPSILON){let K=Math.sqrt(b),Q=Math.sqrt(oe*oe+S*S),j=ee.x-G/K,ye=ee.y+F/K,Se=ae.x-S/Q,_e=ae.y+oe/Q,we=((Se-j)*S-(_e-ye)*oe)/(F*S-G*oe);le=j+F*we-D.x,de=ye+G*we-D.y;let We=le*le+de*de;if(We<=2)return new Le(le,de);Re=Math.sqrt(We/2)}else{let K=!1;F>Number.EPSILON?oe>Number.EPSILON&&(K=!0):F<-Number.EPSILON?oe<-Number.EPSILON&&(K=!0):Math.sign(G)===Math.sign(S)&&(K=!0),K?(le=-G,de=F,Re=Math.sqrt(b)):(le=F,de=G,Re=Math.sqrt(b/2))}return new Le(le/Re,de/Re)}let B=[];for(let D=0,ee=I.length,ae=ee-1,le=D+1;D<ee;D++,ae++,le++)ae===ee&&(ae=0),le===ee&&(le=0),B[D]=N(I[D],I[ae],I[le]);let re=[],te,ge=B.concat();for(let D=0,ee=T.length;D<ee;D++){let ae=T[D];te=[];for(let le=0,de=ae.length,Re=de-1,F=le+1;le<de;le++,Re++,F++)Re===de&&(Re=0),F===de&&(F=0),te[le]=N(ae[le],ae[Re],ae[F]);re.push(te),ge=ge.concat(te)}for(let D=0;D<m;D++){let ee=D/m,ae=u*Math.cos(ee*Math.PI/2),le=g*Math.sin(ee*Math.PI/2)+x;for(let de=0,Re=I.length;de<Re;de++){let F=$(I[de],B[de],le);ve(F.x,F.y,-ae)}for(let de=0,Re=T.length;de<Re;de++){let F=T[de];te=re[de];for(let G=0,oe=F.length;G<oe;G++){let S=$(F[G],te[G],le);ve(S.x,S.y,-ae)}}}let Ie=g+x;for(let D=0;D<J;D++){let ee=f?$(y[D],ge[D],Ie):y[D];M?(w.copy(A.normals[0]).multiplyScalar(ee.x),E.copy(A.binormals[0]).multiplyScalar(ee.y),C.copy(_[0]).add(w).add(E),ve(C.x,C.y,C.z)):ve(ee.x,ee.y,0)}for(let D=1;D<=h;D++)for(let ee=0;ee<J;ee++){let ae=f?$(y[ee],ge[ee],Ie):y[ee];M?(w.copy(A.normals[D]).multiplyScalar(ae.x),E.copy(A.binormals[D]).multiplyScalar(ae.y),C.copy(_[D]).add(w).add(E),ve(C.x,C.y,C.z)):ve(ae.x,ae.y,d/h*D)}for(let D=m-1;D>=0;D--){let ee=D/m,ae=u*Math.cos(ee*Math.PI/2),le=g*Math.sin(ee*Math.PI/2)+x;for(let de=0,Re=I.length;de<Re;de++){let F=$(I[de],B[de],le);ve(F.x,F.y,d+ae)}for(let de=0,Re=T.length;de<Re;de++){let F=T[de];te=re[de];for(let G=0,oe=F.length;G<oe;G++){let S=$(F[G],te[G],le);M?ve(S.x,S.y+_[h-1].y,_[h-1].x+ae):ve(S.x,S.y,d+ae)}}}q(),k();function q(){let D=s.length/3;if(f){let ee=0,ae=J*ee;for(let le=0;le<O;le++){let de=W[le];me(de[2]+ae,de[1]+ae,de[0]+ae)}ee=h+m*2,ae=J*ee;for(let le=0;le<O;le++){let de=W[le];me(de[0]+ae,de[1]+ae,de[2]+ae)}}else{for(let ee=0;ee<O;ee++){let ae=W[ee];me(ae[2],ae[1],ae[0])}for(let ee=0;ee<O;ee++){let ae=W[ee];me(ae[0]+J*h,ae[1]+J*h,ae[2]+J*h)}}i.addGroup(D,s.length/3-D,0)}function k(){let D=s.length/3,ee=0;ne(I,ee),ee+=I.length;for(let ae=0,le=T.length;ae<le;ae++){let de=T[ae];ne(de,ee),ee+=de.length}i.addGroup(D,s.length/3-D,1)}function ne(D,ee){let ae=D.length;for(;--ae>=0;){let le=ae,de=ae-1;de<0&&(de=D.length-1);for(let Re=0,F=h+m*2;Re<F;Re++){let G=J*Re,oe=J*(Re+1),S=ee+le+G,b=ee+de+G,H=ee+de+oe,K=ee+le+oe;pe(S,b,H,K)}}}function ve(D,ee,ae){c.push(D),c.push(ee),c.push(ae)}function me(D,ee,ae){Te(D),Te(ee),Te(ae);let le=s.length/3,de=v.generateTopUV(i,s,le-3,le-2,le-1);Ae(de[0]),Ae(de[1]),Ae(de[2])}function pe(D,ee,ae,le){Te(D),Te(ee),Te(le),Te(ee),Te(ae),Te(le);let de=s.length/3,Re=v.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);Ae(Re[0]),Ae(Re[1]),Ae(Re[3]),Ae(Re[1]),Ae(Re[2]),Ae(Re[3])}function Te(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Ae(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return gv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sl[s.type]().fromJSON(s)),new n(i,e.options)}},mv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Le(r,o),new Le(a,c),new Le(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],f=e[s*3],u=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Le(o,1-c),new Le(l,1-d),new Le(f,1-g),new Le(x,1-p)]:[new Le(a,1-c),new Le(h,1-d),new Le(u,1-g),new Le(m,1-p)]}};function gv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oa=class n extends Tl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var aa=class n extends At{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=e,f=(t-e)/s,u=new X,g=new Le;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,_=v,M=v+i+1,A=v+i+2,E=v+1;a.push(_,M,E),a.push(M,A,E)}}this.setIndex(a),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ca=class n extends At{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new X,f=new X,u=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],_=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let E=A/t;d.x=-e*Math.cos(s+E*r)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(E+M,1-_),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let _=h[p][v+1],M=h[p][v],A=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&u.push(_,M,E),(p!==i-1||c<Math.PI)&&u.push(M,A,E)}this.setIndex(u),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ci=class extends oi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new tt(16777215),this.specular=new tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nn=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Po(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:r=e,a=2*t-i;break;case Ku:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ju:o=e,c=2*i-t;break;case Ku:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-u)*m+(1.5+u)*x+.5*g,M=u*m-u*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+v*o[l+A]+_*o[c+A]+M*o[d+A];return r}},Rl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},Pl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Do;var Qi=class extends zn{};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Io;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends zn{};Ll.prototype.ValueTypeName="color";var Il=class extends zn{};Il.prototype.ValueTypeName="number";var Dl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)$n.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ir=class extends zn{InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.DefaultInterpolation=Do;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends zn{};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Io;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends zn{};Ul.prototype.ValueTypeName="vector";var Nl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},_v=new Nl,Ol=class{constructor(e){this.manager=e!==void 0?e:_v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ha=class extends la{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wc=new pt,Zd=new X,Jd=new X,kl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Fl=class extends kl{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xl="\\[\\]\\.:\\/",yv=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",vv="[^"+Xl.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",ql),Mv=/(WCOD+)?/.source.replace("WCOD",vv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),Tv=new RegExp("^"+bv+Mv+Sv+Ev+"$"),wv=["material","materials","bones","map"],zl=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=zl;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ib=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var mt=n=>-210+n*60,Js=["RRCCCRR","RPCDCPR","CCDDDCC","CDDZDDC","CCDDDCC","RPCWCPR","RRCCCRR"],Mt=[{id:"hatch",name:"Zippy Hatch",blurb:"The trusty first ride. Nimble enough, forgiving enough.",level:1,price:0,speed:18,accel:10.5,turn:2.35,grip:9,armor:1,cargo:1,length:4,width:2.1,boost:1,engine:1},{id:"scooter",name:"Dash Scooter",blurb:"Tiny, twitchy and quick off the line. Handle crashes with care.",level:2,price:400,speed:20.2,accel:15.8,turn:3,grip:10,armor:.65,cargo:1,length:2.4,width:1,boost:1,engine:1.7},{id:"pickup",name:"Haul Pickup",blurb:"Carry two orders at once and shrug off fender benders.",level:3,price:1200,speed:20.9,accel:12,turn:2.3,grip:8.5,armor:1.45,cargo:2,length:4.8,width:2.25,boost:1.1,engine:.85},{id:"truck",name:"Big Mover",blurb:"Three orders in the back. Heavy, steady, nearly unbreakable.",level:4,price:2800,speed:20.2,accel:10.1,turn:2.1,grip:9.5,armor:2.1,cargo:3,length:5.8,width:2.4,boost:1.2,engine:.7},{id:"gt",name:"Velocity GT",blurb:"A courier with a racing licence. Very fast, very drifty.",level:5,price:5e3,speed:26.6,accel:16.5,turn:2.6,grip:7.5,armor:1,cargo:2,length:4.4,width:2.2,boost:1.25,engine:1.25},{id:"comet",name:"Comet EV",blurb:"Next-generation electric hauler. The best of everything.",level:7,price:9e3,speed:28.8,accel:19.5,turn:2.75,grip:10,armor:1.5,cargo:3,length:4.6,width:2.25,boost:1.4,engine:2.1}],ts=[16734798,16757278,3129201,2074848,8019199,16740277,15922424,2830402],wi=[{id:"engine",name:"Engine",desc:"Higher top speed and sharper acceleration",max:5,base:180},{id:"handling",name:"Handling",desc:"Tighter turning and more tyre grip",max:5,base:150},{id:"armor",name:"Suspension",desc:"Packages take less damage in crashes",max:5,base:130},{id:"boost",name:"Nitro",desc:"Longer boost that recharges faster",max:5,base:160},{id:"cargo",name:"Cargo Rack",desc:"Carry one more order per level",max:2,base:700}];function Ur(n,e,t){let i=1+Mt.indexOf(n)*.3;return Math.round(e.base*(t+1)*i/10)*10}function Ai(n,e){return{speed:n.speed*(1+.055*e.engine),accel:n.accel*(1+.09*e.engine),turn:n.turn*(1+.05*e.handling),grip:n.grip*(1+.08*e.handling),armor:n.armor*(1+.2*e.armor),boostTime:2.2*n.boost*(1+.16*e.boost),boostRegen:.035*(1+.22*e.boost),cargo:n.cargo+e.cargo}}var _a=n=>200*(n-1)*n;function li(n){let e=1;for(;n>=_a(e+1);)e++;return e}var Tn={standard:{label:"Standard",color:16757278,css:"#ffb21e",pay:1,damage:1},express:{label:"Express",color:16732067,css:"#ff4fa3",pay:1.55,damage:1},fragile:{label:"Fragile",color:3528447,css:"#35d6ff",pay:1.45,damage:2.2},gold:{label:"Golden",color:16773222,css:"#ffe14d",pay:2.5,damage:1}},$l=30,bf=50,Ci=25,Mf=1500,Sf=90,ya=45,va=6,ba=n=>Math.min(2.5,1+.2*Math.max(0,n-1));var ns=null,Ef=!1,Av="";async function Cv(n,e){let t=Uint8Array.from(atob(e),h=>h.charCodeAt(0)),i=crypto.getRandomValues(new Uint8Array(12)),s={name:"AES-GCM",iv:i},r=await crypto.subtle.importKey("raw",t,s,!1,["encrypt"]),o=new TextEncoder().encode(n.toString()),a=new Uint8Array(await crypto.subtle.encrypt(s,r,o)),c=new Uint8Array(i.length+a.length);c.set(i),c.set(a,i.length);let l="";for(let h of c)l+=String.fromCharCode(h);return btoa(l)}var Yn=(n,e)=>{var t;if(!ns)return e;try{return n(ns)}catch(i){return console.info("CrazyGames SDK call skipped:",(t=i==null?void 0:i.message)!=null?t:i),e}},jt={async init(){var e,t;let n=(e=window.CrazyGames)==null?void 0:e.SDK;if(n)try{await Promise.race([n.init(),new Promise((i,s)=>setTimeout(()=>s(new Error("init timed out")),4e3))]),n.environment!=="disabled"&&(ns=n)}catch(i){console.info("CrazyGames SDK unavailable:",(t=i==null?void 0:i.message)!=null?t:i)}},get active(){return!!ns},loadingStart:()=>Yn(n=>n.game.loadingStart()),loadingStop:()=>Yn(n=>n.game.loadingStop()),setPlaying(n){n!==Ef&&(Ef=n,Yn(e=>n?e.game.gameplayStart():e.game.gameplayStop()))},happytime:()=>Yn(n=>n.game.happytime()),async submitScore(n,e=Av){var t,i,s;if(!ns||!e||typeof((t=ns.user)==null?void 0:t.submitScore)!="function"||!((i=window.crypto)!=null&&i.subtle))return!1;try{let r=await Cv(n,e);return await ns.user.submitScore({encryptedScore:r,score:n}),!0}catch(r){return console.info("Leaderboard score not sent:",(s=r==null?void 0:r.message)!=null?s:r),!1}},inviteLink:n=>Yn(e=>e.game.inviteLink({roomId:n}),null),invitedRoom:()=>Yn(n=>n.game.getInviteParam("roomId"),null),watchMute(n){Yn(e=>{var t;n(!!((t=e.game.settings)!=null&&t.muteAudio)),e.game.addSettingsChangeListener(i=>n(!!(i!=null&&i.muteAudio)))})},get device(){return Yn(n=>{var e,t;return(t=(e=n.user.systemInfo)==null?void 0:e.device)==null?void 0:t.type},null)},getItem(n){let e=Yn(t=>t.data.getItem(n),void 0);return e!=null?e:localStorage.getItem(n)},setItem(n,e){Yn(t=>t.data.setItem(n,e)),localStorage.setItem(n,e)}};var Tf=[100,150,200,250,300,400,500],Ma=[{id:"deliveries",text:n=>`Make ${n} deliveries`,targets:[6,8,10],reward:150},{id:"combo",text:n=>`Reach a ${n}\xD7 combo chain`,targets:[3,4,5],reward:150},{id:"express",text:n=>`Deliver ${n} express parcels`,targets:[2,3],reward:180},{id:"air",text:n=>`Get big air ${n} times`,targets:[2,3,4],reward:160},{id:"near",text:n=>`Get ${n} near misses`,targets:[4,6,8],reward:160},{id:"shift",text:n=>`Earn $${n} in one shift`,targets:[500,700,900],reward:200},{id:"star",text:()=>"Find a hidden star",targets:[1],reward:150}],Af=Ma.map(n=>n.id);function wf(n=new Date){return Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5)}var Ks=n=>Tf[Math.min(Math.max(n,1),Tf.length)-1];function Cf(n,{allStarsFound:e=()=>!1}={}){let t=()=>n.data.daily;function i(){let s=t(),r=wf();if(s.challengeDay!==r||s.challenges.length!==3){let o=r*2654435761>>>0,a=()=>(o=o*1664525+1013904223>>>0,o/4294967296),c=Ma.filter(h=>h.id!=="star"||!e()),l=[];for(;l.length<3;){let h=c[Math.floor(a()*c.length)];l.some(d=>d.id===h.id)||l.push(h)}s.challengeDay=r,s.challenges=l.map(h=>({id:h.id,target:h.targets[Math.floor(a()*h.targets.length)],progress:0,done:!1})),n.write()}return s.challenges.map(o=>{let a=Ma.find(c=>c.id===o.id);return Dt(ft({},o),{text:a.text(o.target),reward:a.reward})})}return{challenges:i,get streak(){return t().streak},bonusFor:Ks,collected:!0,get tomorrow(){return Ks(t().streak+1)},checkIn(s,{welcome:r=!0}={}){let o=t(),a=wf();return o.day===a||(o.streak=o.day===a-1?o.streak+1:1,o.day=a,n.write(),s&&!r)?null:{amount:Ks(o.streak),streak:o.streak,tomorrow:Ks(o.streak+1)}},takeDeferred(){let s=t();return s.deferred?(s.deferred=!1,n.write(),{amount:Ks(s.streak),streak:s.streak,tomorrow:Ks(s.streak+1)}):null},progress(s,r=1,o="add"){i();let a=[];for(let c of t().challenges)if(!(c.id!==s||c.done)&&(c.progress=o==="max"?Math.max(c.progress,r):c.progress+r,c.progress>=c.target)){c.progress=c.target,c.done=!0;let l=Ma.find(h=>h.id===s);a.push({text:l.text(c.target),reward:l.reward})}return(a.length||o==="add")&&n.write(),a}}}var Rf="deliveryRush3D.v1",Rv=()=>Object.fromEntries(wi.map(n=>[n.id,0]));function Sa(){return{money:0,xp:0,owned:["hatch"],selected:"hatch",upgrades:Object.fromEntries(Mt.map(n=>[n.id,Rv()])),paint:Object.fromEntries(Mt.map((n,e)=>[n.id,e%ts.length])),tokens:[],onlineName:"",board:{shifts:[],online:{races:0,wins:0,best:0}},daily:{day:-1,streak:0,challengeDay:-1,challenges:[],deferred:!1},stats:{deliveries:0,shifts:0,bestEarnings:0,bestCombo:0,bestDeliveries:0,distance:0},settings:{sfx:.8,music:.45,quality:"auto",time:"auto",camera:0,shake:!0,muted:!1,steer:"slider",touchSize:"normal",autoGas:null,swap:!1,controlsChosen:!1}}}var sn=(n,e,t=0,i=1e12)=>Number.isFinite(n)?Math.min(i,Math.max(t,n)):e;function Pv(n){var r,o,a,c,l;let e=Sa();if(!n||typeof n!="object")return e;e.money=Math.floor(sn(n.money,0)),e.xp=Math.floor(sn(n.xp,0)),Array.isArray(n.owned)&&(e.owned=Mt.map(h=>h.id).filter(h=>h==="hatch"||n.owned.includes(h))),e.owned.includes(n.selected)&&(e.selected=n.selected);for(let h of Mt){for(let d of wi)e.upgrades[h.id][d.id]=Math.floor(sn((o=(r=n.upgrades)==null?void 0:r[h.id])==null?void 0:o[d.id],0,0,d.max));e.paint[h.id]=Math.floor(sn((a=n.paint)==null?void 0:a[h.id],e.paint[h.id],0,ts.length-1))}Array.isArray(n.tokens)&&(e.tokens=[...new Set(n.tokens.filter(h=>Number.isInteger(h)&&h>=0&&h<Ci))]);for(let h of Object.keys(e.stats))e.stats[h]=sn((c=n.stats)==null?void 0:c[h],0);let t=n.settings||{};e.settings.sfx=sn(t.sfx,e.settings.sfx,0,1),e.settings.music=sn(t.music,e.settings.music,0,1),["auto","low","medium","high"].includes(t.quality)&&(e.settings.quality=t.quality),["auto","day","sunset","night"].includes(t.time)&&(e.settings.time=t.time),e.settings.camera=Math.floor(sn(t.camera,0,0,2)),typeof t.shake=="boolean"&&(e.settings.shake=t.shake),typeof t.muted=="boolean"&&(e.settings.muted=t.muted),typeof n.onlineName=="string"&&(e.onlineName=n.onlineName.slice(0,40));let i=n.board||{};Array.isArray(i.shifts)?e.board.shifts=i.shifts.filter(h=>h&&Number.isFinite(h.money)&&h.money>0).map(h=>({money:Math.round(sn(h.money,0)),deliveries:Math.floor(sn(h.deliveries,0,0,1e4)),vehicle:Mt.some(d=>d.id===h.vehicle)?h.vehicle:"hatch",at:sn(h.at,0,0,1e15)})).sort((h,d)=>d.money-h.money).slice(0,5):e.stats.bestEarnings>0&&(e.board.shifts=[{money:Math.round(e.stats.bestEarnings),deliveries:e.stats.bestDeliveries,vehicle:e.selected,at:1}]);for(let h of["races","wins","best"])e.board.online[h]=Math.floor(sn((l=i.online)==null?void 0:l[h],0));["slider","wheel","tilt"].includes(t.steer)&&(e.settings.steer=t.steer),["small","normal","large"].includes(t.touchSize)&&(e.settings.touchSize=t.touchSize),typeof t.autoGas=="boolean"&&(e.settings.autoGas=t.autoGas),typeof t.swap=="boolean"&&(e.settings.swap=t.swap),typeof t.controlsChosen=="boolean"&&(e.settings.controlsChosen=t.controlsChosen);let s=n.daily||{};return e.daily.day=Math.floor(sn(s.day,-1,-1)),e.daily.streak=Math.floor(sn(s.streak,0,0,1e4)),e.daily.challengeDay=Math.floor(sn(s.challengeDay,-1,-1)),e.daily.deferred=s.deferred===!0,Array.isArray(s.challenges)&&(e.daily.challenges=s.challenges.filter(h=>h&&Af.includes(h.id)&&Number.isFinite(h.target)&&h.target>0).slice(0,3).map(h=>({id:h.id,target:h.target,progress:sn(h.progress,0,0,h.target),done:h.done===!0}))),e}function Lv(){try{return Pv(JSON.parse(jt.getItem(Rf)))}catch(n){return Sa()}}var Ce={data:Sa(),reload(){this.data=Lv()},write(){try{jt.setItem(Rf,JSON.stringify(this.data))}catch(n){}},reset(){let{settings:n}=this.data;this.data=Sa(),this.data.settings=n,this.write()}};var Ke=(n,e,t)=>n<e?e:n>t?t:n,Qs=(n,e,t)=>n+(e-n)*t,St=(n,e)=>1-Math.exp(-n*e),xn=Math.PI*2,_n=n=>Math.atan2(Math.sin(n),Math.cos(n));function er(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ut=(n,e)=>e[Math.floor(n()*e.length)],at=(n,e,t)=>e+(t-e)*n(),rt=n=>"$"+Math.round(n).toLocaleString("en-US");function tr(n){let e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}var Iv={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],handbrake:["Space"],boost:["ShiftLeft","ShiftRight"]},Dv=[{up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],handbrake:["Space"],boost:["ShiftLeft"]},{up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],handbrake:["Enter","NumpadEnter","ControlRight","Numpad0"],boost:["ShiftRight","Slash"]}];function Pf(){var n;try{return Array.from(((n=navigator.getGamepads)==null?void 0:n.call(navigator))||[]).filter(e=>e&&e.connected)}catch(e){return[]}}function Lf(n){var r;let e=o=>{var a,c;return(c=(a=n.buttons[o])==null?void 0:a.value)!=null?c:0},t=o=>{var a;return!!((a=n.buttons[o])!=null&&a.pressed)||e(o)>.4},i=(r=n.axes[0])!=null?r:0,s=Math.abs(i)>.18?(i-Math.sign(i)*.18)/.82:0;return t(14)&&(s=-1),t(15)&&(s=1),{throttle:e(7)>.15||t(0)?1:0,brake:e(6)>.15||t(1)?1:0,steer:s,handbrake:t(2)||t(5),boost:t(3)||t(4)}}var If=(n,e)=>({throttle:Math.max(n.throttle,e.throttle),brake:Math.max(n.brake,e.brake),steer:Ke(n.steer+e.steer,-1,1),handbrake:n.handbrake||e.handbrake,boost:n.boost||e.boost}),Yl=(n,e)=>{var t;try{(t=n.setPointerCapture)==null||t.call(n,e)}catch(i){}};function Df(n){let e=new Set,t={gas:!1,brake:!1,drift:!1,boost:!1,horn:!1,steer:0},i=y=>Iv[y].some(T=>e.has(T));window.addEventListener("keydown",y=>{if((y.target instanceof HTMLInputElement||y.target instanceof HTMLSelectElement)&&y.code!=="Escape")return;let T=y.code==="Space"||y.code.startsWith("Arrow"),z=n.isDriving()&&["Enter","NumpadEnter","Slash","ControlRight"].includes(y.code);(T&&(n.isDriving()||!(y.target instanceof HTMLButtonElement))||z)&&y.preventDefault(),e.add(y.code),y.repeat||n.press(y.code,y)}),window.addEventListener("keyup",y=>{e.delete(y.code),y.code==="Space"&&n.isDriving()&&y.preventDefault()});let s=()=>{e.clear();for(let T of["gas","brake","drift","boost","horn"])t[T]=!1;t.steer=0,document.querySelectorAll(".touch-btn.on").forEach(T=>T.classList.remove("on"));let y=document.getElementById("steer-knob");y&&(y.style.transform=""),d=null,m(0,!0)};window.addEventListener("blur",s),window.addEventListener("wheel",y=>{var T,z;(z=(T=y.target).closest)!=null&&z.call(T,".garage-scroll, .scroll, .dialog, #menu")||y.preventDefault()},{passive:!1});for(let y of document.querySelectorAll("[data-touch]")){let T=y.dataset.touch,z=new Set,W=()=>{t[T]=z.size>0,y.classList.toggle("on",t[T])};y.addEventListener("pointerdown",I=>{I.preventDefault(),Yl(y,I.pointerId),z.add(I.pointerId),W(),T==="horn"&&n.press("KeyH",I)});for(let I of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(I,$=>{z.delete($.pointerId),W()})}let r=document.getElementById("steer-pad"),o=document.getElementById("steer-knob"),a=null,c=y=>{let T=r.getBoundingClientRect(),z=Ke((y.clientX-(T.left+T.width/2))/(T.width*.34),-1,1);t.steer=Math.abs(z)<.08?0:z,o.style.transform=`translateX(${z*T.width*.3}px)`};r.addEventListener("pointerdown",y=>{y.preventDefault(),a=y.pointerId,Yl(r,y.pointerId),c(y)}),r.addEventListener("pointermove",y=>{y.pointerId===a&&c(y)});for(let y of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(y,T=>{T.pointerId===a&&(a=null,t.steer=0,o.style.transform="")});let l=document.getElementById("steer-wheel"),h=l.firstElementChild,d=null,f=0,u=0,g=2.1,x=y=>{let T=l.getBoundingClientRect();return Math.atan2(y.clientX-(T.left+T.width/2),T.top+T.height/2-y.clientY)};function m(y,T=!1){f=Ke(y,-g,g);let z=Ke(f/1.5,-1,1);C==="wheel"&&(t.steer=Math.abs(z)<.04?0:z),h.style.transition=T?"transform 0.18s ease-out":"none",h.style.transform=`rotate(${f}rad)`}l.addEventListener("pointerdown",y=>{y.preventDefault(),d=y.pointerId,Yl(l,y.pointerId),u=x(y)}),l.addEventListener("pointermove",y=>{if(y.pointerId!==d)return;let T=x(y),z=T-u;z>Math.PI&&(z-=Math.PI*2),z<-Math.PI&&(z+=Math.PI*2),u=T,m(f+z)});for(let y of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(y,T=>{T.pointerId===d&&(d=null,m(0,!0))});let p=0,v=0,_=!1,M=!1,A=y=>{var z,W,I;if(y.beta==null&&y.gamma==null)return;let T=(((I=(W=(z=screen.orientation)==null?void 0:z.angle)!=null?W:window.orientation)!=null?I:0)%360+360)%360;p=T===90?y.beta:T===270?-y.beta:y.gamma,_=!0},E=()=>{let y=p-v;return Math.abs(y)<3?0:Ke((y-Math.sign(y)*3)/24,-1,1)},w=()=>{v=Ke(p,-40,40)};document.getElementById("tilt-center").addEventListener("pointerdown",y=>{y.preventDefault(),w()});let C="slider",U=!1;return{releaseAll:s,calibrate:w,setOptions(y){C=y.mode,U=y.autoGas,t.steer=0},enableTilt(){var z;let y=(z=window.DeviceOrientationEvent)==null?void 0:z.requestPermission;return(typeof y=="function"?y.call(window.DeviceOrientationEvent).then(W=>W==="granted",()=>!1):Promise.resolve(!0)).then(W=>W?(M||window.addEventListener("deviceorientation",A),M=!0,_?!0:new Promise(I=>setTimeout(()=>I(_),1200))):!1)},read(){let y=(i("right")?1:0)-(i("left")?1:0),T=C==="tilt"?E():t.steer,z=U&&document.body.classList.contains("touch")&&!t.brake&&!i("down"),W={throttle:i("up")||t.gas||z?1:0,brake:i("down")||t.brake?1:0,steer:Ke(y+T,-1,1),handbrake:i("handbrake")||t.drift,boost:i("boost")||t.boost},I=Pf()[0];return I?If(W,Lf(I)):W},readPlayer(y){let T=Dv[y],z=J=>T[J].some(O=>e.has(O)),W={throttle:z("up")?1:0,brake:z("down")?1:0,steer:(z("right")?1:0)-(z("left")?1:0),handbrake:z("handbrake"),boost:z("boost")},I=Pf(),$=I.length>=2?I[y]:I.length===1&&y===1?I[0]:null;return $?If(W,Lf($)):W}}}var nr=n=>440*2**((n-69)/12),Uf=.9,Uv=[{root:48,notes:[64,67,71,72]},{root:45,notes:[64,67,69,72]},{root:41,notes:[64,65,69,72]},{root:43,notes:[62,64,67,71]}],Nv=[{root:41,notes:[65,69,72,76]},{root:40,notes:[64,67,71,74]},{root:50,notes:[62,65,69,72]},{root:43,notes:[62,65,67,71]}],Ov=[[0,76,2],[3,79,2],[6,81,3],[10,79,2],[12,76,2],[14,74,2],[16,72,3],[20,74,2],[22,76,6]],kv=[[0,81,2],[2,79,2],[4,76,3],[8,79,3],[12,81,2],[14,84,2],[16,79,4],[22,76,2],[24,74,3],[28,72,4]],Nf={0:0,3:0,6:12,8:7,10:0,14:7};function Of(){let n=null,e=null,t=0,i={sfx:.8,music:.45},s=!1,r=!1,o="menu",a=0,c=0,l=0,h=!1,d=(O,N)=>{let B=n.createGain();return B.gain.value=O,B.connect(N),B},f=(O,N,B,re)=>{let te=n.createBiquadFilter();return te.type=O,te.frequency.value=N,te.Q.value=B,re&&te.connect(re),te},u=(O,N,B=.05)=>O.setTargetAtTime(N,n.currentTime,B),g=(O,N,B,re,te)=>{O.setValueAtTime(1e-4,N),O.exponentialRampToValueAtTime(Math.max(2e-4,B),N+re),O.exponentialRampToValueAtTime(1e-4,N+re+te)};function x(O,{at:N=0,attack:B=.004,decay:re=.2,type:te="sine",gain:ge=.2,to:Ie=0,out:q,echo:k=0}={}){if(!n)return;let ne=n.currentTime+N,ve=n.createOscillator(),me=n.createGain();ve.type=te,ve.frequency.setValueAtTime(O,ne),Ie&&ve.frequency.exponentialRampToValueAtTime(Ie,ne+B+re),g(me.gain,ne,ge,B,re),ve.connect(me),me.connect(q||e.sfx),k&&me.connect(d(k,q===e.music?e.musicEcho:e.sfxEcho)),ve.start(ne),ve.stop(ne+B+re+.05)}function m({at:O=0,attack:N=.002,decay:B=.2,type:re="lowpass",freq:te=1e3,to:ge=0,q:Ie=.8,gain:q=.3,out:k}={}){if(!n)return;let ne=n.currentTime+O,ve=n.createBufferSource();ve.buffer=e.noise;let me=f(re,te,Ie);me.frequency.setValueAtTime(te,ne),ge&&me.frequency.exponentialRampToValueAtTime(ge,ne+N+B);let pe=n.createGain();g(pe.gain,ne,q,N,B),ve.connect(me),me.connect(pe),pe.connect(k||e.sfx),ve.start(ne,Math.random()*1.2),ve.stop(ne+N+B+.05)}function p(O,{at:N=0,gain:B=.2,decay:re=.4,partial:te=4,out:ge,echo:Ie=0}={}){let q=nr(O);x(q,{at:N,decay:re,gain:B,out:ge,echo:Ie}),x(q*te,{at:N,decay:re*.22,gain:B*.2,out:ge})}let v=(O,N={})=>p(O,ft({partial:2.76},N)),_=O=>x(150,{at:O,to:44,decay:.2,gain:.6,out:e.music});function M(O,N=.22){m({at:O,type:"bandpass",freq:1900,q:.7,decay:.15,gain:N,out:e.music}),x(196,{at:O,type:"triangle",decay:.08,gain:N*.6,out:e.music})}let A=(O,N,B=.035)=>m({at:O,type:"highpass",freq:7800,decay:B,gain:N,out:e.music});function E(O,N,B,re){x(nr(O),{at:N,type:"triangle",attack:.01,decay:B,gain:re,out:e.music}),x(nr(O+12),{at:N,attack:.01,decay:B*.6,gain:re*.22,out:e.music})}function w(O,N,B){let re=n.currentTime+N,te=n.createGain();te.gain.setValueAtTime(1e-4,re),te.gain.exponentialRampToValueAtTime(.032,re+B*.3),te.gain.setValueAtTime(.032,re+B*.7),te.gain.exponentialRampToValueAtTime(1e-4,re+B*1.15),te.connect(f("lowpass",1100,.5,e.music));for(let ge of O)for(let Ie of[-7,7]){let q=n.createOscillator();q.type="sawtooth",q.frequency.value=nr(ge-12),q.detune.value=Ie,q.connect(te),q.start(re),q.stop(re+B*1.2)}}function C(O,N,B){let re=Math.floor(O/16),te=O%16,ge=Math.floor(re/8)%4,Ie=(ge===2?Nv:Uv)[re%4],q=o!=="menu",k=e.music;if(q){if((te===0||te===8||te===11&&re%2)&&_(N),(te===4||te===12)&&M(N),re%8===7&&te>12&&M(N,.12),te%2===0?A(N,te%4===2?.085:.04):a&&A(N,.05),te===14&&re%4===3&&A(N,.06,.2),te in Nf&&E(Ie.root+Nf[te],N,B*2.2,.27),te===2||te===7||te===10||te===15)for(let ne of Ie.notes)x(nr(ne),{at:N,type:"triangle",decay:B*1.6,gain:.04,out:k})}else te===0&&w(Ie.notes,N,B*16),(te===0||te===10)&&E(Ie.root,N,B*5,.18),(te===4||te===12)&&A(N,.03),te%4===2&&p(Ie.notes[(te>>2)%4],{at:N,gain:.06,decay:.3,out:k,echo:.25});if(ge!==0)for(let[ne,ve,me]of ge===2?kv:Ov)ne===O%32&&p(ve,{at:N,gain:q?.15:.1,decay:B*me*1.4+.12,out:k,echo:.3})}function U(){if(!n||n.state!=="running")return;let O=60/(a?116:104)/4;for(l<n.currentTime&&(l=n.currentTime+.05);l<n.currentTime+.3;){if(i.music>0&&!s&&!r){let N=c%2?O*.12:0;C(c,l-n.currentTime+N,O)}c=(c+1)%512,l+=O}}function y(O=.4,N=.4){if(!n)return;let B=e.duck.gain;B.cancelScheduledValues(n.currentTime),B.setTargetAtTime(O,n.currentTime,.03),B.setTargetAtTime(o==="paused"?.35:1,n.currentTime+N,.35)}function T(O,N){let B=n.createDelay(1);B.delayTime.value=N;let re=f("lowpass",2400,.5,O);return B.connect(re),re.connect(d(.3,B)),B}function z(O){let N=n.createBufferSource();N.buffer=e.noise,N.loop=!0;let B=d(0,e.sfx);for(let[re,te,ge]of O)N.connect(f(re,te,ge,B));return N.start(),B.gain}function W(){let O=d(0,e.sfx),N=d(1,O),B=f("lowpass",500,.9,N),re=n.createWaveShaper(),te=new Float32Array(257);for(let k=0;k<te.length;k++)te[k]=Math.tanh((k/128-1)*2.2);re.curve=te,re.connect(B);let ge=[["sawtooth",1,.5],["square",.5,.3],["triangle",2.01,.28]].map(([k,ne,ve])=>{let me=n.createOscillator();return me.type=k,me.frequency.value=45*ne,me.connect(d(ve,re)),me.start(),{o:me,type:k,ratio:ne}}),Ie=n.createOscillator();Ie.frequency.value=11;let q=d(.2,N.gain);return Ie.connect(q),Ie.start(),{output:O,lowpass:B,voices:ge,lfo:Ie,depth:q}}function I(){let O=window.AudioContext||window.webkitAudioContext;if(!O)return;n=new O;let N=n.createDynamicsCompressor();N.threshold.value=-12,N.knee.value=18,N.ratio.value=6,N.attack.value=.004,N.release.value=.22,N.connect(n.destination);let B=d(s||r?0:1,N),re=d(i.sfx,B),te=d(1,B),ge=d(i.music*Uf,te),Ie=n.createBuffer(1,n.sampleRate*2,n.sampleRate),q=Ie.getChannelData(0);for(let k=0;k<q.length;k++)q[k]=Math.random()*2-1;e={master:B,sfx:re,music:ge,duck:te,noise:Ie},e.sfxEcho=T(re,.16),e.musicEcho=T(ge,.43),e.engine=W(),e.wind=z([["bandpass",650,.7]]),e.skid=z([["bandpass",2100,9],["bandpass",3300,12]]),e.boost=z([["lowpass",900,1.2]]),t=window.setInterval(U,60)}function $(){var O,N;try{n?n.state!=="running"&&!document.hidden&&((N=(O=n.resume())==null?void 0:O.catch)==null||N.call(O,()=>{})):I()}catch(B){console.info("Sound unavailable:",B.message),n=null}}let J=()=>{n&&u(e.master.gain,s||r?0:1,.03)};return{unlock:$,setVolumes(O,N){i.sfx=O,i.music=N,n&&(u(e.sfx.gain,O),u(e.music.gain,N*Uf))},setMuted(O){s=O,J()},setPlatformMute(O){r=O,J()},setScene(O){O!==o&&(O==="drive"&&o!=="paused"&&(c=0),o=O,n&&u(e.duck.gain,o==="paused"?.35:1,.15))},setIntensity(O){a=O},suspend(){n==null||n.suspend()},resume(){(n==null?void 0:n.state)==="suspended"&&n.resume()},dispose(){clearInterval(t),n==null||n.close()},drive(O,{speed:N=0,top:B=25,throttle:re=0,drift:te=0,boosting:ge=!1,pitch:Ie=1}={}){if(!n)return;let q=Ke(Math.abs(N)/B,0,1.35),k=Ie>1.9,ne=Math.min(3,Math.floor(q*4)),ve=q*4-ne,me=k?130+q*420:(44+ve*40+ne*12)*Ie,{engine:pe}=e;for(let Ae of pe.voices){let D=k?"sine":Ae.type;Ae.o.type!==D&&(Ae.o.type=D),u(Ae.o.frequency,me*Ae.ratio,.07)}u(pe.lfo.frequency,me/4,.1),u(pe.depth.gain,k?0:.2*(1-Math.min(1,q))+.04,.1),u(pe.lowpass.frequency,k?2600:240+ve*380+re*520+q*260,.08);let Te=k?.017+q*.023:.028+re*.024+q*.012;u(pe.output.gain,O?Te:0,.09),u(e.wind,O?q*q*.075:0,.2),u(e.skid,O?Ke(te,0,1)*.28:0,.04),u(e.boost,O&&ge?.24:0,.06),O&&ge&&!h&&(m({type:"bandpass",freq:300,to:3200,q:.9,attack:.08,decay:.45,gain:.32}),x(90,{to:260,type:"sawtooth",attack:.05,decay:.4,gain:.07})),h=O&&ge},click(){m({type:"highpass",freq:3200,decay:.02,gain:.12}),x(520,{to:780,type:"triangle",decay:.06,gain:.2})},hover:()=>x(1250,{decay:.03,gain:.04}),denied(){x(233,{type:"triangle",decay:.13,gain:.25}),x(175,{at:.11,type:"triangle",decay:.2,gain:.25})},pickup(){x(280,{to:920,decay:.09,gain:.3}),p(72,{at:.07,gain:.24,decay:.25}),p(79,{at:.15,gain:.24,decay:.4,echo:.25})},deliver(O){let N=Math.min(Math.max(0,O-1),7);y(.35,.6),m({type:"highpass",freq:6e3,decay:.14,gain:.2}),x(196,{type:"triangle",decay:.18,gain:.25}),[72,76,79,84].forEach((B,re)=>p(B+N,{at:re*.065,gain:.2,decay:.35,echo:.3})),v(91+N,{at:.3,gain:.17,decay:.5}),v(96+N,{at:.37,gain:.15,decay:.7,echo:.35})},coin(){v(88,{gain:.2,decay:.18}),v(95,{at:.07,gain:.2,decay:.4})},star(){y(.4,.7),[76,79,83,86,91].forEach((O,N)=>v(O,{at:N*.06,gain:.19,decay:.45,echo:.45})),m({at:.25,type:"highpass",freq:8e3,attack:.1,decay:.5,gain:.09})},nearMiss(){m({type:"bandpass",freq:450,to:3600,q:1.6,attack:.1,decay:.22,gain:.55}),v(93,{at:.08,gain:.11,decay:.2})},crash(O){let N=Ke(O/16,.15,1);if(x(135,{to:36,decay:.28,gain:.7*N}),m({freq:2600,to:260,decay:.2+N*.18,gain:.65*N}),!(N<.45)){y(.5,.25);for(let B of[523,787,1187])x(B*(.92+Math.random()*.16),{type:"square",decay:.09+Math.random()*.1,gain:.05*N});m({at:.04,type:"highpass",freq:4200,decay:.35,gain:.18*N})}},thud(){x(155,{to:70,type:"triangle",decay:.12,gain:.32}),m({freq:900,decay:.08,gain:.28})},horn(O=1){if(!n)return;let N=n.currentTime,B=n.createGain();B.gain.setValueAtTime(1e-4,N),B.gain.exponentialRampToValueAtTime(.13*O,N+.02),B.gain.setValueAtTime(.13*O,N+.28),B.gain.exponentialRampToValueAtTime(1e-4,N+.38),B.connect(f("lowpass",1900,.7,e.sfx));for(let re of[370,371.5,466,468]){let te=n.createOscillator();te.type="sawtooth",te.frequency.value=re,te.connect(B),te.start(N),te.stop(N+.42)}},countdown(O){O?[79,84,88].forEach(N=>v(N,{gain:.18,decay:.6,echo:.3})):x(523,{type:"triangle",decay:.2,gain:.3})},tick:()=>x(1500,{to:1050,type:"triangle",decay:.06,gain:.24}),comboLost(){x(440,{type:"triangle",decay:.16,gain:.2}),x(311,{at:.13,type:"triangle",decay:.3,gain:.2})},gameOver(){y(.2,1.4),[76,72,69,64].forEach((O,N)=>p(O,{at:N*.17,gain:.24,decay:.5,echo:.3}));for(let O of[48,55,60])x(nr(O),{at:.68,type:"triangle",attack:.03,decay:.9,gain:.13})},levelUp(){y(.25,1.2),[60,64,67,72,76,79].forEach((O,N)=>p(O,{at:N*.065,gain:.2,decay:.3}));for(let O of[72,76,79,84])v(O,{at:.42,gain:.11,decay:.9,echo:.35})}}}var Qe=n=>document.getElementById(n),Fv=n=>`#${n.toString(16).padStart(6,"0")}`,kf=(n,e="")=>`<svg class="i ${e}"><use href="#i-${n}"/></svg>`,Ea=[3,7,12];function Ff(){let n=[...document.querySelectorAll(".screen")],e=new Map,t=(o,a,c="textContent")=>{let l=o+c;e.get(l)!==a&&(e.set(l,a),c==="width"?Qe(o).style.width=a:Qe(o)[c]=a)},i=0,s="";return{show(...o){var c,l;for(let h of n)h.classList.toggle("show",o.includes(h.id));let a=o[o.length-1];(l=(c=document.activeElement)==null?void 0:c.blur)==null||l.call(c),a&&matchMedia("(pointer: fine)").matches&&setTimeout(()=>{var h;return(h=Qe(a).querySelector(".btn.primary"))==null?void 0:h.focus({preventScroll:!0})},60)},isShown:o=>Qe(o).classList.contains("show"),setDriving(o){Qe("hud").classList.toggle("show",o),document.body.classList.toggle("driving",o)},refreshCareer(){let o=Ce.data,a=li(o.xp),c=_a(a),l=_a(a+1),h=(g,x)=>document.querySelectorAll(`[data-bind="${g}"]`).forEach(x);h("level",g=>g.textContent=a),h("bank",g=>g.textContent=rt(o.money)),h("xpbar",g=>g.style.width=`${(o.xp-c)/(l-c)*100}%`),h("xptext",g=>g.textContent=`${(l-o.xp).toLocaleString("en-US")} XP to level ${a+1}`),h("best",g=>g.textContent=rt(o.stats.bestEarnings)),h("totaldeliveries",g=>g.textContent=o.stats.deliveries),h("startotal",g=>g.textContent=`${o.tokens.length}/${Ci}`);let d=Mt.find(g=>g.id===o.selected),f=d&&o.owned.includes(d.id)&&wi.some(g=>{let x=o.upgrades[d.id][g.id];return x<g.max&&o.money>=Ur(d,g,x)}),u=Mt.some(g=>!o.owned.includes(g.id)&&a>=g.level&&o.money>=g.price);document.querySelectorAll('[data-action="garage"]').forEach(g=>g.classList.toggle("notify",!!(f||u)))},renderDaily(o){let a=o.challenges(),c=a.filter(g=>g.done).length,l=a.map(g=>`<li class="${g.done?"done":""}">
          <div class="row between"><span>${g.done?"\u2713 ":""}${g.text}</span><b>${rt(g.reward)}</b></div>
          <div class="bar"><i style="width:${g.progress/g.target*100}%"></i></div></li>`).join("");document.querySelectorAll('[data-bind="challenges"]').forEach(g=>g.innerHTML=l),document.querySelectorAll('[data-bind="streak"]').forEach(g=>g.textContent=`Day ${Math.max(1,o.streak)}`),document.querySelectorAll('[data-bind="challenge-count"]').forEach(g=>g.textContent=`${c}/3`),document.querySelectorAll('[data-bind="tomorrow"]').forEach(g=>g.textContent=rt(o.tomorrow));let h=Math.max(1,o.streak),d=Math.floor((h-1)/7)*7,f=[1,2,3,4,5,6,7].map(g=>{let x=d+g;return`<i class="${x<h||x===h&&o.collected?"got":x===h?"today":""}"><small>Day ${x}</small>${rt(o.bonusFor(x))}</i>`}).join("");document.querySelectorAll('[data-bind="days"]').forEach(g=>g.innerHTML=f),Qe("r-daily").textContent=`Daily challenges ${c}/3 \xB7 come back tomorrow for ${rt(o.tomorrow)}`;let u=Qe("daily-bonus");u.dataset.fresh||(u.classList.add("quiet"),u.innerHTML=`<b>Day ${Math.max(1,o.streak)} streak</b><span>Today's bonus is collected. Come back tomorrow for ${rt(o.tomorrow)}!</span>`,u.hidden=!1)},clearBonus(){delete Qe("daily-bonus").dataset.fresh},showBonus(o){let a=Qe("daily-bonus");a.dataset.fresh="1",a.classList.remove("quiet"),a.innerHTML=`<b>+${rt(o.amount)}</b><span>Your day ${o.streak} bonus is ready! Come back tomorrow for ${rt(o.tomorrow)}.</span>`,a.hidden=!1},renderGarage(o){let a=Ce.data,c=li(a.xp),l=Mt.find(x=>x.id===o),h=a.owned.includes(l.id),d=a.upgrades[l.id];Qe("vehicle-tabs").innerHTML=Mt.map(x=>{let m=a.owned.includes(x.id),p=a.selected===x.id?`${kf("check")}Driving`:m?"Owned":c<x.level?`${kf("lock")}Level ${x.level}`:rt(x.price);return`<button class="tab ${x.id===l.id?"active":""} ${m?"owned":""}" data-action="view-vehicle" data-id="${x.id}">${x.name}<small>${p}</small></button>`}).join(""),Qe("v-name").textContent=l.name,Qe("v-blurb").textContent=l.blurb;let f=Ai(l,d),u=[["Top speed",f.speed/37],["Acceleration",f.accel/29],["Handling",(f.turn-1.5)/2.3],["Toughness",f.armor/4.2],["Nitro",f.boostTime/5.6],[`Cargo \xD7 ${f.cargo}`,f.cargo/5]];Qe("v-stats").innerHTML=u.map(([x,m])=>`<div class="stat"><span>${x}</span><div class="bar"><i style="width:${Ke(m,.06,1)*100}%"></i></div></div>`).join(""),Qe("v-paint").innerHTML=ts.map((x,m)=>`<button class="swatch ${a.paint[l.id]===m?"active":""}" style="background:${Fv(x)}" data-action="paint" data-id="${m}" aria-label="Paint colour ${m+1}"></button>`).join(""),Qe("v-upgrades").innerHTML=h?wi.map(x=>{let m=d[x.id],p=m>=x.max,v=p?0:Ur(l,x,m),_=Array.from({length:x.max},(M,A)=>`<i class="${A<m?"on":""}"></i>`).join("");return`<div class="upgrade"><div class="grow"><b>${x.name}</b><div class="hint">${x.desc}</div><div class="pips">${_}</div></div>
              <button class="btn ${!p&&a.money>=v?"primary":""}" data-action="upgrade" data-id="${x.id}" ${p||a.money<v?"disabled":""}>${p?"Max":rt(v)}</button></div>`}).join(""):'<p class="hint">Buy this vehicle to upgrade it.</p>';let g=Qe("v-action");g.disabled=!1,a.selected===l.id?(g.textContent="Selected",g.disabled=!0):h?g.textContent="Select":c<l.level?(g.textContent=`Level ${l.level} needed`,g.disabled=!0):(g.textContent=`Buy ${rt(l.price)}`,g.disabled=a.money<l.price),this.refreshCareer()},resetHud(o){e.clear(),s="",Qe("orders").innerHTML="",Qe("popups").innerHTML="",Qe("toast").classList.remove("show"),Qe("countdown").textContent="",Qe("combo").classList.remove("show"),Qe("hud-timer").classList.remove("low","gain"),Qe("hud-timer").style.display=o?"none":"",Qe("goal").style.display=o?"none":"",Qe("coins").innerHTML=""},hud(o,a,c){t("hud-money",rt(o.earnings));let l=Ea.filter(u=>o.deliveries>=u).length;e.get("stars")!==l&&(e.set("stars",l),Qe("goal").querySelectorAll(".i").forEach((u,g)=>u.classList.toggle("on",g<l))),t("hud-count",l<3?`${o.deliveries}/${Ea[l]}`:String(o.deliveries)),o.freeRoam||(t("hud-time",tr(o.timeLeft)),Qe("hud-timer").classList.toggle("low",o.active&&o.timeLeft<11)),t("hud-speed",String(Math.round(a.speed*4.2))),t("nitro-bar",`${Math.round(a.boost*100)}%`,"width");let h=o.combo>0&&o.comboTime>0;if(Qe("combo").classList.toggle("show",h),h){let u=ba(o.combo+1);t("combo-text",`Combo ${o.combo} \xB7 \xD7${u.toFixed(1)}`),t("combo-bar",`${o.comboTime/ya*100}%`,"width")}Qe("target").classList.toggle("hidden",!c),c&&(t("target-label",`${c.drop?"Deliver to":"Pick up at"} ${c.spot.name}`),t("target-dist",`${Math.round(c.distance)} m`));let d=o.carried.map(u=>u.job.id).join();d!==s&&(s=d,Qe("orders").innerHTML=o.carried.map(u=>{let g=Tn[u.job.type];return`<div class="order" data-job="${u.job.id}"><svg class="i" style="color:${g.css}"><use href="#i-box"/></svg>
            <div class="grow"><div class="row"><span>${u.job.drop.name}</span><b>${rt(u.job.pay)}</b></div>
            <small></small><div class="bar"><i></i></div></div></div>`}).join(""));let f=Qe("orders").children;o.carried.forEach((u,g)=>{let x=f[g];if(!x)return;let m=u.par-u.age,p=`${Tn[u.job.type].label} \xB7 ${m>0?`tip ${Math.ceil(m)}s`:"no tip"} \xB7 ${Math.round(u.condition*100)}%`,v=x.querySelector("small");v.textContent!==p&&(v.textContent=p);let _=x.querySelector(".bar > i");_.style.width=`${u.condition*100}%`,_.style.background=u.condition>.6?"#8fe394":u.condition>.3?"var(--yellow)":"var(--red)"})},popup(o,a="",c=!1){let l=document.createElement("div");l.className=`popup${c?" small":""}`;let h=document.createElement("b");h.textContent=o;let d=document.createElement("span");d.textContent=a,l.append(h,d);let f=Qe("popups");f.querySelectorAll(c?".popup.small":".popup:not(.small)").forEach(u=>u.remove()),f.append(l),l.addEventListener("animationend",()=>l.remove())},toast(o,a=2.8){let c=Qe("toast");c.textContent=o,c.classList.add("show"),clearTimeout(i),i=setTimeout(()=>c.classList.remove("show"),a*1e3)},countdown(o){let a=Qe("countdown");a.textContent=o,a.classList.remove("tick"),o&&(a.offsetWidth,a.classList.add("tick"))},setSound(o){document.body.classList.toggle("muted",o)},keyHint(o){Qe("keyhint").classList.toggle("show",o)},coins(o){let a=Qe("coins"),c=Qe("hud-money").getBoundingClientRect();for(let l=0;l<o;l++){let h=document.createElement("div");h.innerHTML='<svg class="coin"><use href="#i-coin"/></svg>';let d=h.firstChild;a.append(d);let f=window.innerWidth/2+(Math.random()-.5)*160,u=window.innerHeight*.45+(Math.random()-.5)*100,g=d.animate([{transform:`translate(${window.innerWidth/2}px, ${window.innerHeight*.55}px) scale(0.4)`},{transform:`translate(${f}px, ${u}px) scale(1.15)`,offset:.35},{transform:`translate(${c.left}px, ${c.top}px) scale(0.7)`}],{duration:650+l*45,easing:"cubic-bezier(0.4, 0, 0.7, 1)",fill:"both"});g.onfinish=()=>d.remove()}},bumpMoney(){let o=Qe("hud-money").parentElement;o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump")},hurt(){let o=Qe("vignette");o.classList.remove("hurt"),o.offsetWidth,o.classList.add("hurt")},speedLines(o){let a=o.toFixed(1);e.get("lines")!==a&&(e.set("lines",a),Qe("speedlines").style.opacity=a)},results(o,{isBest:a,levelBefore:c,ended:l}){let h=li(Ce.data.xp);Qe("r-title").textContent=o.freeRoam?"Drive over":l?"Shift over":"Time's up!";let d=Ea.filter(p=>o.deliveries>=p).length;Qe("r-rating").innerHTML=[0,1,2].map(p=>`<svg class="i ${p<d?"on":""}" style="animation-delay:${.25+p*.22}s"><use href="#i-star"/></svg>`).join(""),Qe("r-rating").title="Stars at 3, 7 and 12 deliveries",Qe("r-best").classList.toggle("show",a),Qe("r-deliveries").textContent=o.deliveries,Qe("r-combo").textContent=o.bestCombo,Qe("r-near").textContent=o.nearMisses,Qe("r-stars").textContent=o.stars;let f=Mt.filter(p=>p.level>c&&p.level<=h).map(p=>p.name),u=Ea[d];Qe("r-unlock").textContent=f.length?`Level up! New in the garage: ${f.join(", ")}`:h>c?"Level up!":u?`Make ${u} deliveries for ${d+1} star${d?"s":""}`:"Three-star shift!",this.refreshCareer();let g=Qe("r-earn"),x=performance.now(),m=p=>{let v=Ke((p-x)/900,0,1);g.textContent=rt(o.earnings*(1-(1-v)**3)),v<1&&requestAnimationFrame(m)};g.textContent=rt(0),requestAnimationFrame(m)},loaded(){Qe("loading").classList.add("done")},fail(o){var a;Qe("loading-text").textContent=o,(a=document.querySelector(".loader"))==null||a.remove()}}}var zf=new Map;function ir(n,e){let t=zf.get(n);if(!t){let i=e();t=i.index?i.toNonIndexed():i,t.computeVertexNormals(),zf.set(n,t)}return t}var zv=()=>ir("box",()=>new Zi(1,1,1)),Ta=new pt,Bf=new st,Bv=new $n,Hv=new En,Vv=new X,Gv=new X,Ri=new X,wa=new tt,ct=class{constructor(){this.pos=[],this.norm=[],this.col=[],this.base=null}add(e,t,i,s,r,o,a,c,l=0,h=0,d=0){Ta.compose(Vv.set(t,i,s),Bv.setFromEuler(Hv.set(l,h,d,"YXZ")),Gv.set(r,o,a)),this.base&&Ta.premultiply(this.base),Bf.getNormalMatrix(Ta),wa.set(c);let f=e.attributes.position,u=e.attributes.normal;for(let g=0;g<f.count;g++)Ri.fromBufferAttribute(f,g).applyMatrix4(Ta),this.pos.push(Ri.x,Ri.y,Ri.z),Ri.fromBufferAttribute(u,g).applyMatrix3(Bf).normalize(),this.norm.push(Ri.x,Ri.y,Ri.z),this.col.push(wa.r,wa.g,wa.b);return this}box(e,t,i,s,r,o,a,c=0,l=0,h=0){return this.add(zv(),e,t,i,s,r,o,a,l,c,h)}cyl(e,t,i,s,r,o,a,c=8,l=0,h=0,d=0){let f=s/r,u=ir(`cyl${f.toFixed(2)}_${c}`,()=>new qs(f,1,1,c));return this.add(u,e,t,i,r,o,r,a,l,h,d)}ball(e,t,i,s,r,o=1,a=0){let c=ir(`ico${a}`,()=>new oa(1,a));return this.add(c,e,t,i,s,s*o,s,r,0,e*1.7+i,0)}plane(e,t,i,s,r,o,a=0){let c=ir("plane",()=>new Pn(1,1).rotateX(-Math.PI/2));return this.add(c,e,t,i,s,1,r,o,0,a,0)}quad(e,t,i,s,r,o,a=0){let c=ir("quad",()=>new Pn(1,1));return this.add(c,e,t,i,s,r,1,o,0,a,0)}roof(e,t,i,s,r,o,a,c=0){let l=ir("roof",()=>{let h=[-.5,0,.5],d=[.5,0,.5],f=[.5,0,-.5],u=[-.5,0,-.5],g=[-.5,1,0],x=[.5,1,0],m=[h,d,x,h,x,g,f,u,g,f,g,x,d,f,x,u,h,g],p=new At;return p.setAttribute("position",new dt(m.flat(),3)),p});return this.add(l,e,t,i,s,r,o,a,0,c,0)}get empty(){return this.pos.length===0}build(){let e=new At;e.setAttribute("position",new dt(this.pos,3));let t=new Int8Array(this.norm.length);for(let s=0;s<t.length;s++)t[s]=Math.round(this.norm[s]*127);let i=new Uint8Array(this.col.length);for(let s=0;s<i.length;s++)i[s]=Math.round(Math.min(1,this.col[s])*255);return e.setAttribute("normal",new zt(t,3,!0)),e.setAttribute("color",new zt(i,3,!0)),e.computeBoundingSphere(),this.pos=[],this.norm=[],this.col=[],e}mesh(e,{cast:t=!1,receive:i=!1}={}){let s=new lt(this.build(),e);return s.castShadow=t,s.receiveShadow=i,s}};var Zt=46/2,is=.16+.012,Be={asphalt:4869987,line:16052710,yellow:16763196,sidewalk:14275788,curb:12169896,grass:8177242,grassDark:6532425,path:15324069,paving:15255974,concrete:12567500,sand:15915417,water:3519704,trunk:9067067,pole:4936038,white:16513781,glass:4091806,door:5913395,wood:12618324},Wv=[9418974,15906208,11064762,16175494,12825057,10474454,15262422,15769228],Xv=[16747109,16765286,8117429,8565247,16027569,11771355,16773584,8440772],Aa=[15022416,2001125,3055195,16088064,9323693,35195],qv=[16774112,16766914,13625599,14283472,16773032,15325437],$v=[13062470,9064317,4026254,5991255,11887919],Vf=[5810500,7323466,4166741,9225791,16752237],Ra=["Bean Machine","Pixel Pizza","Noodle Nest","Book Burrow","Petal Pushers","Sushi Sprint","Toy Rocket","Daily Crumb","Vinyl Vault","Gadget Garage","Taco Orbit","Scoop City","Fresh Basket","Paws & Co","Thread Theory","Burger Bloom","Clockwork Cafe","Kite Shop","Sunny Pharmacy","Donut Den","Paint Parlour","Cycle Works","Cheese Wheel","Mango Juice Bar"],Ca=["Apex Tower","Meridian Plaza","Orchid Offices","Summit House","Lumen Building","Harbor Exchange","Cobalt Center","Atlas Suites","Nimbus Tower","Quartz Court","Beacon Hall","Vertex Labs","Juniper Heights","Solstice One","Keystone Bank","Halcyon Hotel"],Gf=["Maple Lane","Willow Way","Clover Close","Birch Avenue","Poppy Row","Cedar Walk"],jl=[{ry:Math.PI,at:(n,e)=>[n,-Zt+e],out:[0,-1]},{ry:Math.PI/2,at:(n,e)=>[Zt-e,n],out:[1,0]},{ry:0,at:(n,e)=>[-n,Zt-e],out:[0,1]},{ry:-Math.PI/2,at:(n,e)=>[-Zt+e,-n],out:[-1,0]}];function Yv(){var r;let n=document.createElement("canvas");n.width=1024,n.height=1024;let e=n.getContext("2d"),t=12,i=()=>{Ra.forEach((o,a)=>{let c=a%2*512,l=Math.floor(a/2)*(1024/t),h=1024/t,d=["#23284a","#8f2346","#0f6b62","#5b2a86","#b4531a","#1d4f8c"][a%6];e.fillStyle=d,e.fillRect(c,l,512,h),e.strokeStyle="#ffe9a8",e.lineWidth=5,e.strokeRect(c+7,l+7,498,h-14),e.fillStyle="#fffaf0",e.textAlign="center",e.textBaseline="middle",e.font='50px "Lilita One", "Trebuchet MS", sans-serif',e.fillText(o.toUpperCase(),c+256,l+h/2+3,470)})};i();let s=new ai(n);return s.colorSpace=Rn,s.anisotropy=4,(r=document.fonts)==null||r.load('50px "Lilita One"').then(()=>{i(),s.needsUpdate=!0},()=>{}),{texture:s,rows:t}}function jv(n="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,2,32,32,31);return s.addColorStop(0,n),s.addColorStop(1,e),i.fillStyle=s,i.fillRect(0,0,64,64),new ai(t)}var Zl=class{constructor(e=20){this.size=e,this.cells=new Map,this.stamp=0,this.result=[]}insert(e,t,i,s,r){let o=this.size;for(let a=Math.floor(t/o);a<=Math.floor(i/o);a++)for(let c=Math.floor(s/o);c<=Math.floor(r/o);c++){let l=a*1e3+c;this.cells.has(l)||this.cells.set(l,[]),this.cells.get(l).push(e)}}box(e,t,i,s,r=10){let o={box:!0,minX:e-i/2,maxX:e+i/2,minZ:t-s/2,maxZ:t+s/2,h:r};this.insert(o,o.minX,o.maxX,o.minZ,o.maxZ)}circle(e,t,i,s){this.insert({box:!1,x:e,z:t,r:i,h:s},e-i,e+i,t-i,t+i)}query(e,t,i){let s=this.size,r=this.result;r.length=0;let o=++this.stamp;for(let a=Math.floor((e-i)/s);a<=Math.floor((e+i)/s);a++)for(let c=Math.floor((t-i)/s);c<=Math.floor((t+i)/s);c++){let l=this.cells.get(a*1e3+c);if(l)for(let h of l)h.stamp!==o&&(h.stamp=o,r.push(h))}return r}blocked(e,t,i){return this.query(e,t,i).some(s=>{if(!s.box)return Math.hypot(e-s.x,t-s.z)<i+s.r;let r=e-Math.max(s.minX,Math.min(e,s.maxX)),o=t-Math.max(s.minZ,Math.min(t,s.maxZ));return r*r+o*o<i*i})}};function Wf(n){let e=er(20240517),t=new Zl,i=[],s=[],r=[],o=[],a=[],c={solid:new nn({vertexColors:!0,flatShading:!0}),ground:new nn({vertexColors:!0}),glass:new ci({vertexColors:!0,shininess:90,specular:8952251}),lit:new Pt({color:5013422}),lamp:new Pt({color:16774869})},l=Array.from({length:9},()=>({solid:new ct,glass:new ct,lit:new ct})),h=(F,G)=>{let oe=Math.min(2,Math.max(0,Math.floor((F+210)/420*3))),S=Math.min(2,Math.max(0,Math.floor((G+210)/420*3)));return l[S*3+oe]},d=new ct,f=new ct,u=new ct,g=[],x=Yv(),m=[],p=[],v=(F,G,oe,S,b,H)=>{let K=Ra.indexOf(G),Q=K%2*.5,j=1-Math.floor(K/2)/x.rows,ye=j-1/x.rows,Se=[[-S/2,oe-b/2,Q,ye],[S/2,oe-b/2,Q+.5,ye],[S/2,oe+b/2,Q+.5,j],[-S/2,oe-b/2,Q,ye],[S/2,oe+b/2,Q+.5,j],[-S/2,oe+b/2,Q,j]],_e=new X;for(let[we,We,be,nt]of Se)_e.set(we,We,H).applyMatrix4(F),m.push(_e.x,_e.y,_e.z),p.push(be,nt)},_=(F,G,oe=1,S=!0)=>{let b=h(F,G).solid,H=Ut(e,Vf);b.cyl(F,1.1*oe,G,.22*oe,.32*oe,2.2*oe,Be.trunk,6),e()<.35?(b.cyl(F,2.8*oe,G,.05,1.7*oe,2.2*oe,H,7),b.cyl(F,3.9*oe,G,.05,1.3*oe,1.9*oe,H,7)):(b.ball(F,3.1*oe,G,1.65*oe,H,.9),b.ball(F+.6*oe,3.9*oe,G-.3*oe,1.05*oe,H)),S&&t.circle(F,G,.42*oe)},M=(F,G)=>{let oe=h(F,G).solid,S=at(e,-.15,.15);oe.cyl(F,2.4,G,.18,.3,4.8,Be.wood,6,0,0,S);let b=F-Math.sin(S)*2.4;for(let H=0;H<6;H++){let K=H/6*xn;oe.box(b+Math.cos(K)*1.1,4.75,G+Math.sin(K)*1.1,2.3,.1,.6,4171866,-K,0,-.28)}},A=(F,G,oe=.7)=>h(F,G).solid.ball(F,oe*.6,G,oe,Ut(e,Vf),.75),E=(F,G,oe)=>{let S=h(F,G).solid;S.box(F,.65,G,2,.12,.6,Be.wood,oe),S.box(F-Math.sin(oe)*.3,1.05,G-Math.cos(oe)*.3,2,.5,.1,Be.wood,oe),S.box(F,.4,G,1.8,.4,.1,Be.pole,oe),t.circle(F,G,.7)},w=(F,G,oe)=>{let S=h(F,G).solid;S.cyl(F,1.3,G,.06,.06,2.6,Be.white,5),S.cyl(F,2.75,G,.05,1.7,.7,oe,8),S.cyl(F,.85,G,.75,.75,.1,Be.white,8),t.circle(F,G,.5)},C=(F,G,oe,S=.16)=>a.push({type:F,x:G,z:oe,y:S}),U=(F,G,oe,S)=>{let b=h(F,G).solid;b.cyl(F,2.9,G,.1,.16,5.8,Be.pole,6);let H=F+oe*1.2,K=G+S*1.2;b.box(F+oe*.6,5.75,G+S*.6,oe?1.3:.12,.12,S?1.3:.12,Be.pole),b.box(H,5.66,K,.7,.22,.7,Be.pole),u.box(H,5.52,K,.52,.12,.52,16777215),g.push([H,K]),t.circle(F,G,.22)},y=(F,G,oe,S,b,H,K,Q,j=2.6)=>{let ye=[[0,b/2+.03,S,0],[0,-b/2-.03,S,Math.PI],[S/2+.03,0,b,Math.PI/2],[-S/2-.03,0,b,-Math.PI/2]];for(let[Se,_e,we,We]of ye){let be=Math.max(1,Math.floor(we/j)),nt=we/be;for(let qe=0;qe<K;qe++)for(let Ge=0;Ge<be;Ge++){let He=-we/2+nt*(Ge+.5),Fe=G+Se+Math.cos(We)*He,it=oe+_e-Math.sin(We)*He;(e()<.42?F.lit:F.glass).quad(Fe,H+qe*Q,it,nt*.62,Q*.55,Be.glass,We)}}},T=(F,G,oe,S)=>{let b=h(F,G),H=b.solid,K=Ut(e,Wv),Q=4+Math.floor(e()*8),j=3.6+Q*2.8;if(H.box(F,.16+1.7,G,oe+.4,3.4,S+.4,6054780),H.box(F,.16+3.4+(j-3.4)/2,G,oe,j-3.4,S,K),y(b,F,G,oe+.4,S+.4,1.8,1,3,3.4),y(b,F,G,oe,S,5.4,Q-1,2.8),H.box(F,j+.35,G,oe+.5,.5,S+.5,Be.white),e()<.6){let ye=oe*.55,Se=at(e,2,6);H.box(F,j+.6+Se/2,G,ye,Se,S*.55,K),y(b,F,G,ye,S*.55,j+.6+Se/2,1,2.6),H.cyl(F,j+Se+2.2,G,.06,.12,3,Be.pole,5),u.box(F,j+Se+3.8,G,.3,.3,.3,16777215)}else H.box(F-oe*.22,j+1.2,G+S*.18,2.4,1.2,2.4,Be.concrete),H.cyl(F+oe*.22,j+1.6,G-S*.2,1.1,1.1,2,11887919,8);return t.box(F,G,oe+.4,S+.4,j),i.push({x:F,z:G,w:oe,d:S,color:K}),j},z=(F,G,oe,S,b)=>{let H=new pt().makeRotationY(S).setPosition(G,0,oe);F.solid.base=F.glass.base=F.lit.base=H,b(F.solid,H),F.solid.base=F.glass.base=F.lit.base=null},W=0,I=(F,G,oe,S)=>{let b=jl[oe],H=9,K=8,[Q,j]=b.at(S,5+H/2),ye=F+Q,Se=G+j,_e=h(ye,Se),we=Ut(e,Xv),We=Ut(e,Aa),be=Ra[W++%Ra.length],nt=at(e,5.4,8.6);z(_e,ye,Se,b.ry,(Fe,it)=>{let Oe=H/2;Fe.box(0,.16+nt/2,0,K,nt,H,we),Fe.box(0,nt+.4,0,K+.3,.45,H+.3,Be.white),Fe.box(0,nt+.85,-1,2.2,.6,1.6,Be.concrete),_e.lit.quad(-2.2,1.6,Oe+.03,2.8,2.2,16777215),_e.lit.quad(2.2,1.6,Oe+.03,2.8,2.2,16777215),Fe.box(0,1.3,Oe+.02,1.2,2.4,.12,Be.door),Fe.box(-2.2,.36,Oe+.1,3.1,.36,.25,Be.white),Fe.box(2.2,.36,Oe+.1,3.1,.36,.25,Be.white);for(let et=0;et<8;et++)Fe.box(-3.5+et,3.15,Oe+.65,1,.14,1.45,et%2?Be.white:We,0,.32);if(nt>6.2)for(let et of[-2.4,0,2.4])(e()<.5?_e.lit:_e.glass).quad(et,nt-1.1,Oe+.03,1.4,1.2,Be.glass);v(it,be,4.15,6.6,1.15,Oe+.12)});let qe=oe%2===1;t.box(ye,Se,qe?H:K,qe?K:H,nt),i.push({x:ye,z:Se,w:qe?H:K,d:qe?K:H,color:we});let[Ge,He]=b.at(S,-3.4);r.push({name:be,x:F+Ge,z:G+He,kind:"shop"})},$=3,J=(F,G,oe,S,b)=>{let H=jl[oe],[K,Q]=H.at(S,10.5),j=F+K,ye=G+Q,Se=h(j,ye),_e=Ut(e,qv),we=Ut(e,$v),We=8.4,be=7.4,nt=at(e,3.6,4.8);z(Se,j,ye,H.ry,Oe=>{let et=be/2;Oe.box(0,.16+nt/2,0,We,nt,be,_e),Oe.roof(0,nt+.16,0,We+.9,2.6,be+.9,we),Oe.box(2.2,nt+1.9,-1,.8,1.8,.8,10902088),Oe.box(0,1.3,et+.02,1.2,2.3,.14,we),Oe.box(0,2.65,et+.45,2,.14,1.1,Be.white);for(let V of[-2.6,2.6])Oe.box(V,1.9,et+.02,1.75,1.55,.08,Be.white),(e()<.55?Se.lit:Se.glass).quad(V,1.9,et+.08,1.45,1.25,Be.glass),Oe.box(V,.95,et+.25,1.8,.3,.4,Be.wood),Oe.ball(V-.4,1.2,et+.25,.26,16740241),Oe.ball(V+.4,1.2,et+.25,.26,16765503);for(let V of[-1,1])(e()<.4?Se.lit:Se.glass).quad(V*(We/2+.03),1.9,0,1.6,1.3,Be.glass,V*Math.PI/2)});let qe=oe%2===1;t.box(j,ye,qe?be:We,qe?We:be,nt+2),i.push({x:j,z:ye,w:qe?be:We,d:qe?We:be,color:we});for(let Oe=4.4;Oe<6.9;Oe+=.8){let[et,V]=H.at(S,Oe);h(j,ye).solid.box(F+et,is+.02,G+V,qe?.6:1.2,.05,qe?1.2:.6,Be.path)}for(let Oe=-4;Oe<=4;Oe++){if(Math.abs(Oe)<2)continue;let[et,V]=H.at(S+Oe,4.3);h(j,ye).solid.box(F+et,.55,G+V,qe?.1:.22,.8,qe?.22:.1,Be.white)}for(let Oe of[-3.4,3.4]){let[et,V]=H.at(S+Oe,5.6);A(F+et,G+V,.6)}let[Ge,He]=H.at(S+1.8,3);C("mailbox",F+Ge,G+He);let[Fe,it]=H.at(S,-3.4);r.push({name:`${$+=4} ${b}`,x:F+Fe,z:G+it,kind:"home"})},O={R:Be.grass,P:Be.grass,C:Be.paving,D:Be.concrete,Z:Be.paving,W:9278115},N=0,B=0;for(let F=0;F<7;F++)for(let G=0;G<7;G++){let oe=Js[F][G],S=mt(G)+60/2,b=mt(F)+60/2,K=h(S,b).solid;d.box(S,.16/2,b,Zt*2,.16,Zt*2,Be.sidewalk),d.plane(S,is,b,(Zt-4)*2,(Zt-4)*2,O[oe]);for(let Q of[-1,1])d.box(S,.16/2+.005,b+Q*(Zt-.15),Zt*2,.16,.3,Be.curb),d.box(S+Q*(Zt-.15),.16/2+.006,b,.3,.16,Zt*2,Be.curb);if(jl.forEach((Q,j)=>{for(let ye of[-11.5,11.5]){let[Se,_e]=Q.at(ye,.8);U(S+Se,b+_e,Q.out[0],Q.out[1])}if(e()<.5){let[ye,Se]=Q.at(at(e,-7,7),1.1);C("hydrant",S+ye,b+Se)}if(e()<.45){let[ye,Se]=Q.at(at(e,-17,-14),2.6);C("bin",S+ye,b+Se)}if((oe==="D"||oe==="C")&&j%2===0)for(let ye of[-5,5]){let[Se,_e]=Q.at(ye,1.8);K.box(S+Se,.45,b+_e,1.3,.6,1.3,Be.concrete),_(S+Se,b+_e,.75)}}),oe==="D")if(e()<.22){T(S,b,24,24),r.push({name:Ca[N++%Ca.length],x:S,z:b+Zt+3.4,kind:"office"});for(let[Q,j]of[[-16,-16],[16,16],[-16,16],[16,-16]])_(S+Q,b+j,.9);o.push([S+15.5,b])}else{for(let Q of[-1,1])for(let j of[-1,1])T(S+Q*10.6,b+j*10.6,at(e,11,13.5),at(e,11,13.5)),Q===j&&r.push({name:Ca[N++%Ca.length],x:S+Q*10.6,z:b+j*(Zt+3.4),kind:"office"});C("crate",S+2,b+6),C("crate",S-2.2,b-7),C("bin",S+7,b+2),o.push([S,b])}else if(oe==="C"){let Q=Math.floor(e()*4);for(let j=0;j<4;j++)j===Q?I(S,b,j,0):(I(S,b,j,-4.2),I(S,b,j,4.2));for(let[j,ye]of[[-1,-1],[1,-1],[-1,1],[1,1]])e()<.5?w(S+j*13.5,b+ye*13.5,Ut(e,Aa)):_(S+j*14,b+ye*14,1),A(S+j*11,b+ye*17,.8);C("crate",S-4,b+3),C("crate",S-4,b+4.4),C("crate",S+4,b-4),o.push([S,b])}else if(oe==="R"){let Q=Gf[B++%Gf.length];for(let j of[0,2])for(let ye of[-9.6,9.6])J(S,b,j,ye,Q);for(let j of[1,3])J(S,b,j,0,Q);s.push({x:S,z:b,w:38,d:38}),_(S,b,1.25);for(let j=0;j<5;j++)A(S+at(e,-5,5),b+at(e,-5,5),at(e,.5,.9));o.push([S+3.5,b-3.5])}else if(oe==="P"){s.push({x:S,z:b,w:38,d:38}),d.plane(S,is+.008,b,38,6,Be.path),d.plane(S,is+.012,b,6,38,Be.path);let Q=S+10,j=b-10;d.add(new ra(1,20).rotateX(-Math.PI/2).toNonIndexed(),Q,is+.016,j,6.4,1,6.4,Be.water);for(let ye=0;ye<18;ye++){let Se=ye/18*xn;K.ball(Q+Math.cos(Se)*6.5,.3,j+Math.sin(Se)*6.5,.55,11120056,.7)}t.circle(Q,j,6.6,.5);for(let[ye,Se]of[[-15,-15],[-8,-13],[-14,-7],[-16,12],[-9,16],[-8,8],[8,9],[15,15],[16,7],[7,16],[17,-17],[-17,-1.5-3]])_(S+ye,b+Se,at(e,.9,1.35));E(S-4.2,b+9,Math.PI/2),E(S+9,b+4.2,Math.PI),E(S-10,b-4.2,0);for(let ye=0;ye<40;ye++){let Se=at(e,4,18)*(e()<.5?-1:1),_e=at(e,4,18);K.ball(S+Se,.3,b+_e,.16,Ut(e,[16740241,16765503,16777215,11766015]))}o.push([S-13,b+3.5],[S+3.5,b-16]),r.push({name:"Greenleaf Park",x:S,z:b+Zt+3.4,kind:"park"})}else if(oe==="Z"){for(let Q=-3;Q<=3;Q++)for(let j=-3;j<=3;j++)(Q+j)%2&&d.plane(S+Q*5.4,is+.006,b+j*5.4,5.4,5.4,15982013);K.cyl(S,.6,b,5.4,5.8,1,Be.white,12),K.cyl(S,1.12,b,4.8,4.8,.12,Be.water,12),K.cyl(S,2.4,b,.7,1,2.6,Be.white,8),K.cyl(S,3.8,b,2.2,1,.55,Be.white,10),K.cyl(S,4.12,b,1.9,1.9,.1,Be.water,10),K.cyl(S,4.9,b,.25,.4,1.5,Be.white,6),K.ball(S,5.9,b,.55,Be.yellow,1,1),t.circle(S,b,5.8),i.push({x:S,z:b,w:9,d:9,color:Be.water});for(let[Q,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])_(S+Q*16,b+j*16,1.2),w(S+Q*12,b+j*14.5,Ut(e,Aa)),E(S+Q*10,b+j*4,Q*Math.PI/-2);o.push([S+9,b],[S-9,b]),r.push({name:"Fountain Plaza",x:S,z:b-Zt-3.4,kind:"park"})}else if(oe==="W"){let Q=b-10.5;K.box(S,4.2,Q,30,8.4,13,5793702),K.roof(S,8.4,Q,31,2.4,14,3489126);for(let j of[-9,0,9]){K.box(S+j,2.4,Q+6.55,6,4.6,.15,14146534);for(let ye=0;ye<6;ye++)K.box(S+j,.8+ye*.75,Q+6.65,6,.08,.06,10133941);u.box(S+j,5.2,Q+6.75,1.4,.22,.2,16777215)}K.box(S,6.6,Q+6.6,15,1.9,.2,Be.yellow),K.box(S,6.6,Q+6.75,1.35,1.35,.15,Be.wood),K.box(S,6.6,Q+6.84,.24,1.35,.05,Be.white);for(let j of[-1,1])for(let ye=0;ye<3;ye++)K.box(S+j*(2.2+ye*1.5),6.6,Q+6.75,1,.35,.1,3489126);t.box(S,Q,30,13,11),i.push({x:S,z:Q,w:30,d:13,color:5793702});for(let j=-2;j<=2;j++)d.plane(S+j*5.2-2.6,is+.008,b+3.5,.18,7,Be.line);for(let j=0;j<9;j++){let ye=S+14+j%3*1.6-1,Se=b-1+Math.floor(j/3)*1.7;K.box(ye,.85,Se,1.35,1.35,1.35,Be.wood),K.box(ye,1.54,Se,.25,.04,1.36,Be.white)}t.box(S+14.6,b+.7,4.8,5),C("cone",S-12,b+6),C("cone",S-12,b+9),C("cone",S-12,b+12),C("crate",S-15,b),_(S-17,b+17,1),_(S+17,b+17,1),r.push({name:"Rush Depot",x:S,z:b+Zt+3.4,kind:"depot"})}}let re=434;d.plane(0,0,0,re,re,Be.asphalt);for(let F=0;F<=7;F++){let G=mt(F);for(let oe=0;oe<7;oe++){let S=mt(oe)+14/2,b=46;for(let H=5;H<b-4;H+=4)f.plane(G,.025,S+H+.5,.28,2.2,Be.yellow),f.plane(S+H+.5,.025,G,2.2,.28,Be.yellow);for(let H of[-6.4,6.4])f.plane(G+H,.024,S+b/2,.16,b,Be.line),f.plane(S+b/2,.024,G+H,b,.16,Be.line);for(let[H,K]of[[S,1],[S+b,-1]]){for(let Q=-5.2;Q<=5.3;Q+=1.3)f.plane(G+Q,.027,H+K*1.7,.7,2.6,Be.line),f.plane(H+K*1.7,.027,G+Q,2.6,.7,Be.line);f.plane(G+K*3.4,.028,H+K*4,6,.4,Be.line),f.plane(H+K*4,.028,G-K*3.4,.4,6,Be.line)}}}let te={z:new Pt({color:3407735}),x:new Pt({color:16726843})},ge=new ct,Ie=new ct;for(let F=1;F<7;F++)for(let G=1;G<7;G++)for(let oe of[-1,1]){let S=mt(F)+oe*7.6,b=mt(G)+oe*7.6,H=h(S,b).solid;H.cyl(S,2.2,b,.12,.16,4.4,Be.pole,6),H.box(S,4.7,b,.7,.95,.7,2303546);for(let K of[-1,1])ge.box(S,4.7,b+K*.37,.34,.34,.08,16777215),Ie.box(S+K*.37,4.7,b,.08,.34,.34,16777215);t.circle(S,b,.2)}let q=210+14/2;for(let F of[-1,1]){d.box(0,.06,F*(q+3.5),(q+7)*2,.12,7,Be.sidewalk),d.box(F*(q+3.5),.061,0,7,.12,q*2,Be.sidewalk);for(let G=-224;G<224;G+=4){let oe=Math.round((G+224)/4)%2?Be.white:15225418;h(G,F*224).solid.box(G+2,.55,F*(224+.4),3.96,.9,.8,oe),h(F*224,G).solid.box(F*(224+.4),.55,G+2,.8,.9,3.96,oe)}d.box(0,-.4,F*236,496,.6,22,Be.sand),d.box(F*236,-.401,0,22,.6,450,Be.sand);for(let G=-200;G<=200;G+=27)M(G+at(e,-6,6),F*(224+at(e,6,16))),M(F*(224+at(e,6,16)),G+at(e,-6,6))}o.push([q+3,q+3],[-q-3,q+3],[q+3,-q-3],[-q-3,-q-3],[0,-q-3.5],[q+3.5,30],[-q-3.5,-30]);let k=new ct;for(let F=0;F<26;F++){let G=F/26*xn+at(e,-.1,.1),oe=at(e,430,560),S=at(e,14,36),b=Math.cos(G)*oe,H=Math.sin(G)*oe;k.cyl(b,S/2-3,H,S*.7,S*2.4,S,6263160,9),k.ball(b,S-5,H,S*.75,6988655,.55,1),k.ball(b+S*1.1,S*.3,H-S*.6,S*.9,5604703,.6,1)}for(let F=0;F<12;F++){let G=at(e,0,xn),oe=at(e,285,360),S=Math.cos(G)*oe,b=Math.sin(G)*oe;k.box(S,0,b,7,1.6,2.8,Ut(e,Aa),G),k.cyl(S,3.6,b,.12,.12,6,Be.white,5),k.cyl(S+Math.cos(G),4,b-Math.sin(G),.05,1.9,4.6,Be.white,3)}let ne=new Xt;for(let F of l)F.solid.empty||ne.add(F.solid.mesh(c.solid,{cast:!0,receive:!0})),F.glass.empty||ne.add(F.glass.mesh(c.glass)),F.lit.empty||ne.add(F.lit.mesh(c.lit));ne.add(d.mesh(c.ground,{receive:!0}));let ve=new nn({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});ne.add(f.mesh(ve,{receive:!0})),ne.add(k.mesh(c.solid)),ne.add(u.mesh(c.lamp)),ne.add(ge.mesh(te.z)),ne.add(Ie.mesh(te.x));let me=new At;me.setAttribute("position",new dt(m,3)),me.setAttribute("uv",new dt(p,2)),me.computeVertexNormals();let pe=new Pt({map:x.texture});ne.add(new lt(me,pe));let Te=new Pt({map:jv("rgba(255,214,140,0.85)"),transparent:!0,opacity:0,depthWrite:!1,blending:zs}),Ae=new Ws(new Pn(11,11).rotateX(-Math.PI/2),Te,g.length),D=new pt;g.forEach(([F,G],oe)=>Ae.setMatrixAt(oe,D.makeTranslation(F,.16+.06,G))),Ae.visible=!1,ne.add(Ae),ne.matrixAutoUpdate=!1,ne.traverse(F=>{F.updateMatrix(),F.matrixAutoUpdate=!1}),n.add(ne);let ee={value:0},ae=new ci({color:Be.water,flatShading:!0,shininess:70,specular:5601177});ae.onBeforeCompile=F=>{F.uniforms.uTime=ee,F.vertexShader=`uniform float uTime;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       transformed.y += sin(position.x * 0.09 + uTime * 1.3) * 0.28 + cos(position.z * 0.11 + uTime) * 0.28;`)};let le=new lt(new Pn(1800,1800,130,130).rotateX(-Math.PI/2),ae);le.position.y=-1.15,n.add(le);let de=o.filter(([F,G])=>!t.blocked(F,G,1.2));for(let F=de.length-1;F>0;F--){let G=Math.floor(e()*(F+1));[de[F],de[G]]=[de[G],de[F]]}let Re=de.slice(0,Ci);return{group:ne,colliders:t,footprints:i,greens:s,addresses:r,tokenSpots:Re,knockables:a,lightMats:te,materials:c,pools:Ae,signMaterial:pe,spawn:{x:0,z:mt(5)+60/2+9,heading:0},update(F){ee.value=F}}}function Zv(){let n=new ct().box(0,.06,0,.75,.12,.75,2830402).cyl(0,.62,0,.07,.3,1,16742938,8).cyl(0,.66,0,.16,.21,.2,16777215,8),e=new ct().cyl(0,.45,0,.24,.28,.9,15221311,8).ball(0,.92,0,.26,15221311).box(0,.55,0,.75,.2,.2,12857390).cyl(0,.07,0,.36,.36,.14,12857390,8),t=new ct().cyl(0,.55,0,.42,.34,1.1,4034411,9).cyl(0,1.16,0,.47,.47,.13,2910799,9),i=new ct().box(0,.6,0,1.15,1.15,1.15,13209426).box(0,1.19,0,.22,.03,1.16,16181185).box(0,.6,.585,1.16,.18,.02,10250808).box(0,.6,-.585,1.16,.18,.02,10250808),s=new ct().box(0,.45,0,.12,.9,.12,7031350).box(0,1.05,0,.5,.42,.75,3108817).box(.28,1.25,.1,.05,.34,.12,15221311);return{cone:n,hydrant:e,bin:t,crate:i,mailbox:s}}function Xf(n,e){let t=Zv(),i=new nn({vertexColors:!0,flatShading:!0}),s={},r={},o=e.map(l=>{var d;let h=r[l.type]=((d=r[l.type])!=null?d:-1)+1;return Dt(ft({},l),{index:h,hx:l.x,hy:l.y,hz:l.z,vx:0,vy:0,vz:0,rx:0,ry:(l.x*7.3+l.z)%6.28,rz:0,wx:0,wz:0,state:0,t:0})});for(let[l,h]of Object.entries(r)){let d=new Ws(t[l].build(),i,h+1);d.instanceMatrix.setUsage(Dr),d.castShadow=!0,d.frustumCulled=!1,s[l]=d,n.add(d)}let a=new $t,c=l=>{a.position.set(l.x,l.y,l.z),a.rotation.set(l.rx,l.ry,l.rz),a.scale.setScalar(l.state===2?0:1),a.updateMatrix(),s[l.type].setMatrixAt(l.index,a.matrix),s[l.type].instanceMatrix.needsUpdate=!0};return o.forEach(c),{items:o,collide(l,h,d,f,u){let g=[];for(let x of o){if(x.state!==0)continue;let m=x.x-l,p=x.z-h,v=d+.45;if(m*m+p*p>v*v)continue;let _=Math.hypot(f,u),M=Math.hypot(m,p)||1;x.state=1,x.t=0,x.vx=f*.75+m/M*4,x.vz=u*.75+p/M*4,x.vy=3+_*.22,x.wx=(Math.random()-.5)*14,x.wz=(Math.random()-.5)*14,g.push(x)}return g},update(l,h,d){for(let f of o)f.state!==0&&(f.t+=l,f.state===1?(f.vy-=22*l,f.x+=f.vx*l,f.y+=f.vy*l,f.z+=f.vz*l,f.rx+=f.wx*l,f.rz+=f.wz*l,f.y<.25&&(f.y=.25,f.vy=Math.abs(f.vy)*.35,f.vx*=.65,f.vz*=.65,f.wx*=.6,f.wz*=.6),f.t>3.5&&(f.state=2),c(f)):f.t>25&&Math.hypot(f.hx-h,f.hz-d)>60&&(Object.assign(f,{x:f.hx,y:f.hy,z:f.hz,rx:0,rz:0,state:0}),c(f)))},reset(){for(let l of o)Object.assign(l,{x:l.hx,y:l.hy,z:l.hz,rx:0,rz:0,state:0,t:0}),c(l)}}}var Jv={day:{top:4038640,horizon:12905727,sun:16773848,sunIntensity:2.3,sunDir:[.45,.82,.35],hemiSky:13625599,hemiGround:9273198,hemi:1.45,window:5013422,lamp:16052710,pools:0,fog:[150,460],cloud:16777215,stars:0},sunset:{top:4934302,horizon:16756858,sun:16753756,sunIntensity:2.35,sunDir:[.78,.4,.25],hemiSky:16763328,hemiGround:6967930,hemi:1.35,window:16761707,lamp:16769697,pools:.3,fog:[140,440],cloud:16764868,stars:0},night:{top:725040,horizon:3490170,sun:10204415,sunIntensity:.85,sunDir:[-.4,.75,.4],hemiSky:7833560,hemiGround:2828872,hemi:1.05,window:16767352,lamp:16773304,pools:.85,fog:[110,390],cloud:4015996,stars:1}};function qf(n,e){let t=new ua(16777215,2);t.shadow.mapSize.set(2048,2048);let i=t.shadow.camera;i.left=i.bottom=-70,i.right=i.top=70,i.near=10,i.far=260,t.shadow.bias=-4e-4,t.shadow.normalBias=.04,n.add(t,t.target);let s=new ha(16777215,4473924,1.4);n.add(s),n.fog=new Jo(16777215,150,460);let r={top:{value:new tt},horizon:{value:new tt}},o=new lt(new ca(800,24,12),new gn({uniforms:r,vertexShader:`varying vec3 vPos; void main() {
        vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 horizon; varying vec3 vPos;
        void main() {
          float h = clamp(normalize(vPos).y * 2.2, 0.0, 1.0);
          gl_FragColor = vec4(mix(horizon, top, pow(h, 0.7)), 1.0);
          #include <colorspace_fragment>
        }`,side:qt,depthWrite:!1,fog:!1}));o.renderOrder=-2,n.add(o);let a=er(77),c=[];for(let p=0;p<500;p++){let v=a()*xn,_=at(a,.12,1),M=Math.sqrt(1-_*_);c.push(Math.cos(v)*M*700,_*700,Math.sin(v)*M*700)}let l=new At;l.setAttribute("position",new dt(c,3));let h=new Xs(l,new Ar({color:16777215,size:2,sizeAttenuation:!1,fog:!1}));n.add(h);let d=new ct;for(let p=0;p<30;p++){let v=a()*xn,_=at(a,90,520),M=Math.cos(v)*_,A=Math.sin(v)*_,E=at(a,85,140);for(let w=0;w<5;w++)d.ball(M+at(a,-14,14),E+at(a,-2,3),A+at(a,-6,6),at(a,6,13),16777215,.55,1)}let f=new nn({flatShading:!0,emissive:3355448,fog:!1}),u=d.mesh(f);n.add(u);let g=new X,x="day",m=p=>{let v=Jv[p];x=p,r.top.value.set(v.top),r.horizon.value.set(v.horizon),n.fog.color.set(v.horizon),n.fog.near=v.fog[0],n.fog.far=v.fog[1],t.color.set(v.sun),t.intensity=v.sunIntensity,g.fromArray(v.sunDir).normalize(),s.color.set(v.hemiSky),s.groundColor.set(v.hemiGround),s.intensity=v.hemi,e.materials.lit.color.set(v.window),e.materials.lamp.color.set(v.lamp),e.pools.material.opacity=v.pools,e.pools.visible=v.pools>0,e.signMaterial.color.set(p==="day"?15263976:16777215),f.color.set(v.cloud),f.emissive.set(v.cloud).multiplyScalar(.55),h.visible=v.stars>0};return m("day"),{sun:t,apply:m,get preset(){return x},setShadows(p){var v;t.castShadow=p>0,p&&t.shadow.mapSize.x!==p&&(t.shadow.mapSize.set(p,p),(v=t.shadow.map)==null||v.dispose(),t.shadow.map=null)},update(p,v,_){let M=140/t.shadow.mapSize.x,A=Math.round(v.x/M)*M,E=Math.round(v.z/M)*M;t.target.position.set(A,0,E),t.position.set(A+g.x*120,g.y*120,E+g.z*120),o.position.copy(_.position),h.position.copy(_.position),u.rotation.y=p*.004}}}var Tt=2501437,Hn=6272733,Jl=10476789,Vn=16250608,Or=13226204,Nr;function Kl(){return Nr!=null||(Nr={paint:new ci({vertexColors:!0,flatShading:!0,shininess:55,specular:4473941}),head:new Pt({color:16774084})}),Nr}var $f={hatch:{r:.46,wx:.98,front:1.3,rear:-1.3},scooter:{r:.42,wx:0,front:.86,rear:-.8},pickup:{r:.56,wx:1.04,front:1.55,rear:-1.55},truck:{r:.58,wx:1.1,front:1.95,rear:-1.75},gt:{r:.46,wx:1.04,front:1.42,rear:-1.4},comet:{r:.5,wx:1.06,front:1.45,rear:-1.45},sedan:{r:.46,wx:.96,front:1.3,rear:-1.3},van:{r:.5,wx:1,front:1.45,rear:-1.45},bus:{r:.58,wx:1.15,front:2.6,rear:-2.4}};function Yf(n,e,t,i,s){let r=(a,c,l,h=.42,d=.2)=>{t.box(-a,c,l,h,d,.08,16777215),t.box(a,c,l,h,d,.08,16777215)},o=(a,c,l,h=.4,d=.2)=>{i.box(-a,c,l,h,d,.08,16777215),i.box(a,c,l,h,d,.08,16777215)};switch(n){case"hatch":case"sedan":{let a=n==="sedan";e.box(0,.78,0,2.05,.66,3.95,s),e.box(0,1.15,1.35,1.95,.18,1.2,s,0,.09),e.box(0,1.47,a?-.2:-.45,1.86,.72,a?1.9:2.25,Hn),e.box(0,1.88,a?-.25:-.5,1.92,.14,a?1.75:2.15,s);for(let l of[.6,-.5,a?-1.1:-1.55])e.box(0,1.47,l,1.92,.74,.13,s);e.box(0,1.49,a?.77:.69,1.68,.52,.04,Jl),e.box(0,.55,2.02,2.1,.32,.18,Tt),e.box(0,.55,-2.02,2.1,.32,.18,Tt),e.box(0,.84,2,.8,.22,.05,Tt),e.box(-1.1,1.25,.75,.2,.18,.28,s),e.box(1.1,1.25,.75,.2,.18,.28,s);let c=a?-1.18:-1.63;return e.box(0,1.52,c,1.62,.48,.04,Hn),e.box(0,.86,-1.995,.66,.24,.03,Vn),e.box(0,1.08,-1.99,2.07,.06,.02,Tt),e.box(0,1.95,c+.12,1.2,.08,.3,Tt),r(.7,.88,1.99),o(.76,.9,-1.99),{cargo:[0,1.95,-.6]}}case"scooter":{e.box(0,.62,-.15,.45,.24,1.5,Tt),e.box(0,.86,-.62,.66,.46,.95,s),e.box(0,1.15,-.48,.5,.13,.85,Tt),e.box(0,.9,.68,.66,.85,.22,s,0,-.22),e.box(0,.86,.86,.3,.16,.5,s),e.cyl(0,1.43,.6,.06,.06,.55,Or,6,-.22),e.box(0,1.69,.52,.95,.09,.09,Tt),e.box(0,1.62,-.22,.55,.75,.38,3108817,0,.24),e.ball(0,2.25,-.08,.29,15845283,1,1),e.ball(0,2.36,-.1,.34,s,.75,1),e.box(0,2.27,.18,.42,.12,.08,Hn);for(let a of[-.33,.33])e.box(a,1.7,.14,.13,.13,.75,3108817,0,.12),e.box(a*.65,1.2,.05,.17,.17,.62,Tt),e.box(a*.65,.92,.36,.16,.55,.17,Tt);return r(.1,1.22,.84,.18,.2),o(.2,.92,-1.12,.18,.14),{cargo:[0,1.1,-1.05],cargoScale:.65}}case"pickup":{e.box(0,.98,0,2.2,.62,4.7,s),e.box(0,1.33,1.65,2.12,.28,1.35,s),e.box(0,1.75,.35,2.05,.85,1.45,Hn),e.box(0,2.24,.3,2.14,.16,1.5,s);for(let a of[1.07,.3,-.38])e.box(0,1.75,a,2.11,.87,.13,s);e.box(0,1.79,1.15,1.82,.62,.04,Jl);for(let a of[-1.02,1.02])e.box(a,1.55,-1.45,.16,.55,1.8,s);return e.box(0,1.55,-2.28,2.2,.55,.16,s),e.box(0,1.31,-1.42,1.9,.05,1.75,Tt),e.box(0,.72,2.4,2.3,.4,.24,Or),e.box(0,.72,-2.4,2.3,.36,.2,Tt),e.box(0,1.15,2.36,1.05,.34,.05,Tt),e.box(0,2.42,.3,1.2,.18,.3,16757278),e.box(0,1.88,-.46,1.75,.5,.04,Hn),e.box(0,1.5,-2.37,.85,.12,.03,Tt),e.box(0,.98,-2.36,.66,.22,.03,Vn),r(.78,1.18,2.36),o(.9,1.5,-2.37,.22,.38),{cargo:[0,1.4,-1.45]}}case"truck":{e.box(0,.84,-.1,2,.34,5.5,Tt),e.box(0,1.75,2.05,2.35,1.5,1.65,s),e.box(0,2.15,2.6,2.2,.66,.62,Hn),e.box(0,2.17,1.95,2.38,.6,.85,Hn),e.box(0,2.58,2.03,2.4,.18,1.72,s),e.box(0,2.35,-.85,2.45,2.45,3.9,Vn);for(let a of[-1.24,1.24])e.box(a,1.85,-.85,.03,.5,3.9,s),e.box(a,2.75,-.85,.03,.9,.9,12618324),e.box(a*1.003,2.75,-.85,.035,.9,.18,16773583);e.box(0,3.62,-.85,2.5,.12,3.95,s),e.box(0,.9,2.92,2.4,.42,.2,Or),e.box(0,1.45,2.89,1.2,.46,.05,Tt),e.box(0,2.35,-2.81,.06,2.3,.02,Or),e.box(0,1.3,-2.81,2.3,.22,.02,s);for(let a of[-.16,.16])e.box(a,2.2,-2.83,.07,.5,.03,Tt);return r(.82,1.4,2.89),o(.9,.86,-2.87,.36,.22),{cargo:[0,3.68,-1.1]}}case"gt":{e.box(0,.66,0,2.15,.48,4.35,s),e.box(0,.94,1.3,2.05,.18,1.6,s,0,.1),e.box(0,1,-1.45,2.12,.28,1.35,s),e.box(0,1.2,-.25,1.7,.5,1.75,Hn),e.box(0,1.48,-.42,1.55,.13,1.15,s),e.box(0,1.2,.6,1.76,.12,.18,s),e.box(0,1.25,.7,1.5,.36,.04,Jl),e.box(0,1.2,-1.02,1.76,.5,.2,s),e.box(0,1.5,-2.02,2.2,.09,.5,Tt);for(let a of[-.7,.7])e.box(a,1.28,-1.98,.12,.38,.2,Tt);for(let a of[-.32,.32])e.box(a,.912,.35,.24,.02,4,Vn);for(let a of[-.32,.32])e.box(a,1.56,-.42,.24,.02,1.16,Vn);return e.box(0,.45,2.2,2.2,.22,.3,Tt),e.box(0,.48,-2.2,2.1,.26,.2,Tt),r(.72,.76,2.18,.55,.13),o(.66,.92,-2.19,.66,.12),{cargo:[0,1.58,-.45],cargoScale:.8}}case"comet":{e.box(0,.82,0,2.2,.68,4.3,Vn),e.box(0,.6,0,2.26,.26,3.2,s),e.box(0,1.22,1.55,2.05,.28,1.2,Vn,0,.24),e.box(0,1.53,-.2,2,.76,2.5,2439779),e.box(0,1.98,-.4,1.86,.17,2.15,Vn),e.box(0,1.53,-1.55,2.08,.8,.35,s);for(let a of[-1.12,1.12])e.box(a,1.12,-.1,.05,.12,3.9,s);return e.box(0,2.13,-1.3,1.5,.12,.34,s),e.box(0,.5,2.18,2,.24,.14,Tt),t.box(0,.98,2.17,1.9,.11,.06,16777215),i.box(0,1.06,-2.17,2,.11,.06,16777215),{cargo:[0,2.08,-.2],cargoScale:.85}}case"van":return e.box(0,1.45,-.35,2.15,1.9,3.5,s),e.box(0,1.05,1.8,2.1,1.1,.95,s),e.box(0,1.9,1.55,2,.65,.65,Hn),e.box(0,1.75,-.35,2.18,.22,3.5,Vn),e.box(0,.62,2.32,2.18,.34,.16,Tt),e.box(0,.62,-2.14,2.18,.34,.16,Tt),r(.72,1.15,2.3),o(.85,1,-2.12,.24,.5),{cargo:[0,2.45,-.4]};case"bus":{e.box(0,1.85,0,2.5,2.4,7.6,s),e.box(0,2.25,0,2.53,.85,7,Hn);for(let a=-2.6;a<=2.7;a+=1.3)e.box(0,2.25,a,2.56,.88,.14,s);return e.box(0,2.15,3.79,2.3,1.15,.08,Hn),e.box(0,3.12,0,2.35,.2,7.3,Vn),e.box(0,1.2,0,2.54,.2,7.6,Vn),r(.85,1.05,3.82),o(.95,1.2,-3.82,.24,.5),{cargo:[0,3.2,0]}}default:throw new Error(`Unknown vehicle ${n}`)}}function jf(n,e,t,i,s,r){n.cyl(e,t,i,s,s,r,Tt,12,0,0,Math.PI/2),n.cyl(e,t,i,s*.56,s*.56,r+.04,Or,8,0,0,Math.PI/2),n.box(e,t,i,r+.07,s*.9,s*.17,9015715)}function Pa(n,e){var _;let t=$f[n],{paint:i,head:s}=Kl(),r=new Xt,o=new Xt;r.add(o);let a=new ct,c=new ct,l=new ct,h=Yf(n,a,c,l,e);o.add(a.mesh(i,{cast:!0,receive:!0})),o.add(c.mesh(s));let d=new Pt({color:10033954});o.add(l.mesh(d));let f=[],u=new ct,g=n==="scooter"?.24:.36;jf(u,0,0,0,t.r,g);let x=u.build();for(let[M,A]of[[t.front,!0],[t.rear,!1]])for(let E of t.wx?[-t.wx,t.wx]:[0]){let w=new Xt;w.position.set(E,t.r,M);let C=new lt(x,i);C.castShadow=!0,w.add(C),r.add(w),f.push({pivot:w,mesh:C,front:A,x:E,z:M})}let m=new lt(new ct().box(0,.34,0,.82,.66,.82,13867612).box(0,.675,0,.16,.02,.84,16773583).box(0,.34,.412,.16,.66,.01,16773583).build(),i),p=(_=h.cargoScale)!=null?_:1,v=[];for(let M=0;M<5;M++){let A=m.clone(),[E,w,C]=h.cargo,U=M>=3,y=U?M-3:M,T=n==="scooter"?[[0,0],[0,0],[0,0]]:[[0,.1],[-.42,-.75],[.42,-.75]];A.position.set(E+T[y][0],w+(U?.68*p:0)+(n==="scooter"?M*.66*p:0),C+T[y][1]),A.scale.setScalar(p),A.rotation.y=(M%2?1:-1)*.12,A.castShadow=!0,A.visible=!1,o.add(A),v.push(A)}return{root:r,body:o,wheels:f,parcels:v,tailMat:d,spec:t}}function La(n){let e=new Set;n.root.traverse(t=>{t.isMesh&&e.add(t.geometry)});for(let t of e)t.dispose();n.tailMat.dispose()}function Zf(n,e){let t=$f[n],{paint:i,head:s}=Kl(),r=new Xt,o=new ct,a=new ct,c=new ct;Yf(n,o,a,c,e);let l=c.build(),h=new tt(14232628),d=l.attributes.color;for(let u=0;u<d.count;u++)d.setXYZ(u,h.r,h.g,h.b);o.add(l,0,0,0,1,1,1,14232628),l.dispose(),r.add(o.mesh(i,{cast:!0})),r.add(a.mesh(s));let f=[];for(let u of[t.front,t.rear]){let g=new ct;for(let m of[-t.wx,t.wx])jf(g,m,0,0,t.r,.34);let x=g.mesh(i);x.position.set(0,t.r,u),r.add(x),f.push(x)}return{root:r,axles:f,spec:t}}function Jf(n,e,t,i){let{paint:s}=Kl(),r=new ct;return r.box(-.17,.34,0,.22,.68,.26,e),r.box(.17,.34,0,.22,.68,.26,e),r.box(0,1.02,0,.66,.72,.4,n),r.box(-.43,1.06,0,.16,.6,.2,n),r.box(.43,1.06,0,.16,.6,.2,n),r.ball(0,1.68,0,.29,t,1,1),r.ball(0,1.82,-.04,.31,i,.65,1),r.mesh(s,{cast:!0})}var Kf={sedan:4,hatch:4,van:4.4,pickup:4.8,bus:7.7};var yn=7.5,Gn=2,Pi=4.6,Ql=[];function eh(n,e){for(let t of Ql){let i=n-t.x,s=e-t.z,r=i*t.dx+s*t.dz;if(r<0||r>yn||Math.abs(s*t.dx-i*t.dz)>Pi/2)continue;let o=r/yn;return{h:.16+Gn*o,t:o,slope:Gn/yn,dx:t.dx,dz:t.dz}}return null}function Kv(){let n=[];return Js.forEach((e,t)=>[...e].forEach((i,s)=>{let r=mt(s)+60/2,o=mt(t)+60/2;i==="P"?n.push([r-15.5,o,1,0],[r,o-15.5,0,1]):i==="Z"&&n.push([r-17.5,o+9.5,1,0],[r+17.5,o-9.5,-1,0])})),n}function Qf(n,e){let t=new ct,i=Math.hypot(yn,Gn),s=-Math.atan2(Gn,yn);for(let[o,a,c,l]of Kv()){Ql.push({x:o,z:a,dx:c,dz:l}),t.base=new pt().makeRotationY(Math.atan2(c,l)).setPosition(o,.16,a),t.box(0,Gn/2-.08,yn/2,Pi,.22,i,16762161,0,s);for(let f of[.2,.45,.7,.92])t.box(0,Gn*f+.05,yn*f,Pi*.92,.04,.34,1910579,0,s);t.box(0,Gn/2-.1,yn-.12,Pi,Gn-.1,.18,3885662);for(let f of[-1,1])t.box(f*(Pi/2-.15),Gn/4,yn*.5,.25,Gn/2,.25,3885662),t.box(f*(Pi/2+.05),Gn*.45,yn*.55,.12,.12,i*.9,15262422,0,s);t.base=null;let h=o+c*yn/2,d=a+l*yn/2;e.footprints.push({x:h,z:d,w:c?yn:Pi,d:c?Pi:yn,color:16762161})}let r=t.mesh(new nn({vertexColors:!0,flatShading:!0}),{cast:!0,receive:!0});return r.matrixAutoUpdate=!1,n.add(r),{list:Ql,mesh:r}}var Qv=18;function In(n,e){let t=Math.floor((n+210)/60),i=Math.floor((e+210)/60);if(t<0||i<0||t>=7||i>=7)return Math.max(Math.abs(n),Math.abs(e))>210+14/2?.12:0;let s=n+210-t*60,r=e+210-i*60;if(!(s>14/2&&s<60-14/2&&r>14/2&&r<60-14/2))return 0;let a=eh(n,e);return a?a.h:.16}function eb(n,e){var r;if(In(n,e)===0)return!1;let t=Math.floor((n+210)/60),i=Math.floor((e+210)/60),s=(r=Js[i])==null?void 0:r[t];return s==="P"||s==="R"}var sr=class{constructor(e,t){this.scene=e,this.colliders=t,this.model=null,this.stats=null,this.vehicle=null,this.x=0,this.z=0,this.y=0,this.heading=0,this.vx=0,this.vz=0,this.yawRate=0,this.boost=1,this.roll=0,this.pitch=0,this.bump=0,this.bumpVel=0,this.steerVisual=0,this.forwardSpeed=0,this.lateralSpeed=0,this.boosting=!1,this.drifting=!1,this.braking=!1,this.air=!1,this.onRamp=!1,this.height=0,this.vy=0,this.lift=0,this.rampPitch=0,this.airTime=0,this.lastAirTime=0,this.landing=0}setVehicle(e,t,i){this.model&&(this.scene.remove(this.model.root),La(this.model)),this.vehicle=e,this.stats=t,this.model=Pa(e.id,i),this.scene.add(this.model.root),this.syncModel(0)}place(e,t,i){Object.assign(this,{x:e,z:t,heading:i,vx:0,vz:0,yawRate:0,roll:0,pitch:0,bump:0,bumpVel:0}),this.forwardSpeed=this.lateralSpeed=this.steerVisual=0,this.boosting=this.drifting=this.braking=!1,this.y=In(e,t),Object.assign(this,{air:!1,onRamp:!1,height:this.y,vy:0,lift:0,airTime:0,landing:0}),this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}get radius(){return this.vehicle.width/2}circles(){let e=this.vehicle.width/2,t=Math.max(0,this.vehicle.length/2-e),i=Math.sin(this.heading),s=Math.cos(this.heading),r=[],o=t>1.4?3:2;for(let a=0;a<o;a++){let c=-t+2*t*a/(o-1);r.push({x:this.x+i*c,z:this.z+s*c,o:c,r:e})}return r}step(e,t){this.air&&(t={throttle:0,brake:0,steer:t.steer*.3,handbrake:!1,boost:!1});let i=this.stats,s=Math.sin(this.heading),r=Math.cos(this.heading),o=-r,a=s,c=this.vx*s+this.vz*r,l=this.vx*o+this.vz*a,h=eb(this.x,this.z);this.boosting=t.boost&&this.boost>.02&&c>-1;let d=i.speed*(this.boosting?1.3:1)*(h?.82:1);this.braking=!1,t.throttle&&(c<-.5?(c+=32*e,this.braking=!0):c<d&&(c+=i.accel*(1-.65*Ke(c/d,0,1)**2)*e)),t.brake&&(c>.6?(c-=30*e,this.braking=!0):c>-8&&(c-=i.accel*.65*e)),this.boosting?(c<d&&(c+=14*e),this.boost=Math.max(0,this.boost-e/i.boostTime)):this.boost=Math.min(1,this.boost+i.boostRegen*e),c>d&&(c-=(c-d)*St(1.6,e)),!t.throttle&&!t.brake&&(c*=Math.exp(-.45*e),Math.abs(c)<2&&(c-=Ke(c,-3*e,3*e)));let f=this.air?.05:t.handbrake?1.7:i.grip*(h?.75:1),u=Math.abs(l);l*=Math.exp(-f*e),t.handbrake?c*=Math.exp(-.5*e):c+=Math.sign(c)*(u-Math.abs(l))*.35;let g=Ke(Math.abs(c)/8,0,1),x=1-.32*Ke(Math.abs(c)/i.speed,0,1),m=-t.steer*i.turn*g*x*Math.sign(c||1)*(t.handbrake?1.45:1);this.yawRate+=(m-this.yawRate)*St(t.handbrake?7:12,e),this.heading=_n(this.heading+this.yawRate*e),this.vx=s*c+o*l,this.vz=r*c+a*l;let p=this.x,v=this.z;this.x+=this.vx*e,this.z+=this.vz*e;let _=this.vertical(e,p,v),M=this.vx*Math.sin(this.heading)+this.vz*Math.cos(this.heading),A=-this.vx*Math.cos(this.heading)+this.vz*Math.sin(this.heading);return this.forwardSpeed=M,this.lateralSpeed=A,this.drifting=Math.abs(A)>3.2&&Math.abs(M)>6,this.drifting&&(this.boost=Math.min(1,this.boost+.16*e)),this.collide()||_}vertical(e,t,i){if(this.air){this.airTime+=e,this.vy-=Qv*e,this.height+=this.vy*e;let r=In(this.x,this.z);return this.height<=r&&(this.landing=Math.max(.5,-this.vy),this.bumpVel+=Math.min(3,-this.vy*.12),this.lastAirTime=this.airTime,this.air=!1,this.height=r,this.vy=0),null}let s=eh(this.x,this.z);if(s){if(!this.onRamp&&s.t>.35){let a=Math.hypot(this.vx,this.vz);return this.x=t,this.z=i,this.vx*=-.2,this.vz*=-.2,a>1?{speed:a,x:this.x,z:this.z}:null}this.onRamp=!0,this.height=s.h;let r=this.vx*s.dx+this.vz*s.dz;this.lift=Math.max(0,r)*s.slope;let o=Math.sin(this.heading)*s.dx+Math.cos(this.heading)*s.dz;return this.rampPitch=-Math.atan(s.slope)*Ke(o,-1,1),null}return this.onRamp&&(this.onRamp=!1,this.height>In(this.x,this.z)+.25&&this.lift>1)?(this.air=!0,this.airTime=0,this.vy=this.lift,null):(this.height=In(this.x,this.z),null)}collide(){let e=0,t=null;for(let i=0;i<2;i++)for(let s of this.circles()){for(let o of this.colliders.query(s.x,s.z,s.r)){if(this.air&&o.h!==void 0&&this.height>o.h)continue;let a,c,l;if(o.box){let d=Ke(s.x,o.minX,o.maxX),f=Ke(s.z,o.minZ,o.maxZ),u=s.x-d,g=s.z-f,x=u*u+g*g;if(x>=s.r*s.r)continue;if(x>1e-8){let m=Math.sqrt(x);a=u/m,c=g/m,l=s.r-m}else[l,a,c]=[[s.x-o.minX,-1,0],[o.maxX-s.x,1,0],[s.z-o.minZ,0,-1],[o.maxZ-s.z,0,1]].sort((p,v)=>p[0]-v[0])[0],l+=s.r}else{let d=s.x-o.x,f=s.z-o.z,u=s.r+o.r,g=d*d+f*f;if(g>=u*u)continue;let x=Math.sqrt(g)||1e-4;a=d/x,c=f/x,l=u-x}let h=this.push(s,a,c,l);h>e&&(e=h,t={x:s.x-a*s.r,z:s.z-c*s.r})}let r=224-s.r;for(let[o,a,c]of[[s.x,-1,0],[-s.x,1,0],[s.z,0,-1],[-s.z,0,1]]){if(o<=r)continue;let l=this.push(s,a,c,o-r);l>e&&(e=l,t={x:s.x-a*s.r,z:s.z-c*s.r})}}return e?ft({speed:e},t):null}push(e,t,i,s){this.x+=t*s,this.z+=i*s,e.x+=t*s,e.z+=i*s;let r=this.vx*t+this.vz*i;if(r>=0)return 0;let o=r<-8?.35:.05;this.vx-=(1+o)*r*t,this.vz-=(1+o)*r*i,this.vx*=.992,this.vz*=.992;let a=Math.sin(this.heading),c=Math.cos(this.heading);return this.heading+=Ke((c*t-a*i)*e.o*-r*.004,-.05,.05),-r}syncModel(e){var s;let t=this.model;if(!t)return;let i=In(this.x,this.z);if(e){Math.abs(i-this.y)>.05&&this.speed>6&&(this.bumpVel+=.9),this.air||this.onRamp?this.y=this.height:this.y+=(i-this.y)*St(25,e),this.bumpVel+=(-this.bump*180-this.bumpVel*12)*e,this.bump=Ke(this.bump+this.bumpVel*e,-.2,.25);let r=(this.forwardSpeed-((s=this.lastForward)!=null?s:this.forwardSpeed))/e;this.lastForward=this.forwardSpeed;let a=this.vehicle.id==="scooter"?.42:-.075,c=Ke(this.yawRate*this.forwardSpeed/50,-1,1);this.roll+=(c*a-this.roll)*St(8,e);let l=this.air?Ke(-this.vy*.03,-.4,.4):this.onRamp?this.rampPitch:Ke(-r*.0022,-.07,.07);this.pitch+=(l-this.pitch)*St(this.air||this.onRamp?10:7,e)}else this.y=i,this.lastForward=this.forwardSpeed;t.root.position.set(this.x,this.y,this.z),t.root.rotation.y=this.heading,t.body.position.y=this.bump*.5,t.body.rotation.set(this.pitch,0,this.roll)}updateVisuals(e,t){let i=this.model;this.steerVisual+=(-t*.5-this.steerVisual)*St(12,e);let s=this.forwardSpeed/i.spec.r*e;for(let r of i.wheels)r.mesh.rotation.x+=s,r.pivot.rotation.y=r.front?this.steerVisual:0,r.pivot.rotation.z=this.vehicle.id==="scooter"?this.roll:0;i.tailMat.color.setHex(this.braking?16726832:10033954),this.syncModel(e)}setParcels(e){this.model.parcels.forEach((t,i)=>t.visible=i<e)}unstick(){let e=r=>mt(Ke(Math.round((r+210)/60),0,7)),t=e(this.x),i=e(this.z),s=210;if(Math.abs(this.x-t)<Math.abs(this.z-i)){let r=Math.cos(this.heading)>=0;this.place(t+(r?-3.4:3.4),Ke(this.z,-s,s),r?0:Math.PI)}else{let r=Math.sin(this.heading)>=0;this.place(Ke(this.x,-s,s),i+(r?3.4:-3.4),r?Math.PI/2:-Math.PI/2)}}};var tb=["sedan","sedan","hatch","hatch","van","pickup","bus"],nb=[15291983,4952034,5947790,15921902,10185683,16229440,3651759,6318207,15911244],tp=[[1,0],[-1,0],[0,1],[0,-1]],th=20;function nh(n,e){let t=n%th;return e==="x"&&(t=(t+th/2)%th),t<8?"green":t<10?"yellow":"red"}var ep={green:3534970,yellow:16762158,red:16726855};function ib(n,e,t){let i=tp.filter(([r,o])=>{if(r===-t[0]&&o===-t[1])return!1;let a=e[0]+r,c=e[1]+o;return a>=0&&c>=0&&a<=7&&c<=7}),s=i.find(([r,o])=>r===t[0]&&o===t[1]);return s&&n()<.55?s:Ut(n,i)}var ih=(n,e,t)=>[mt(n[0])+e[0]*t-e[1]*3.4,mt(n[1])+e[1]*t+e[0]*3.4];function np(n,e){let t=er(991),i=[],s=0,r=u=>{let g=[u.from[0]+u.dir[0],u.from[1]+u.dir[1]];u.to=g,u.next=ib(t,g,u.dir),u.p0=ih(u.from,u.dir,14/2),u.p1=ih(g,u.dir,-14/2),u.q2=ih(g,u.next,14/2);let x=u.next[0]===u.dir[0]&&u.next[1]===u.dir[1];u.q1=x?[(u.p1[0]+u.q2[0])/2,(u.p1[1]+u.q2[1])/2]:[mt(g[0])-(u.dir[1]+u.next[1])*3.4,mt(g[1])+(u.dir[0]+u.next[0])*3.4],u.turnLength=Math.hypot(u.q1[0]-u.p1[0],u.q1[1]-u.p1[1])+Math.hypot(u.q2[0]-u.q1[0],u.q2[1]-u.q1[1])},o=u=>{if(u.phase==="road"){let g=u.s/46;u.bx=u.p0[0]+(u.p1[0]-u.p0[0])*g,u.bz=u.p0[1]+(u.p1[1]-u.p0[1])*g,u.bh=Math.atan2(u.dir[0],u.dir[1])}else{let g=Ke(u.s/u.turnLength,0,1),x=1-g;u.bx=x*x*u.p1[0]+2*x*g*u.q1[0]+g*g*u.q2[0],u.bz=x*x*u.p1[1]+2*x*g*u.q1[1]+g*g*u.q2[1];let m=x*(u.q1[0]-u.p1[0])+g*(u.q2[0]-u.q1[0]),p=x*(u.q1[1]-u.p1[1])+g*(u.q2[1]-u.q1[1]);u.bh=Math.atan2(m,p)}u.x=u.bx+u.ox,u.z=u.bz+u.oz,u.heading=u.bh+u.spin},a=new Set;for(;i.length<30;){let u=[Math.floor(t()*8),Math.floor(t()*8)],g=Ut(t,tp),x=[u[0]+g[0],u[1]+g[1]];if(x[0]<0||x[1]<0||x[0]>7||x[1]>7)continue;let m=`${u}|${g}`;if(a.has(m))continue;a.add(m);let p=i.length<3?"bus":Ut(t,tb),v=Zf(p,p==="bus"?16103470:Ut(t,nb));n.add(v.root);let _={kind:p,model:v,from:u,dir:g,length:Kf[p],phase:"road",s:at(t,4,30),speed:6,cruise:at(t,8.5,12.5)*(p==="bus"?.8:1),ox:0,oz:0,ovx:0,ovz:0,spin:0,vspin:0,stun:0,waiting:0,ghost:0,near:!1,wasHit:!1,cooldown:0,honk:0,active:!0};r(_),o(_),i.push(_)}let c=[],l=46/2-3.3,h=[16740193,5220607,5425547,16763973,12026623,16777215,16748481];for(let u=0;u<56;u++){let g=Jf(Ut(t,h),Ut(t,[3359068,6048317,2829634,4878245]),Ut(t,[15977899,14262388,11038535,7292464]),Ut(t,[2826263,7029286,14263361,9187119]));n.add(g);let x=Math.floor(t()*7),m=Math.floor(t()*7);c.push({mesh:g,cx:mt(x)+60/2,cz:mt(m)+60/2,s:t()*l*8,dir:t()<.5?1:-1,speed:at(t,1.2,2.2),ox:0,oz:0,jump:0,phase:t()*xn,x:0,z:0})}let d=u=>{let g=2*l,x=(u%(4*g)+4*g)%(4*g);return x<g?[-l+x,-l,1,0]:x<2*g?[l,-l+(x-g),0,1]:x<3*g?[l-(x-2*g),l,-1,0]:[-l,l-(x-3*g),0,-1]},f=(u,g,x,m)=>{u.cooldown-=g,u.honk-=g,u.ghost-=g,(u.ox||u.oz||u.spin||u.ovx||u.ovz)&&(u.ovx+=(-u.ox*5-u.ovx*3.5)*g,u.ovz+=(-u.oz*5-u.ovz*3.5)*g,u.ox+=u.ovx*g,u.oz+=u.ovz*g,u.vspin+=(-u.spin*9-u.vspin*4)*g,u.spin+=u.vspin*g,Math.abs(u.ox)+Math.abs(u.oz)+Math.abs(u.ovx)+Math.abs(u.ovz)<.02&&Math.abs(u.spin)<.005&&(u.ox=u.oz=u.ovx=u.ovz=u.spin=u.vspin=0));let p=u.phase==="turn"?u.cruise*.7:u.cruise,v=!1;u.stun>0&&(u.stun-=g,p=0);let _=u.to,M=_[0]>0&&_[1]>0&&_[0]<7&&_[1]<7;if(u.phase==="road"&&M){let z=43-u.length/2-u.s;z>-.8&&nh(s,u.dir[0]?"x":"z")!=="green"&&(p=Math.min(p,z<.3?0:z*1.2))}let A=Math.sin(u.bh),E=Math.cos(u.bh),w=(T,z,W)=>{let I=T-u.x,$=z-u.z,J=I*A+$*E;return J<=0||J>16||Math.abs(I*E-$*A)>2.3?1/0:J-u.length/2-W};if(u.ghost<=0)for(let T of i){if(T===u||!T.active)continue;let z=w(T.x,T.z,T.length/2);z<6&&(p=Math.min(p,Math.max(0,(z-1.6)*2)),v=p<.5)}for(let T of x){let z=w(T.x,T.z,T.vehicle.length/2);z<7&&(p=Math.min(p,Math.max(0,(z-1.8)*2)),p<1&&u.honk<=0&&(u.honk=5+t()*4,m(u)))}u.waiting=v?u.waiting+g:0,u.waiting>4&&(u.ghost=2.5,u.waiting=0),u.speed+=Ke(p-u.speed,-22*g,6*g),u.s+=u.speed*g,u.phase==="road"&&u.s>=46?(u.s-=46,u.phase="turn"):u.phase==="turn"&&u.s>=u.turnLength&&(u.s-=u.turnLength,u.phase="road",u.from=u.to,u.dir=u.next,r(u)),o(u);let{root:C,axles:U,spec:y}=u.model;C.position.set(u.x,0,u.z),C.rotation.y=u.heading;for(let T of U)T.rotation.x+=u.speed/y.r*g};return{cars:i,walkers:c,get time(){return s},setDensity(u){i.forEach((g,x)=>{g.active=x<u,g.model.root.visible=g.active})},update(u,g,x,m){s+=u;let p=Array.isArray(g)?g:g?[g]:[],v=Array.isArray(x)?x:[x],_=(M,A,E)=>v.some(w=>Math.abs(M-w.position.x)<E&&Math.abs(A-w.position.z)<E);e.z.color.setHex(ep[nh(s,"z")]),e.x.color.setHex(ep[nh(s,"x")]);for(let M of i)M.active&&(f(M,u,p,m),M.model.root.visible=v.some(A=>Math.hypot(M.x-A.position.x,M.z-A.position.z)<260));for(let M of c){M.s+=M.speed*M.dir*u;let[A,E,w,C]=d(M.s),U=M.cx+A+M.ox,y=M.cz+E+M.oz,T=!1;for(let W of p){let I=U-W.x,$=y-W.z,J=Math.hypot(I,$);if(J<7&&W.speed>4){let O=(7-J)*St(14,u)*1.4+6*u;M.ox+=I/(J||1)*O,M.oz+=$/(J||1)*O,M.jump<=0&&(M.jump=.55),T=!0}}p.length&&!T&&(M.ox*=Math.exp(-.8*u),M.oz*=Math.exp(-.8*u)),U=M.cx+A+M.ox,y=M.cz+E+M.oz,M.x=U,M.z=y,M.jump-=u,M.phase+=M.speed*u*5;let z=M.jump>0?Math.sin(M.jump/.55*Math.PI)*1.1:Math.abs(Math.sin(M.phase))*.09;M.mesh.visible=_(U,y,150),M.mesh.position.set(U,.16+z,y),M.mesh.rotation.set(0,Math.atan2(w*M.dir,C*M.dir),M.jump>0?0:Math.sin(M.phase)*.05)}},collide(u,g){if(u.air&&u.height>2.2)return{impact:null,nearMisses:0};let x=null,m=0,p=u.circles();for(let v of i){if(!v.active)continue;if(Math.abs(v.x-u.x)>14||Math.abs(v.z-u.z)>14){v.near=v.wasHit=!1;continue}let _=v.kind==="bus"?1.25:1.05,M=v.length/2-_,A=Math.sin(v.heading),E=Math.cos(v.heading),w=v.kind==="bus"?4:2,C=1/0,U=null;for(let y of p)for(let T=0;T<w;T++){let z=-M+2*M*T/(w-1),W=v.x+A*z,I=v.z+E*z,$=Math.hypot(y.x-W,y.z-I),J=$-y.r-_;J<C&&(C=J,U={nx:(y.x-W)/($||1),nz:(y.z-I)/($||1),x:(y.x+W)/2,z:(y.z+I)/2})}if(C<0){v.wasHit=!0;let{nx:y,nz:T}=U;u.x+=y*-C*.85,u.z+=T*-C*.85,v.ox-=y*-C*.15,v.oz-=T*-C*.15;let z=A*v.speed+v.ovx,W=E*v.speed+v.ovz,I=(u.vx-z)*y+(u.vz-W)*T;if(I<0){let $=v.kind==="bus"?3.5:1.2,J=u.vehicle.length/4.2,O=-I*1.25/(1/J+1/$);u.vx+=y*O/J,u.vz+=T*O/J,v.ovx-=y*O/$,v.ovz-=T*O/$,v.vspin+=Ke(_n(Math.atan2(y,T)-v.heading),-1,1)*Math.min(3,-I*.15),-I>3&&(v.stun=1.4,v.speed*=.3,(!x||-I>x.speed)&&(x={speed:-I,x:U.x,z:U.z}))}}else C<1.5&&u.speed>12?v.near=!0:C>2.5&&(v.near&&!v.wasHit&&v.cooldown<=0&&(m++,v.cooldown=4),v.near=v.wasHit=!1)}return{impact:x,nearMisses:m}},clearAround(u,g,x){for(let m of i){let p=0;for(;Math.hypot(m.x-u,m.z-g)<x&&p++<20;)m.from=[Math.floor(t()*7),Math.floor(t()*3)],m.dir=[1,0],m.phase="road",m.s=t()*30,r(m),o(m);m.ox=m.oz=m.ovx=m.ovz=m.spin=m.vspin=m.stun=0}},limit:210}}var ip=5.2,sb=4711034,rn=(n,e)=>Math.abs(n.x-e.x)+Math.abs(n.z-e.z);function rb(){let n=document.createElement("canvas");n.width=4,n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,64,0,0);return t.addColorStop(0,"rgba(255,255,255,0.75)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,4,64),new ai(n)}function Fr(n){let e=rb(),t=new qs(3.2,3.2,15,24,1,!0).translate(0,7.5,0),i=new aa(3.4,4.5,36).rotateX(-Math.PI/2),s=new nn({vertexColors:!0,flatShading:!0,emissive:3355443}),r=new ct().box(0,0,0,1.7,1.5,1.7,14260821).box(0,.76,0,.34,.03,1.72,16774102).box(0,0,.86,.34,1.52,.02,16774102).box(0,0,-.86,.34,1.52,.02,16774102).build(),o=new ct().box(0,-.25,0,1.6,1.1,1.3,16447470).roof(0,.3,0,2,.9,1.7,3127394).box(0,-.45,.67,.45,.7,.03,3127394).build();return()=>{let a=new Xt,c=f=>new Pt({transparent:!0,opacity:f,depthWrite:!1,side:Sn,fog:!1}),l=new lt(t,c(.75));l.material.map=e;let h=new lt(i,c(.95));h.position.y=.22;let d=new lt(r,s);return a.add(l,h,d),a.visible=!1,n.add(a),{group:a,show(f,u,g){a.visible=!0,a.position.set(f.x,0,f.z),l.material.color.setHex(u),h.material.color.setHex(u),d.geometry=g?o:r},hide(){a.visible=!1},update(f,u){a.visible&&(d.position.y=4.2+Math.sin(f*3)*.4,d.rotation.y=f*1.4,h.scale.setScalar(1+Math.sin(f*5)*.08),l.material.opacity=.2+.55*Ke((u-4)/30,0,1))}}}}function ob(n,e){let t=new Ji;for(let r=0;r<10;r++){let o=r%2?.42:1,a=r/10*xn+Math.PI/2;t[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}let i=new $s(t,{depth:.24,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.12),s=new ci({color:16765503,emissive:9067008,shininess:100,flatShading:!0});return e.map(([r,o],a)=>{let c=new lt(i,s);return c.position.set(r,1.6,o),c.castShadow=!0,n.add(c),{id:a,x:r,z:o,mesh:c}})}function sp(n,e,t){let i=Fr(n),s=[i(),i(),i()],r=Array.from({length:5},i),o=ob(n,e.tokenSpots),a=e.addresses,c=1,l=0,h={active:!1,freeRoam:!1,jobs:[],carried:[],timeLeft:0,elapsed:0,capacity:1,armor:1,combo:0,comboTime:0,earnings:0,deliveries:0,bestCombo:0,nearMisses:0,stars:0},d=()=>{for(let _ of o)_.mesh.visible=!Ce.data.tokens.includes(_.id)},f=_=>{let M=a.filter(_);return M[Math.floor(Math.random()*M.length)]},u=_=>h.jobs.some(M=>rn(M.pickup,_)<70)||h.carried.some(M=>rn(M.job.drop,_)<40),g=(_,M,A=null)=>{let E=h.tutorial&&h.deliveries===0&&!h.carried.length&&M,w=E&&f(W=>W.kind!=="home"&&rn(W,_)>20&&rn(W,_)<75&&!u(W))||M&&f(W=>W.kind!=="home"&&rn(W,_)>30&&rn(W,_)<120&&!u(W))||f(W=>W.kind!=="home"&&rn(W,_)>55&&rn(W,_)<260&&!u(W))||f(W=>rn(W,_)>40),C=190+Math.min(150,h.deliveries*14),U=E&&f(W=>W!==w&&rn(W,w)>80&&rn(W,w)<150)||f(W=>W!==w&&rn(W,w)>100&&rn(W,w)<C)||f(W=>rn(W,w)>100),y=Math.random(),T=A||(h.deliveries<1||y<.55?"standard":y<.78?"express":"fragile"),z=rn(w,U);return{id:c++,pickup:w,drop:U,type:T,distance:z,pay:Math.round((22+z*.24)*Tn[T].pay)}},x=_=>{for(;h.jobs.length<3;)h.jobs.push(g(_,h.jobs.length===0))},m=()=>{let _=h.carried.length<h.capacity;s.forEach((M,A)=>{let E=h.jobs[A];h.active&&E&&_?M.show(E.pickup,Tn[E.type].color,!1):M.hide()}),r.forEach((M,A)=>{let E=h.carried[A];h.active&&E?M.show(E.job.drop,sb,!0):M.hide()})},p=_=>{let M=_.distance/11+(_.type==="express"?5:10);h.jobs.splice(h.jobs.indexOf(_),1),h.carried.push({job:_,condition:1,age:0,par:M}),h.freeRoam||(h.timeLeft+=va),t("pickup",{job:_,count:h.carried.length})},v=(_,M)=>{let{job:A,condition:E,age:w,par:C}=_;h.carried.splice(h.carried.indexOf(_),1),h.combo=h.comboTime>0?h.combo+1:1,h.comboTime=ya,h.bestCombo=Math.max(h.bestCombo,h.combo),h.deliveries++;let U=ba(h.combo),y=w<=C,T=A.pay*(.45+.55*E);A.type==="express"&&!y&&(T*=.6),h.freeRoam&&(T*=.5);let z=y?Math.round(A.pay*.25):0,W=Math.round(T*U+z),I=Math.max(.42,1-h.deliveries*.035),$=h.freeRoam?0:Math.round((A.distance/14+8)*I)+(A.type==="gold"?8:0);h.timeLeft+=$,h.earnings+=W,t("deliver",{job:A,total:W,tip:z,fast:y,condition:E,multiplier:U,combo:h.combo,bonusTime:$}),x(M)};return d(),{state:h,tokens:o,refreshTokens:d,refresh:m,start(_,{freeRoam:M=!1,capacity:A,armor:E,tutorial:w=!1}){Object.assign(h,{active:!0,freeRoam:M,tutorial:w,jobs:[],carried:[],timeLeft:M?0:Sf+(w?30:0),elapsed:0,capacity:A,armor:E,combo:0,comboTime:0,earnings:0,deliveries:0,bestCombo:0,nearMisses:0,stars:0,overtimeUsed:!1,goldTimer:35}),d(),x(_),m()},stop(){h.active=!1,h.jobs=[],h.carried=[],m()},resume(_){h.active=!0,h.overtimeUsed=!0,h.timeLeft=_,m()},damage(_){if(_<7||!h.carried.length)return 0;let M=0;for(let A of h.carried){let E=(_-6)*.013*Tn[A.job.type].damage/h.armor;A.condition=Math.max(0,A.condition-E),M=Math.max(M,E)}return M},nearMiss(){let _=5+Math.min(10,h.combo*2);return h.nearMisses++,h.earnings+=_,_},target(_){let M=h.carried.length?h.carried.map(E=>({spot:E.job.drop,entry:E,job:E.job,drop:!0})):h.jobs.map(E=>({spot:E.pickup,job:E,drop:!1})),A=null;for(let E of M){let C=rn(E.spot,_)*(E.drop&&E.job.type==="express"?.55:!E.drop&&E.job.type==="gold"?.35:1);(!A||C<A.score)&&(A=Dt(ft({},E),{score:C,distance:Math.hypot(E.spot.x-_.x,E.spot.z-_.z)}))}return A},update(_,M){l+=_;for(let C of o)C.mesh.visible&&(C.mesh.rotation.y=l*2+C.id,C.mesh.position.y=1.6+Math.sin(l*2.5+C.id)*.25);let A=[...s,...r];for(let C of A)C.update(l,Math.hypot(C.group.position.x-M.x,C.group.position.z-M.z));if(!h.active)return;h.elapsed+=_,h.comboTime>0&&(h.comboTime-=_,h.comboTime<=0&&(h.combo>1&&t("comboLost",{}),h.combo=0));for(let C of h.carried)C.age+=_;let E=!1,w=h.jobs.find(C=>C.type==="gold");if(w)w.expires-=_,w.expires<=0&&(h.jobs.splice(h.jobs.indexOf(w),1),x(M),h.goldTimer=40+Math.random()*20,E=!0,t("goldGone",{}));else if(h.deliveries>0&&!h.carried.some(C=>C.job.type==="gold")&&(h.goldTimer-=_,h.goldTimer<=0)){let C=g(M,!0,"gold");C.expires=30,h.jobs[h.jobs.length-1]=C,h.goldTimer=40+Math.random()*20,E=!0,t("gold",{job:C})}for(let C of[...h.jobs]){if(h.carried.length>=h.capacity)break;Math.hypot(C.pickup.x-M.x,C.pickup.z-M.z)<ip&&(p(C),x(M),E=!0)}for(let C of[...h.carried]){let{drop:U}=C.job;C.age>.5&&Math.hypot(U.x-M.x,U.z-M.z)<ip&&(v(C,M),E=!0)}E&&m();for(let C of o){if(!C.mesh.visible||Math.hypot(C.x-M.x,C.z-M.z)>2.6)continue;C.mesh.visible=!1,Ce.data.tokens.push(C.id);let U=Ce.data.tokens.length>=Math.min(Ci,o.length),y=bf+(U?Mf:0);h.stars++,h.earnings+=y,h.freeRoam||(h.timeLeft+=3),t("token",{value:y,found:Ce.data.tokens.length,total:o.length,all:U,x:C.x,z:C.z})}if(!h.freeRoam){let C=Math.ceil(h.timeLeft);h.timeLeft-=_;let U=Math.ceil(h.timeLeft);U!==C&&U<=10&&U>0&&t("countdown",{after:U}),h.timeLeft<=0&&(h.timeLeft=0,h.active=!1,m(),t("timeup",{}))}}}}var Ot=8;function rp(n,e){let t=c=>Ke(Math.round((c+210)/60),0,7),i=c=>Ke(Math.floor((c+210)/60),0,6),s=t(n),r=t(e);if(Math.abs(n-mt(s))<Math.abs(e-mt(r))){let c=Ke(e,-210,210),l=i(c);return{x:mt(s),z:c,ends:[l*Ot+s,(l+1)*Ot+s]}}let o=Ke(n,-210,210),a=i(o);return{x:o,z:mt(r),ends:[r*Ot+a,r*Ot+a+1]}}var sh=n=>[mt(n%Ot),mt(Math.floor(n/Ot))];function rr(n,e){let t=rp(n.x,n.z),i=rp(e.x,e.z);if(t.ends[0]===i.ends[0]&&t.ends[1]===i.ends[1])return[[n.x,n.z],[t.x,t.z],[i.x,i.z],[e.x,e.z]];let r=new Float64Array(Ot*Ot).fill(1/0),o=new Int16Array(Ot*Ot).fill(-1),a=new Uint8Array(Ot*Ot);for(let d of t.ends){let[f,u]=sh(d);r[d]=Math.abs(f-t.x)+Math.abs(u-t.z)}for(;;){let d=-1;for(let g=0;g<Ot*Ot;g++)!a[g]&&(d<0||r[g]<r[d])&&(d=g);if(d<0||r[d]===1/0)break;a[d]=1;let f=d%Ot,u=Math.floor(d/Ot);for(let[g,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=f+g,p=u+x;if(m<0||p<0||m>=Ot||p>=Ot)continue;let v=p*Ot+m,_=o[d],M=_>=0&&v-d!==d-_?2:0;r[d]+60+M<r[v]&&(r[v]=r[d]+60+M,o[v]=d)}}let c=d=>{let[f,u]=sh(d);return r[d]+Math.abs(f-i.x)+Math.abs(u-i.z)},l=c(i.ends[0])<=c(i.ends[1])?i.ends[0]:i.ends[1],h=[];for(let d=0;l>=0&&d<Ot*Ot;d++)h.push(sh(l)),l=o[l];return h.reverse(),[[n.x,n.z],[t.x,t.z],...h,[i.x,i.z],[e.x,e.z]]}function ss(n,e){let t=n.getContext("2d"),i=246,s=2,r=document.createElement("canvas");r.width=r.height=i*2*s;let o=r.getContext("2d");o.scale(s,s),o.translate(i,i);let a=(h,d,f,u,g)=>{o.fillStyle=g,o.fillRect(h-f/2,d-u/2,f,u)};a(0,0,i*2,i*2,"#e8d29a"),a(0,0,448,448,"#9aa0b4"),a(0,0,434,434,"#3d4259");for(let h=0;h<7;h++)for(let d=0;d<7;d++)a(mt(h)+60/2,mt(d)+60/2,46,46,"#b9bfd0");for(let h of e.greens)a(h.x,h.z,h.w,h.d,"#8ccf74");for(let h of e.footprints)a(h.x,h.z,h.w,h.d,`#${h.color.toString(16).padStart(6,"0")}`);let c=0,l=()=>{let h=Math.round(n.clientWidth*Math.min(2,window.devicePixelRatio||1));h&&h!==c&&(c=h,n.width=n.height=h)};return{draw(h,d,f,u,g,x,m){var y,T;if(l(),!c)return;let p=c/2,v=c/190,_=Math.cos(h.heading),M=Math.sin(h.heading),A=(z,W)=>{let I=z-h.x,$=W-h.z;return[p+v*(-_*I+M*$),p-v*(M*I+_*$)]};t.setTransform(1,0,0,1,0,0),t.fillStyle="#4fbfe0",t.fillRect(0,0,c,c),t.setTransform(-v*_,-v*M,v*M,-v*_,p,p),t.drawImage(r,-i-h.x,-i-h.z,i*2,i*2),t.setTransform(1,0,0,1,0,0);let E=c/190;f&&(t.beginPath(),f.forEach(([z,W],I)=>t[I?"lineTo":"moveTo"](...A(z,W))),t.lineJoin=t.lineCap="round",t.strokeStyle="rgba(20,24,48,0.75)",t.lineWidth=7*E,t.stroke(),t.strokeStyle=u!=null&&u.drop?"#47e27a":(T=(y=Tn[u==null?void 0:u.job.type])==null?void 0:y.css)!=null?T:"#ffd23f",t.lineWidth=3.8*E,t.stroke()),t.fillStyle="#ffffff";for(let z of x){if(!z.active)continue;let[W,I]=A(z.x,z.z);W<0||I<0||W>c||I>c||(t.globalAlpha=.8,t.fillRect(W-1.6*E,I-1.6*E,3.2*E,3.2*E))}t.globalAlpha=1;for(let z of g){if(!z.mesh.visible)continue;let[W,I]=A(z.x,z.z);if(!(Math.hypot(W-p,I-p)>p-8*E)){t.fillStyle="#ffd23f",t.strokeStyle="#7a5200",t.lineWidth=E,t.beginPath();for(let $=0;$<10;$++){let J=($%2?2.4:5.4)*E,O=$/10*Math.PI*2-Math.PI/2;t[$?"lineTo":"moveTo"](W+Math.cos(O)*J,I+Math.sin(O)*J)}t.closePath(),t.fill(),t.stroke()}}let w=(z,W,I)=>{let[$,J]=A(z.x,z.z),O=$-p,N=J-p,B=Math.hypot(O,N),re=p-9*E;B>re&&($=p+O/B*re,J=p+N/B*re);let ge=(u&&u.spot===z?7+Math.sin(m*7)*1.2:5.5)*E;t.fillStyle=W,t.strokeStyle="#ffffff",t.lineWidth=2*E,t.beginPath(),I?t.rect($-ge*.9,J-ge*.9,ge*1.8,ge*1.8):t.arc($,J,ge,0,Math.PI*2),t.fill(),t.stroke()};if(d.carried.length<d.capacity)for(let z of d.jobs)w(z.pickup,Tn[z.type].css,!1);for(let z of d.carried)w(z.job.drop,"#2fc45f",!0);t.fillStyle="#ffffff",t.strokeStyle="#1a1f3d",t.lineWidth=2.2*E,t.beginPath(),t.moveTo(p,p-9*E),t.lineTo(p+6.5*E,p+7*E),t.lineTo(p,p+3.5*E),t.lineTo(p-6.5*E,p+7*E),t.closePath(),t.fill(),t.stroke();let C=p-M*(p-11*E),U=p+_*(p-11*E);t.fillStyle="#1a1f3d",t.beginPath(),t.arc(C,U,8*E,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.font=`${11*E}px "Lilita One", sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText("N",C,U+E*.5)}}}var rs=700;function ap(n){let e=new Float32Array(rs*3),t=new Float32Array(rs*3),i=new Float32Array(rs),s=new Float32Array(rs),r=new At,o=(x,m,p)=>{let v=new zt(m,p);return v.setUsage(Dr),r.setAttribute(x,v),v},a=[o("position",e,3),o("pColor",t,3),o("pSize",i,1),o("pAlpha",s,1)],c=new gn({uniforms:{uScale:{value:400}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1}),l=new Xs(r,c);l.frustumCulled=!1,n.add(l);let h=Array.from({length:rs},()=>({life:0})),d=0,f=new tt,u=(x,m,p,v)=>{var A,E,w,C,U,y,T;let _=d;d=(d+1)%rs;let M=h[_];Object.assign(M,{x,y:m,z:p,vx:(A=v.vx)!=null?A:0,vy:(E=v.vy)!=null?E:0,vz:(w=v.vz)!=null?w:0,life:v.life,max:v.life,size:v.size,grow:(C=v.grow)!=null?C:0,gravity:(U=v.gravity)!=null?U:0,drag:(y=v.drag)!=null?y:0,alpha:(T=v.alpha)!=null?T:1}),f.set(v.color),t.set([f.r,f.g,f.b],_*3)},g=x=>(Math.random()-.5)*x;return{smoke(x,m,p,v=15263982,_=1){u(x+g(.4),m,p+g(.4),{color:v,size:.7*_,grow:2.4*_,life:.75,alpha:.5,vx:g(1.5),vy:.6+Math.random(),vz:g(1.5),drag:1.5})},flame(x,m,p,v,_){u(x+g(.15),m+g(.1),p+g(.15),{color:Math.random()<.5?5232895:16753182,size:.75,grow:-1.8,life:.25,vx:v+g(2),vy:g(1),vz:_+g(2)})},sparks(x,m,p,v=18){for(let _=0;_<v;_++)u(x,m,p,{color:Math.random()<.5?16765503:16742938,size:.25,life:.3+Math.random()*.4,vx:g(14),vy:2+Math.random()*7,vz:g(14),gravity:22})},burst(x,m,p,v,_=50,M=1){for(let A=0;A<_;A++){let E=Math.random()*xn,w=(2+Math.random()*7)*M;u(x,m,p,{color:v[A%v.length],size:.28+Math.random()*.25,life:.8+Math.random()*.8,vx:Math.cos(E)*w,vy:(5+Math.random()*10)*M,vz:Math.sin(E)*w,gravity:17,drag:1.1})}},sparkle(x,m,p,v){u(x+g(5),m+Math.random()*2,p+g(5),{color:v,size:.3,life:1,vy:2+Math.random()*2,alpha:.9})},update(x,m){c.uniforms.uScale.value=m*.85;for(let p=0;p<rs;p++){let v=h[p];if(v.life<=0){s[p]=0;continue}v.life-=x;let _=Math.exp(-v.drag*x);v.vx*=_,v.vz*=_,v.vy=v.vy*_-v.gravity*x,v.x+=v.vx*x,v.y+=v.vy*x,v.z+=v.vz*x,v.y<.1&&v.gravity&&(v.y=.1,v.vy*=-.35,v.vx*=.7,v.vz*=.7),e[p*3]=v.x,e[p*3+1]=v.y,e[p*3+2]=v.z,i[p]=Math.max(.05,v.size+v.grow*(v.max-v.life)),s[p]=Math.max(0,v.alpha*Math.min(1,v.life/v.max*1.8))}for(let p of a)p.needsUpdate=!0},clear(){for(let x of h)x.life=0}}}var op=500;function os(n){let e=new Float32Array(op*18),t=new At,i=new zt(e,3);i.setUsage(Dr),t.setAttribute("position",i);let s=new Pt({color:1447972,transparent:!0,opacity:.42,depthWrite:!1,side:Sn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),r=new lt(t,s);r.frustumCulled=!1,n.add(r);let o=0,a=[null,null];return{add(c,l,h,d){let f=a[c],u={x:l,y:h+.045,z:d};if(f){let g=l-f.x,x=d-f.z,m=Math.hypot(g,x);if(m<.35)return;if(m<3){let p=-x/m*.17,v=g/m*.17,_=[f.x+p,f.y,f.z+v],M=[f.x-p,f.y,f.z-v],A=[l+p,u.y,d+v],E=[l-p,u.y,d-v];e.set([..._,...M,...A,...M,...E,...A],o*18),o=(o+1)%op,i.needsUpdate=!0}}a[c]=u},lift(c){a[c]=null},clear(){e.fill(0),i.needsUpdate=!0,a[0]=a[1]=null}}}var ab=[{distance:10.5,height:5.4,look:1.6,ahead:3.5},{distance:15,height:11,look:1,ahead:5},{distance:9,height:42,look:0,ahead:7}];function as(n){let e=new hn(60,1,.5,1600),t=new X(0,60,120),i=new X,s=new X,r=new X,o=0,a=0,c=60,l=1,h="",d=()=>e.aspect<1?(1-e.aspect)*26:0,f=(x,m)=>{let p=window.innerWidth,v=window.innerHeight,_=`${x},${m},${p},${v}`;_!==h&&(h=_,x||m?e.setViewOffset(p,v,x*p,m*v,p,v):e.clearViewOffset())},u=(x,m,p,v,_)=>{for(let M=3;M<=10;M++){let A=M/10,E=Qs(x,p,A),w=Qs(m,v,A),C=Qs(1.5,_,A);for(let U of n.query(E,w,.6))if(U.box&&U.h>C&&E>U.minX-.5&&E<U.maxX+.5&&w>U.minZ-.5&&w<U.maxZ+.5)return Math.max(.3,(M-1)/10)}return 1},g=x=>{e.position.copy(t),a>.001&&(e.position.x+=(Math.random()-.5)*a,e.position.y+=(Math.random()-.5)*a,e.position.z+=(Math.random()-.5)*a,a*=Math.exp(-7*x)),e.lookAt(i);let m=c+d();Math.abs(e.fov-m)>.05&&(e.fov=m,e.updateProjectionMatrix())};return{camera:e,get heading(){return o},addShake(x){a=Math.min(1.4,a+x)},snap(x,m){o=x.heading,l=1,this.follow(1,x,m,!0)},follow(x,m,p,v=!1){f(0,0);let _=ab[p],M=m.speed,A=m.heading;m.forwardSpeed>6&&(A+=_n(Math.atan2(m.vx,m.vz)-m.heading)*.35),o=_n(o+_n(A-o)*(v?1:St(p===2?3:5,x)));let E=Math.sin(o),w=Math.cos(o),C=Math.max(0,m.vehicle.length-4)*1.1,U=_.distance+C+M*.045,y=_.height+C*.6,T=m.x-E*U,z=m.z-w*U,W=p===2?1:u(m.x,m.z,T,z,y);l=v?W:l+(W-l)*St(W<l?14:2.5,x),T=Qs(m.x,T,l),z=Qs(m.z,z,l),s.set(T,y+(1-l)*3.5+m.y,z),r.set(m.x+E*_.ahead,_.look+m.y,m.z+w*_.ahead);let I=v?1:St(11,x);t.lerp(s,I),i.lerp(r,v?1:St(18,x));let $=(p===2?52:60)+Ke(M/40,0,1.2)*11+(m.boosting?6:0);c=v?$:c+($-c)*St(5,x),g(x)},menu(x,m){f(window.innerWidth>window.innerHeight?-.12:0,0);let p=m*.045+.6;s.set(Math.sin(p)*112,48+Math.sin(m*.09)*9,Math.cos(p)*112),t.lerp(s,St(2,x)),i.lerp(r.set(0,4,0),St(3,x)),c+=(52-c)*St(4,x),a=0,g(x)},garage(x,m,p){let v=window.innerWidth<=700&&window.innerHeight>window.innerWidth,_=Math.min(400,window.innerWidth*.46)/window.innerWidth;f(v?0:_/2,v?.3:0);let M=p.heading+Math.sin(m*.25)*1.15,A=5.5+p.vehicle.length*1.15+(v?3:0);s.set(p.x+Math.sin(M)*A,3.6+p.vehicle.length*.2,p.z+Math.cos(M)*A),t.lerp(s,St(4,x)),i.lerp(r.set(p.x,1.2,p.z),St(5,x)),c+=(46-c)*St(5,x),a=0,g(x)},resize(){h="",e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix()}}}function cs(n,e=0){let t=new Ji([[0,1.15],[.95,-.75],[0,-.3],[-.95,-.75]].map(([h,d])=>new Le(h,d))),i=new $s(t,{depth:.22,bevelEnabled:!0,bevelThickness:.09,bevelSize:.08,bevelSegments:2}).translate(0,0,-.11).rotateX(Math.PI/2),s=new nn,r=new lt(i,s),o=new lt(i,new Pt({color:1318958,side:qt}));o.scale.set(1.14,1.5,1.14),r.add(o);let a=new Xt;a.add(r);let c=new Xt;c.add(a),c.visible=!1,n.add(c),e&&c.traverse(h=>h.layers.set(e));let l=0;return{hide(){c.visible=!1},get heading(){return l},update(h,{player:d,target:f,tint:u,cameraHeading:g,topDown:x,time:m}){if(!f||f.distance<7){c.visible=!1;return}let p=Math.atan2(f.spot.x-d.x,f.spot.z-d.z);l=c.visible?_n(l+_n(p-l)*St(14,h)):p,c.visible=!0;let v=Math.max(4.2,d.vehicle.length*.55+2.4);c.position.set(d.x,v+Math.sin(m*3)*.08,d.z),c.rotation.set(x?0:-.5,g,0,"YXZ"),a.rotation.y=l-g,r.scale.setScalar(x?1.6:.62),s.color.setHex(u),s.emissive.setHex(u).multiplyScalar(.25)}}}var cb=180,Ia=1/120,cp=5.2,rh=16762161,or=[{name:"Player 1",paint:16734780},{name:"Player 2",paint:2989311}],lp={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1},lb={engine:0,handling:0,armor:0,boost:0,cargo:0},Li=(n,e)=>Math.abs(n.x-e.x)+Math.abs(n.z-e.z),hi=n=>document.getElementById(n);function hb(n,e){let t=0;for(let i of n.circles())for(let s of e.circles()){let r=i.x-s.x,o=i.z-s.z,a=Math.hypot(r,o),c=i.r+s.r;if(a>=c||a<1e-4)continue;let l=r/a,h=o/a,d=(c-a)/2;n.x+=l*d,n.z+=h*d,e.x-=l*d,e.z-=h*d;let f=(n.vx-e.vx)*l+(n.vz-e.vz)*h;if(f<0){let u=-f*1.3/2;n.vx+=l*u,n.vz+=h*u,e.vx-=l*u,e.vz-=h*u,t=Math.max(t,-f)}}return t}function hp({scene:n,city:e,renderer:t,traffic:i,props:s,particles:r,environment:o,audio:a,input:c,save:l,firstPlayer:h,onFinish:d}){let f=Fr(n),u=Array.from({length:4},f),g=[f(),f()],x=[as(e.colliders),as(e.colliders)];x.forEach((k,ne)=>k.camera.layers.enable(ne+1));let m=[cs(n,1),cs(n,2)],p=[os(n),os(n)],v=[ss(hi("vs-map-0"),e),ss(hi("vs-map-1"),e)],_=null,M=[],A=[],E=[],w=!1,C=0,U=0,y=0,T=0,z=0,W=0,I=0,$=new Map,J=(k,ne)=>{$.get(k)!==ne&&($.set(k,ne),hi(k).textContent=ne)},O=k=>{let ne=e.addresses.filter(k);return ne[Math.floor(Math.random()*ne.length)]};function N(){for(let k=0;E.length<4&&k<20;k++){let ne=O(pe=>pe.kind!=="home"&&M.every(Te=>Li(pe,Te)>40)&&E.every(Te=>Li(Te.pickup,pe)>60)&&A.every(Te=>!Te.carried||Li(Te.carried.drop,pe)>30))||O(pe=>M.every(Te=>Li(pe,Te)>25)&&E.every(Te=>Te.pickup!==pe));if(!ne)break;let ve=O(pe=>pe!==ne&&Li(pe,ne)>110&&Li(pe,ne)<260)||O(pe=>pe!==ne&&Li(pe,ne)>70),me=Li(ne,ve);E.push({pickup:ne,drop:ve,distance:me,type:"standard",pay:Math.round(30+me*.25)})}}function B(){u.forEach((k,ne)=>w&&E[ne]?k.show(E[ne].pickup,rh,!1):k.hide()),g.forEach((k,ne)=>{var me;let ve=w&&((me=A[ne])==null?void 0:me.carried);ve?k.show(ve.drop,or[ne].paint,!0):k.hide()})}function re(k){let ne=hi("vs-countdown");ne.textContent=k,ne.classList.remove("tick"),k&&(ne.offsetWidth,ne.classList.add("tick"))}function te(k,ne,ve){let me=hi(`vs-pop-${k}`);me.innerHTML="";let pe=document.createElement("div");pe.className="popup";let Te=document.createElement("b");Te.textContent=ne;let Ae=document.createElement("span");Ae.textContent=ve,pe.append(Te,Ae),me.append(pe),pe.addEventListener("animationend",()=>pe.remove())}function ge(k,ne,ve,me){let pe=Math.sin(k.heading),Te=Math.cos(k.heading),Ae=U<=0&&(k.drifting||ve.handbrake&&k.speed>8||k.braking&&k.speed>13);if(k.model.wheels.filter(D=>!D.front).forEach((D,ee)=>{let ae=k.x+Math.cos(k.heading)*D.x+pe*D.z,le=k.z-Math.sin(k.heading)*D.x+Te*D.z;Ae?(p[ne].add(ee,ae,In(ae,le),le),Math.random()<me*22&&r.smoke(ae,.35,le)):p[ne].lift(ee)}),k.boosting){let D=k.vehicle.length/2;r.flame(k.x-pe*D,.65+k.y,k.z-Te*D,k.vx*.7-pe*6,k.vz*.7-Te*6)}return Ae?Ke(Math.abs(k.lateralSpeed)/9+.15,0,1):0}function Ie(){return A.map((k,ne)=>Dt(ft({},or[ne]),{money:k.money,deliveries:k.deliveries}))}function q(){w=!1,B(),m.forEach(k=>k.hide()),d(Ie())}return{get players(){return M},get cameras(){return x.map(k=>k.camera)},get state(){return{active:w,timeLeft:C,countdown:U,jobs:E,racers:A}},start(){let k=Mt.find(Te=>Te.id===l.data.selected)||Mt[0],ne=Ai(k,lb);_!=null||(_=new sr(n,e.colliders)),h.setVehicle(k,ne,or[0].paint),_.setVehicle(k,ne,or[1].paint),M=[h,_];let{x:ve,z:me,heading:pe}=e.spawn;M.forEach((Te,Ae)=>{Te.place(ve+(Ae?3.2:-3.2),me,pe),Te.boost=1,Te.setParcels(0),Te.updateVisuals(0,0)}),A=M.map(Te=>({player:Te,carried:null,age:0,money:0,deliveries:0,route:null,routeTimer:0,target:null})),E=[],N(),w=!0,C=cb,U=3,y=0,T=0,$.clear(),x.forEach((Te,Ae)=>Te.snap(M[Ae],l.data.settings.camera)),p.forEach(Te=>Te.clear()),i.clearAround(ve,me,35),s.reset(),r.clear();for(let Te of[0,1])hi(`vs-pop-${Te}`).innerHTML="";re(""),B()},stop(){w=!1,B(),m.forEach(k=>k.hide()),p.forEach(k=>k.clear()),_!=null&&_.model&&(_.model.root.visible=!1),document.body.classList.remove("vs-wide","vs-tall")},finish:q,unstickAll(){M.forEach((k,ne)=>{k.unstick(),p[ne].clear(),x[ne].snap(k,l.data.settings.camera)})},update(k){I+=k;let ne=l.data.settings,ve=U>0?[lp,lp]:[c.readPlayer(0),c.readPlayer(1)];if(U>0){let ee=Math.ceil(U);ee!==y&&(y=ee,re(String(ee)),a.countdown(!1)),U-=k,U<=0&&(U=0,re("GO!"),a.countdown(!0),setTimeout(()=>re(""),800))}T=Math.min(T+k,.1);let me=0;for(;T>=Ia;)T-=Ia,!(U>0)&&(M.forEach((ee,ae)=>{let le=ee.step(Ia,ve[ae]);le&&(me=Math.max(me,le.speed));let de=i.collide(ee,Ia);de.impact&&(me=Math.max(me,de.impact.speed))}),me=Math.max(me,hb(M[0],M[1])));z-=k,me>4&&z<=0&&(z=.25,a.crash(me));let pe=0;if(M.forEach((ee,ae)=>{let le=Math.sin(ee.heading)*ee.vehicle.length*.35,de=Math.cos(ee.heading)*ee.vehicle.length*.35,Re=s.collide(ee.x+le,ee.z+de,ee.radius,ee.vx,ee.vz).concat(s.collide(ee.x,ee.z,ee.radius,ee.vx,ee.vz));for(let F of Re)a.thud(),r.burst(F.x,.8,F.z,[14672618],14,.45),ee.vx*=.94,ee.vz*=.94;ee.landing&&(ee.landing=0,a.thud(),r.burst(ee.x,.3,ee.z,[14275788,12564136],18,.5),ee.lastAirTime>.6&&(ee.boost=Math.min(1,ee.boost+.3),te(ae,"Big air!",`${ee.lastAirTime.toFixed(1)}s \xB7 nitro`))),ee.updateVisuals(k,ve[ae].steer),pe=Math.max(pe,ge(ee,ae,ve[ae],k))}),w&&U<=0){let ee=!1;A.forEach((le,de)=>{let Re=le.player;if(le.carried){le.age+=k;let{drop:F}=le.carried;if(le.age>.5&&Math.hypot(F.x-Re.x,F.z-Re.z)<cp){let G=le.age<=le.carried.distance/11+10,oe=le.carried.pay+(G?Math.round(le.carried.pay*.25):0);le.money+=oe,le.deliveries++,le.carried=null,Re.setParcels(0),a.deliver(1),r.burst(F.x,1.5,F.z,[or[de].paint,16763196,16777215],70),te(de,`+${rt(oe)}`,G?"Speed tip!":"Delivered"),ee=!0}}else{let F=E.find(G=>Math.hypot(G.pickup.x-Re.x,G.pickup.z-Re.z)<cp);F&&(E.splice(E.indexOf(F),1),le.carried=F,le.age=0,Re.setParcels(1),a.pickup(),r.burst(Re.x,2,Re.z,[rh,16777215],24,.6),te(de,"Picked up",`Take it to ${F.drop.name}`),ee=!0)}}),ee&&(N(),B());let ae=Math.ceil(C);if(C-=k,Math.ceil(C)!==ae&&ae<=10&&C>0&&a.tick(),C<=0){C=0,q();return}}A.forEach((ee,ae)=>{var F;let le=ee.player,de=null,Re=ee.carried;if(Re)de=Re.drop;else{let G=1/0;for(let oe of E){let S=Math.hypot(oe.pickup.x-le.x,oe.pickup.z-le.z);S<G&&(G=S,de=oe.pickup,Re=oe)}}ee.target=de?{spot:de,job:Re,drop:!!ee.carried,distance:Math.hypot(de.x-le.x,de.z-le.z)}:null,ee.routeTimer-=k,ee.routeTimer<=0&&(ee.routeTimer=.25,ee.route=ee.target?rr(le,ee.target.spot):null),m[ae].update(k,{player:le,target:ee.target,tint:(F=ee.target)!=null&&F.drop?or[ae].paint:rh,cameraHeading:x[ae].heading,topDown:ne.camera===2,time:I}),x[ae].follow(k,le,ne.camera),J(`vs-money-${ae}`,rt(ee.money)),J(`vs-count-${ae}`,`${ee.deliveries} delivered`),J(`vs-target-${ae}`,ee.target?`${ee.target.drop?"Deliver to":"Pick up at"} ${ee.target.spot.name} \xB7 ${Math.round(ee.target.distance)} m`:""),J(`vs-speed-${ae}`,String(Math.round(le.speed*4.2))),hi(`vs-nitro-${ae}`).style.width=`${Math.round(le.boost*100)}%`});let Te=A[0].money===A[1].money?-1:A[0].money>A[1].money?0:1;for(let ee of[0,1])hi(`vs-panel-${ee}`).classList.toggle("leading",Te===ee);J("vs-time",tr(C)),hi("vs-timer").classList.toggle("low",C<11),W-=k,W<=0&&(W=1/20,A.forEach((ee,ae)=>{let le={jobs:E,carried:ee.carried?[{job:ee.carried}]:[],capacity:1};v[ae].draw(ee.player,le,ee.route,ee.target,[],i.cars,I)}));let Ae=M[0].speed>=M[1].speed?0:1;a.drive(!0,{speed:M[Ae].forwardSpeed,top:M[Ae].stats.speed,throttle:ve[Ae].throttle,drift:pe,boosting:M.some(ee=>ee.boosting),pitch:M[Ae].vehicle.engine}),a.setIntensity(C<15?1:0);let D=[...u,...g];for(let ee of D){let ae=Math.min(...M.map(le=>Math.hypot(ee.group.position.x-le.x,ee.group.position.z-le.z)));ee.update(I,ae)}},render(){if(!M.length)return;let k=Math.max(1,window.innerWidth),ne=Math.max(1,window.innerHeight),ve=k/ne>=1.1;document.body.classList.toggle("vs-wide",ve),document.body.classList.toggle("vs-tall",!ve),t.setScissorTest(!0);for(let me of[0,1]){let pe=ve?[me*(k/2),0,k/2,ne]:[0,me===0?ne/2:0,k,ne/2];t.setViewport(...pe),t.setScissor(...pe);let Te=x[me].camera;Te.aspect=pe[2]/pe[3],Te.updateProjectionMatrix(),o.update(I,M[me],Te),t.render(n,Te)}t.setScissorTest(!1),t.setViewport(0,0,k,ne)}}}var oh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return ub(e).buffer}};function ub(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function lh(n){return new ah(n).unpack()}function hh(n){let e=new ch,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var ah=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},ch=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new oh,this._textEncoder=new TextEncoder}};var dp=!0,fp=!0;function ar(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function jn(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){zr("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let d=t(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function pp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(dp=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function mp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(fp=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function zr(){if(typeof window=="object"){if(dp)return;typeof console!="undefined"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function cr(n,e){fp&&console.warn(n+" is deprecated, please use "+e+" instead.")}function gp(n){let e={browser:null,version:null};if(typeof n=="undefined"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(ar(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(ar(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(ar(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=ar(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function up(n){return Object.prototype.toString.call(n)==="[object Object]"}function dh(n){return up(n)?Object.keys(n).reduce(function(e,t){let i=up(n[t]),s=i?dh(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function uh(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?uh(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{uh(n,n.get(s),t)})}))}function fh(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&uh(n,a,s)})}),s}var Na={};to(Na,{fixNegotiationNeeded:()=>yh,shimAddTrackRemoveTrack:()=>_h,shimAddTrackRemoveTrackWithNative:()=>_p,shimGetSendersWithDtmf:()=>gh,shimGetUserMedia:()=>Da,shimMediaStream:()=>ph,shimOnTrack:()=>mh,shimPeerConnection:()=>Ua,shimSenderReceiverGetStats:()=>xh});var xp=zr;function Da(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let d=function(f,u){return f?f+u.charAt(0).toUpperCase()+u.slice(1):u==="deviceId"?"sourceId":u};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[d("min",l)]=h.ideal,c.optional.push(f),f={},f[d("max",l)]=h.ideal,c.optional.push(f)):(f[d("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,d,f){d in h&&!(f in h)&&(h[f]=h[d],delete h[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let u=f.find(g=>d.some(x=>g.label.toLowerCase().includes(x)));return!u&&f.length&&d.includes("back")&&(u=f[f.length-1]),u&&(a.video.deviceId=l.exact?{exact:u.deviceId}:{ideal:u.deviceId}),a.video=i(a.video),xp("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return xp("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function ph(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function mh(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else jn(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function gh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function xh(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>fh(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),jn(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>fh(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function _p(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function _h(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return _p(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(u=>u.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let d=new n.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[d.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([h]);this._streams[d.id]=x,this._reverseStreams[x.id]=d,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let u=l._reverseStreams[f],g=l._streams[u.id];d=d.replace(new RegExp(g.id,"g"),u.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function o(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let u=l._reverseStreams[f],g=l._streams[u.id];d=d.replace(new RegExp(u.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],d={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let x=r(this,g);f[0].apply(null,[x])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[l]=d[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(u=>{this._streams[u].getTracks().find(x=>h.track===x)&&(f=this._streams[u])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Ua(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function yh(n,e){e.version>102||jn(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Fa={};to(Fa,{shimAddTransceiver:()=>wh,shimCreateAnswer:()=>Rh,shimCreateOffer:()=>Ch,shimGetDisplayMedia:()=>yp,shimGetParameters:()=>Ah,shimGetStats:()=>bh,shimGetUserMedia:()=>Oa,shimOnTrack:()=>vh,shimPeerConnection:()=>ka,shimRTCDataChannel:()=>Th,shimReceiverGetStats:()=>Sh,shimRemoveStream:()=>Eh,shimSenderGetStats:()=>Mh});function Oa(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){cr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function yp(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function vh(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ka(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function bh(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Mh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Sh(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),jn(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Eh(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){cr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Th(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function wh(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Ah(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Ch(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Rh(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var za={};to(za,{shimAudioContext:()=>kh,shimCallbacksAPI:()=>Ih,shimConstraints:()=>vp,shimCreateOfferLegacy:()=>Oh,shimGetUserMedia:()=>Dh,shimLocalStreamsAPI:()=>Ph,shimRTCIceServerUrls:()=>Uh,shimRemoteStreamsAPI:()=>Lh,shimTrackEventTransceiver:()=>Nh});function Ph(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Lh(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Ih(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let d=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[d]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let d=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[d]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let d=s.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};e.setLocalDescription=a,a=function(c,l,h){let d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.setRemoteDescription=a,a=function(c,l,h){let d=o.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.addIceCandidate=a}function Dh(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(vp(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function vp(n){return n&&n.video!==void 0?Object.assign({},n,{video:dh(n.video)}):n}function Uh(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(cr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Nh(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Oh(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio!="undefined"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo!="undefined"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function kh(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Bh={};to(Bh,{removeExtmapAllowMixed:()=>Va,shimAddIceCandidateNullOrEmpty:()=>Gr,shimConnectionState:()=>Ha,shimMaxMessageSize:()=>Hr,shimParameterlessSetLocalDescription:()=>Wr,shimRTCIceCandidate:()=>Br,shimRTCIceCandidateRelayProtocol:()=>Ba,shimSendThrowTypeError:()=>Vr});var lr=_u(zh());function Br(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=lr.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,jn(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Ba(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||jn(n,"icecandidate",e=>{if(e.candidate){let t=lr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Hr(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=lr.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=lr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=lr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp=="undefined"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return d}}),this._sctp=f}return o.apply(this,arguments)}}function Vr(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},jn(n,"datachannel",s=>(t(s.channel,s.target),s))}function Ha(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Va(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Gr(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Wr(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var db=_u(zh());function bp({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=zr,i=gp(n),s={browserDetails:i,commonShim:Bh,extractVersion:ar,disableLog:pp,disableWarnings:mp,sdp:db};switch(i.browser){case"chrome":if(!Na||!Ua||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Na,Gr(n,i),Wr(n,i),Da(n,i),ph(n,i),Ua(n,i),mh(n,i),_h(n,i),gh(n,i),xh(n,i),yh(n,i),Br(n,i),Ba(n,i),Ha(n,i),Hr(n,i),Vr(n,i),Va(n,i);break;case"firefox":if(!Fa||!ka||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Fa,Gr(n,i),Wr(n,i),Oa(n,i),ka(n,i),bh(n,i),vh(n,i),Eh(n,i),Mh(n,i),Sh(n,i),Th(n,i),wh(n,i),Ah(n,i),Ch(n,i),Rh(n,i),Br(n,i),Ha(n,i),Hr(n,i),Vr(n,i);break;case"safari":if(!za||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=za,Gr(n,i),Wr(n,i),Uh(n,i),Oh(n,i),Ih(n,i),Ph(n,i),Lh(n,i),Nh(n,i),Dh(n,i),kh(n,i),Br(n,i),Ba(n,i),Hr(n,i),Vr(n,i),Va(n,i);break;default:t("Unsupported browser!");break}return s}var fb=bp({window:typeof window=="undefined"?void 0:window}),Hh=fb;function us(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Wa=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function pb(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Vh=Hh.default||Hh,Xr=new class{isWebRTCSupported(){return typeof RTCPeerConnection!="undefined"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Vh.browserDetails.browser}getVersion(){return Vh.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Vh.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch(s){}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator!="undefined"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},mb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Sp=()=>Math.random().toString(36).slice(2),Mp={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Gh=class extends Wa{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Mp,this.browser=Xr.getBrowser(),this.browserVersion=Xr.getVersion(),this.pack=hh,this.unpack=lh,this.supports=(function(){let t={browser:Xr.isBrowserSupported(),webRTC:Xr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Mp),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Xr.isIOS}catch(r){}}catch(r){}finally{s&&s.close()}}catch(s){}finally{i&&i.close()}return t})(),this.validateId=mb,this.randomToken=Sp}},vn=new Gh,gb="PeerJS: ";var Wh=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[gb,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},$e=new Wh,nu={},xb=Object.prototype.hasOwnProperty,un="~";function jr(){}Object.create&&(jr.prototype=Object.create(null),new jr().__proto__||(un=!1));function _b(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Ep(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new _b(t,i||n,s),o=un?un+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function Ga(n,e){--n._eventsCount===0?n._events=new jr:delete n._events[e]}function an(){this._events=new jr,this._eventsCount=0}an.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)xb.call(t,i)&&e.push(un?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};an.prototype.listeners=function(e){var t=un?un+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};an.prototype.listenerCount=function(e){var t=un?un+e:e,i=this._events[t];return i?i.fn?1:i.length:0};an.prototype.emit=function(e,t,i,s,r,o){var a=un?un+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var f=c.length,u;for(d=0;d<f;d++)switch(c[d].once&&this.removeListener(e,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,t);break;case 3:c[d].fn.call(c[d].context,t,i);break;case 4:c[d].fn.call(c[d].context,t,i,s);break;default:if(!h)for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c[d].fn.apply(c[d].context,h)}}return!0};an.prototype.on=function(e,t,i){return Ep(this,e,t,i,!1)};an.prototype.once=function(e,t,i){return Ep(this,e,t,i,!0)};an.prototype.removeListener=function(e,t,i,s){var r=un?un+e:e;if(!this._events[r])return this;if(!t)return Ga(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&Ga(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Ga(this,r)}return this};an.prototype.removeAllListeners=function(e){var t;return e?(t=un?un+e:e,this._events[t]&&Ga(this,t)):(this._events=new jr,this._eventsCount=0),this};an.prototype.off=an.prototype.removeListener;an.prototype.addListener=an.prototype.on;an.prefixed=un;an.EventEmitter=an;nu=an;var ds={};us(ds,"ConnectionType",()=>Di);us(ds,"PeerErrorType",()=>Ft);us(ds,"BaseConnectionErrorType",()=>Xh);us(ds,"DataConnectionErrorType",()=>iu);us(ds,"SerializationType",()=>Za);us(ds,"SocketEventType",()=>Ii);us(ds,"ServerMessageType",()=>on);var Di=(function(n){return n.Data="data",n.Media="media",n})({}),Ft=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Xh=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),iu=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Za=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Ii=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),on=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Tp="1.5.5",qh=class extends nu.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Tp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),$e.log("Server message received:",r)}catch(o){$e.log("Invalid server message",s.data);return}this.emit(Ii.Message,r)},this._socket.onclose=s=>{this._disconnected||($e.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Ii.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),$e.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){$e.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:on.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ii.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Xa=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Di.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){$e.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;$e.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||($e.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:on.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":$e.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Xh.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":$e.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Xh.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":$e.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},$e.log("Listening for data channel"),e.ondatachannel=o=>{$e.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},$e.log("Listening for remote stream"),e.ontrack=o=>{$e.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===Di.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){$e.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);$e.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),$e.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Di.Data){let r=this.connection;s=Dt(ft({},s),{label:r.label,reliable:r.reliable,serialization:r.serialization})}t.socket.send({type:on.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Ft.WebRTC,s),$e.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Ft.WebRTC,i),$e.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();$e.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),$e.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:on.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Ft.WebRTC,s),$e.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Ft.WebRTC,i),$e.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;$e.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),$e.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Ft.WebRTC,o),$e.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){$e.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),$e.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Ft.WebRTC,t),$e.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if($e.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return $e.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){$e.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},qa=class extends nu.EventEmitter{emitError(e,t){$e.error("Error:",t),this.emit("error",new $h(`${e}`,t))}},$h=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},$a=class extends qa{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Kh,$r=class $r extends $a{get type(){return Di.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||$r.ID_PREFIX+vn.randomToken(),this._negotiator=new Xa(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{$e.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{$e.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){$e.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case on.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case on.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:$e.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){$e.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection(Dt(ft({},this.options._payload),{_stream:e}));let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Kh=new WeakMap,ur($r,Kh,$r.ID_PREFIX="mc_");var Ya=$r,Yh=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Tp),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){$e.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==vn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===vn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw $e.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Qh,eu,hs=class hs extends $a{get type(){return Di.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||hs.ID_PREFIX+Sp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Xa(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{$e.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{$e.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{$e.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(iu.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case on.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case on.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:$e.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Qh=new WeakMap,eu=new WeakMap,ur(hs,Qh,hs.ID_PREFIX="dc_"),ur(hs,eu,hs.MAX_BUFFERED_AMOUNT=8388608);var ja=hs,Zr=class extends ja{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ja.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return $e.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},qr=class extends Zr{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Wa,this.serialization=Za.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=lh(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=pb(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=hh(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);$e.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},jh=class extends Zr{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Za.None}},Zh=class extends Zr{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=vn.chunkedMTU){this.emitError(iu.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Za.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var tu,Yr=class Yr extends qa{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:jh,json:Zh,binary:qr,"binary-utf8":qr,default:qr},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t=ft({debug:0,host:vn.CLOUD_HOST,port:vn.CLOUD_PORT,path:"/",key:Yr.DEFAULT_KEY,token:vn.randomToken(),config:vn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{}},t),this._options=t,this._serializers=ft(ft({},this._serializers),this.options.serializers),this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==vn.CLOUD_HOST?this._options.secure=vn.isSecure():this._options.host==vn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&$e.setLogFunction(this._options.logFunction),$e.logLevel=this._options.debug||0,this._api=new Yh(t),this._socket=this._createServerConnection(),!vn.supports.audioVideo&&!vn.supports.data){this._delayedAbort(Ft.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!vn.validateId(i)){this._delayedAbort(Ft.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Ft.ServerError,s))}_createServerConnection(){let e=new qh(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ii.Message,t=>{this._handleMessage(t)}),e.on(Ii.Error,t=>{this._abort(Ft.SocketError,t)}),e.on(Ii.Disconnected,()=>{this.disconnected||(this.emitError(Ft.Network,"Lost connection to server."),this.disconnect())}),e.on(Ii.Close,()=>{this.disconnected||this._abort(Ft.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case on.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case on.Error:this._abort(Ft.ServerError,i.msg);break;case on.IdTaken:this._abort(Ft.UnavailableID,`ID "${this.id}" is taken`);break;case on.InvalidKey:this._abort(Ft.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case on.Leave:$e.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case on.Expire:this.emitError(Ft.PeerUnavailable,`Could not connect to peer ${s}`);break;case on.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),$e.warn(`Offer received for existing Connection ID:${r}`)),i.type===Di.Media){let c=new Ya(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Di.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{$e.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){$e.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):$e.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t=ft({serialization:"default"},t),this.disconnected){$e.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ft.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){$e.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ft.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){$e.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Ya(e,this,Dt(ft({},i),{_stream:t}));return this._addConnection(e,s),s}_addConnection(e,t){$e.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){$e.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||($e.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;$e.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)$e.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)$e.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Ft.ServerError,t))}};tu=new WeakMap,ur(Yr,tu,Yr.DEFAULT_KEY="peerjs");var Jh=Yr;var su=Jh;var wp="delivery-rush-3d-room-",Ap="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Cp={},yb=2e3,Rp=15e3,vb=()=>Array.from({length:5},()=>Ap[Math.floor(Math.random()*Ap.length)]).join(""),ru=n=>String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5),Ja=n=>{let e=(n==null?void 0:n.type)||"";return e==="peer-unavailable"?"Couldn't find that room. Check the code.":e==="network"||e==="server-error"||e==="socket-error"||e==="socket-closed"?"Could not reach the online service. Check your connection and try again.":e==="browser-incompatible"?"This browser does not support online play.":"Connection problem. Please try again."};function Pp(n){let e=null,t=!1,i=null,s=new Map,r="",o=new Map,a=()=>{let h=[...s.values(),...i?[i]:[]],d=e;for(let f of h)try{f.open&&f.send({t:"bye"})}catch(u){}s.clear(),o.clear(),i=null,e=null,setTimeout(()=>{for(let f of h)f.close();d==null||d.destroy()},250)},c=()=>{i&&(i=null,n({type:"closed"}))},l=h=>{let d=s.get(h);d&&(s.delete(h),o.delete(d),d.close(),n({type:"left",from:h}))};return setInterval(()=>{var d,f;let h=Date.now();for(let[u,g]of s)h-((d=o.get(g))!=null?d:h)>Rp?l(u):g.open&&g.send({t:"ping"});i&&(h-((f=o.get(i))!=null?f:h)>Rp?c():i.open&&i.send({t:"ping"}))},yb),window.addEventListener("pagehide",()=>{e&&a()}),{get isHost(){return t},get code(){return r},get open(){return!!e&&(t||!!(i!=null&&i.open))},get guestCount(){return s.size},hostRoom(h=0){return a(),t=!0,r=vb(),new Promise((d,f)=>{e=new su(wp+r,Dt(ft({},Cp),{debug:0})),e.on("open",()=>d(r)),e.on("error",u=>{u.type==="unavailable-id"&&h<4?this.hostRoom(h+1).then(d,f):e!=null&&e.open?n({type:"error",message:Ja(u)}):f(new Error(Ja(u)))}),e.on("connection",u=>{u.on("open",()=>{s.set(u.peer,u),o.set(u,Date.now()),n({type:"joined",from:u.peer})}),u.on("data",g=>{s.get(u.peer)===u&&(o.set(u,Date.now()),(g==null?void 0:g.t)==="bye"?l(u.peer):(g==null?void 0:g.t)!=="ping"&&n(Dt(ft({},g),{from:u.peer})))}),u.on("close",()=>{s.get(u.peer)===u&&l(u.peer)}),u.on("error",()=>{})}),e.on("disconnected",()=>{var u;return(u=e==null?void 0:e.reconnect)==null?void 0:u.call(e)})})},joinRoom(h){return a(),t=!1,r=ru(h),new Promise((d,f)=>{let u=!1,g=null,x=(p,v="error")=>{if(u)return;u=!0,clearTimeout(m),e===g?a():g==null||g.destroy();let _=new Error(p);_.kind=v,f(_)},m=setTimeout(()=>x("Couldn't connect to that room. Check the code, or try again on Wi-Fi.","timeout"),13e3);e=new su(Dt(ft({},Cp),{debug:0})),g=e,e.on("error",p=>{u?e===g&&n({type:"error",message:Ja(p)}):x(Ja(p))}),e.on("open",()=>{if(e!==g||u)return;let p=e.connect(wp+r,{reliable:!0});i=p,p.on("open",()=>{u||(u=!0,clearTimeout(m),o.set(p,Date.now()),d(g.id))}),p.on("data",v=>{i===p&&(o.set(p,Date.now()),(v==null?void 0:v.t)==="bye"?c():(v==null?void 0:v.t)!=="ping"&&n(Dt(ft({},v),{from:"host"})))}),p.on("close",()=>{u&&i===p&&c()}),p.on("error",()=>{})})})},send(h){i!=null&&i.open&&i.send(h)},broadcast(h,d=null){for(let[f,u]of s)(!d||f===d)&&u.open&&u.send(h)},kick(h){let d=s.get(h);s.delete(h),o.delete(d),d==null||d.close()},leave:a}}var Lp=4,bb=180,Ip=5,Dp=5.2,Ka=1/120,Mb=1/15,Jr=[16734780,2989311,4177754,11758591],Qa=["#ff5a3c","#2d9cff","#3fbf5a","#b36bff"],ou=16762161,Sb={engine:0,handling:0,armor:0,boost:0,cargo:0},au={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1},cu=[-4.8,-1.6,1.6,4.8],Rt=n=>document.getElementById(n),fs=(n,e)=>Math.abs(n.x-e.x)+Math.abs(n.z-e.z),lu=n=>String(n).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),hu=["Turbo","Swift","Lucky","Rapid","Zippy","Speedy","Rocket","Nimble","Sunny","Brave","Jolly","Mighty"],uu=["Courier","Driver","Rider","Runner","Hauler","Dasher","Wheels","Express"],du=()=>`${hu[Math.floor(Math.random()*hu.length)]} ${uu[Math.floor(Math.random()*uu.length)]} ${10+Math.floor(Math.random()*90)}`,Eb=n=>{let e=String(n||"").split(" ");return e.length===3&&hu.includes(e[0])&&uu.includes(e[1])&&/^\d{2}$/.test(e[2])?n:du()};function Up({scene:n,city:e,renderer:t,traffic:i,props:s,particles:r,environment:o,audio:a,input:c,save:l,player:h,onRaceStart:d,onRaceEnd:f,onClosed:u,onResult:g=()=>{}}){let x=Pp(et),m=Fr(n),p=Array.from({length:Ip},m),v=m(),_=as(e.colliders);_.camera.layers.enable(3);let M=cs(n,3),A=os(n),E=ss(Rt("on-map"),e),w=e.addresses,C=null,U="idle",y=new Map,T=[],z=1,W="hatch",I=0,$=0,J=0,O=0,N=0,B=0,re=0,te=0,ge=0,Ie=null,q=0,k=null,ne=0,ve=0,me=0,pe=0,Te=new Map,Ae=()=>performance.now(),D=(P,Z)=>{Te.get(P)!==Z&&(Te.set(P,Z),Rt(P).textContent=Z)},ee=()=>y.get(C),ae=()=>[...y.values()].map(P=>({id:P.id,name:P.name,slot:P.slot,money:P.money,deliveries:P.deliveries})).sort((P,Z)=>Z.money-P.money||Z.deliveries-P.deliveries),le=()=>[...y.values()].map(P=>({id:P.id,name:P.name,slot:P.slot})),de=()=>[...y.values()].map(P=>({id:P.id,money:P.money,deliveries:P.deliveries,carried:P.carried}));function Re(P,Z,se=!0){let xe=Rt("on-pop");xe.querySelectorAll(se?".popup.small":".popup:not(.small)").forEach(Ze=>Ze.remove());let ze=document.createElement("div");ze.className=`popup${se?" small":""}`;let je=document.createElement("b");je.textContent=P;let Ue=document.createElement("span");Ue.textContent=Z,ze.append(je,Ue),xe.append(ze),ze.addEventListener("animationend",()=>ze.remove())}function F(P){let Z=Rt("on-countdown");Z.textContent=P,Z.classList.remove("tick"),P&&(Z.offsetWidth,Z.classList.add("tick"))}function G(P,Z=!1){let se=Rt("on-status");se.textContent=P||"",se.classList.toggle("error",Z)}function oe(){let P=U==="lobby"&&x.open;if(Rt("on-start-view").hidden=P,Rt("on-room-view").hidden=!P,Rt("on-name").textContent=l.data.onlineName,!P)return;Rt("on-code").textContent=x.code,Rt("on-players").innerHTML=[...y.values()].sort((se,xe)=>se.slot-xe.slot).map(se=>`
      <li><i style="background:${Qa[se.slot]}"></i>${lu(se.name)}${se.id===C?" <small>(you)</small>":""}${se.id==="host"?" <small>host</small>":""}</li>`).join("")+Array.from({length:Lp-y.size},()=>'<li class="empty"><i></i>Waiting for a player\u2026</li>').join("");let Z=x.isHost&&y.size>=2;Rt("on-begin").hidden=!x.isHost,Rt("on-begin").disabled=!Z,Rt("on-wait").hidden=x.isHost,Rt("on-hint").textContent=x.isHost?y.size<2?"Share the code with friends. Start when at least one has joined.":"Everyone ready? Start the race!":"Waiting for the host to start the race\u2026"}function S(P){P.id===C||P.model||(P.model=Pa(W,Jr[P.slot]),P.model.parcels.forEach(Z=>Z.visible=!1),n.add(P.model.root))}function b(P){P.model&&(n.remove(P.model.root),La(P.model),P.model=null)}function H(){for(let P of y.values())b(P);y=new Map}function K(){for(let P=0;T.length<Ip&&P<40;P++){let Z=w.map((Ze,Me)=>[Ze,Me]).filter(([Ze])=>Ze.kind!=="home"&&[...y.values()].every(Me=>fs(Ze,Me)>35)&&T.every(Me=>fs(w[Me.p],Ze)>55));if(!Z.length)break;let[se,xe]=Z[Math.floor(Math.random()*Z.length)],ze=w.map((Ze,Me)=>[Ze,Me]).filter(([Ze])=>Ze!==se&&fs(Ze,se)>110&&fs(Ze,se)<260),[je,Ue]=ze[Math.floor(Math.random()*ze.length)]||[w[(xe+7)%w.length],(xe+7)%w.length];T.push({id:z++,p:xe,d:Ue,pay:Math.round(30+fs(se,je)*.25)})}}function Q(P=null){let Z={t:"state",jobs:T,players:de(),left:I,event:P};x.broadcast(Z),nt(Z)}function j(){var se;if(!x.isHost||y.size<2)return;W=l.data.selected,T=[];let P=0;for(let xe of y.values())Object.assign(xe,{money:0,deliveries:0,carried:null,slot:(se=xe.slot)!=null?se:P++});for(let xe of y.values())xe.x=e.spawn.x+cu[xe.slot],xe.z=e.spawn.z;K();let Z={t:"start",vehicle:W,jobs:T,players:le(),seconds:bb};x.broadcast(Z),Ge(Z)}function ye(P,Z){let se=y.get(P),xe=T.find(ze=>ze.id===Z);U!=="race"||!se||se.carried||!xe||fs(se,w[xe.p])>12||(se.carried=xe,T=T.filter(ze=>ze!==xe),K(),Q({kind:"take",id:P,job:xe}))}function Se(P){let Z=y.get(P);if(U!=="race"||!Z||!Z.carried||fs(Z,w[Z.carried.d])>12)return;let se=Z.carried.pay;Z.money+=se,Z.deliveries++;let xe=Z.carried;Z.carried=null,Q({kind:"drop",id:P,pay:se,job:xe})}function _e(P,Z){if(U!=="lobby"||y.size>=Lp){x.broadcast({t:"refused",reason:U==="lobby"?"That room is full.":"That race has already started."},P),setTimeout(()=>x.kick(P),300);return}let se=new Set([...y.values()].map(ze=>ze.slot)),xe=[0,1,2,3].find(ze=>!se.has(ze));y.set(P,{id:P,name:Eb(Z),slot:xe,money:0,deliveries:0,carried:null,x:0,z:0,h:0,y:0}),x.broadcast({t:"lobby",players:le()}),x.broadcast({t:"you",id:P},P),oe(),a.coin()}function we(P){let Z=y.get(P);Z&&(b(Z),Z.carried&&T.push(Z.carried),y.delete(P),x.broadcast({t:"lobby",players:le()}),(U==="race"||U==="countdown")&&(K(),Q({kind:"left",name:Z.name}),y.size<2&&We()),oe())}function We(){if(U!=="race"&&U!=="countdown")return;let P={t:"end",ranking:ae()};x.broadcast(P),He(P)}function be(P){let Z=new Map;for(let se of P){let xe=y.get(se.id);Z.set(se.id,ft(ft({money:0,deliveries:0,carried:null,x:0,z:0,h:0,y:0},xe),se))}for(let[se,xe]of y)Z.has(se)||b(xe);y=Z,oe()}function nt({jobs:P,players:Z,left:se,event:xe}){T=P,I=se;for(let Ue of Z){let Ze=y.get(Ue.id);Ze&&Object.assign(Ze,{money:Ue.money,deliveries:Ue.deliveries,carried:Ue.carried})}let ze=ee();if(ze&&h.setParcels(ze.carried?1:0),qe(),!xe)return;let je=y.get(xe.id);if(xe.kind==="take")xe.id===C?(ge=0,a.pickup(),r.burst(h.x,2,h.z,[ou,16777215],24,.6),Re("Picked up",`Take it to ${w[xe.job.d].name}`)):je&&Re(`${je.name} grabbed a parcel`,"");else if(xe.kind==="drop")if(xe.id===C){ge=0,a.deliver(1);let Ue=w[xe.job.d];r.burst(Ue.x,1.5,Ue.z,[Jr[je.slot],16763196,16777215],70),Re(`+${rt(xe.pay)}`,"Delivered!",!1)}else je&&Re(`${je.name} delivered`,`+${rt(xe.pay)}`);else xe.kind==="left"&&Re(`${xe.name} left the race`,"")}function qe(){let P=U==="race"||U==="countdown",Z=ee();p.forEach((se,xe)=>{let ze=T[xe];P&&ze&&!(Z!=null&&Z.carried)?se.show(w[ze.p],ou,!1):se.hide()}),P&&(Z!=null&&Z.carried)?v.show(w[Z.carried.d],Jr[Z.slot],!0):v.hide()}function Ge({vehicle:P,jobs:Z,players:se,seconds:xe}){W=Mt.some(Ue=>Ue.id===P)?P:"hatch",be(se),T=Z,I=xe,U="countdown",$=3,ve=Ae()+3e3,J=0,O=0,ge=0,Te.clear();let ze=Mt.find(Ue=>Ue.id===W),je=ee();if(je){h.setVehicle(ze,Ai(ze,Sb),Jr[je.slot]),h.place(e.spawn.x+cu[je.slot],e.spawn.z,e.spawn.heading),h.boost=1,h.setParcels(0);for(let Ue of y.values())Object.assign(Ue,{money:0,deliveries:0,carried:null,x:e.spawn.x+cu[Ue.slot],z:e.spawn.z,h:0,y:0}),Object.assign(Ue,{tx:Ue.x,tz:Ue.z,th:0,ty:0}),b(Ue),S(Ue);_.snap(h,l.data.settings.camera),A.clear(),i.clearAround(e.spawn.x,e.spawn.z,35),s.reset(),r.clear(),Rt("on-pop").innerHTML="",Rt("on-you").style.background=Qa[je.slot],qe(),d()}}function He({ranking:P}){var xe,ze;U="results",qe(),M.hide();let Z=P.findIndex(je=>je.id===C);Rt("on-winner").textContent=Z===0?"You win!":`${(ze=(xe=P[0])==null?void 0:xe.name)!=null?ze:"Nobody"} wins!`,Rt("on-ranking").innerHTML=P.map((je,Ue)=>`
      <li class="${je.id===C?"me":""}"><b>${Ue+1}</b><i style="background:${Qa[je.slot]}"></i>
        <span>${lu(je.name)}${je.id===C?" (you)":""}</span><small>${je.deliveries} delivered</small><b>${rt(je.money)}</b></li>`).join(""),Rt("on-again").hidden=!x.isHost,Rt("on-again-wait").hidden=x.isHost;let se=P[Z];se&&g(Z===0,se.money),Z===0?a.levelUp():a.gameOver(),f()}function Fe(){U==="countdown"&&($=0,U="race",x.isHost&&(me=Ae()+I*1e3,pe=0),F("GO!"),a.countdown(!0),setTimeout(()=>F(""),800),qe())}function it(){x.broadcast({t:"pos",list:[...y.values()].map(P=>{var Z,se,xe,ze;return{id:P.id,x:P.x,z:P.z,h:(se=(Z=P.h)!=null?Z:P.th)!=null?se:0,y:(ze=(xe=P.y)!=null?xe:P.ty)!=null?ze:0}})})}function Oe(){x.isHost&&(U==="countdown"&&Ae()>=ve&&Fe(),U==="race"&&(I=Math.max(0,(me-Ae())/1e3),Ae()>=pe&&(pe=Ae()+1e3,Q()),I<=0&&We()))}setInterval(()=>{!x.isHost||U!=="race"&&U!=="countdown"||(Oe(),document.hidden&&it())},250);function et(P){switch(P.type||P.t){case"joined":break;case"left":x.isHost&&we(P.from);break;case"closed":V(),u("The host closed the room.");break;case"error":G(P.message,!0);break;case"hello":x.isHost&&_e(P.from,P.name);break;case"take":x.isHost&&ye(P.from,P.job);break;case"drop":x.isHost&&Se(P.from);break;case"pos":if(x.isHost&&P.from!=="host"){let Z=y.get(P.from);Z&&Object.assign(Z,{tx:P.x,tz:P.z,th:P.h,ty:P.y,x:P.x,z:P.z,h:P.h,y:P.y})}else if(!x.isHost)for(let Z of P.list){if(Z.id===C)continue;let se=y.get(Z.id);se&&Object.assign(se,{tx:Z.x,tz:Z.z,th:Z.h,ty:Z.y,x:Z.x,z:Z.z})}break;case"you":C=P.id,oe();break;case"lobby":be(P.players);break;case"refused":V(),u(P.reason);break;case"start":Ge(P);break;case"state":nt(P);break;case"end":He(P);break;default:}}function V(){x.leave(),U="idle",T=[],qe(),M.hide(),A.clear(),H(),C=null}function De(P,Z){let se=h,xe=Math.sin(se.heading),ze=Math.cos(se.heading),je=$<=0&&(se.drifting||P.handbrake&&se.speed>8||se.braking&&se.speed>13);if(se.model.wheels.filter(Ue=>!Ue.front).forEach((Ue,Ze)=>{let Me=se.x+Math.cos(se.heading)*Ue.x+xe*Ue.z,ut=se.z-Math.sin(se.heading)*Ue.x+ze*Ue.z;je?(A.add(Ze,Me,In(Me,ut),ut),Math.random()<Z*22&&r.smoke(Me,.35,ut)):A.lift(Ze)}),se.boosting){let Ue=se.vehicle.length/2;r.flame(se.x-xe*Ue,.65+se.y,se.z-ze*Ue,se.vx*.7-xe*6,se.vz*.7-ze*6)}return je?Ke(Math.abs(se.lateralSpeed)/9+.15,0,1):0}return{get phase(){return U},get camera(){return _.camera},get code(){return x.code},get isHost(){return x.isHost},get state(){return{me:C,phase:U,jobs:T,timeLeft:I,players:[...y.values()].map(se=>{var xe=se,{model:P}=xe,Z=xu(xe,["model"]);return Z})}},remotes(){return[...y.values()].filter(P=>P.id!==C)},openLobby(){l.data.onlineName||(l.data.onlineName=du()),U=x.open?U:"idle",G(""),oe()},status:G,shuffleName(){l.data.onlineName=du(),l.write(),oe()},async create(){te++,G("Creating a room\u2026");try{return await x.hostRoom(),C="host",U="lobby",H(),y.set("host",{id:"host",name:l.data.onlineName,slot:0,money:0,deliveries:0,carried:null,x:0,z:0,h:0,y:0}),G(""),oe(),x.code}catch(P){return U="idle",G(P.message,!0),null}},async join(P){let Z=ru(P);if(Z.length!==5)return G("Room codes have 5 letters and numbers.",!0),!1;G("Joining\u2026");let se=++te;try{return await x.joinRoom(Z).catch(xe=>{if(xe.kind!=="timeout"||se!==te)throw xe;return G("Still connecting\u2026"),x.joinRoom(Z)}),se!==te?!1:(U="lobby",H(),x.send({t:"hello",name:l.data.onlineName}),G(""),oe(),!0)}catch(xe){return se!==te||(U="idle",G(xe.message,!0)),!1}},start:j,again(){x.isHost&&j()},leave:V,finish:We,update(P,Z){ne+=P;let se=l.data.settings,xe=Z?au:c.read();if(U==="countdown"){$=Math.max(0,(ve-Ae())/1e3);let Me=Math.ceil($);Me>0&&Me!==J&&(J=Me,F(String(Me)),a.countdown(!1)),xe=au,$<=0&&Fe()}U==="results"&&(xe=au),O=Math.min(O+P,.1);let ze=0;for(;O>=Ka;){if(O-=Ka,U!=="race")continue;let Me=h.step(Ka,xe);Me&&(ze=Math.max(ze,Me.speed));let ut=i.collide(h,Ka);ut.impact&&(ze=Math.max(ze,ut.impact.speed))}re-=P,ze>4&&re<=0&&(re=.25,a.crash(ze));for(let Me of s.collide(h.x,h.z,h.radius,h.vx,h.vz))a.thud(),r.burst(Me.x,.8,Me.z,[14672618],14,.45);h.landing&&(h.landing=0,a.thud(),r.burst(h.x,.3,h.z,[14275788,12564136],18,.5)),h.updateVisuals(P,xe.steer);let je=De(xe,P),Ue=ee();if(ge-=P,U==="race"&&Ue&&ge<=0)if(Ue.carried){let Me=w[Ue.carried.d];Math.hypot(Me.x-h.x,Me.z-h.z)<Dp&&(ge=1,x.isHost?(Object.assign(Ue,{x:h.x,z:h.z}),Se(C)):x.send({t:"drop"}))}else{let Me=T.find(ut=>Math.hypot(w[ut.p].x-h.x,w[ut.p].z-h.z)<Dp);Me&&(ge=1,x.isHost?(Object.assign(Ue,{x:h.x,z:h.z}),ye(C,Me.id)):x.send({t:"take",job:Me.id}))}if(N-=P,N<=0){N=Mb;let Me={x:+h.x.toFixed(2),z:+h.z.toFixed(2),h:+h.heading.toFixed(3),y:+h.y.toFixed(2)};x.isHost?(Ue&&Object.assign(Ue,Me),it()):x.send(ft({t:"pos"},Me))}x.isHost?Oe():U==="race"&&(I=Math.max(0,I-P));for(let Me of y.values()){if(Me.id===C||!Me.model)continue;let ut=St(12,P);Me.cx=Me.cx===void 0?Me.tx:Me.cx+(Me.tx-Me.cx)*ut,Me.cz=Me.cz===void 0?Me.tz:Me.cz+(Me.tz-Me.cz)*ut,Me.cy=Me.cy===void 0?Me.ty:Me.cy+((Me.ty||0)-Me.cy)*ut,Me.ch=Me.ch===void 0?Me.th:_n(Me.ch+_n((Me.th||0)-Me.ch)*ut),Me.model.root.position.set(Me.cx||0,Me.cy||0,Me.cz||0),Me.model.root.rotation.y=Me.ch||0,Me.model.parcels[0].visible=!!Me.carried}if(U==="race"||U==="countdown"){let Me=null;if(Ue!=null&&Ue.carried)Me=w[Ue.carried.d];else{let ut=1/0;for(let cn of T){let Wn=w[cn.p],dn=Math.hypot(Wn.x-h.x,Wn.z-h.z);dn<ut&&(ut=dn,Me=Wn)}}k=Me?{spot:Me,drop:!!(Ue!=null&&Ue.carried),job:{type:"standard"},distance:Math.hypot(Me.x-h.x,Me.z-h.z)}:null,q-=P,q<=0&&(q=.25,Ie=k?rr(h,k.spot):null),M.update(P,{player:h,target:k,tint:k!=null&&k.drop?Jr[Ue.slot]:ou,cameraHeading:_.heading,topDown:se.camera===2,time:ne})}else M.hide();_.follow(P,h,se.camera),Ue&&(D("on-money",rt(Ue.money)),D("on-count",`${Ue.deliveries} delivered`)),D("on-target",k?`${k.drop?"Deliver to":"Pick up at"} ${k.spot.name} \xB7 ${Math.round(k.distance)} m`:""),D("on-speed",String(Math.round(h.speed*4.2))),Rt("on-nitro").style.width=`${Math.round(h.boost*100)}%`,D("on-time",tr(I)),Rt("on-timer").classList.toggle("low",U==="race"&&I<11);let Ze=ae().map((Me,ut)=>`<li class="${Me.id===C?"me":""}"><b>${ut+1}</b><i style="background:${Qa[Me.slot]}"></i><span>${lu(Me.name)}</span><b>${rt(Me.money)}</b></li>`).join("");if(Te.get("board")!==Ze&&(Te.set("board",Ze),Rt("on-board").innerHTML=Ze),B-=P,B<=0&&Ue){B=1/20;let Me={jobs:T.map(cn=>({pickup:w[cn.p],drop:w[cn.d],type:"standard"})),carried:Ue.carried?[{job:{drop:w[Ue.carried.d]}}]:[],capacity:1},ut=[...i.cars,...this.remotes().map(cn=>{var Wn,dn;return{active:!0,x:(Wn=cn.cx)!=null?Wn:cn.tx,z:(dn=cn.cz)!=null?dn:cn.tz}})];E.draw(h,Me,Ie,k,[],ut,ne)}for(let Me of[...p,v])Me.update(ne,Math.hypot(Me.group.position.x-h.x,Me.group.position.z-h.z));a.drive(U==="race",{speed:h.forwardSpeed,top:h.stats.speed,throttle:xe.throttle,drift:je,boosting:h.boosting,pitch:h.vehicle.engine})},render(){let P=Math.max(1,window.innerWidth),Z=Math.max(1,window.innerHeight),se=_.camera;Math.abs(se.aspect-P/Z)>.001&&(se.aspect=P/Z,se.updateProjectionMatrix()),o.update(ne,h,se),t.render(n,se)}}}var Tb=[{name:"Rita Rocket",money:3600},{name:"Big Sal",money:2900},{name:"Nina Two-Wheels",money:2300},{name:"Captain Cargo",money:1800},{name:"Dez the Dasher",money:1400},{name:"Lulu Lightfoot",money:1050},{name:"Marco Miles",money:780},{name:"Old Pete",money:560},{name:"Zoe Zoom",money:380},{name:"Benny Brakes",money:220}],wb=5,Np=n=>String(n).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Ui=n=>document.getElementById(n);function Op(n,e){let t=()=>n.data.board.shifts,i=null,s=()=>[...Tb.map(r=>Dt(ft({},r),{you:!1})),...t().map(r=>Dt(ft({},r),{you:!0}))].sort((r,o)=>o.money-r.money||Number(o.you)-Number(r.you));return{table:s,record({earnings:r,deliveries:o},a){if(i=null,!(r>0))return null;let c={money:Math.round(r),deliveries:o,vehicle:a,at:Date.now()},l=[...t(),c].sort((u,g)=>g.money-u.money).slice(0,wb);if(n.data.board.shifts=l,n.write(),!l.includes(c))return null;i=c;let h=s(),d=h.findIndex(u=>u.you&&u.at===c.at)+1,f=h.slice(0,d-1).reverse().find(u=>!u.you)||null;return{place:d,next:f,top:d===1}},recordOnline(r,o){let a=n.data.board.online;a.races++,r&&a.wins++,a.best=Math.max(a.best,Math.round(o)),n.write()},render(r="city"){document.querySelectorAll('#board [data-action="board-tab"]').forEach(l=>l.classList.toggle("on",l.dataset.id===r)),Ui("board-city").hidden=r!=="city",Ui("board-online").hidden=r!=="online",Ui("board-list").innerHTML=s().map((l,h)=>`
        <li class="${l.you?"you":""}${l===i||l.you&&i&&l.at===i.at?" new":""}">
          <b>${h+1}</b><span>${l.you?`You <small>${Np(e(l.vehicle))} \xB7 ${l.deliveries} delivered</small>`:Np(l.name)}</span>
          <b>${rt(l.money)}</b></li>`).join("");let o=Ui("board-list"),a=o.querySelector("li.new")||o.querySelector("li.you");o.scrollTop=a?Math.max(0,a.offsetTop-o.offsetTop-o.clientHeight/2+a.offsetHeight/2):0;let c=n.data.board.online;Ui("board-races").textContent=c.races,Ui("board-wins").textContent=c.wins,Ui("board-rate").textContent=c.races?`${Math.round(c.wins/c.races*100)}%`:"\u2013",Ui("board-obest").textContent=rt(c.best)},describe(r){return r?r.top?"#1 in the city! You beat every courier in town.":`#${r.place} in the city. Next: beat ${r.next.name} (${rt(r.next.money)})`:""}}}var ec=1/120,Ab={low:{ratio:1,pixels:1e6,shadows:0,cars:16},medium:{ratio:1.5,pixels:21e5,shadows:1024,cars:23},high:{ratio:2,pixels:42e5,shadows:2048,cars:30}},Cb=["day","sunset","night"];function Rb(){let n=document.createElement("div");n.style.cssText="display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden",n.append(document.createElement("div"),document.createElement("div")),document.body.append(n);let e=n.scrollHeight===1;return n.remove(),e}async function Pb(){var Ve;document.body.classList.toggle("no-flexgap",!Rb()),await jt.init(),jt.loadingStart(),Ce.reload();let n=Ff(),e=document.getElementById("game"),t;try{let R=Math.min(window.screen.width,window.screen.height)<820&&window.devicePixelRatio>1.5;t=new wr({canvas:e,antialias:!R,powerPreference:"high-performance"})}catch(R){console.warn(R),n.fail("This game needs WebGL. Enable hardware acceleration or try another browser.");return}t.shadowMap.enabled=!0,t.shadowMap.type=da;let i=new Ko,s=Of(),r=Wf(i),o=Qf(i,r),a=qf(i,r),c=Xf(i,r.knockables),l=new sr(i,r.colliders),h=np(i,r.lightMats),d=ap(i),f=os(i),u=as(r.colliders),g=ss(document.getElementById("minimap"),r),x=sp(i,r,Ze),m=Op(Ce,R=>{var Y,fe;return(fe=(Y=Mt.find(Pe=>Pe.id===R))==null?void 0:Y.name)!=null?fe:""}),p="city",v=null,_=Cf(Ce,{allStarsFound:()=>Ce.data.tokens.length>=x.tokens.length}),M=cs(i),A=(()=>{let R=document.createElement("canvas");R.width=R.height=128;let Y=R.getContext("2d"),fe=Y.createRadialGradient(64,100,4,64,64,62);fe.addColorStop(0,"rgba(255,240,190,0.9)"),fe.addColorStop(1,"rgba(255,240,190,0)"),Y.fillStyle=fe,Y.fillRect(0,0,128,128);let Pe=new lt(new Pn(9,15).rotateX(-Math.PI/2),new Pt({map:new ai(R),transparent:!0,depthWrite:!1,blending:zs}));return i.add(Pe),Pe})(),E="menu",w="playing",C=[],U=!1,y=0,T=0,z=1,W=0,I=!1,$=Ce.data.selected,J=null,O=0,N=null,B=0,re=0,te=!1,ge=0,Ie=0,q=0,k=null,ne=0,ve=1/60,me=0,pe=null,Te=!1,Ae=jt.device?jt.device!=="desktop":matchMedia("(pointer: coarse)").matches;Ae&&document.body.classList.add("touch"),window.addEventListener("touchstart",()=>document.body.classList.add("touch"),{passive:!0});let D=Df({isDriving:()=>(E==="playing"||E==="versus")&&!C.length,press:Wn}),ee=hp({scene:i,city:r,renderer:t,traffic:h,props:c,particles:d,environment:a,audio:s,input:D,save:Ce,firstPlayer:l,onFinish:R=>qe(R)}),ae=!1,le=Up({scene:i,city:r,renderer:t,traffic:h,props:c,particles:d,environment:a,audio:s,input:D,save:Ce,player:l,onRaceStart(){I&&se(),E="online",C.length=0,D.releaseAll(),x.stop(),n.setDriving(!1),Q()},onRaceEnd(){E="onresults",C.length=0,s.drive(!1),Q()},onResult:(R,Y)=>m.recordOnline(R,Y),onClosed(R){le.leave(),de(),le.status(R,!0)}});function de(){I&&se(),be(),x.stop(),E="lobby",C.length=0,n.setDriving(!1),b(Ce.data.selected),H(),le.openLobby(),Q()}function Re(){le.leave(),Ge()}function F(){let R=Ce.data.settings.quality;return R!=="auto"?R:!k&&Ae&&(navigator.deviceMemory||8)<=3?"low":k!=null?k:Ae||(navigator.hardwareConcurrency||4)<=4?"medium":"high"}function G(){let R=Ab[F()],Y=Math.max(1,window.innerWidth*window.innerHeight)/(ae?.7:1);t.setPixelRatio(Math.min(window.devicePixelRatio||1,R.ratio,Math.sqrt(R.pixels/Y))),t.setSize(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight),!1),a.setShadows(R.shadows),h.setDensity(R.cars)}function oe(){let R=Ce.data.settings.time,Y=R==="auto"?Cb[Ce.data.stats.shifts%3]:R;a.apply(Y),A.material.opacity=Y==="night"?.65:Y==="sunset"?.3:0,A.visible=Y!=="day"}function S(){G(),u.resize()}function b(R){let Y=Mt.find(fe=>fe.id===R);l.setVehicle(Y,Ai(Y,Ce.data.upgrades[R]),ts[Ce.data.paint[R]])}function H(){l.place(r.spawn.x,r.spawn.z,r.spawn.heading),l.boost=1,l.setParcels(0),l.updateVisuals(0,0)}function K(){return{menu:"menu",garage:"garage",paused:"pause",results:"results",vsresults:"vs-results",overtime:"overtime",lobby:"online",onresults:"online-results"}[E]}function Q(){let R=E==="playing"||E==="versus"||E==="online";jt.setPlaying(R&&!C.length),s.setScene(R?"drive":E==="paused"?"paused":"menu"),document.body.classList.toggle("versus",E==="versus"||E==="paused"&&w==="versus"),document.body.classList.toggle("online",E==="online"),E==="online"&&document.body.classList.add("driving"),n.show(...[K(),...C].filter(Boolean))}function j(){var fe;let R=Ce.data.settings,Y=document.body.classList;Y.toggle("ctl-wheel",R.steer==="wheel"),Y.toggle("ctl-tilt",R.steer==="tilt"),Y.toggle("ctl-small",R.touchSize==="small"),Y.toggle("ctl-large",R.touchSize==="large"),Y.toggle("ctl-swap",R.swap),D.setOptions({mode:R.steer,autoGas:(fe=R.autoGas)!=null?fe:!0})}function ye(){D.enableTilt().then(R=>{R||Ce.data.settings.steer!=="tilt"||(Ce.data.settings.steer="wheel",Ce.write(),j(),_e(),n.toast("Tilt steering isn't available here, so the steering wheel is on instead.",4))})}function Se(R){var Y;if(R==="settings"){let fe=Ce.data.settings;document.getElementById("s-sfx").value=fe.sfx,document.getElementById("s-music").value=fe.music,document.getElementById("s-quality").value=fe.quality,document.getElementById("s-time").value=fe.time,document.getElementById("s-camera").value=fe.camera,document.getElementById("s-shake").checked=fe.shake,document.getElementById("s-reset").style.display=I?"none":""}if(R==="controls"){let fe=Ce.data.settings;document.getElementById("s-size").value=fe.touchSize,document.getElementById("s-autogas").checked=(Y=fe.autoGas)!=null?Y:!0,document.getElementById("s-swap").checked=fe.swap,document.getElementById("controls-done").textContent=pe?"Let's drive":"Done",_e()}C.push(R),Q()}function _e(){for(let R of document.querySelectorAll(".steer-card"))R.classList.toggle("active",R.dataset.id===Ce.data.settings.steer)}function we(R){Ce.data.settings.steer==="tilt"&&ye(),De(R)}function We(){let R=C.pop();R==="daily"&&et(),Q(),R==="daily"&&Fe&&(Fe=!1,we(!1))}function be(){ae&&(ee.stop(),ae=!1,G())}function nt(){I&&se(),E="versus",C.length=0,x.stop(),D.releaseAll(),oe(),ae=!0,G(),n.setDriving(!1),ee.start(),Q()}function qe(R){E="vsresults",C.length=0,D.releaseAll(),s.drive(!1);let[Y,fe]=R,Pe=Y.money===fe.money?-1:Y.money>fe.money?0:1;document.getElementById("vs-winner").textContent=Pe<0?"It's a draw!":`${R[Pe].name} wins!`,R.forEach((ke,Xe)=>{document.getElementById(`vs-r-money-${Xe}`).textContent=rt(ke.money),document.getElementById(`vs-r-count-${Xe}`).textContent=`${ke.deliveries} delivered`,document.getElementById(`vs-r-card-${Xe}`).classList.toggle("won",Pe===Xe)}),Pe<0?s.gameOver():s.levelUp(),Q()}function Ge(){be(),E="menu",C.length=0,x.stop(),b(Ce.data.selected),H(),oe(),n.setDriving(!1),n.refreshCareer(),n.renderDaily(_),Q();let R=_.takeDeferred();R&&Oe(R)}let He=null,Fe=!1,it=R=>document.getElementById("daily-go").textContent=R;function Oe(R,{drive:Y=!1}={}){He=R,Fe=Y,_.collected=!1,n.showBonus(R),n.renderDaily(_),it(Y?`Collect ${rt(R.amount)} & drive`:`Collect ${rt(R.amount)}`),Se("daily")}function et(){if(!He)return;let R=He;He=null,_.collected=!0,je(R.amount),s.coin(),n.refreshCareer(),n.renderDaily(_),it("Let's drive")}function V(){E="garage",C.length=0,x.stop(),$=Ce.data.selected,b($),H(),h.clearAround(l.x,l.z,25),oe(),n.setDriving(!1),n.renderGarage($),Q()}function De(R){I&&se(),U=R,E="playing",C.length=0,z=li(Ce.data.xp),W=Ce.data.stats.bestEarnings,I=!0,oe(),b(Ce.data.selected),H(),c.reset(),d.clear(),f.clear(),D.releaseAll(),D.calibrate(),h.clearAround(l.x,l.z,35),Te=!R&&Ce.data.stats.deliveries===0,x.start(l,{freeRoam:U,capacity:l.stats.cargo,armor:l.stats.armor,tutorial:Te}),u.snap(l,Ce.data.settings.camera),n.resetHud(U),n.setDriving(!0),Q(),y=R?0:3,me=!Ae&&Ce.data.stats.shifts<2?11:0,n.keyHint(me>0),T=0,J=null,O=0,re=0,n.toast(R?"Free drive: no timer. Explore and find the stars.":Te?Ae?"Steer toward the arrow: your car drives itself. Grab the parcel in the beam!":"Follow the arrow to the glowing beam to pick up your first parcel.":"Drive into a beam to pick up a parcel.",Te?6:4)}function P(){E!=="playing"&&E!=="versus"||(w=E,E="paused",C.length=0,D.releaseAll(),s.drive(!1),Q())}function Z(){E==="paused"&&(E=w,C.length=0,Q())}function se(){if(!I)return!1;I=!1;let R=x.state,Y=Ce.data.stats;!R.freeRoam&&(R.deliveries||R.earnings||R.elapsed>15)&&Y.shifts++;let fe=!R.freeRoam&&R.earnings>W;return R.freeRoam||(Y.bestEarnings=Math.max(Y.bestEarnings,R.earnings),Y.bestDeliveries=Math.max(Y.bestDeliveries,R.deliveries)),Y.bestCombo=Math.max(Y.bestCombo,R.bestCombo),Ce.write(),v=R.freeRoam?null:m.record(R,Ce.data.selected),fe}function xe(){E="overtime",C.length=0,D.releaseAll(),s.drive(!1),s.tick(),document.getElementById("ot-earned").textContent=rt(x.state.earnings),document.getElementById("ot-count").textContent=String(x.state.deliveries),Q()}function ze(R){let Y=se();Y&&x.state.deliveries>=3&&jt.happytime(),!x.state.freeRoam&&x.state.earnings>0&&jt.submitScore(Math.round(x.state.earnings)),E="results",C.length=0,D.releaseAll(),s.drive(!1),x.stop(),n.setDriving(!1),n.results(x.state,{isBest:Y,levelBefore:z,ended:R});let fe=document.getElementById("r-rank");fe.textContent=m.describe(v),fe.hidden=!v,n.renderDaily(_),Q(),R||s.gameOver()}function je(R){let Y=li(Ce.data.xp);Ce.data.money+=R,Ce.data.xp+=R,Ce.write(),n.bumpMoney();let fe=li(Ce.data.xp);if(fe>Y){s.levelUp(),jt.happytime();let Pe=Mt.find(ke=>ke.level===fe);n.toast(`Level ${fe}!${Pe?` ${Pe.name} unlocked in the garage.`:""}`,4)}}function Ue(R,Y,fe){for(let Pe of _.progress(R,Y,fe))je(Pe.reward),s.star(),n.toast(`Daily challenge complete: ${Pe.text}! +${rt(Pe.reward)}`,4)}function Ze(R,Y){switch(R){case"pickup":{s.pickup(),d.burst(l.x,2,l.z,[Tn[Y.job.type].color,16777215],24,.6),l.setParcels(Y.count),l.bumpVel+=1.6,n.popup("Picked up",`Take it to ${Y.job.drop.name}${U?"":`, +${va}s`}`,!0),Te&&x.state.deliveries===0&&n.toast("Got it! Now follow the arrow to the green beam.",5),O=0;break}case"deliver":{Ce.data.stats.deliveries++,je(Y.total),s.deliver(Y.combo),n.coins(Math.min(10,3+Y.combo)),d.burst(Y.job.drop.x,1.5,Y.job.drop.z,[4711034,16763196,16732067,3528447],80),l.setParcels(x.state.carried.length),u.addShake(.3);let fe=[];Y.combo>1&&fe.push(`Combo \xD7${Y.multiplier.toFixed(2)}`),Y.tip&&fe.push(`Speed tip ${rt(Y.tip)}`),Y.condition<.75&&fe.push(`Damaged ${Math.round(Y.condition*100)}%`),Y.bonusTime&&fe.push(`+${Y.bonusTime}s`),n.popup(`+${rt(Y.total)}`,fe.join(" \xB7 ")||"Delivered!"),Ue("deliveries",1),Y.job.type==="express"&&Ue("express",1),Ue("combo",Y.combo,"max"),U||Ue("shift",x.state.earnings,"max"),Te&&x.state.deliveries===1?n.toast("Delivered! Every drop adds time, so grab the next parcel.",5):Te&&x.state.deliveries===2&&Ae&&n.toast("Tip: pause to switch to a steering wheel or tilt steering.",5),Me(),O=0;break}case"token":{je(Y.value),s.star(),d.burst(Y.x,1.6,Y.z,[16765503,16774064],45,.8),Ue("star",1),n.popup(Y.all?"All stars found!":`Star ${Y.found} of ${Y.total}`,`+${rt(Y.value)}${U?"":", +3s"}`,!Y.all);break}case"countdown":s.tick();break;case"comboLost":s.comboLost(),n.popup("Combo lost","",!0);break;case"timeup":!U&&!x.state.overtimeUsed?xe():ze(!1);break;case"gold":s.star(),n.toast(`Golden parcel at ${Y.job.pickup.name}! Grab it within 30 seconds for big pay.`,4);break;case"goldGone":n.popup("Golden parcel gone","Another will turn up soon",!0);break}}function Me(){let R=document.getElementById("hud-timer");R.classList.add("gain"),setTimeout(()=>R.classList.remove("gain"),900)}function ut(R){var fe;s.crash(R.speed),d.sparks(R.x,.8,R.z,Math.min(30,6+R.speed)),Ce.data.settings.shake&&u.addShake(Ke(R.speed*.035,.1,.9));let Y=x.damage(R.speed);R.speed>10&&n.hurt(),Y>.04&&n.popup("Careful!",`Parcel damaged ${Math.round(Y*100)}%`,!0),R.speed>6&&((fe=navigator.vibrate)==null||fe.call(navigator,Math.min(90,R.speed*4)))}function cn(R){Ce.data.settings.muted=R,Ce.write(),s.setMuted(R),n.setSound(R)}function Wn(R,Y){if(s.unlock(),!Ae&&(Y==null?void 0:Y.type)==="keydown"&&document.body.classList.remove("touch"),R==="KeyM"&&(cn(!Ce.data.settings.muted),E==="playing"&&n.toast(Ce.data.settings.muted?"Sound off":"Sound on",1.4)),R==="Escape"||R==="KeyP"){pe=null,C.length?We():E==="online"?Se("online-menu"):R==="Escape"&&(E==="lobby"||E==="onresults")?Re():E==="playing"||E==="versus"?P():E==="paused"?Z():R==="Escape"&&E==="overtime"?ze(!1):R==="Escape"&&(E==="garage"||E==="results"||E==="vsresults")&&Ge();return}if(!(E!=="playing"&&E!=="versus"&&E!=="online"||C.length)){if(R==="KeyH"){s.horn();for(let fe of h.walkers){let Pe=fe.x-l.x,ke=fe.z-l.z,Xe=Math.hypot(Pe,ke);Xe<12&&(fe.ox+=Pe/(Xe||1)*2,fe.oz+=ke/(Xe||1)*2,fe.jump=.55)}}if(R==="KeyC"){let fe=Ce.data.settings;fe.camera=(fe.camera+1)%3,Ce.write(),n.toast(["Chase camera","High camera","Top-down camera"][fe.camera],1.4)}R==="KeyR"&&y<=0&&(l.unstick(),f.clear(),u.snap(l,Ce.data.settings.camera))}}let dn={sound:()=>cn(!Ce.data.settings.muted),start:()=>we(!1),freeroam:()=>we(!0),controls:()=>Se("controls"),daily(){n.clearBonus(),n.renderDaily(_),Se("daily")},"pick-steer"(R){Ce.data.settings.steer=R,Ce.write(),j(),_e(),R==="tilt"&&ye()},"controls-done"(){We();let R=pe;pe=null,R&&we(R.free)},garage:V,"garage-back":Ge,menu:Ge,howto:()=>Se("howto"),board(){p="city",m.render(p),Se("board")},"board-tab"(R){p=R,m.render(p)},settings:()=>Se("settings"),"close-modal"(){pe=null,We()},pause:P,resume:Z,versus:nt,online:de,"on-shuffle":()=>le.shuffleName(),"on-create":()=>le.create(),"on-join":()=>le.join(document.getElementById("on-code-input").value),"on-begin":()=>le.start(),"on-again":()=>le.again(),"on-leave":Re,"on-menu":()=>Se("online-menu"),"on-copy"(){let R=le.code,Y=jt.inviteLink(R)||(location.protocol.startsWith("http")?`${location.origin}${location.pathname}?room=${R}`:null),fe=()=>le.status(Y?"Invite link copied! Send it to your friends.":`Code ${R} copied!`),Pe=()=>le.status(`Your room code is ${R}. Friends tap Online, then Join.`);try{navigator.clipboard.writeText(Y||R).then(fe,Pe)}catch(ke){Pe()}},"overtime-yes"(){E==="overtime"&&(x.resume($l),E="playing",Q(),s.countdown(!0),n.toast(`Overtime! ${$l} more seconds.`,2.5))},"overtime-no"(){E==="overtime"&&ze(!1)},"vs-again":nt,unstick(){if(w==="versus"){Z(),ee.unstickAll();return}Z(),l.unstick(),f.clear(),u.snap(l,Ce.data.settings.camera)},restart(){if(w==="versus")return nt();Ce.data.settings.steer==="tilt"&&ye(),De(U)},end:()=>w==="versus"&&E==="paused"?ee.finish():ze(!0),again(){Ce.data.settings.steer==="tilt"&&ye(),De(U)},reset:()=>Se("confirm"),"confirm-no":We,"confirm-yes"(){Ce.reset(),x.refreshTokens(),Ge()},"view-vehicle"(R){$=R,b(R),H(),n.renderGarage(R)},paint(R){Ce.data.paint[$]=Number(R),Ce.write(),b($),H(),n.renderGarage($)},upgrade(R){let Y=Mt.find(Xe=>Xe.id===$),fe=wi.find(Xe=>Xe.id===R),Pe=Ce.data.upgrades[$][R],ke=Ur(Y,fe,Pe);if(!Ce.data.owned.includes($)||Pe>=fe.max||Ce.data.money<ke)return s.denied();Ce.data.money-=ke,Ce.data.upgrades[$][R]=Pe+1,Ce.write(),s.coin(),d.burst(l.x,2,l.z,[4711034,16763196],30,.5),b($),H(),n.renderGarage($)},"vehicle-action"(){let R=Ce.data,Y=Mt.find(fe=>fe.id===$);if(!R.owned.includes(Y.id)){if(li(R.xp)<Y.level||R.money<Y.price)return s.denied();R.money-=Y.price,R.owned.push(Y.id),s.levelUp(),d.burst(l.x,2,l.z,[4711034,16763196,3528447],70,.7)}R.selected=Y.id,Ce.write(),n.renderGarage($)}};document.addEventListener("click",R=>{var fe;let Y=R.target.closest("[data-action]");!Y||Y.disabled||(s.unlock(),s.click(),(fe=dn[Y.dataset.action])==null||fe.call(dn,Y.dataset.id))}),document.addEventListener("pointerover",R=>{let Y=R.target.closest(".btn, .tab");Y&&!Y.contains(R.relatedTarget)&&R.pointerType==="mouse"&&s.hover()});for(let R of["pointerdown","touchend"])window.addEventListener(R,()=>s.unlock());window.addEventListener("contextmenu",R=>R.preventDefault());let wn=(R,Y,fe)=>{document.getElementById(R).addEventListener("input",Pe=>{Ce.data.settings[Y]=fe(Pe.target),Ce.write(),s.unlock(),s.setVolumes(Ce.data.settings.sfx,Ce.data.settings.music),Y==="sfx"&&s.coin(),Y==="quality"&&(k=null,S()),Y==="time"&&oe(),["steer","touchSize","autoGas","swap"].includes(Y)&&j()})};wn("s-sfx","sfx",R=>Number(R.value)),wn("s-music","music",R=>Number(R.value)),wn("s-quality","quality",R=>R.value),wn("s-time","time",R=>R.value),wn("s-camera","camera",R=>Number(R.value)),wn("s-shake","shake",R=>R.checked),wn("s-size","touchSize",R=>R.value),wn("s-autogas","autoGas",R=>R.checked),wn("s-swap","swap",R=>R.checked),document.addEventListener("visibilitychange",()=>{document.hidden?(P(),s.suspend(),Ce.write()):s.resume()}),window.addEventListener("blur",P);let Ni=0,ps=()=>{S(),clearTimeout(Ni),Ni=setTimeout(S,350)};window.addEventListener("resize",ps),window.addEventListener("orientationchange",ps),(Ve=window.visualViewport)==null||Ve.addEventListener("resize",ps);for(let R of["gesturestart","gesturechange","dblclick"])document.addEventListener(R,Y=>Y.preventDefault(),{passive:!1});window.addEventListener("pagehide",()=>{I&&se()}),e.addEventListener("webglcontextlost",R=>{R.preventDefault(),P(),Ce.write(),document.body.classList.add("context-lost")}),e.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("context-lost"),S()});let Kr={throttle:0,brake:0,steer:0,handbrake:!0,boost:!1};function tc(R,Y){let{model:fe,vehicle:Pe}=l,ke=Math.sin(l.heading),Xe=Math.cos(l.heading),gt=Math.abs(l.lateralSpeed),Lt=(l.drifting||Y.handbrake&&l.speed>8||l.braking&&l.speed>13)&&y<=0;fe.wheels.filter(Je=>!Je.front).forEach((Je,Ye)=>{let Dn=l.x+Math.cos(l.heading)*Je.x+ke*Je.z,xt=l.z-Math.sin(l.heading)*Je.x+Xe*Je.z;Lt?(f.add(Ye,Dn,In(Dn,xt),xt),Math.random()<R*22&&d.smoke(Dn,.35,xt)):f.lift(Ye)});let Jt=Pe.length/2;if(l.boosting){for(let Je=0;Je<2;Je++){let Ye=Pe.width*.28*(Je?1:-1);d.flame(l.x-ke*Jt+Math.cos(l.heading)*Ye,.65+l.y,l.z-Xe*Jt-Math.sin(l.heading)*Ye,l.vx*.7-ke*6,l.vz*.7-Xe*6)}!te&&Ce.data.settings.shake&&u.addShake(.25)}else Y.throttle&&l.speed<10&&Math.random()<R*12&&d.smoke(l.x-ke*Jt,.55,l.z-Xe*Jt,12172491,.55);return te=l.boosting,Lt?Ke(gt/9+(l.braking?.4:.15),0,1):0}function nc(R){let Y=D.read();if(y>0){let Je=Math.ceil(y);Je!==T&&(T=Je,n.countdown(String(Je)),s.countdown(!1)),y-=R,y<=0&&(y=0,n.countdown("GO!"),D.calibrate(),s.countdown(!0),setTimeout(()=>n.countdown(""),800)),Y=Kr}me>0&&(me-=R,me<=0&&n.keyHint(!1)),re=Math.min(re+R,.1);let fe=null,Pe=null,ke=0,Xe=l.x,gt=l.z;for(;re>=ec;){if(re-=ec,y>0)continue;let Je=l.step(ec,Y);Je&&(!fe||Je.speed>fe.speed)&&(fe=Je);let Ye=h.collide(l,ec);Ye.impact&&(!Pe||Ye.impact.speed>Pe.speed)&&(Pe=Ye.impact),ke+=Ye.nearMisses}if(l.landing){let Je=l.landing,Ye=l.lastAirTime;if(l.landing=0,s.thud(),d.burst(l.x,.3,l.z,[14275788,12564136],18,.5),Ce.data.settings.shake&&u.addShake(Ke(Je*.04,.1,.5)),Ye>.6&&y<=0){let Dn=Math.round(Ye*15);x.state.earnings+=Dn,je(Dn),l.boost=Math.min(1,l.boost+.3),n.popup("Big air!",`+${rt(Dn)} \xB7 ${Ye.toFixed(1)}s`,!0),Ue("air",1)}}ge-=R;let Lt=Pe&&(!fe||Pe.speed>fe.speed)?Pe:fe;if(Lt&&Lt.speed>3&&ge<=0&&(ge=.25,ut(Lt)),ke&&y<=0){let Je=x.nearMiss();je(Je),s.nearMiss(),l.boost=Math.min(1,l.boost+.18),n.popup("Near miss",`+${rt(Je)}`,!0),Ue("near",1)}let It=c.collide(l.x+Math.sin(l.heading)*l.vehicle.length*.35,l.z+Math.cos(l.heading)*l.vehicle.length*.35,l.radius,l.vx,l.vz).concat(c.collide(l.x,l.z,l.radius,l.vx,l.vz));for(let Je of It){s.thud();let Ye=Je.type==="hydrant"?8377599:Je.type==="crate"?14262363:14672618;d.burst(Je.x,.8,Je.z,[Ye],14,.45),l.vx*=.94,l.vz*=.94}Ce.data.stats.distance+=Math.hypot(l.x-Xe,l.z-gt),Ie+=R,Ie>10&&(Ie=0,Ce.write()),l.updateVisuals(R,Y.steer);let Jt=tc(R,Y);x.update(y>0?0:R,l),E==="playing"&&(N=x.target(l),O-=R,(O<=0||!J)&&(O=.25,J=N?rr(l,N.spot):null),s.drive(!0,{speed:l.forwardSpeed,top:l.stats.speed,throttle:y>0?D.read().throttle:Y.throttle,drift:Jt,boosting:l.boosting,pitch:l.vehicle.engine}),s.setIntensity(!U&&x.state.timeLeft<15?1:0))}function ic(R){var Y,fe;if(E!=="playing"&&E!=="paused")return M.hide();E!=="paused"&&M.update(R,{player:l,target:N,tint:N!=null&&N.drop?4711034:(fe=(Y=Tn[N==null?void 0:N.job.type])==null?void 0:Y.color)!=null?fe:16762161,cameraHeading:u.heading,topDown:Ce.data.settings.camera===2,time:B})}function L(R){if(Ce.data.settings.quality!=="auto"||E!=="playing"||R>.25)return;ve+=(R-ve)*.04,ne=ve>1/38?ne+R:0;let Y=F();ne>4&&Y!=="low"&&(k=Y==="high"?"medium":"low",ne=0,ve=1/60,S())}function ie(R,Y=!0){B+=R;let fe=Ce.data.settings,Pe=E==="paused"||E==="results"||E==="vsresults"||E==="overtime";if(E==="playing"&&!C.length?nc(R):E==="versus"&&!C.length?ee.update(R):E==="online"||E==="onresults"?le.update(R,C.length>0||E==="onresults"):s.drive(!1),!Pe){let ke=E==="versus",Xe=E==="online"||E==="onresults";h.update(R,E==="playing"||Xe?l:ke?ee.players:null,ke?ee.cameras:Xe?le.camera:u.camera,gt=>{Math.hypot(gt.x-l.x,gt.z-l.z)<30&&s.horn(.5)}),E!=="playing"&&x.update(R,l),c.update(R,l.x,l.z),d.update(R,t.domElement.height),r.update(B)}if(E==="playing"||E==="paused"||E==="overtime"?E==="playing"&&u.follow(R,l,fe.camera):E==="garage"?u.garage(R,B,l):(E==="menu"||E==="lobby")&&u.menu(R,B),E==="playing"){for(let ke=0;ke<x.state.carried.length;ke++){let{drop:Xe}=x.state.carried[ke].job;Math.random()<R*6&&d.sparkle(Xe.x,.4,Xe.z,9306032)}n.hud(x.state,l,N),q-=R,q<=0&&(q=1/30,g.draw(l,x.state,J,N,x.tokens,h.cars,B))}if(n.speedLines(E==="playing"&&l.boosting?.8:0),ic(R),A.visible){let ke=l.vehicle.length/2+6;A.position.set(l.x+Math.sin(l.heading)*ke,l.y+.09,l.z+Math.cos(l.heading)*ke),A.rotation.y=l.heading}ae?Y&&ee.render():E==="online"||E==="onresults"?Y&&le.render():(a.update(B,E==="menu"?{x:0,z:0}:l,u.camera),Y&&t.render(i,u.camera)),L(R)}s.setVolumes(Ce.data.settings.sfx,Ce.data.settings.music),s.setMuted(Ce.data.settings.muted),n.setSound(Ce.data.settings.muted),j(),S(),Ge();{let R=new URLSearchParams(location.search),Y=Ce.data.stats.deliveries===0&&Ce.data.stats.shifts===0,fe=!R.has("debug")||R.has("autostart"),Pe=jt.invitedRoom()||R.get("room"),ke=_.checkIn(Y,{welcome:fe});ke&&Oe(ke,{drive:Y&&!Pe}),Pe?(de(),le.join(Pe)):Y&&fe&&!ke&&we(!1)}u.resize(),t.compile(i,u.camera);let he=performance.now(),ue=!1,ce=!1;t.setAnimationLoop(R=>{if(ue)return;let Y=Math.min(.05,Math.max(0,(R-he)/1e3));he=R;try{ie(Y)}catch(fe){ce||console.error(fe),ce=!0}}),jt.watchMute(R=>s.setPlatformMute(R)),requestAnimationFrame(()=>{n.loaded(),jt.loadingStop()}),new URLSearchParams(location.search).has("debug")&&(window.__game={player:l,missions:x,traffic:h,city:r,save:Ce,renderer:t,scene:i,rig:u,props:c,environment:a,particles:d,guide:M,audio:s,versus:ee,ramps:o,daily:_,online:le,board:m,platform:jt,get target(){return N},freeze(R){ue=R},step(R){ie(R)},get route(){return J},get mode(){return E},get countdown(){return y},advance(R){for(let Y=0;Y<R;Y+=1/60)ie(1/60,Y+1/60>=R)}})}Pb().catch(n=>{console.error(n);let e=document.getElementById("loading-text");e&&(e.textContent=`Something went wrong while loading: ${n.message}`)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
