(()=>{var ls=Object.create;var Bi=Object.defineProperty;var us=Object.getOwnPropertyDescriptor;var hs=Object.getOwnPropertyNames;var ds=Object.getPrototypeOf,cs=Object.prototype.hasOwnProperty;var x=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var _s=(e,r,t,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of hs(r))!cs.call(e,n)&&n!==t&&Bi(e,n,{get:()=>r[n],enumerable:!(i=us(r,n))||i.enumerable});return e};var ps=(e,r,t)=>(t=e!=null?ls(ds(e)):{},_s(r||!e||!e.__esModule?Bi(t,"default",{value:e,enumerable:!0}):t,e));var Li=x((Du,Ni)=>{Ni.exports={}});var cr=x((zu,Pi)=>{"use strict";Pi.exports=Li()});var se=x(W=>{"use strict";W.base64=!0;W.array=!0;W.string=!0;W.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u";W.nodebuffer=typeof Buffer<"u";W.uint8array=typeof Uint8Array<"u";if(typeof ArrayBuffer>"u")W.blob=!1;else{_r=new ArrayBuffer(0);try{W.blob=new Blob([_r],{type:"application/zip"}).size===0}catch{try{Zi=self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder,pr=new Zi,pr.append(_r),W.blob=pr.getBlob("application/zip").size===0}catch{W.blob=!1}}}var _r,Zi,pr;try{W.nodestream=!!cr().Readable}catch{W.nodestream=!1}});var gr=x(vr=>{"use strict";var vs=R(),gs=se(),te="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";vr.encode=function(e){for(var r=[],t,i,n,a,o,s,u,f=0,l=e.length,g=l,h=vs.getTypeOf(e)!=="string";f<e.length;)g=l-f,h?(t=e[f++],i=f<l?e[f++]:0,n=f<l?e[f++]:0):(t=e.charCodeAt(f++),i=f<l?e.charCodeAt(f++):0,n=f<l?e.charCodeAt(f++):0),a=t>>2,o=(t&3)<<4|i>>4,s=g>1?(i&15)<<2|n>>6:64,u=g>2?n&63:64,r.push(te.charAt(a)+te.charAt(o)+te.charAt(s)+te.charAt(u));return r.join("")};vr.decode=function(e){var r,t,i,n,a,o,s,u=0,f=0,l="data:";if(e.substr(0,l.length)===l)throw new Error("Invalid base64 input, it looks like a data url.");e=e.replace(/[^A-Za-z0-9+/=]/g,"");var g=e.length*3/4;if(e.charAt(e.length-1)===te.charAt(64)&&g--,e.charAt(e.length-2)===te.charAt(64)&&g--,g%1!==0)throw new Error("Invalid base64 input, bad content length.");var h;for(gs.uint8array?h=new Uint8Array(g|0):h=new Array(g|0);u<e.length;)n=te.indexOf(e.charAt(u++)),a=te.indexOf(e.charAt(u++)),o=te.indexOf(e.charAt(u++)),s=te.indexOf(e.charAt(u++)),r=n<<2|a>>4,t=(a&15)<<4|o>>2,i=(o&3)<<6|s,h[f++]=r,o!==64&&(h[f++]=t),s!==64&&(h[f++]=i);return h}});var nt=x((Bu,Ui)=>{"use strict";Ui.exports={isNode:typeof Buffer<"u",newBufferFrom:function(e,r){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,r);if(typeof e=="number")throw new Error('The "data" argument must not be a number');return new Buffer(e,r)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var r=new Buffer(e);return r.fill(0),r},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&typeof e.on=="function"&&typeof e.pause=="function"&&typeof e.resume=="function"}}});var Hi=x((Nu,Wi)=>{"use strict";var qi=global.MutationObserver||global.WebKitMutationObserver,at;qi?(mr=0,Mi=new qi(zt),xr=global.document.createTextNode(""),Mi.observe(xr,{characterData:!0}),at=function(){xr.data=mr=++mr%2}):!global.setImmediate&&typeof global.MessageChannel<"u"?(wr=new global.MessageChannel,wr.port1.onmessage=zt,at=function(){wr.port2.postMessage(0)}):"document"in global&&"onreadystatechange"in global.document.createElement("script")?at=function(){var e=global.document.createElement("script");e.onreadystatechange=function(){zt(),e.onreadystatechange=null,e.parentNode.removeChild(e),e=null},global.document.documentElement.appendChild(e)}:at=function(){setTimeout(zt,0)};var mr,Mi,xr,wr,br,ot=[];function zt(){br=!0;for(var e,r,t=ot.length;t;){for(r=ot,ot=[],e=-1;++e<t;)r[e]();t=ot.length}br=!1}Wi.exports=ms;function ms(e){ot.push(e)===1&&!br&&at()}});var Vi=x((Lu,Gi)=>{"use strict";var xs=Hi();function Pe(){}var P={},ji=["REJECTED"],yr=["FULFILLED"],Yi=["PENDING"];Gi.exports=_e;function _e(e){if(typeof e!="function")throw new TypeError("resolver must be a function");this.state=Yi,this.queue=[],this.outcome=void 0,e!==Pe&&Ki(this,e)}_e.prototype.finally=function(e){if(typeof e!="function")return this;var r=this.constructor;return this.then(t,i);function t(n){function a(){return n}return r.resolve(e()).then(a)}function i(n){function a(){throw n}return r.resolve(e()).then(a)}};_e.prototype.catch=function(e){return this.then(null,e)};_e.prototype.then=function(e,r){if(typeof e!="function"&&this.state===yr||typeof r!="function"&&this.state===ji)return this;var t=new this.constructor(Pe);if(this.state!==Yi){var i=this.state===yr?e:r;kr(t,i,this.outcome)}else this.queue.push(new st(t,e,r));return t};function st(e,r,t){this.promise=e,typeof r=="function"&&(this.onFulfilled=r,this.callFulfilled=this.otherCallFulfilled),typeof t=="function"&&(this.onRejected=t,this.callRejected=this.otherCallRejected)}st.prototype.callFulfilled=function(e){P.resolve(this.promise,e)};st.prototype.otherCallFulfilled=function(e){kr(this.promise,this.onFulfilled,e)};st.prototype.callRejected=function(e){P.reject(this.promise,e)};st.prototype.otherCallRejected=function(e){kr(this.promise,this.onRejected,e)};function kr(e,r,t){xs(function(){var i;try{i=r(t)}catch(n){return P.reject(e,n)}i===e?P.reject(e,new TypeError("Cannot resolve promise with itself")):P.resolve(e,i)})}P.resolve=function(e,r){var t=Xi(ws,r);if(t.status==="error")return P.reject(e,t.value);var i=t.value;if(i)Ki(e,i);else{e.state=yr,e.outcome=r;for(var n=-1,a=e.queue.length;++n<a;)e.queue[n].callFulfilled(r)}return e};P.reject=function(e,r){e.state=ji,e.outcome=r;for(var t=-1,i=e.queue.length;++t<i;)e.queue[t].callRejected(r);return e};function ws(e){var r=e&&e.then;if(e&&(typeof e=="object"||typeof e=="function")&&typeof r=="function")return function(){r.apply(e,arguments)}}function Ki(e,r){var t=!1;function i(s){t||(t=!0,P.reject(e,s))}function n(s){t||(t=!0,P.resolve(e,s))}function a(){r(n,i)}var o=Xi(a);o.status==="error"&&i(o.value)}function Xi(e,r){var t={};try{t.value=e(r),t.status="success"}catch(i){t.status="error",t.value=i}return t}_e.resolve=bs;function bs(e){return e instanceof this?e:P.resolve(new this(Pe),e)}_e.reject=ys;function ys(e){var r=new this(Pe);return P.reject(r,e)}_e.all=ks;function ks(e){var r=this;if(Object.prototype.toString.call(e)!=="[object Array]")return this.reject(new TypeError("must be an array"));var t=e.length,i=!1;if(!t)return this.resolve([]);for(var n=new Array(t),a=0,o=-1,s=new this(Pe);++o<t;)u(e[o],o);return s;function u(f,l){r.resolve(f).then(g,function(h){i||(i=!0,P.reject(s,h))});function g(h){n[l]=h,++a===t&&!i&&(i=!0,P.resolve(s,n))}}}_e.race=Es;function Es(e){var r=this;if(Object.prototype.toString.call(e)!=="[object Array]")return this.reject(new TypeError("must be an array"));var t=e.length,i=!1;if(!t)return this.resolve([]);for(var n=-1,a=new this(Pe);++n<t;)o(e[n]);return a;function o(s){r.resolve(s).then(function(u){i||(i=!0,P.resolve(a,u))},function(u){i||(i=!0,P.reject(a,u))})}}});var Ze=x((Pu,Ji)=>{"use strict";var Er=null;typeof Promise<"u"?Er=Promise:Er=Vi();Ji.exports={Promise:Er}});var $i=x(Qi=>{(function(e,r){"use strict";if(e.setImmediate)return;var t=1,i={},n=!1,a=e.document,o;function s(p){typeof p!="function"&&(p=new Function(""+p));for(var m=new Array(arguments.length-1),c=0;c<m.length;c++)m[c]=arguments[c+1];var _={callback:p,args:m};return i[t]=_,o(t),t++}function u(p){delete i[p]}function f(p){var m=p.callback,c=p.args;switch(c.length){case 0:m();break;case 1:m(c[0]);break;case 2:m(c[0],c[1]);break;case 3:m(c[0],c[1],c[2]);break;default:m.apply(r,c);break}}function l(p){if(n)setTimeout(l,0,p);else{var m=i[p];if(m){n=!0;try{f(m)}finally{u(p),n=!1}}}}function g(){o=function(p){process.nextTick(function(){l(p)})}}function h(){if(e.postMessage&&!e.importScripts){var p=!0,m=e.onmessage;return e.onmessage=function(){p=!1},e.postMessage("","*"),e.onmessage=m,p}}function d(){var p="setImmediate$"+Math.random()+"$",m=function(c){c.source===e&&typeof c.data=="string"&&c.data.indexOf(p)===0&&l(+c.data.slice(p.length))};e.addEventListener?e.addEventListener("message",m,!1):e.attachEvent("onmessage",m),o=function(c){e.postMessage(p+c,"*")}}function y(){var p=new MessageChannel;p.port1.onmessage=function(m){var c=m.data;l(c)},o=function(m){p.port2.postMessage(m)}}function b(){var p=a.documentElement;o=function(m){var c=a.createElement("script");c.onreadystatechange=function(){l(m),c.onreadystatechange=null,p.removeChild(c),c=null},p.appendChild(c)}}function k(){o=function(p){setTimeout(l,0,p)}}var v=Object.getPrototypeOf&&Object.getPrototypeOf(e);v=v&&v.setTimeout?v:e,{}.toString.call(e.process)==="[object process]"?g():h()?d():e.MessageChannel?y():a&&"onreadystatechange"in a.createElement("script")?b():k(),v.setImmediate=s,v.clearImmediate=u})(typeof self>"u"?typeof global>"u"?Qi:global:self)});var R=x(B=>{"use strict";var pe=se(),Ss=gr(),Ue=nt(),Sr=Ze();$i();function Cs(e){var r=null;return pe.uint8array?r=new Uint8Array(e.length):r=new Array(e.length),Ft(e,r)}B.newBlob=function(e,r){B.checkSupport("blob");try{return new Blob([e],{type:r})}catch{try{var t=self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder,i=new t;return i.append(e),i.getBlob(r)}catch{throw new Error("Bug : can't construct the Blob.")}}};function ft(e){return e}function Ft(e,r){for(var t=0;t<e.length;++t)r[t]=e.charCodeAt(t)&255;return r}var Rt={stringifyByChunk:function(e,r,t){var i=[],n=0,a=e.length;if(a<=t)return String.fromCharCode.apply(null,e);for(;n<a;)r==="array"||r==="nodebuffer"?i.push(String.fromCharCode.apply(null,e.slice(n,Math.min(n+t,a)))):i.push(String.fromCharCode.apply(null,e.subarray(n,Math.min(n+t,a)))),n+=t;return i.join("")},stringifyByChar:function(e){for(var r="",t=0;t<e.length;t++)r+=String.fromCharCode(e[t]);return r},applyCanBeUsed:{uint8array:(function(){try{return pe.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return pe.nodebuffer&&String.fromCharCode.apply(null,Ue.allocBuffer(1)).length===1}catch{return!1}})()}};function lt(e){var r=65536,t=B.getTypeOf(e),i=!0;if(t==="uint8array"?i=Rt.applyCanBeUsed.uint8array:t==="nodebuffer"&&(i=Rt.applyCanBeUsed.nodebuffer),i)for(;r>1;)try{return Rt.stringifyByChunk(e,t,r)}catch{r=Math.floor(r/2)}return Rt.stringifyByChar(e)}B.applyFromCharCode=lt;function Bt(e,r){for(var t=0;t<e.length;t++)r[t]=e[t];return r}var ve={};ve.string={string:ft,array:function(e){return Ft(e,new Array(e.length))},arraybuffer:function(e){return ve.string.uint8array(e).buffer},uint8array:function(e){return Ft(e,new Uint8Array(e.length))},nodebuffer:function(e){return Ft(e,Ue.allocBuffer(e.length))}};ve.array={string:lt,array:ft,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return Ue.newBufferFrom(e)}};ve.arraybuffer={string:function(e){return lt(new Uint8Array(e))},array:function(e){return Bt(new Uint8Array(e),new Array(e.byteLength))},arraybuffer:ft,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return Ue.newBufferFrom(new Uint8Array(e))}};ve.uint8array={string:lt,array:function(e){return Bt(e,new Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:ft,nodebuffer:function(e){return Ue.newBufferFrom(e)}};ve.nodebuffer={string:lt,array:function(e){return Bt(e,new Array(e.length))},arraybuffer:function(e){return ve.nodebuffer.uint8array(e).buffer},uint8array:function(e){return Bt(e,new Uint8Array(e.length))},nodebuffer:ft};B.transformTo=function(e,r){if(r||(r=""),!e)return r;B.checkSupport(e);var t=B.getTypeOf(r),i=ve[t][e](r);return i};B.resolve=function(e){for(var r=e.split("/"),t=[],i=0;i<r.length;i++){var n=r[i];n==="."||n===""&&i!==0&&i!==r.length-1||(n===".."?t.pop():t.push(n))}return t.join("/")};B.getTypeOf=function(e){if(typeof e=="string")return"string";if(Object.prototype.toString.call(e)==="[object Array]")return"array";if(pe.nodebuffer&&Ue.isBuffer(e))return"nodebuffer";if(pe.uint8array&&e instanceof Uint8Array)return"uint8array";if(pe.arraybuffer&&e instanceof ArrayBuffer)return"arraybuffer"};B.checkSupport=function(e){var r=pe[e.toLowerCase()];if(!r)throw new Error(e+" is not supported by this platform")};B.MAX_VALUE_16BITS=65535;B.MAX_VALUE_32BITS=-1;B.pretty=function(e){var r="",t,i;for(i=0;i<(e||"").length;i++)t=e.charCodeAt(i),r+="\\x"+(t<16?"0":"")+t.toString(16).toUpperCase();return r};B.delay=function(e,r,t){setImmediate(function(){e.apply(t||null,r||[])})};B.inherits=function(e,r){var t=function(){};t.prototype=r.prototype,e.prototype=new t};B.extend=function(){var e={},r,t;for(r=0;r<arguments.length;r++)for(t in arguments[r])Object.prototype.hasOwnProperty.call(arguments[r],t)&&typeof e[t]>"u"&&(e[t]=arguments[r][t]);return e};B.prepareContent=function(e,r,t,i,n){var a=Sr.Promise.resolve(r).then(function(o){var s=pe.blob&&(o instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(o))!==-1);return s&&typeof FileReader<"u"?new Sr.Promise(function(u,f){var l=new FileReader;l.onload=function(g){u(g.target.result)},l.onerror=function(g){f(g.target.error)},l.readAsArrayBuffer(o)}):o});return a.then(function(o){var s=B.getTypeOf(o);return s?(s==="arraybuffer"?o=B.transformTo("uint8array",o):s==="string"&&(n?o=Ss.decode(o):t&&i!==!0&&(o=Cs(o))),o):Sr.Promise.reject(new Error("Can't read the data of '"+e+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}});var H=x((qu,tn)=>{"use strict";function en(e){this.name=e||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}en.prototype={push:function(e){this.emit("data",e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(e){this.emit("error",e)}return!0},error:function(e){return this.isFinished?!1:(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit("error",e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,r){return this._listeners[e].push(r),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,r){if(this._listeners[e])for(var t=0;t<this._listeners[e].length;t++)this._listeners[e][t].call(this,r)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var r=this;return e.on("data",function(t){r.processChunk(t)}),e.on("end",function(){r.end()}),e.on("error",function(t){r.error(t)}),this},pause:function(){return this.isPaused||this.isFinished?!1:(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;this.isPaused=!1;var e=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,r){return this.extraStreamInfo[e]=r,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e="Worker "+this.name;return this.previous?this.previous+" -> "+e:e}};tn.exports=en});var Me=x(ge=>{"use strict";var qe=R(),Se=se(),As=nt(),Nt=H(),ut=new Array(256);for(fe=0;fe<256;fe++)ut[fe]=fe>=252?6:fe>=248?5:fe>=240?4:fe>=224?3:fe>=192?2:1;var fe;ut[254]=ut[254]=1;var Ts=function(e){var r,t,i,n,a,o=e.length,s=0;for(n=0;n<o;n++)t=e.charCodeAt(n),(t&64512)===55296&&n+1<o&&(i=e.charCodeAt(n+1),(i&64512)===56320&&(t=65536+(t-55296<<10)+(i-56320),n++)),s+=t<128?1:t<2048?2:t<65536?3:4;for(Se.uint8array?r=new Uint8Array(s):r=new Array(s),a=0,n=0;a<s;n++)t=e.charCodeAt(n),(t&64512)===55296&&n+1<o&&(i=e.charCodeAt(n+1),(i&64512)===56320&&(t=65536+(t-55296<<10)+(i-56320),n++)),t<128?r[a++]=t:t<2048?(r[a++]=192|t>>>6,r[a++]=128|t&63):t<65536?(r[a++]=224|t>>>12,r[a++]=128|t>>>6&63,r[a++]=128|t&63):(r[a++]=240|t>>>18,r[a++]=128|t>>>12&63,r[a++]=128|t>>>6&63,r[a++]=128|t&63);return r},Is=function(e,r){var t;for(r=r||e.length,r>e.length&&(r=e.length),t=r-1;t>=0&&(e[t]&192)===128;)t--;return t<0||t===0?r:t+ut[e[t]]>r?t:r},Os=function(e){var r,t,i,n,a=e.length,o=new Array(a*2);for(t=0,r=0;r<a;){if(i=e[r++],i<128){o[t++]=i;continue}if(n=ut[i],n>4){o[t++]=65533,r+=n-1;continue}for(i&=n===2?31:n===3?15:7;n>1&&r<a;)i=i<<6|e[r++]&63,n--;if(n>1){o[t++]=65533;continue}i<65536?o[t++]=i:(i-=65536,o[t++]=55296|i>>10&1023,o[t++]=56320|i&1023)}return o.length!==t&&(o.subarray?o=o.subarray(0,t):o.length=t),qe.applyFromCharCode(o)};ge.utf8encode=function(r){return Se.nodebuffer?As.newBufferFrom(r,"utf-8"):Ts(r)};ge.utf8decode=function(r){return Se.nodebuffer?qe.transformTo("nodebuffer",r).toString("utf-8"):(r=qe.transformTo(Se.uint8array?"uint8array":"array",r),Os(r))};function Lt(){Nt.call(this,"utf-8 decode"),this.leftOver=null}qe.inherits(Lt,Nt);Lt.prototype.processChunk=function(e){var r=qe.transformTo(Se.uint8array?"uint8array":"array",e.data);if(this.leftOver&&this.leftOver.length){if(Se.uint8array){var t=r;r=new Uint8Array(t.length+this.leftOver.length),r.set(this.leftOver,0),r.set(t,this.leftOver.length)}else r=this.leftOver.concat(r);this.leftOver=null}var i=Is(r),n=r;i!==r.length&&(Se.uint8array?(n=r.subarray(0,i),this.leftOver=r.subarray(i,r.length)):(n=r.slice(0,i),this.leftOver=r.slice(i,r.length))),this.push({data:ge.utf8decode(n),meta:e.meta})};Lt.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:ge.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)};ge.Utf8DecodeWorker=Lt;function Cr(){Nt.call(this,"utf-8 encode")}qe.inherits(Cr,Nt);Cr.prototype.processChunk=function(e){this.push({data:ge.utf8encode(e.data),meta:e.meta})};ge.Utf8EncodeWorker=Cr});var on=x((Wu,an)=>{"use strict";var rn=H(),nn=R();function Ar(e){rn.call(this,"ConvertWorker to "+e),this.destType=e}nn.inherits(Ar,rn);Ar.prototype.processChunk=function(e){this.push({data:nn.transformTo(this.destType,e.data),meta:e.meta})};an.exports=Ar});var ln=x((Hu,fn)=>{"use strict";var sn=cr().Readable,Ds=R();Ds.inherits(Tr,sn);function Tr(e,r,t){sn.call(this,r),this._helper=e;var i=this;e.on("data",function(n,a){i.push(n)||i._helper.pause(),t&&t(a)}).on("error",function(n){i.emit("error",n)}).on("end",function(){i.push(null)})}Tr.prototype._read=function(){this._helper.resume()};fn.exports=Tr});var Ir=x((ju,dn)=>{"use strict";var Ce=R(),zs=on(),Rs=H(),Fs=gr(),Bs=se(),Ns=Ze(),un=null;if(Bs.nodestream)try{un=ln()}catch{}function Ls(e,r,t){switch(e){case"blob":return Ce.newBlob(Ce.transformTo("arraybuffer",r),t);case"base64":return Fs.encode(r);default:return Ce.transformTo(e,r)}}function Ps(e,r){var t,i=0,n=null,a=0;for(t=0;t<r.length;t++)a+=r[t].length;switch(e){case"string":return r.join("");case"array":return Array.prototype.concat.apply([],r);case"uint8array":for(n=new Uint8Array(a),t=0;t<r.length;t++)n.set(r[t],i),i+=r[t].length;return n;case"nodebuffer":return Buffer.concat(r);default:throw new Error("concat : unsupported type '"+e+"'")}}function Zs(e,r){return new Ns.Promise(function(t,i){var n=[],a=e._internalType,o=e._outputType,s=e._mimeType;e.on("data",function(u,f){n.push(u),r&&r(f)}).on("error",function(u){n=[],i(u)}).on("end",function(){try{var u=Ls(o,Ps(a,n),s);t(u)}catch(f){i(f)}n=[]}).resume()})}function hn(e,r,t){var i=r;switch(r){case"blob":case"arraybuffer":i="uint8array";break;case"base64":i="string";break}try{this._internalType=i,this._outputType=r,this._mimeType=t,Ce.checkSupport(i),this._worker=e.pipe(new zs(i)),e.lock()}catch(n){this._worker=new Rs("error"),this._worker.error(n)}}hn.prototype={accumulate:function(e){return Zs(this,e)},on:function(e,r){var t=this;return e==="data"?this._worker.on(e,function(i){r.call(t,i.data,i.meta)}):this._worker.on(e,function(){Ce.delay(r,arguments,t)}),this},resume:function(){return Ce.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(Ce.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new un(this,{objectMode:this._outputType!=="nodebuffer"},e)}};dn.exports=hn});var Or=x(V=>{"use strict";V.base64=!1;V.binary=!1;V.dir=!1;V.createFolders=!0;V.date=null;V.compression=null;V.compressionOptions=null;V.comment=null;V.unixPermissions=null;V.dosPermissions=null});var Dr=x((Ku,cn)=>{"use strict";var Pt=R(),Zt=H(),Us=16*1024;function We(e){Zt.call(this,"DataWorker");var r=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,e.then(function(t){r.dataIsReady=!0,r.data=t,r.max=t&&t.length||0,r.type=Pt.getTypeOf(t),r.isPaused||r._tickAndRepeat()},function(t){r.error(t)})}Pt.inherits(We,Zt);We.prototype.cleanUp=function(){Zt.prototype.cleanUp.call(this),this.data=null};We.prototype.resume=function(){return Zt.prototype.resume.call(this)?(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,Pt.delay(this._tickAndRepeat,[],this)),!0):!1};We.prototype._tickAndRepeat=function(){this._tickScheduled=!1,!(this.isPaused||this.isFinished)&&(this._tick(),this.isFinished||(Pt.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))};We.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=Us,r=null,t=Math.min(this.max,this.index+e);if(this.index>=this.max)return this.end();switch(this.type){case"string":r=this.data.substring(this.index,t);break;case"uint8array":r=this.data.subarray(this.index,t);break;case"array":case"nodebuffer":r=this.data.slice(this.index,t);break}return this.index=t,this.push({data:r,meta:{percent:this.max?this.index/this.max*100:0}})};cn.exports=We});var Ut=x((Xu,pn)=>{"use strict";var qs=R();function Ms(){for(var e,r=[],t=0;t<256;t++){e=t;for(var i=0;i<8;i++)e=e&1?3988292384^e>>>1:e>>>1;r[t]=e}return r}var _n=Ms();function Ws(e,r,t,i){var n=_n,a=i+t;e=e^-1;for(var o=i;o<a;o++)e=e>>>8^n[(e^r[o])&255];return e^-1}function Hs(e,r,t,i){var n=_n,a=i+t;e=e^-1;for(var o=i;o<a;o++)e=e>>>8^n[(e^r.charCodeAt(o))&255];return e^-1}pn.exports=function(r,t){if(typeof r>"u"||!r.length)return 0;var i=qs.getTypeOf(r)!=="string";return i?Ws(t|0,r,r.length,0):Hs(t|0,r,r.length,0)}});var Rr=x((Gu,gn)=>{"use strict";var vn=H(),js=Ut(),Ys=R();function zr(){vn.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}Ys.inherits(zr,vn);zr.prototype.processChunk=function(e){this.streamInfo.crc32=js(e.data,this.streamInfo.crc32||0),this.push(e)};gn.exports=zr});var xn=x((Vu,mn)=>{"use strict";var Ks=R(),Fr=H();function Br(e){Fr.call(this,"DataLengthProbe for "+e),this.propName=e,this.withStreamInfo(e,0)}Ks.inherits(Br,Fr);Br.prototype.processChunk=function(e){if(e){var r=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=r+e.data.length}Fr.prototype.processChunk.call(this,e)};mn.exports=Br});var qt=x((Ju,yn)=>{"use strict";var wn=Ze(),bn=Dr(),Xs=Rr(),Nr=xn();function Lr(e,r,t,i,n){this.compressedSize=e,this.uncompressedSize=r,this.crc32=t,this.compression=i,this.compressedContent=n}Lr.prototype={getContentWorker:function(){var e=new bn(wn.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new Nr("data_length")),r=this;return e.on("end",function(){if(this.streamInfo.data_length!==r.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),e},getCompressedWorker:function(){return new bn(wn.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}};Lr.createWorkerFrom=function(e,r,t){return e.pipe(new Xs).pipe(new Nr("uncompressedSize")).pipe(r.compressWorker(t)).pipe(new Nr("compressedSize")).withStreamInfo("compression",r)};yn.exports=Lr});var Cn=x((Qu,Sn)=>{"use strict";var Gs=Ir(),Vs=Dr(),Pr=Me(),Zr=qt(),kn=H(),Ur=function(e,r,t){this.name=e,this.dir=t.dir,this.date=t.date,this.comment=t.comment,this.unixPermissions=t.unixPermissions,this.dosPermissions=t.dosPermissions,this._data=r,this._dataBinary=t.binary,this.options={compression:t.compression,compressionOptions:t.compressionOptions}};Ur.prototype={internalStream:function(e){var r=null,t="string";try{if(!e)throw new Error("No output type specified.");t=e.toLowerCase();var i=t==="string"||t==="text";(t==="binarystring"||t==="text")&&(t="string"),r=this._decompressWorker();var n=!this._dataBinary;n&&!i&&(r=r.pipe(new Pr.Utf8EncodeWorker)),!n&&i&&(r=r.pipe(new Pr.Utf8DecodeWorker))}catch(a){r=new kn("error"),r.error(a)}return new Gs(r,t,"")},async:function(e,r){return this.internalStream(e).accumulate(r)},nodeStream:function(e,r){return this.internalStream(e||"nodebuffer").toNodejsStream(r)},_compressWorker:function(e,r){if(this._data instanceof Zr&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var t=this._decompressWorker();return this._dataBinary||(t=t.pipe(new Pr.Utf8EncodeWorker)),Zr.createWorkerFrom(t,e,r)},_decompressWorker:function(){return this._data instanceof Zr?this._data.getContentWorker():this._data instanceof kn?this._data:new Vs(this._data)}};var En=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],Js=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")};for(Mt=0;Mt<En.length;Mt++)Ur.prototype[En[Mt]]=Js;var Mt;Sn.exports=Ur});var le=x(Z=>{"use strict";var Qs=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function $s(e,r){return Object.prototype.hasOwnProperty.call(e,r)}Z.assign=function(e){for(var r=Array.prototype.slice.call(arguments,1);r.length;){var t=r.shift();if(t){if(typeof t!="object")throw new TypeError(t+"must be non-object");for(var i in t)$s(t,i)&&(e[i]=t[i])}}return e};Z.shrinkBuf=function(e,r){return e.length===r?e:e.subarray?e.subarray(0,r):(e.length=r,e)};var ef={arraySet:function(e,r,t,i,n){if(r.subarray&&e.subarray){e.set(r.subarray(t,t+i),n);return}for(var a=0;a<i;a++)e[n+a]=r[t+a]},flattenChunks:function(e){var r,t,i,n,a,o;for(i=0,r=0,t=e.length;r<t;r++)i+=e[r].length;for(o=new Uint8Array(i),n=0,r=0,t=e.length;r<t;r++)a=e[r],o.set(a,n),n+=a.length;return o}},tf={arraySet:function(e,r,t,i,n){for(var a=0;a<i;a++)e[n+a]=r[t+a]},flattenChunks:function(e){return[].concat.apply([],e)}};Z.setTyped=function(e){e?(Z.Buf8=Uint8Array,Z.Buf16=Uint16Array,Z.Buf32=Int32Array,Z.assign(Z,ef)):(Z.Buf8=Array,Z.Buf16=Array,Z.Buf32=Array,Z.assign(Z,tf))};Z.setTyped(Qs)});var Gn=x(Ye=>{"use strict";var rf=le(),nf=4,An=0,Tn=1,af=2;function je(e){for(var r=e.length;--r>=0;)e[r]=0}var of=0,Fn=1,sf=2,ff=3,lf=258,Kr=29,vt=256,dt=vt+1+Kr,He=30,Xr=19,Bn=2*dt+1,Ae=15,qr=16,uf=7,Gr=256,Nn=16,Ln=17,Pn=18,jr=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],Wt=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],hf=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],Zn=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],df=512,ue=new Array((dt+2)*2);je(ue);var ht=new Array(He*2);je(ht);var ct=new Array(df);je(ct);var _t=new Array(lf-ff+1);je(_t);var Vr=new Array(Kr);je(Vr);var Ht=new Array(He);je(Ht);function Mr(e,r,t,i,n){this.static_tree=e,this.extra_bits=r,this.extra_base=t,this.elems=i,this.max_length=n,this.has_stree=e&&e.length}var Un,qn,Mn;function Wr(e,r){this.dyn_tree=e,this.max_code=0,this.stat_desc=r}function Wn(e){return e<256?ct[e]:ct[256+(e>>>7)]}function pt(e,r){e.pending_buf[e.pending++]=r&255,e.pending_buf[e.pending++]=r>>>8&255}function q(e,r,t){e.bi_valid>qr-t?(e.bi_buf|=r<<e.bi_valid&65535,pt(e,e.bi_buf),e.bi_buf=r>>qr-e.bi_valid,e.bi_valid+=t-qr):(e.bi_buf|=r<<e.bi_valid&65535,e.bi_valid+=t)}function re(e,r,t){q(e,t[r*2],t[r*2+1])}function Hn(e,r){var t=0;do t|=e&1,e>>>=1,t<<=1;while(--r>0);return t>>>1}function cf(e){e.bi_valid===16?(pt(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):e.bi_valid>=8&&(e.pending_buf[e.pending++]=e.bi_buf&255,e.bi_buf>>=8,e.bi_valid-=8)}function _f(e,r){var t=r.dyn_tree,i=r.max_code,n=r.stat_desc.static_tree,a=r.stat_desc.has_stree,o=r.stat_desc.extra_bits,s=r.stat_desc.extra_base,u=r.stat_desc.max_length,f,l,g,h,d,y,b=0;for(h=0;h<=Ae;h++)e.bl_count[h]=0;for(t[e.heap[e.heap_max]*2+1]=0,f=e.heap_max+1;f<Bn;f++)l=e.heap[f],h=t[t[l*2+1]*2+1]+1,h>u&&(h=u,b++),t[l*2+1]=h,!(l>i)&&(e.bl_count[h]++,d=0,l>=s&&(d=o[l-s]),y=t[l*2],e.opt_len+=y*(h+d),a&&(e.static_len+=y*(n[l*2+1]+d)));if(b!==0){do{for(h=u-1;e.bl_count[h]===0;)h--;e.bl_count[h]--,e.bl_count[h+1]+=2,e.bl_count[u]--,b-=2}while(b>0);for(h=u;h!==0;h--)for(l=e.bl_count[h];l!==0;)g=e.heap[--f],!(g>i)&&(t[g*2+1]!==h&&(e.opt_len+=(h-t[g*2+1])*t[g*2],t[g*2+1]=h),l--)}}function jn(e,r,t){var i=new Array(Ae+1),n=0,a,o;for(a=1;a<=Ae;a++)i[a]=n=n+t[a-1]<<1;for(o=0;o<=r;o++){var s=e[o*2+1];s!==0&&(e[o*2]=Hn(i[s]++,s))}}function pf(){var e,r,t,i,n,a=new Array(Ae+1);for(t=0,i=0;i<Kr-1;i++)for(Vr[i]=t,e=0;e<1<<jr[i];e++)_t[t++]=i;for(_t[t-1]=i,n=0,i=0;i<16;i++)for(Ht[i]=n,e=0;e<1<<Wt[i];e++)ct[n++]=i;for(n>>=7;i<He;i++)for(Ht[i]=n<<7,e=0;e<1<<Wt[i]-7;e++)ct[256+n++]=i;for(r=0;r<=Ae;r++)a[r]=0;for(e=0;e<=143;)ue[e*2+1]=8,e++,a[8]++;for(;e<=255;)ue[e*2+1]=9,e++,a[9]++;for(;e<=279;)ue[e*2+1]=7,e++,a[7]++;for(;e<=287;)ue[e*2+1]=8,e++,a[8]++;for(jn(ue,dt+1,a),e=0;e<He;e++)ht[e*2+1]=5,ht[e*2]=Hn(e,5);Un=new Mr(ue,jr,vt+1,dt,Ae),qn=new Mr(ht,Wt,0,He,Ae),Mn=new Mr(new Array(0),hf,0,Xr,uf)}function Yn(e){var r;for(r=0;r<dt;r++)e.dyn_ltree[r*2]=0;for(r=0;r<He;r++)e.dyn_dtree[r*2]=0;for(r=0;r<Xr;r++)e.bl_tree[r*2]=0;e.dyn_ltree[Gr*2]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function Kn(e){e.bi_valid>8?pt(e,e.bi_buf):e.bi_valid>0&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function vf(e,r,t,i){Kn(e),i&&(pt(e,t),pt(e,~t)),rf.arraySet(e.pending_buf,e.window,r,t,e.pending),e.pending+=t}function In(e,r,t,i){var n=r*2,a=t*2;return e[n]<e[a]||e[n]===e[a]&&i[r]<=i[t]}function Hr(e,r,t){for(var i=e.heap[t],n=t<<1;n<=e.heap_len&&(n<e.heap_len&&In(r,e.heap[n+1],e.heap[n],e.depth)&&n++,!In(r,i,e.heap[n],e.depth));)e.heap[t]=e.heap[n],t=n,n<<=1;e.heap[t]=i}function On(e,r,t){var i,n,a=0,o,s;if(e.last_lit!==0)do i=e.pending_buf[e.d_buf+a*2]<<8|e.pending_buf[e.d_buf+a*2+1],n=e.pending_buf[e.l_buf+a],a++,i===0?re(e,n,r):(o=_t[n],re(e,o+vt+1,r),s=jr[o],s!==0&&(n-=Vr[o],q(e,n,s)),i--,o=Wn(i),re(e,o,t),s=Wt[o],s!==0&&(i-=Ht[o],q(e,i,s)));while(a<e.last_lit);re(e,Gr,r)}function Yr(e,r){var t=r.dyn_tree,i=r.stat_desc.static_tree,n=r.stat_desc.has_stree,a=r.stat_desc.elems,o,s,u=-1,f;for(e.heap_len=0,e.heap_max=Bn,o=0;o<a;o++)t[o*2]!==0?(e.heap[++e.heap_len]=u=o,e.depth[o]=0):t[o*2+1]=0;for(;e.heap_len<2;)f=e.heap[++e.heap_len]=u<2?++u:0,t[f*2]=1,e.depth[f]=0,e.opt_len--,n&&(e.static_len-=i[f*2+1]);for(r.max_code=u,o=e.heap_len>>1;o>=1;o--)Hr(e,t,o);f=a;do o=e.heap[1],e.heap[1]=e.heap[e.heap_len--],Hr(e,t,1),s=e.heap[1],e.heap[--e.heap_max]=o,e.heap[--e.heap_max]=s,t[f*2]=t[o*2]+t[s*2],e.depth[f]=(e.depth[o]>=e.depth[s]?e.depth[o]:e.depth[s])+1,t[o*2+1]=t[s*2+1]=f,e.heap[1]=f++,Hr(e,t,1);while(e.heap_len>=2);e.heap[--e.heap_max]=e.heap[1],_f(e,r),jn(t,u,e.bl_count)}function Dn(e,r,t){var i,n=-1,a,o=r[1],s=0,u=7,f=4;for(o===0&&(u=138,f=3),r[(t+1)*2+1]=65535,i=0;i<=t;i++)a=o,o=r[(i+1)*2+1],!(++s<u&&a===o)&&(s<f?e.bl_tree[a*2]+=s:a!==0?(a!==n&&e.bl_tree[a*2]++,e.bl_tree[Nn*2]++):s<=10?e.bl_tree[Ln*2]++:e.bl_tree[Pn*2]++,s=0,n=a,o===0?(u=138,f=3):a===o?(u=6,f=3):(u=7,f=4))}function zn(e,r,t){var i,n=-1,a,o=r[1],s=0,u=7,f=4;for(o===0&&(u=138,f=3),i=0;i<=t;i++)if(a=o,o=r[(i+1)*2+1],!(++s<u&&a===o)){if(s<f)do re(e,a,e.bl_tree);while(--s!==0);else a!==0?(a!==n&&(re(e,a,e.bl_tree),s--),re(e,Nn,e.bl_tree),q(e,s-3,2)):s<=10?(re(e,Ln,e.bl_tree),q(e,s-3,3)):(re(e,Pn,e.bl_tree),q(e,s-11,7));s=0,n=a,o===0?(u=138,f=3):a===o?(u=6,f=3):(u=7,f=4)}}function gf(e){var r;for(Dn(e,e.dyn_ltree,e.l_desc.max_code),Dn(e,e.dyn_dtree,e.d_desc.max_code),Yr(e,e.bl_desc),r=Xr-1;r>=3&&e.bl_tree[Zn[r]*2+1]===0;r--);return e.opt_len+=3*(r+1)+5+5+4,r}function mf(e,r,t,i){var n;for(q(e,r-257,5),q(e,t-1,5),q(e,i-4,4),n=0;n<i;n++)q(e,e.bl_tree[Zn[n]*2+1],3);zn(e,e.dyn_ltree,r-1),zn(e,e.dyn_dtree,t-1)}function xf(e){var r=4093624447,t;for(t=0;t<=31;t++,r>>>=1)if(r&1&&e.dyn_ltree[t*2]!==0)return An;if(e.dyn_ltree[18]!==0||e.dyn_ltree[20]!==0||e.dyn_ltree[26]!==0)return Tn;for(t=32;t<vt;t++)if(e.dyn_ltree[t*2]!==0)return Tn;return An}var Rn=!1;function wf(e){Rn||(pf(),Rn=!0),e.l_desc=new Wr(e.dyn_ltree,Un),e.d_desc=new Wr(e.dyn_dtree,qn),e.bl_desc=new Wr(e.bl_tree,Mn),e.bi_buf=0,e.bi_valid=0,Yn(e)}function Xn(e,r,t,i){q(e,(of<<1)+(i?1:0),3),vf(e,r,t,!0)}function bf(e){q(e,Fn<<1,3),re(e,Gr,ue),cf(e)}function yf(e,r,t,i){var n,a,o=0;e.level>0?(e.strm.data_type===af&&(e.strm.data_type=xf(e)),Yr(e,e.l_desc),Yr(e,e.d_desc),o=gf(e),n=e.opt_len+3+7>>>3,a=e.static_len+3+7>>>3,a<=n&&(n=a)):n=a=t+5,t+4<=n&&r!==-1?Xn(e,r,t,i):e.strategy===nf||a===n?(q(e,(Fn<<1)+(i?1:0),3),On(e,ue,ht)):(q(e,(sf<<1)+(i?1:0),3),mf(e,e.l_desc.max_code+1,e.d_desc.max_code+1,o+1),On(e,e.dyn_ltree,e.dyn_dtree)),Yn(e),i&&Kn(e)}function kf(e,r,t){return e.pending_buf[e.d_buf+e.last_lit*2]=r>>>8&255,e.pending_buf[e.d_buf+e.last_lit*2+1]=r&255,e.pending_buf[e.l_buf+e.last_lit]=t&255,e.last_lit++,r===0?e.dyn_ltree[t*2]++:(e.matches++,r--,e.dyn_ltree[(_t[t]+vt+1)*2]++,e.dyn_dtree[Wn(r)*2]++),e.last_lit===e.lit_bufsize-1}Ye._tr_init=wf;Ye._tr_stored_block=Xn;Ye._tr_flush_block=yf;Ye._tr_tally=kf;Ye._tr_align=bf});var Jr=x((th,Vn)=>{"use strict";function Ef(e,r,t,i){for(var n=e&65535|0,a=e>>>16&65535|0,o=0;t!==0;){o=t>2e3?2e3:t,t-=o;do n=n+r[i++]|0,a=a+n|0;while(--o);n%=65521,a%=65521}return n|a<<16|0}Vn.exports=Ef});var Qr=x((rh,Jn)=>{"use strict";function Sf(){for(var e,r=[],t=0;t<256;t++){e=t;for(var i=0;i<8;i++)e=e&1?3988292384^e>>>1:e>>>1;r[t]=e}return r}var Cf=Sf();function Af(e,r,t,i){var n=Cf,a=i+t;e^=-1;for(var o=i;o<a;o++)e=e>>>8^n[(e^r[o])&255];return e^-1}Jn.exports=Af});var jt=x((ih,Qn)=>{"use strict";Qn.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var sa=x(ae=>{"use strict";var U=le(),Y=Gn(),ra=Jr(),me=Qr(),Tf=jt(),De=0,If=1,Of=3,ke=4,$n=5,ne=0,ea=1,K=-2,Df=-3,$r=-5,zf=-1,Rf=1,Yt=2,Ff=3,Bf=4,Nf=0,Lf=2,Vt=8,Pf=9,Zf=15,Uf=8,qf=29,Mf=256,ti=Mf+1+qf,Wf=30,Hf=19,jf=2*ti+1,Yf=15,T=3,be=258,J=be+T+1,Kf=32,Jt=42,ri=69,Kt=73,Xt=91,Gt=103,Te=113,mt=666,N=1,xt=2,Ie=3,Ge=4,Xf=3;function ye(e,r){return e.msg=Tf[r],r}function ta(e){return(e<<1)-(e>4?9:0)}function we(e){for(var r=e.length;--r>=0;)e[r]=0}function xe(e){var r=e.state,t=r.pending;t>e.avail_out&&(t=e.avail_out),t!==0&&(U.arraySet(e.output,r.pending_buf,r.pending_out,t,e.next_out),e.next_out+=t,r.pending_out+=t,e.total_out+=t,e.avail_out-=t,r.pending-=t,r.pending===0&&(r.pending_out=0))}function L(e,r){Y._tr_flush_block(e,e.block_start>=0?e.block_start:-1,e.strstart-e.block_start,r),e.block_start=e.strstart,xe(e.strm)}function I(e,r){e.pending_buf[e.pending++]=r}function gt(e,r){e.pending_buf[e.pending++]=r>>>8&255,e.pending_buf[e.pending++]=r&255}function Gf(e,r,t,i){var n=e.avail_in;return n>i&&(n=i),n===0?0:(e.avail_in-=n,U.arraySet(r,e.input,e.next_in,n,t),e.state.wrap===1?e.adler=ra(e.adler,r,n,t):e.state.wrap===2&&(e.adler=me(e.adler,r,n,t)),e.next_in+=n,e.total_in+=n,n)}function ia(e,r){var t=e.max_chain_length,i=e.strstart,n,a,o=e.prev_length,s=e.nice_match,u=e.strstart>e.w_size-J?e.strstart-(e.w_size-J):0,f=e.window,l=e.w_mask,g=e.prev,h=e.strstart+be,d=f[i+o-1],y=f[i+o];e.prev_length>=e.good_match&&(t>>=2),s>e.lookahead&&(s=e.lookahead);do if(n=r,!(f[n+o]!==y||f[n+o-1]!==d||f[n]!==f[i]||f[++n]!==f[i+1])){i+=2,n++;do;while(f[++i]===f[++n]&&f[++i]===f[++n]&&f[++i]===f[++n]&&f[++i]===f[++n]&&f[++i]===f[++n]&&f[++i]===f[++n]&&f[++i]===f[++n]&&f[++i]===f[++n]&&i<h);if(a=be-(h-i),i=h-be,a>o){if(e.match_start=r,o=a,a>=s)break;d=f[i+o-1],y=f[i+o]}}while((r=g[r&l])>u&&--t!==0);return o<=e.lookahead?o:e.lookahead}function Oe(e){var r=e.w_size,t,i,n,a,o;do{if(a=e.window_size-e.lookahead-e.strstart,e.strstart>=r+(r-J)){U.arraySet(e.window,e.window,r,r,0),e.match_start-=r,e.strstart-=r,e.block_start-=r,i=e.hash_size,t=i;do n=e.head[--t],e.head[t]=n>=r?n-r:0;while(--i);i=r,t=i;do n=e.prev[--t],e.prev[t]=n>=r?n-r:0;while(--i);a+=r}if(e.strm.avail_in===0)break;if(i=Gf(e.strm,e.window,e.strstart+e.lookahead,a),e.lookahead+=i,e.lookahead+e.insert>=T)for(o=e.strstart-e.insert,e.ins_h=e.window[o],e.ins_h=(e.ins_h<<e.hash_shift^e.window[o+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[o+T-1])&e.hash_mask,e.prev[o&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=o,o++,e.insert--,!(e.lookahead+e.insert<T)););}while(e.lookahead<J&&e.strm.avail_in!==0)}function Vf(e,r){var t=65535;for(t>e.pending_buf_size-5&&(t=e.pending_buf_size-5);;){if(e.lookahead<=1){if(Oe(e),e.lookahead===0&&r===De)return N;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var i=e.block_start+t;if((e.strstart===0||e.strstart>=i)&&(e.lookahead=e.strstart-i,e.strstart=i,L(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-J&&(L(e,!1),e.strm.avail_out===0))return N}return e.insert=0,r===ke?(L(e,!0),e.strm.avail_out===0?Ie:Ge):(e.strstart>e.block_start&&(L(e,!1),e.strm.avail_out===0),N)}function ei(e,r){for(var t,i;;){if(e.lookahead<J){if(Oe(e),e.lookahead<J&&r===De)return N;if(e.lookahead===0)break}if(t=0,e.lookahead>=T&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+T-1])&e.hash_mask,t=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),t!==0&&e.strstart-t<=e.w_size-J&&(e.match_length=ia(e,t)),e.match_length>=T)if(i=Y._tr_tally(e,e.strstart-e.match_start,e.match_length-T),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=T){e.match_length--;do e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+T-1])&e.hash_mask,t=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart;while(--e.match_length!==0);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else i=Y._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(i&&(L(e,!1),e.strm.avail_out===0))return N}return e.insert=e.strstart<T-1?e.strstart:T-1,r===ke?(L(e,!0),e.strm.avail_out===0?Ie:Ge):e.last_lit&&(L(e,!1),e.strm.avail_out===0)?N:xt}function Ke(e,r){for(var t,i,n;;){if(e.lookahead<J){if(Oe(e),e.lookahead<J&&r===De)return N;if(e.lookahead===0)break}if(t=0,e.lookahead>=T&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+T-1])&e.hash_mask,t=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=T-1,t!==0&&e.prev_length<e.max_lazy_match&&e.strstart-t<=e.w_size-J&&(e.match_length=ia(e,t),e.match_length<=5&&(e.strategy===Rf||e.match_length===T&&e.strstart-e.match_start>4096)&&(e.match_length=T-1)),e.prev_length>=T&&e.match_length<=e.prev_length){n=e.strstart+e.lookahead-T,i=Y._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-T),e.lookahead-=e.prev_length-1,e.prev_length-=2;do++e.strstart<=n&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+T-1])&e.hash_mask,t=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart);while(--e.prev_length!==0);if(e.match_available=0,e.match_length=T-1,e.strstart++,i&&(L(e,!1),e.strm.avail_out===0))return N}else if(e.match_available){if(i=Y._tr_tally(e,0,e.window[e.strstart-1]),i&&L(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return N}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(i=Y._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<T-1?e.strstart:T-1,r===ke?(L(e,!0),e.strm.avail_out===0?Ie:Ge):e.last_lit&&(L(e,!1),e.strm.avail_out===0)?N:xt}function Jf(e,r){for(var t,i,n,a,o=e.window;;){if(e.lookahead<=be){if(Oe(e),e.lookahead<=be&&r===De)return N;if(e.lookahead===0)break}if(e.match_length=0,e.lookahead>=T&&e.strstart>0&&(n=e.strstart-1,i=o[n],i===o[++n]&&i===o[++n]&&i===o[++n])){a=e.strstart+be;do;while(i===o[++n]&&i===o[++n]&&i===o[++n]&&i===o[++n]&&i===o[++n]&&i===o[++n]&&i===o[++n]&&i===o[++n]&&n<a);e.match_length=be-(a-n),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=T?(t=Y._tr_tally(e,1,e.match_length-T),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(t=Y._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),t&&(L(e,!1),e.strm.avail_out===0))return N}return e.insert=0,r===ke?(L(e,!0),e.strm.avail_out===0?Ie:Ge):e.last_lit&&(L(e,!1),e.strm.avail_out===0)?N:xt}function Qf(e,r){for(var t;;){if(e.lookahead===0&&(Oe(e),e.lookahead===0)){if(r===De)return N;break}if(e.match_length=0,t=Y._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,t&&(L(e,!1),e.strm.avail_out===0))return N}return e.insert=0,r===ke?(L(e,!0),e.strm.avail_out===0?Ie:Ge):e.last_lit&&(L(e,!1),e.strm.avail_out===0)?N:xt}function ie(e,r,t,i,n){this.good_length=e,this.max_lazy=r,this.nice_length=t,this.max_chain=i,this.func=n}var Xe;Xe=[new ie(0,0,0,0,Vf),new ie(4,4,8,4,ei),new ie(4,5,16,8,ei),new ie(4,6,32,32,ei),new ie(4,4,16,16,Ke),new ie(8,16,32,32,Ke),new ie(8,16,128,128,Ke),new ie(8,32,128,256,Ke),new ie(32,128,258,1024,Ke),new ie(32,258,258,4096,Ke)];function $f(e){e.window_size=2*e.w_size,we(e.head),e.max_lazy_match=Xe[e.level].max_lazy,e.good_match=Xe[e.level].good_length,e.nice_match=Xe[e.level].nice_length,e.max_chain_length=Xe[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=T-1,e.match_available=0,e.ins_h=0}function el(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=Vt,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new U.Buf16(jf*2),this.dyn_dtree=new U.Buf16((2*Wf+1)*2),this.bl_tree=new U.Buf16((2*Hf+1)*2),we(this.dyn_ltree),we(this.dyn_dtree),we(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new U.Buf16(Yf+1),this.heap=new U.Buf16(2*ti+1),we(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new U.Buf16(2*ti+1),we(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function na(e){var r;return!e||!e.state?ye(e,K):(e.total_in=e.total_out=0,e.data_type=Lf,r=e.state,r.pending=0,r.pending_out=0,r.wrap<0&&(r.wrap=-r.wrap),r.status=r.wrap?Jt:Te,e.adler=r.wrap===2?0:1,r.last_flush=De,Y._tr_init(r),ne)}function aa(e){var r=na(e);return r===ne&&$f(e.state),r}function tl(e,r){return!e||!e.state||e.state.wrap!==2?K:(e.state.gzhead=r,ne)}function oa(e,r,t,i,n,a){if(!e)return K;var o=1;if(r===zf&&(r=6),i<0?(o=0,i=-i):i>15&&(o=2,i-=16),n<1||n>Pf||t!==Vt||i<8||i>15||r<0||r>9||a<0||a>Bf)return ye(e,K);i===8&&(i=9);var s=new el;return e.state=s,s.strm=e,s.wrap=o,s.gzhead=null,s.w_bits=i,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=n+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+T-1)/T),s.window=new U.Buf8(s.w_size*2),s.head=new U.Buf16(s.hash_size),s.prev=new U.Buf16(s.w_size),s.lit_bufsize=1<<n+6,s.pending_buf_size=s.lit_bufsize*4,s.pending_buf=new U.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=r,s.strategy=a,s.method=t,aa(e)}function rl(e,r){return oa(e,r,Vt,Zf,Uf,Nf)}function il(e,r){var t,i,n,a;if(!e||!e.state||r>$n||r<0)return e?ye(e,K):K;if(i=e.state,!e.output||!e.input&&e.avail_in!==0||i.status===mt&&r!==ke)return ye(e,e.avail_out===0?$r:K);if(i.strm=e,t=i.last_flush,i.last_flush=r,i.status===Jt)if(i.wrap===2)e.adler=0,I(i,31),I(i,139),I(i,8),i.gzhead?(I(i,(i.gzhead.text?1:0)+(i.gzhead.hcrc?2:0)+(i.gzhead.extra?4:0)+(i.gzhead.name?8:0)+(i.gzhead.comment?16:0)),I(i,i.gzhead.time&255),I(i,i.gzhead.time>>8&255),I(i,i.gzhead.time>>16&255),I(i,i.gzhead.time>>24&255),I(i,i.level===9?2:i.strategy>=Yt||i.level<2?4:0),I(i,i.gzhead.os&255),i.gzhead.extra&&i.gzhead.extra.length&&(I(i,i.gzhead.extra.length&255),I(i,i.gzhead.extra.length>>8&255)),i.gzhead.hcrc&&(e.adler=me(e.adler,i.pending_buf,i.pending,0)),i.gzindex=0,i.status=ri):(I(i,0),I(i,0),I(i,0),I(i,0),I(i,0),I(i,i.level===9?2:i.strategy>=Yt||i.level<2?4:0),I(i,Xf),i.status=Te);else{var o=Vt+(i.w_bits-8<<4)<<8,s=-1;i.strategy>=Yt||i.level<2?s=0:i.level<6?s=1:i.level===6?s=2:s=3,o|=s<<6,i.strstart!==0&&(o|=Kf),o+=31-o%31,i.status=Te,gt(i,o),i.strstart!==0&&(gt(i,e.adler>>>16),gt(i,e.adler&65535)),e.adler=1}if(i.status===ri)if(i.gzhead.extra){for(n=i.pending;i.gzindex<(i.gzhead.extra.length&65535)&&!(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>n&&(e.adler=me(e.adler,i.pending_buf,i.pending-n,n)),xe(e),n=i.pending,i.pending===i.pending_buf_size));)I(i,i.gzhead.extra[i.gzindex]&255),i.gzindex++;i.gzhead.hcrc&&i.pending>n&&(e.adler=me(e.adler,i.pending_buf,i.pending-n,n)),i.gzindex===i.gzhead.extra.length&&(i.gzindex=0,i.status=Kt)}else i.status=Kt;if(i.status===Kt)if(i.gzhead.name){n=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>n&&(e.adler=me(e.adler,i.pending_buf,i.pending-n,n)),xe(e),n=i.pending,i.pending===i.pending_buf_size)){a=1;break}i.gzindex<i.gzhead.name.length?a=i.gzhead.name.charCodeAt(i.gzindex++)&255:a=0,I(i,a)}while(a!==0);i.gzhead.hcrc&&i.pending>n&&(e.adler=me(e.adler,i.pending_buf,i.pending-n,n)),a===0&&(i.gzindex=0,i.status=Xt)}else i.status=Xt;if(i.status===Xt)if(i.gzhead.comment){n=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>n&&(e.adler=me(e.adler,i.pending_buf,i.pending-n,n)),xe(e),n=i.pending,i.pending===i.pending_buf_size)){a=1;break}i.gzindex<i.gzhead.comment.length?a=i.gzhead.comment.charCodeAt(i.gzindex++)&255:a=0,I(i,a)}while(a!==0);i.gzhead.hcrc&&i.pending>n&&(e.adler=me(e.adler,i.pending_buf,i.pending-n,n)),a===0&&(i.status=Gt)}else i.status=Gt;if(i.status===Gt&&(i.gzhead.hcrc?(i.pending+2>i.pending_buf_size&&xe(e),i.pending+2<=i.pending_buf_size&&(I(i,e.adler&255),I(i,e.adler>>8&255),e.adler=0,i.status=Te)):i.status=Te),i.pending!==0){if(xe(e),e.avail_out===0)return i.last_flush=-1,ne}else if(e.avail_in===0&&ta(r)<=ta(t)&&r!==ke)return ye(e,$r);if(i.status===mt&&e.avail_in!==0)return ye(e,$r);if(e.avail_in!==0||i.lookahead!==0||r!==De&&i.status!==mt){var u=i.strategy===Yt?Qf(i,r):i.strategy===Ff?Jf(i,r):Xe[i.level].func(i,r);if((u===Ie||u===Ge)&&(i.status=mt),u===N||u===Ie)return e.avail_out===0&&(i.last_flush=-1),ne;if(u===xt&&(r===If?Y._tr_align(i):r!==$n&&(Y._tr_stored_block(i,0,0,!1),r===Of&&(we(i.head),i.lookahead===0&&(i.strstart=0,i.block_start=0,i.insert=0))),xe(e),e.avail_out===0))return i.last_flush=-1,ne}return r!==ke?ne:i.wrap<=0?ea:(i.wrap===2?(I(i,e.adler&255),I(i,e.adler>>8&255),I(i,e.adler>>16&255),I(i,e.adler>>24&255),I(i,e.total_in&255),I(i,e.total_in>>8&255),I(i,e.total_in>>16&255),I(i,e.total_in>>24&255)):(gt(i,e.adler>>>16),gt(i,e.adler&65535)),xe(e),i.wrap>0&&(i.wrap=-i.wrap),i.pending!==0?ne:ea)}function nl(e){var r;return!e||!e.state?K:(r=e.state.status,r!==Jt&&r!==ri&&r!==Kt&&r!==Xt&&r!==Gt&&r!==Te&&r!==mt?ye(e,K):(e.state=null,r===Te?ye(e,Df):ne))}function al(e,r){var t=r.length,i,n,a,o,s,u,f,l;if(!e||!e.state||(i=e.state,o=i.wrap,o===2||o===1&&i.status!==Jt||i.lookahead))return K;for(o===1&&(e.adler=ra(e.adler,r,t,0)),i.wrap=0,t>=i.w_size&&(o===0&&(we(i.head),i.strstart=0,i.block_start=0,i.insert=0),l=new U.Buf8(i.w_size),U.arraySet(l,r,t-i.w_size,i.w_size,0),r=l,t=i.w_size),s=e.avail_in,u=e.next_in,f=e.input,e.avail_in=t,e.next_in=0,e.input=r,Oe(i);i.lookahead>=T;){n=i.strstart,a=i.lookahead-(T-1);do i.ins_h=(i.ins_h<<i.hash_shift^i.window[n+T-1])&i.hash_mask,i.prev[n&i.w_mask]=i.head[i.ins_h],i.head[i.ins_h]=n,n++;while(--a);i.strstart=n,i.lookahead=T-1,Oe(i)}return i.strstart+=i.lookahead,i.block_start=i.strstart,i.insert=i.lookahead,i.lookahead=0,i.match_length=i.prev_length=T-1,i.match_available=0,e.next_in=u,e.input=f,e.avail_in=s,i.wrap=o,ne}ae.deflateInit=rl;ae.deflateInit2=oa;ae.deflateReset=aa;ae.deflateResetKeep=na;ae.deflateSetHeader=tl;ae.deflate=il;ae.deflateEnd=nl;ae.deflateSetDictionary=al;ae.deflateInfo="pako deflate (from Nodeca project)"});var ii=x(Ve=>{"use strict";var Qt=le(),fa=!0,la=!0;try{String.fromCharCode.apply(null,[0])}catch{fa=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{la=!1}var wt=new Qt.Buf8(256);for(he=0;he<256;he++)wt[he]=he>=252?6:he>=248?5:he>=240?4:he>=224?3:he>=192?2:1;var he;wt[254]=wt[254]=1;Ve.string2buf=function(e){var r,t,i,n,a,o=e.length,s=0;for(n=0;n<o;n++)t=e.charCodeAt(n),(t&64512)===55296&&n+1<o&&(i=e.charCodeAt(n+1),(i&64512)===56320&&(t=65536+(t-55296<<10)+(i-56320),n++)),s+=t<128?1:t<2048?2:t<65536?3:4;for(r=new Qt.Buf8(s),a=0,n=0;a<s;n++)t=e.charCodeAt(n),(t&64512)===55296&&n+1<o&&(i=e.charCodeAt(n+1),(i&64512)===56320&&(t=65536+(t-55296<<10)+(i-56320),n++)),t<128?r[a++]=t:t<2048?(r[a++]=192|t>>>6,r[a++]=128|t&63):t<65536?(r[a++]=224|t>>>12,r[a++]=128|t>>>6&63,r[a++]=128|t&63):(r[a++]=240|t>>>18,r[a++]=128|t>>>12&63,r[a++]=128|t>>>6&63,r[a++]=128|t&63);return r};function ua(e,r){if(r<65534&&(e.subarray&&la||!e.subarray&&fa))return String.fromCharCode.apply(null,Qt.shrinkBuf(e,r));for(var t="",i=0;i<r;i++)t+=String.fromCharCode(e[i]);return t}Ve.buf2binstring=function(e){return ua(e,e.length)};Ve.binstring2buf=function(e){for(var r=new Qt.Buf8(e.length),t=0,i=r.length;t<i;t++)r[t]=e.charCodeAt(t);return r};Ve.buf2string=function(e,r){var t,i,n,a,o=r||e.length,s=new Array(o*2);for(i=0,t=0;t<o;){if(n=e[t++],n<128){s[i++]=n;continue}if(a=wt[n],a>4){s[i++]=65533,t+=a-1;continue}for(n&=a===2?31:a===3?15:7;a>1&&t<o;)n=n<<6|e[t++]&63,a--;if(a>1){s[i++]=65533;continue}n<65536?s[i++]=n:(n-=65536,s[i++]=55296|n>>10&1023,s[i++]=56320|n&1023)}return ua(s,i)};Ve.utf8border=function(e,r){var t;for(r=r||e.length,r>e.length&&(r=e.length),t=r-1;t>=0&&(e[t]&192)===128;)t--;return t<0||t===0?r:t+wt[e[t]]>r?t:r}});var ni=x((oh,ha)=>{"use strict";function ol(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}ha.exports=ol});var pa=x(kt=>{"use strict";var bt=sa(),yt=le(),oi=ii(),si=jt(),sl=ni(),_a=Object.prototype.toString,fl=0,ai=4,Je=0,da=1,ca=2,ll=-1,ul=0,hl=8;function ze(e){if(!(this instanceof ze))return new ze(e);this.options=yt.assign({level:ll,method:hl,chunkSize:16384,windowBits:15,memLevel:8,strategy:ul,to:""},e||{});var r=this.options;r.raw&&r.windowBits>0?r.windowBits=-r.windowBits:r.gzip&&r.windowBits>0&&r.windowBits<16&&(r.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new sl,this.strm.avail_out=0;var t=bt.deflateInit2(this.strm,r.level,r.method,r.windowBits,r.memLevel,r.strategy);if(t!==Je)throw new Error(si[t]);if(r.header&&bt.deflateSetHeader(this.strm,r.header),r.dictionary){var i;if(typeof r.dictionary=="string"?i=oi.string2buf(r.dictionary):_a.call(r.dictionary)==="[object ArrayBuffer]"?i=new Uint8Array(r.dictionary):i=r.dictionary,t=bt.deflateSetDictionary(this.strm,i),t!==Je)throw new Error(si[t]);this._dict_set=!0}}ze.prototype.push=function(e,r){var t=this.strm,i=this.options.chunkSize,n,a;if(this.ended)return!1;a=r===~~r?r:r===!0?ai:fl,typeof e=="string"?t.input=oi.string2buf(e):_a.call(e)==="[object ArrayBuffer]"?t.input=new Uint8Array(e):t.input=e,t.next_in=0,t.avail_in=t.input.length;do{if(t.avail_out===0&&(t.output=new yt.Buf8(i),t.next_out=0,t.avail_out=i),n=bt.deflate(t,a),n!==da&&n!==Je)return this.onEnd(n),this.ended=!0,!1;(t.avail_out===0||t.avail_in===0&&(a===ai||a===ca))&&(this.options.to==="string"?this.onData(oi.buf2binstring(yt.shrinkBuf(t.output,t.next_out))):this.onData(yt.shrinkBuf(t.output,t.next_out)))}while((t.avail_in>0||t.avail_out===0)&&n!==da);return a===ai?(n=bt.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===Je):(a===ca&&(this.onEnd(Je),t.avail_out=0),!0)};ze.prototype.onData=function(e){this.chunks.push(e)};ze.prototype.onEnd=function(e){e===Je&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=yt.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg};function fi(e,r){var t=new ze(r);if(t.push(e,!0),t.err)throw t.msg||si[t.err];return t.result}function dl(e,r){return r=r||{},r.raw=!0,fi(e,r)}function cl(e,r){return r=r||{},r.gzip=!0,fi(e,r)}kt.Deflate=ze;kt.deflate=fi;kt.deflateRaw=dl;kt.gzip=cl});var ga=x((fh,va)=>{"use strict";var $t=30,_l=12;va.exports=function(r,t){var i,n,a,o,s,u,f,l,g,h,d,y,b,k,v,p,m,c,_,C,S,E,A,D,w;i=r.state,n=r.next_in,D=r.input,a=n+(r.avail_in-5),o=r.next_out,w=r.output,s=o-(t-r.avail_out),u=o+(r.avail_out-257),f=i.dmax,l=i.wsize,g=i.whave,h=i.wnext,d=i.window,y=i.hold,b=i.bits,k=i.lencode,v=i.distcode,p=(1<<i.lenbits)-1,m=(1<<i.distbits)-1;e:do{b<15&&(y+=D[n++]<<b,b+=8,y+=D[n++]<<b,b+=8),c=k[y&p];t:for(;;){if(_=c>>>24,y>>>=_,b-=_,_=c>>>16&255,_===0)w[o++]=c&65535;else if(_&16){C=c&65535,_&=15,_&&(b<_&&(y+=D[n++]<<b,b+=8),C+=y&(1<<_)-1,y>>>=_,b-=_),b<15&&(y+=D[n++]<<b,b+=8,y+=D[n++]<<b,b+=8),c=v[y&m];r:for(;;){if(_=c>>>24,y>>>=_,b-=_,_=c>>>16&255,_&16){if(S=c&65535,_&=15,b<_&&(y+=D[n++]<<b,b+=8,b<_&&(y+=D[n++]<<b,b+=8)),S+=y&(1<<_)-1,S>f){r.msg="invalid distance too far back",i.mode=$t;break e}if(y>>>=_,b-=_,_=o-s,S>_){if(_=S-_,_>g&&i.sane){r.msg="invalid distance too far back",i.mode=$t;break e}if(E=0,A=d,h===0){if(E+=l-_,_<C){C-=_;do w[o++]=d[E++];while(--_);E=o-S,A=w}}else if(h<_){if(E+=l+h-_,_-=h,_<C){C-=_;do w[o++]=d[E++];while(--_);if(E=0,h<C){_=h,C-=_;do w[o++]=d[E++];while(--_);E=o-S,A=w}}}else if(E+=h-_,_<C){C-=_;do w[o++]=d[E++];while(--_);E=o-S,A=w}for(;C>2;)w[o++]=A[E++],w[o++]=A[E++],w[o++]=A[E++],C-=3;C&&(w[o++]=A[E++],C>1&&(w[o++]=A[E++]))}else{E=o-S;do w[o++]=w[E++],w[o++]=w[E++],w[o++]=w[E++],C-=3;while(C>2);C&&(w[o++]=w[E++],C>1&&(w[o++]=w[E++]))}}else if((_&64)===0){c=v[(c&65535)+(y&(1<<_)-1)];continue r}else{r.msg="invalid distance code",i.mode=$t;break e}break}}else if((_&64)===0){c=k[(c&65535)+(y&(1<<_)-1)];continue t}else if(_&32){i.mode=_l;break e}else{r.msg="invalid literal/length code",i.mode=$t;break e}break}}while(n<a&&o<u);C=b>>3,n-=C,b-=C<<3,y&=(1<<b)-1,r.next_in=n,r.next_out=o,r.avail_in=n<a?5+(a-n):5-(n-a),r.avail_out=o<u?257+(u-o):257-(o-u),i.hold=y,i.bits=b}});var Ea=x((lh,ka)=>{"use strict";var ma=le(),Qe=15,xa=852,wa=592,ba=0,li=1,ya=2,pl=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],vl=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],gl=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],ml=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];ka.exports=function(r,t,i,n,a,o,s,u){var f=u.bits,l=0,g=0,h=0,d=0,y=0,b=0,k=0,v=0,p=0,m=0,c,_,C,S,E,A=null,D=0,w,M=new ma.Buf16(Qe+1),Le=new ma.Buf16(Qe+1),It=null,Ri=0,Fi,Ot,Dt;for(l=0;l<=Qe;l++)M[l]=0;for(g=0;g<n;g++)M[t[i+g]]++;for(y=f,d=Qe;d>=1&&M[d]===0;d--);if(y>d&&(y=d),d===0)return a[o++]=1<<24|64<<16|0,a[o++]=1<<24|64<<16|0,u.bits=1,0;for(h=1;h<d&&M[h]===0;h++);for(y<h&&(y=h),v=1,l=1;l<=Qe;l++)if(v<<=1,v-=M[l],v<0)return-1;if(v>0&&(r===ba||d!==1))return-1;for(Le[1]=0,l=1;l<Qe;l++)Le[l+1]=Le[l]+M[l];for(g=0;g<n;g++)t[i+g]!==0&&(s[Le[t[i+g]]++]=g);if(r===ba?(A=It=s,w=19):r===li?(A=pl,D-=257,It=vl,Ri-=257,w=256):(A=gl,It=ml,w=-1),m=0,g=0,l=h,E=o,b=y,k=0,C=-1,p=1<<y,S=p-1,r===li&&p>xa||r===ya&&p>wa)return 1;for(;;){Fi=l-k,s[g]<w?(Ot=0,Dt=s[g]):s[g]>w?(Ot=It[Ri+s[g]],Dt=A[D+s[g]]):(Ot=96,Dt=0),c=1<<l-k,_=1<<b,h=_;do _-=c,a[E+(m>>k)+_]=Fi<<24|Ot<<16|Dt|0;while(_!==0);for(c=1<<l-1;m&c;)c>>=1;if(c!==0?(m&=c-1,m+=c):m=0,g++,--M[l]===0){if(l===d)break;l=t[i+s[g]]}if(l>y&&(m&S)!==C){for(k===0&&(k=y),E+=h,b=l-k,v=1<<b;b+k<d&&(v-=M[b+k],!(v<=0));)b++,v<<=1;if(p+=1<<b,r===li&&p>xa||r===ya&&p>wa)return 1;C=m&S,a[C]=y<<24|b<<16|E-o|0}}return m!==0&&(a[E+m]=l-k<<24|64<<16|0),u.bits=y,0}});var ao=x(Q=>{"use strict";var j=le(),pi=Jr(),oe=Qr(),xl=ga(),Et=Ea(),wl=0,Va=1,Ja=2,Sa=4,bl=5,er=6,Re=0,yl=1,kl=2,X=-2,Qa=-3,vi=-4,El=-5,Ca=8,$a=1,Aa=2,Ta=3,Ia=4,Oa=5,Da=6,za=7,Ra=8,Fa=9,Ba=10,ir=11,de=12,ui=13,Na=14,hi=15,La=16,Pa=17,Za=18,Ua=19,tr=20,rr=21,qa=22,Ma=23,Wa=24,Ha=25,ja=26,di=27,Ya=28,Ka=29,z=30,gi=31,Sl=32,Cl=852,Al=592,Tl=15,Il=Tl;function Xa(e){return(e>>>24&255)+(e>>>8&65280)+((e&65280)<<8)+((e&255)<<24)}function Ol(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new j.Buf16(320),this.work=new j.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function eo(e){var r;return!e||!e.state?X:(r=e.state,e.total_in=e.total_out=r.total=0,e.msg="",r.wrap&&(e.adler=r.wrap&1),r.mode=$a,r.last=0,r.havedict=0,r.dmax=32768,r.head=null,r.hold=0,r.bits=0,r.lencode=r.lendyn=new j.Buf32(Cl),r.distcode=r.distdyn=new j.Buf32(Al),r.sane=1,r.back=-1,Re)}function to(e){var r;return!e||!e.state?X:(r=e.state,r.wsize=0,r.whave=0,r.wnext=0,eo(e))}function ro(e,r){var t,i;return!e||!e.state||(i=e.state,r<0?(t=0,r=-r):(t=(r>>4)+1,r<48&&(r&=15)),r&&(r<8||r>15))?X:(i.window!==null&&i.wbits!==r&&(i.window=null),i.wrap=t,i.wbits=r,to(e))}function io(e,r){var t,i;return e?(i=new Ol,e.state=i,i.window=null,t=ro(e,r),t!==Re&&(e.state=null),t):X}function Dl(e){return io(e,Il)}var Ga=!0,ci,_i;function zl(e){if(Ga){var r;for(ci=new j.Buf32(512),_i=new j.Buf32(32),r=0;r<144;)e.lens[r++]=8;for(;r<256;)e.lens[r++]=9;for(;r<280;)e.lens[r++]=7;for(;r<288;)e.lens[r++]=8;for(Et(Va,e.lens,0,288,ci,0,e.work,{bits:9}),r=0;r<32;)e.lens[r++]=5;Et(Ja,e.lens,0,32,_i,0,e.work,{bits:5}),Ga=!1}e.lencode=ci,e.lenbits=9,e.distcode=_i,e.distbits=5}function no(e,r,t,i){var n,a=e.state;return a.window===null&&(a.wsize=1<<a.wbits,a.wnext=0,a.whave=0,a.window=new j.Buf8(a.wsize)),i>=a.wsize?(j.arraySet(a.window,r,t-a.wsize,a.wsize,0),a.wnext=0,a.whave=a.wsize):(n=a.wsize-a.wnext,n>i&&(n=i),j.arraySet(a.window,r,t-i,n,a.wnext),i-=n,i?(j.arraySet(a.window,r,t-i,i,0),a.wnext=i,a.whave=a.wsize):(a.wnext+=n,a.wnext===a.wsize&&(a.wnext=0),a.whave<a.wsize&&(a.whave+=n))),0}function Rl(e,r){var t,i,n,a,o,s,u,f,l,g,h,d,y,b,k=0,v,p,m,c,_,C,S,E,A=new j.Buf8(4),D,w,M=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&e.avail_in!==0)return X;t=e.state,t.mode===de&&(t.mode=ui),o=e.next_out,n=e.output,u=e.avail_out,a=e.next_in,i=e.input,s=e.avail_in,f=t.hold,l=t.bits,g=s,h=u,E=Re;e:for(;;)switch(t.mode){case $a:if(t.wrap===0){t.mode=ui;break}for(;l<16;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(t.wrap&2&&f===35615){t.check=0,A[0]=f&255,A[1]=f>>>8&255,t.check=oe(t.check,A,2,0),f=0,l=0,t.mode=Aa;break}if(t.flags=0,t.head&&(t.head.done=!1),!(t.wrap&1)||(((f&255)<<8)+(f>>8))%31){e.msg="incorrect header check",t.mode=z;break}if((f&15)!==Ca){e.msg="unknown compression method",t.mode=z;break}if(f>>>=4,l-=4,S=(f&15)+8,t.wbits===0)t.wbits=S;else if(S>t.wbits){e.msg="invalid window size",t.mode=z;break}t.dmax=1<<S,e.adler=t.check=1,t.mode=f&512?Ba:de,f=0,l=0;break;case Aa:for(;l<16;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(t.flags=f,(t.flags&255)!==Ca){e.msg="unknown compression method",t.mode=z;break}if(t.flags&57344){e.msg="unknown header flags set",t.mode=z;break}t.head&&(t.head.text=f>>8&1),t.flags&512&&(A[0]=f&255,A[1]=f>>>8&255,t.check=oe(t.check,A,2,0)),f=0,l=0,t.mode=Ta;case Ta:for(;l<32;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}t.head&&(t.head.time=f),t.flags&512&&(A[0]=f&255,A[1]=f>>>8&255,A[2]=f>>>16&255,A[3]=f>>>24&255,t.check=oe(t.check,A,4,0)),f=0,l=0,t.mode=Ia;case Ia:for(;l<16;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}t.head&&(t.head.xflags=f&255,t.head.os=f>>8),t.flags&512&&(A[0]=f&255,A[1]=f>>>8&255,t.check=oe(t.check,A,2,0)),f=0,l=0,t.mode=Oa;case Oa:if(t.flags&1024){for(;l<16;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}t.length=f,t.head&&(t.head.extra_len=f),t.flags&512&&(A[0]=f&255,A[1]=f>>>8&255,t.check=oe(t.check,A,2,0)),f=0,l=0}else t.head&&(t.head.extra=null);t.mode=Da;case Da:if(t.flags&1024&&(d=t.length,d>s&&(d=s),d&&(t.head&&(S=t.head.extra_len-t.length,t.head.extra||(t.head.extra=new Array(t.head.extra_len)),j.arraySet(t.head.extra,i,a,d,S)),t.flags&512&&(t.check=oe(t.check,i,d,a)),s-=d,a+=d,t.length-=d),t.length))break e;t.length=0,t.mode=za;case za:if(t.flags&2048){if(s===0)break e;d=0;do S=i[a+d++],t.head&&S&&t.length<65536&&(t.head.name+=String.fromCharCode(S));while(S&&d<s);if(t.flags&512&&(t.check=oe(t.check,i,d,a)),s-=d,a+=d,S)break e}else t.head&&(t.head.name=null);t.length=0,t.mode=Ra;case Ra:if(t.flags&4096){if(s===0)break e;d=0;do S=i[a+d++],t.head&&S&&t.length<65536&&(t.head.comment+=String.fromCharCode(S));while(S&&d<s);if(t.flags&512&&(t.check=oe(t.check,i,d,a)),s-=d,a+=d,S)break e}else t.head&&(t.head.comment=null);t.mode=Fa;case Fa:if(t.flags&512){for(;l<16;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(f!==(t.check&65535)){e.msg="header crc mismatch",t.mode=z;break}f=0,l=0}t.head&&(t.head.hcrc=t.flags>>9&1,t.head.done=!0),e.adler=t.check=0,t.mode=de;break;case Ba:for(;l<32;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}e.adler=t.check=Xa(f),f=0,l=0,t.mode=ir;case ir:if(t.havedict===0)return e.next_out=o,e.avail_out=u,e.next_in=a,e.avail_in=s,t.hold=f,t.bits=l,kl;e.adler=t.check=1,t.mode=de;case de:if(r===bl||r===er)break e;case ui:if(t.last){f>>>=l&7,l-=l&7,t.mode=di;break}for(;l<3;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}switch(t.last=f&1,f>>>=1,l-=1,f&3){case 0:t.mode=Na;break;case 1:if(zl(t),t.mode=tr,r===er){f>>>=2,l-=2;break e}break;case 2:t.mode=Pa;break;case 3:e.msg="invalid block type",t.mode=z}f>>>=2,l-=2;break;case Na:for(f>>>=l&7,l-=l&7;l<32;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if((f&65535)!==(f>>>16^65535)){e.msg="invalid stored block lengths",t.mode=z;break}if(t.length=f&65535,f=0,l=0,t.mode=hi,r===er)break e;case hi:t.mode=La;case La:if(d=t.length,d){if(d>s&&(d=s),d>u&&(d=u),d===0)break e;j.arraySet(n,i,a,d,o),s-=d,a+=d,u-=d,o+=d,t.length-=d;break}t.mode=de;break;case Pa:for(;l<14;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(t.nlen=(f&31)+257,f>>>=5,l-=5,t.ndist=(f&31)+1,f>>>=5,l-=5,t.ncode=(f&15)+4,f>>>=4,l-=4,t.nlen>286||t.ndist>30){e.msg="too many length or distance symbols",t.mode=z;break}t.have=0,t.mode=Za;case Za:for(;t.have<t.ncode;){for(;l<3;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}t.lens[M[t.have++]]=f&7,f>>>=3,l-=3}for(;t.have<19;)t.lens[M[t.have++]]=0;if(t.lencode=t.lendyn,t.lenbits=7,D={bits:t.lenbits},E=Et(wl,t.lens,0,19,t.lencode,0,t.work,D),t.lenbits=D.bits,E){e.msg="invalid code lengths set",t.mode=z;break}t.have=0,t.mode=Ua;case Ua:for(;t.have<t.nlen+t.ndist;){for(;k=t.lencode[f&(1<<t.lenbits)-1],v=k>>>24,p=k>>>16&255,m=k&65535,!(v<=l);){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(m<16)f>>>=v,l-=v,t.lens[t.have++]=m;else{if(m===16){for(w=v+2;l<w;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(f>>>=v,l-=v,t.have===0){e.msg="invalid bit length repeat",t.mode=z;break}S=t.lens[t.have-1],d=3+(f&3),f>>>=2,l-=2}else if(m===17){for(w=v+3;l<w;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}f>>>=v,l-=v,S=0,d=3+(f&7),f>>>=3,l-=3}else{for(w=v+7;l<w;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}f>>>=v,l-=v,S=0,d=11+(f&127),f>>>=7,l-=7}if(t.have+d>t.nlen+t.ndist){e.msg="invalid bit length repeat",t.mode=z;break}for(;d--;)t.lens[t.have++]=S}}if(t.mode===z)break;if(t.lens[256]===0){e.msg="invalid code -- missing end-of-block",t.mode=z;break}if(t.lenbits=9,D={bits:t.lenbits},E=Et(Va,t.lens,0,t.nlen,t.lencode,0,t.work,D),t.lenbits=D.bits,E){e.msg="invalid literal/lengths set",t.mode=z;break}if(t.distbits=6,t.distcode=t.distdyn,D={bits:t.distbits},E=Et(Ja,t.lens,t.nlen,t.ndist,t.distcode,0,t.work,D),t.distbits=D.bits,E){e.msg="invalid distances set",t.mode=z;break}if(t.mode=tr,r===er)break e;case tr:t.mode=rr;case rr:if(s>=6&&u>=258){e.next_out=o,e.avail_out=u,e.next_in=a,e.avail_in=s,t.hold=f,t.bits=l,xl(e,h),o=e.next_out,n=e.output,u=e.avail_out,a=e.next_in,i=e.input,s=e.avail_in,f=t.hold,l=t.bits,t.mode===de&&(t.back=-1);break}for(t.back=0;k=t.lencode[f&(1<<t.lenbits)-1],v=k>>>24,p=k>>>16&255,m=k&65535,!(v<=l);){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(p&&(p&240)===0){for(c=v,_=p,C=m;k=t.lencode[C+((f&(1<<c+_)-1)>>c)],v=k>>>24,p=k>>>16&255,m=k&65535,!(c+v<=l);){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}f>>>=c,l-=c,t.back+=c}if(f>>>=v,l-=v,t.back+=v,t.length=m,p===0){t.mode=ja;break}if(p&32){t.back=-1,t.mode=de;break}if(p&64){e.msg="invalid literal/length code",t.mode=z;break}t.extra=p&15,t.mode=qa;case qa:if(t.extra){for(w=t.extra;l<w;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}t.length+=f&(1<<t.extra)-1,f>>>=t.extra,l-=t.extra,t.back+=t.extra}t.was=t.length,t.mode=Ma;case Ma:for(;k=t.distcode[f&(1<<t.distbits)-1],v=k>>>24,p=k>>>16&255,m=k&65535,!(v<=l);){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if((p&240)===0){for(c=v,_=p,C=m;k=t.distcode[C+((f&(1<<c+_)-1)>>c)],v=k>>>24,p=k>>>16&255,m=k&65535,!(c+v<=l);){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}f>>>=c,l-=c,t.back+=c}if(f>>>=v,l-=v,t.back+=v,p&64){e.msg="invalid distance code",t.mode=z;break}t.offset=m,t.extra=p&15,t.mode=Wa;case Wa:if(t.extra){for(w=t.extra;l<w;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}t.offset+=f&(1<<t.extra)-1,f>>>=t.extra,l-=t.extra,t.back+=t.extra}if(t.offset>t.dmax){e.msg="invalid distance too far back",t.mode=z;break}t.mode=Ha;case Ha:if(u===0)break e;if(d=h-u,t.offset>d){if(d=t.offset-d,d>t.whave&&t.sane){e.msg="invalid distance too far back",t.mode=z;break}d>t.wnext?(d-=t.wnext,y=t.wsize-d):y=t.wnext-d,d>t.length&&(d=t.length),b=t.window}else b=n,y=o-t.offset,d=t.length;d>u&&(d=u),u-=d,t.length-=d;do n[o++]=b[y++];while(--d);t.length===0&&(t.mode=rr);break;case ja:if(u===0)break e;n[o++]=t.length,u--,t.mode=rr;break;case di:if(t.wrap){for(;l<32;){if(s===0)break e;s--,f|=i[a++]<<l,l+=8}if(h-=u,e.total_out+=h,t.total+=h,h&&(e.adler=t.check=t.flags?oe(t.check,n,h,o-h):pi(t.check,n,h,o-h)),h=u,(t.flags?f:Xa(f))!==t.check){e.msg="incorrect data check",t.mode=z;break}f=0,l=0}t.mode=Ya;case Ya:if(t.wrap&&t.flags){for(;l<32;){if(s===0)break e;s--,f+=i[a++]<<l,l+=8}if(f!==(t.total&4294967295)){e.msg="incorrect length check",t.mode=z;break}f=0,l=0}t.mode=Ka;case Ka:E=yl;break e;case z:E=Qa;break e;case gi:return vi;case Sl:default:return X}return e.next_out=o,e.avail_out=u,e.next_in=a,e.avail_in=s,t.hold=f,t.bits=l,(t.wsize||h!==e.avail_out&&t.mode<z&&(t.mode<di||r!==Sa))&&no(e,e.output,e.next_out,h-e.avail_out)?(t.mode=gi,vi):(g-=e.avail_in,h-=e.avail_out,e.total_in+=g,e.total_out+=h,t.total+=h,t.wrap&&h&&(e.adler=t.check=t.flags?oe(t.check,n,h,e.next_out-h):pi(t.check,n,h,e.next_out-h)),e.data_type=t.bits+(t.last?64:0)+(t.mode===de?128:0)+(t.mode===tr||t.mode===hi?256:0),(g===0&&h===0||r===Sa)&&E===Re&&(E=El),E)}function Fl(e){if(!e||!e.state)return X;var r=e.state;return r.window&&(r.window=null),e.state=null,Re}function Bl(e,r){var t;return!e||!e.state||(t=e.state,(t.wrap&2)===0)?X:(t.head=r,r.done=!1,Re)}function Nl(e,r){var t=r.length,i,n,a;return!e||!e.state||(i=e.state,i.wrap!==0&&i.mode!==ir)?X:i.mode===ir&&(n=1,n=pi(n,r,t,0),n!==i.check)?Qa:(a=no(e,r,t,t),a?(i.mode=gi,vi):(i.havedict=1,Re))}Q.inflateReset=to;Q.inflateReset2=ro;Q.inflateResetKeep=eo;Q.inflateInit=Dl;Q.inflateInit2=io;Q.inflate=Rl;Q.inflateEnd=Fl;Q.inflateGetHeader=Bl;Q.inflateSetDictionary=Nl;Q.inflateInfo="pako inflate (from Nodeca project)"});var mi=x((hh,oo)=>{"use strict";oo.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var fo=x((dh,so)=>{"use strict";function Ll(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}so.exports=Ll});var uo=x(Ct=>{"use strict";var $e=ao(),St=le(),nr=ii(),F=mi(),xi=jt(),Pl=ni(),Zl=fo(),lo=Object.prototype.toString;function Fe(e){if(!(this instanceof Fe))return new Fe(e);this.options=St.assign({chunkSize:16384,windowBits:0,to:""},e||{});var r=this.options;r.raw&&r.windowBits>=0&&r.windowBits<16&&(r.windowBits=-r.windowBits,r.windowBits===0&&(r.windowBits=-15)),r.windowBits>=0&&r.windowBits<16&&!(e&&e.windowBits)&&(r.windowBits+=32),r.windowBits>15&&r.windowBits<48&&(r.windowBits&15)===0&&(r.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Pl,this.strm.avail_out=0;var t=$e.inflateInit2(this.strm,r.windowBits);if(t!==F.Z_OK)throw new Error(xi[t]);if(this.header=new Zl,$e.inflateGetHeader(this.strm,this.header),r.dictionary&&(typeof r.dictionary=="string"?r.dictionary=nr.string2buf(r.dictionary):lo.call(r.dictionary)==="[object ArrayBuffer]"&&(r.dictionary=new Uint8Array(r.dictionary)),r.raw&&(t=$e.inflateSetDictionary(this.strm,r.dictionary),t!==F.Z_OK)))throw new Error(xi[t])}Fe.prototype.push=function(e,r){var t=this.strm,i=this.options.chunkSize,n=this.options.dictionary,a,o,s,u,f,l=!1;if(this.ended)return!1;o=r===~~r?r:r===!0?F.Z_FINISH:F.Z_NO_FLUSH,typeof e=="string"?t.input=nr.binstring2buf(e):lo.call(e)==="[object ArrayBuffer]"?t.input=new Uint8Array(e):t.input=e,t.next_in=0,t.avail_in=t.input.length;do{if(t.avail_out===0&&(t.output=new St.Buf8(i),t.next_out=0,t.avail_out=i),a=$e.inflate(t,F.Z_NO_FLUSH),a===F.Z_NEED_DICT&&n&&(a=$e.inflateSetDictionary(this.strm,n)),a===F.Z_BUF_ERROR&&l===!0&&(a=F.Z_OK,l=!1),a!==F.Z_STREAM_END&&a!==F.Z_OK)return this.onEnd(a),this.ended=!0,!1;t.next_out&&(t.avail_out===0||a===F.Z_STREAM_END||t.avail_in===0&&(o===F.Z_FINISH||o===F.Z_SYNC_FLUSH))&&(this.options.to==="string"?(s=nr.utf8border(t.output,t.next_out),u=t.next_out-s,f=nr.buf2string(t.output,s),t.next_out=u,t.avail_out=i-u,u&&St.arraySet(t.output,t.output,s,u,0),this.onData(f)):this.onData(St.shrinkBuf(t.output,t.next_out))),t.avail_in===0&&t.avail_out===0&&(l=!0)}while((t.avail_in>0||t.avail_out===0)&&a!==F.Z_STREAM_END);return a===F.Z_STREAM_END&&(o=F.Z_FINISH),o===F.Z_FINISH?(a=$e.inflateEnd(this.strm),this.onEnd(a),this.ended=!0,a===F.Z_OK):(o===F.Z_SYNC_FLUSH&&(this.onEnd(F.Z_OK),t.avail_out=0),!0)};Fe.prototype.onData=function(e){this.chunks.push(e)};Fe.prototype.onEnd=function(e){e===F.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=St.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg};function wi(e,r){var t=new Fe(r);if(t.push(e,!0),t.err)throw t.msg||xi[t.err];return t.result}function Ul(e,r){return r=r||{},r.raw=!0,wi(e,r)}Ct.Inflate=Fe;Ct.inflate=wi;Ct.inflateRaw=Ul;Ct.ungzip=wi});var _o=x((_h,co)=>{"use strict";var ql=le().assign,Ml=pa(),Wl=uo(),Hl=mi(),ho={};ql(ho,Ml,Wl,Hl);co.exports=ho});var vo=x(or=>{"use strict";var jl=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",Yl=_o(),po=R(),ar=H(),Kl=jl?"uint8array":"array";or.magic="\b\0";function Be(e,r){ar.call(this,"FlateWorker/"+e),this._pako=null,this._pakoAction=e,this._pakoOptions=r,this.meta={}}po.inherits(Be,ar);Be.prototype.processChunk=function(e){this.meta=e.meta,this._pako===null&&this._createPako(),this._pako.push(po.transformTo(Kl,e.data),!1)};Be.prototype.flush=function(){ar.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)};Be.prototype.cleanUp=function(){ar.prototype.cleanUp.call(this),this._pako=null};Be.prototype._createPako=function(){this._pako=new Yl[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var e=this;this._pako.onData=function(r){e.push({data:r,meta:e.meta})}};or.compressWorker=function(e){return new Be("Deflate",e)};or.uncompressWorker=function(){return new Be("Inflate",{})}});var yi=x(bi=>{"use strict";var go=H();bi.STORE={magic:"\0\0",compressWorker:function(){return new go("STORE compression")},uncompressWorker:function(){return new go("STORE decompression")}};bi.DEFLATE=vo()});var ki=x(Ne=>{"use strict";Ne.LOCAL_FILE_HEADER="PK";Ne.CENTRAL_FILE_HEADER="PK";Ne.CENTRAL_DIRECTORY_END="PK";Ne.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07";Ne.ZIP64_CENTRAL_DIRECTORY_END="PK";Ne.DATA_DESCRIPTOR="PK\x07\b"});var bo=x((mh,wo)=>{"use strict";var et=R(),tt=H(),Ei=Me(),mo=Ut(),sr=ki(),O=function(e,r){var t="",i;for(i=0;i<r;i++)t+=String.fromCharCode(e&255),e=e>>>8;return t},Xl=function(e,r){var t=e;return e||(t=r?16893:33204),(t&65535)<<16},Gl=function(e){return(e||0)&63},xo=function(e,r,t,i,n,a){var o=e.file,s=e.compression,u=a!==Ei.utf8encode,f=et.transformTo("string",a(o.name)),l=et.transformTo("string",Ei.utf8encode(o.name)),g=o.comment,h=et.transformTo("string",a(g)),d=et.transformTo("string",Ei.utf8encode(g)),y=l.length!==o.name.length,b=d.length!==g.length,k,v,p="",m="",c="",_=o.dir,C=o.date,S={crc32:0,compressedSize:0,uncompressedSize:0};(!r||t)&&(S.crc32=e.crc32,S.compressedSize=e.compressedSize,S.uncompressedSize=e.uncompressedSize);var E=0;r&&(E|=8),!u&&(y||b)&&(E|=2048);var A=0,D=0;_&&(A|=16),n==="UNIX"?(D=798,A|=Xl(o.unixPermissions,_)):(D=20,A|=Gl(o.dosPermissions,_)),k=C.getUTCHours(),k=k<<6,k=k|C.getUTCMinutes(),k=k<<5,k=k|C.getUTCSeconds()/2,v=C.getUTCFullYear()-1980,v=v<<4,v=v|C.getUTCMonth()+1,v=v<<5,v=v|C.getUTCDate(),y&&(m=O(1,1)+O(mo(f),4)+l,p+="up"+O(m.length,2)+m),b&&(c=O(1,1)+O(mo(h),4)+d,p+="uc"+O(c.length,2)+c);var w="";w+=`
\0`,w+=O(E,2),w+=s.magic,w+=O(k,2),w+=O(v,2),w+=O(S.crc32,4),w+=O(S.compressedSize,4),w+=O(S.uncompressedSize,4),w+=O(f.length,2),w+=O(p.length,2);var M=sr.LOCAL_FILE_HEADER+w+f+p,Le=sr.CENTRAL_FILE_HEADER+O(D,2)+w+O(h.length,2)+"\0\0\0\0"+O(A,4)+O(i,4)+f+p+h;return{fileRecord:M,dirRecord:Le}},Vl=function(e,r,t,i,n){var a="",o=et.transformTo("string",n(i));return a=sr.CENTRAL_DIRECTORY_END+"\0\0\0\0"+O(e,2)+O(e,2)+O(r,4)+O(t,4)+O(o.length,2)+o,a},Jl=function(e){var r="";return r=sr.DATA_DESCRIPTOR+O(e.crc32,4)+O(e.compressedSize,4)+O(e.uncompressedSize,4),r};function $(e,r,t,i){tt.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=r,this.zipPlatform=t,this.encodeFileName=i,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}et.inherits($,tt);$.prototype.push=function(e){var r=e.meta.percent||0,t=this.entriesCount,i=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,tt.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:t?(r+100*(t-i-1))/t:100}}))};$.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var r=this.streamFiles&&!e.file.dir;if(r){var t=xo(e,r,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:t.fileRecord,meta:{percent:0}})}else this.accumulate=!0};$.prototype.closedSource=function(e){this.accumulate=!1;var r=this.streamFiles&&!e.file.dir,t=xo(e,r,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(t.dirRecord),r)this.push({data:Jl(e),meta:{percent:100}});else for(this.push({data:t.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null};$.prototype.flush=function(){for(var e=this.bytesWritten,r=0;r<this.dirRecords.length;r++)this.push({data:this.dirRecords[r],meta:{percent:100}});var t=this.bytesWritten-e,i=Vl(this.dirRecords.length,t,e,this.zipComment,this.encodeFileName);this.push({data:i,meta:{percent:100}})};$.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()};$.prototype.registerPrevious=function(e){this._sources.push(e);var r=this;return e.on("data",function(t){r.processChunk(t)}),e.on("end",function(){r.closedSource(r.previous.streamInfo),r._sources.length?r.prepareNextSource():r.end()}),e.on("error",function(t){r.error(t)}),this};$.prototype.resume=function(){if(!tt.prototype.resume.call(this))return!1;if(!this.previous&&this._sources.length)return this.prepareNextSource(),!0;if(!this.previous&&!this._sources.length&&!this.generatedError)return this.end(),!0};$.prototype.error=function(e){var r=this._sources;if(!tt.prototype.error.call(this,e))return!1;for(var t=0;t<r.length;t++)try{r[t].error(e)}catch{}return!0};$.prototype.lock=function(){tt.prototype.lock.call(this);for(var e=this._sources,r=0;r<e.length;r++)e[r].lock()};wo.exports=$});var ko=x(yo=>{"use strict";var Ql=yi(),$l=bo(),eu=function(e,r){var t=e||r,i=Ql[t];if(!i)throw new Error(t+" is not a valid compression method !");return i};yo.generateWorker=function(e,r,t){var i=new $l(r.streamFiles,t,r.platform,r.encodeFileName),n=0;try{e.forEach(function(a,o){n++;var s=eu(o.options.compression,r.compression),u=o.options.compressionOptions||r.compressionOptions||{},f=o.dir,l=o.date;o._compressWorker(s,u).withStreamInfo("file",{name:a,dir:f,date:l,comment:o.comment||"",unixPermissions:o.unixPermissions,dosPermissions:o.dosPermissions}).pipe(i)}),i.entriesCount=n}catch(a){i.error(a)}return i}});var So=x((wh,Eo)=>{"use strict";var tu=R(),fr=H();function At(e,r){fr.call(this,"Nodejs stream input adapter for "+e),this._upstreamEnded=!1,this._bindStream(r)}tu.inherits(At,fr);At.prototype._bindStream=function(e){var r=this;this._stream=e,e.pause(),e.on("data",function(t){r.push({data:t,meta:{percent:0}})}).on("error",function(t){r.isPaused?this.generatedError=t:r.error(t)}).on("end",function(){r.isPaused?r._upstreamEnded=!0:r.end()})};At.prototype.pause=function(){return fr.prototype.pause.call(this)?(this._stream.pause(),!0):!1};At.prototype.resume=function(){return fr.prototype.resume.call(this)?(this._upstreamEnded?this.end():this._stream.resume(),!0):!1};Eo.exports=At});var Bo=x((bh,Fo)=>{"use strict";var ru=Me(),Tt=R(),Io=H(),iu=Ir(),Oo=Or(),Co=qt(),nu=Cn(),au=ko(),Ao=nt(),ou=So(),Do=function(e,r,t){var i=Tt.getTypeOf(r),n,a=Tt.extend(t||{},Oo);a.date=a.date||new Date,a.compression!==null&&(a.compression=a.compression.toUpperCase()),typeof a.unixPermissions=="string"&&(a.unixPermissions=parseInt(a.unixPermissions,8)),a.unixPermissions&&a.unixPermissions&16384&&(a.dir=!0),a.dosPermissions&&a.dosPermissions&16&&(a.dir=!0),a.dir&&(e=zo(e)),a.createFolders&&(n=su(e))&&Ro.call(this,n,!0);var o=i==="string"&&a.binary===!1&&a.base64===!1;(!t||typeof t.binary>"u")&&(a.binary=!o);var s=r instanceof Co&&r.uncompressedSize===0;(s||a.dir||!r||r.length===0)&&(a.base64=!1,a.binary=!0,r="",a.compression="STORE",i="string");var u=null;r instanceof Co||r instanceof Io?u=r:Ao.isNode&&Ao.isStream(r)?u=new ou(e,r):u=Tt.prepareContent(e,r,a.binary,a.optimizedBinaryString,a.base64);var f=new nu(e,u,a);this.files[e]=f},su=function(e){e.slice(-1)==="/"&&(e=e.substring(0,e.length-1));var r=e.lastIndexOf("/");return r>0?e.substring(0,r):""},zo=function(e){return e.slice(-1)!=="/"&&(e+="/"),e},Ro=function(e,r){return r=typeof r<"u"?r:Oo.createFolders,e=zo(e),this.files[e]||Do.call(this,e,null,{dir:!0,createFolders:r}),this.files[e]};function To(e){return Object.prototype.toString.call(e)==="[object RegExp]"}var fu={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(e){var r,t,i;for(r in this.files)i=this.files[r],t=r.slice(this.root.length,r.length),t&&r.slice(0,this.root.length)===this.root&&e(t,i)},filter:function(e){var r=[];return this.forEach(function(t,i){e(t,i)&&r.push(i)}),r},file:function(e,r,t){if(arguments.length===1)if(To(e)){var i=e;return this.filter(function(a,o){return!o.dir&&i.test(a)})}else{var n=this.files[this.root+e];return n&&!n.dir?n:null}else e=this.root+e,Do.call(this,e,r,t);return this},folder:function(e){if(!e)return this;if(To(e))return this.filter(function(n,a){return a.dir&&e.test(n)});var r=this.root+e,t=Ro.call(this,r),i=this.clone();return i.root=t.name,i},remove:function(e){e=this.root+e;var r=this.files[e];if(r||(e.slice(-1)!=="/"&&(e+="/"),r=this.files[e]),r&&!r.dir)delete this.files[e];else for(var t=this.filter(function(n,a){return a.name.slice(0,e.length)===e}),i=0;i<t.length;i++)delete this.files[t[i].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(e){var r,t={};try{if(t=Tt.extend(e||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:ru.utf8encode}),t.type=t.type.toLowerCase(),t.compression=t.compression.toUpperCase(),t.type==="binarystring"&&(t.type="string"),!t.type)throw new Error("No output type specified.");Tt.checkSupport(t.type),(t.platform==="darwin"||t.platform==="freebsd"||t.platform==="linux"||t.platform==="sunos")&&(t.platform="UNIX"),t.platform==="win32"&&(t.platform="DOS");var i=t.comment||this.comment||"";r=au.generateWorker(this,t,i)}catch(n){r=new Io("error"),r.error(n)}return new iu(r,t.type||"string",t.mimeType)},generateAsync:function(e,r){return this.generateInternalStream(e).accumulate(r)},generateNodeStream:function(e,r){return e=e||{},e.type||(e.type="nodebuffer"),this.generateInternalStream(e).toNodejsStream(r)}};Fo.exports=fu});var Si=x((yh,Lo)=>{"use strict";var lu=R();function No(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}No.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+e+"). Corrupted zip ?")},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var r=0,t;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)r=(r<<8)+this.byteAt(t);return this.index+=e,r},readString:function(e){return lu.transformTo("string",this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC((e>>25&127)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1))}};Lo.exports=No});var Ci=x((kh,Zo)=>{"use strict";var Po=Si(),uu=R();function rt(e){Po.call(this,e);for(var r=0;r<this.data.length;r++)e[r]=e[r]&255}uu.inherits(rt,Po);rt.prototype.byteAt=function(e){return this.data[this.zero+e]};rt.prototype.lastIndexOfSignature=function(e){for(var r=e.charCodeAt(0),t=e.charCodeAt(1),i=e.charCodeAt(2),n=e.charCodeAt(3),a=this.length-4;a>=0;--a)if(this.data[a]===r&&this.data[a+1]===t&&this.data[a+2]===i&&this.data[a+3]===n)return a-this.zero;return-1};rt.prototype.readAndCheckSignature=function(e){var r=e.charCodeAt(0),t=e.charCodeAt(1),i=e.charCodeAt(2),n=e.charCodeAt(3),a=this.readData(4);return r===a[0]&&t===a[1]&&i===a[2]&&n===a[3]};rt.prototype.readData=function(e){if(this.checkOffset(e),e===0)return[];var r=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,r};Zo.exports=rt});var Mo=x((Eh,qo)=>{"use strict";var Uo=Si(),hu=R();function it(e){Uo.call(this,e)}hu.inherits(it,Uo);it.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)};it.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero};it.prototype.readAndCheckSignature=function(e){var r=this.readData(4);return e===r};it.prototype.readData=function(e){this.checkOffset(e);var r=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,r};qo.exports=it});var Ti=x((Sh,Ho)=>{"use strict";var Wo=Ci(),du=R();function Ai(e){Wo.call(this,e)}du.inherits(Ai,Wo);Ai.prototype.readData=function(e){if(this.checkOffset(e),e===0)return new Uint8Array(0);var r=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,r};Ho.exports=Ai});var Ko=x((Ch,Yo)=>{"use strict";var jo=Ti(),cu=R();function Ii(e){jo.call(this,e)}cu.inherits(Ii,jo);Ii.prototype.readData=function(e){this.checkOffset(e);var r=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,r};Yo.exports=Ii});var Oi=x((Ah,Go)=>{"use strict";var lr=R(),Xo=se(),_u=Ci(),pu=Mo(),vu=Ko(),gu=Ti();Go.exports=function(e){var r=lr.getTypeOf(e);return lr.checkSupport(r),r==="string"&&!Xo.uint8array?new pu(e):r==="nodebuffer"?new vu(e):Xo.uint8array?new gu(lr.transformTo("uint8array",e)):new _u(lr.transformTo("array",e))}});var $o=x((Th,Qo)=>{"use strict";var Di=Oi(),Ee=R(),mu=qt(),Vo=Ut(),ur=Me(),hr=yi(),xu=se(),wu=0,bu=3,yu=function(e){for(var r in hr)if(Object.prototype.hasOwnProperty.call(hr,r)&&hr[r].magic===e)return hr[r];return null};function Jo(e,r){this.options=e,this.loadOptions=r}Jo.prototype={isEncrypted:function(){return(this.bitFlag&1)===1},useUTF8:function(){return(this.bitFlag&2048)===2048},readLocalPart:function(e){var r,t;if(e.skip(22),this.fileNameLength=e.readInt(2),t=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(t),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if(r=yu(this.compressionMethod),r===null)throw new Error("Corrupted zip : compression "+Ee.pretty(this.compressionMethod)+" unknown (inner file : "+Ee.transformTo("string",this.fileName)+")");this.decompressed=new mu(this.compressedSize,this.uncompressedSize,this.crc32,r,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var r=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");e.skip(r),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(this.externalFileAttributes&16),e===wu&&(this.dosPermissions=this.externalFileAttributes&63),e===bu&&(this.unixPermissions=this.externalFileAttributes>>16&65535),!this.dir&&this.fileNameStr.slice(-1)==="/"&&(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=Di(this.extraFields[1].value);this.uncompressedSize===Ee.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===Ee.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===Ee.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===Ee.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var r=e.index+this.extraFieldsLength,t,i,n;for(this.extraFields||(this.extraFields={});e.index+4<r;)t=e.readInt(2),i=e.readInt(2),n=e.readData(i),this.extraFields[t]={id:t,length:i,value:n};e.setIndex(r)},handleUTF8:function(){var e=xu.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=ur.utf8decode(this.fileName),this.fileCommentStr=ur.utf8decode(this.fileComment);else{var r=this.findExtraFieldUnicodePath();if(r!==null)this.fileNameStr=r;else{var t=Ee.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(t)}var i=this.findExtraFieldUnicodeComment();if(i!==null)this.fileCommentStr=i;else{var n=Ee.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(n)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var r=Di(e.value);return r.readInt(1)!==1||Vo(this.fileName)!==r.readInt(4)?null:ur.utf8decode(r.readData(e.length-5))}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var r=Di(e.value);return r.readInt(1)!==1||Vo(this.fileComment)!==r.readInt(4)?null:ur.utf8decode(r.readData(e.length-5))}return null}};Qo.exports=Jo});var rs=x((Ih,ts)=>{"use strict";var ku=Oi(),ce=R(),ee=ki(),Eu=$o(),Su=se();function es(e){this.files=[],this.loadOptions=e}es.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var r=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+ce.pretty(r)+", expected "+ce.pretty(e)+")")}},isSignature:function(e,r){var t=this.reader.index;this.reader.setIndex(e);var i=this.reader.readString(4),n=i===r;return this.reader.setIndex(t),n},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),r=Su.uint8array?"uint8array":"array",t=ce.transformTo(r,e);this.zipComment=this.loadOptions.decodeFileName(t)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e=this.zip64EndOfCentralSize-44,r=0,t,i,n;r<e;)t=this.reader.readInt(2),i=this.reader.readInt(4),n=this.reader.readData(i),this.zip64ExtensibleData[t]={id:t,length:i,value:n}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),this.disksCount>1)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var e,r;for(e=0;e<this.files.length;e++)r=this.files[e],this.reader.setIndex(r.localHeaderOffset),this.checkSignature(ee.LOCAL_FILE_HEADER),r.readLocalPart(this.reader),r.handleUTF8(),r.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(ee.CENTRAL_FILE_HEADER);)e=new Eu({zip64:this.zip64},this.loadOptions),e.readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(ee.CENTRAL_DIRECTORY_END);if(e<0){var r=!this.isSignature(0,ee.LOCAL_FILE_HEADER);throw r?new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"):new Error("Corrupted zip: can't find end of central directory")}this.reader.setIndex(e);var t=e;if(this.checkSignature(ee.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===ce.MAX_VALUE_16BITS||this.diskWithCentralDirStart===ce.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===ce.MAX_VALUE_16BITS||this.centralDirRecords===ce.MAX_VALUE_16BITS||this.centralDirSize===ce.MAX_VALUE_32BITS||this.centralDirOffset===ce.MAX_VALUE_32BITS){if(this.zip64=!0,e=this.reader.lastIndexOfSignature(ee.ZIP64_CENTRAL_DIRECTORY_LOCATOR),e<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(e),this.checkSignature(ee.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,ee.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(ee.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(ee.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var i=this.centralDirOffset+this.centralDirSize;this.zip64&&(i+=20,i+=12+this.zip64EndOfCentralSize);var n=t-i;if(n>0)this.isSignature(t,ee.CENTRAL_FILE_HEADER)||(this.reader.zero=n);else if(n<0)throw new Error("Corrupted zip: missing "+Math.abs(n)+" bytes.")},prepareReader:function(e){this.reader=ku(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}};ts.exports=es});var as=x((Oh,ns)=>{"use strict";var zi=R(),dr=Ze(),Cu=Me(),Au=rs(),Tu=Rr(),is=nt();function Iu(e){return new dr.Promise(function(r,t){var i=e.decompressed.getContentWorker().pipe(new Tu);i.on("error",function(n){t(n)}).on("end",function(){i.streamInfo.crc32!==e.decompressed.crc32?t(new Error("Corrupted zip : CRC32 mismatch")):r()}).resume()})}ns.exports=function(e,r){var t=this;return r=zi.extend(r||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:Cu.utf8decode}),is.isNode&&is.isStream(e)?dr.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):zi.prepareContent("the loaded zip file",e,!0,r.optimizedBinaryString,r.base64).then(function(i){var n=new Au(r);return n.load(i),n}).then(function(n){var a=[dr.Promise.resolve(n)],o=n.files;if(r.checkCRC32)for(var s=0;s<o.length;s++)a.push(Iu(o[s]));return dr.Promise.all(a)}).then(function(n){for(var a=n.shift(),o=a.files,s=0;s<o.length;s++){var u=o[s],f=u.fileNameStr,l=zi.resolve(u.fileNameStr);t.file(l,u.decompressed,{binary:!0,optimizedBinaryString:!0,date:u.date,dir:u.dir,comment:u.fileCommentStr.length?u.fileCommentStr:null,unixPermissions:u.unixPermissions,dosPermissions:u.dosPermissions,createFolders:r.createFolders}),u.dir||(t.file(l).unsafeOriginalName=f)}return a.zipComment.length&&(t.comment=a.zipComment),t})}});var ss=x((Dh,os)=>{"use strict";function G(){if(!(this instanceof G))return new G;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var e=new G;for(var r in this)typeof this[r]!="function"&&(e[r]=this[r]);return e}}G.prototype=Bo();G.prototype.loadAsync=as();G.support=se();G.defaults=Or();G.version="3.10.1";G.loadAsync=function(e,r){return new G().loadAsync(e,r)};G.external=Ze();os.exports=G});var fs=ps(ss(),1);window.VTZip=fs.default;})();

/*!
JSZip is dual licensed. At your choice you may use it under the MIT license *or* the GPLv3
license.

The MIT License
===============

Copyright (c) 2009-2016 Stuart Knightley, David Duponchel, Franz Buchinger, António Afonso

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


GPL version 3
=============

                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <http://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

*/