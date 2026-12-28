(()=>{var N_=Object.create;var Fm=Object.defineProperty;var I_=Object.getOwnPropertyDescriptor;var D_=Object.getOwnPropertyNames;var U_=Object.getPrototypeOf,O_=Object.prototype.hasOwnProperty;var Ii=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var k_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of D_(e))!O_.call(t,r)&&r!==n&&Fm(t,r,{get:()=>e[r],enumerable:!(i=I_(e,r))||i.enumerable});return t};var qr=(t,e,n)=>(n=t!=null?N_(U_(t)):{},k_(e||!t||!t.__esModule?Fm(n,"default",{value:t,enumerable:!0}):n,t));var Km=Ii(We=>{"use strict";var Ka=Symbol.for("react.element"),z_=Symbol.for("react.portal"),F_=Symbol.for("react.fragment"),B_=Symbol.for("react.strict_mode"),H_=Symbol.for("react.profiler"),G_=Symbol.for("react.provider"),V_=Symbol.for("react.context"),W_=Symbol.for("react.forward_ref"),j_=Symbol.for("react.suspense"),X_=Symbol.for("react.memo"),q_=Symbol.for("react.lazy"),Bm=Symbol.iterator;function Y_(t){return t===null||typeof t!="object"?null:(t=Bm&&t[Bm]||t["@@iterator"],typeof t=="function"?t:null)}var Vm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wm=Object.assign,jm={};function Ls(t,e,n){this.props=t,this.context=e,this.refs=jm,this.updater=n||Vm}Ls.prototype.isReactComponent={};Ls.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ls.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Xm(){}Xm.prototype=Ls.prototype;function Mh(t,e,n){this.props=t,this.context=e,this.refs=jm,this.updater=n||Vm}var Sh=Mh.prototype=new Xm;Sh.constructor=Mh;Wm(Sh,Ls.prototype);Sh.isPureReactComponent=!0;var Hm=Array.isArray,qm=Object.prototype.hasOwnProperty,bh={current:null},Ym={key:!0,ref:!0,__self:!0,__source:!0};function Zm(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)qm.call(e,i)&&!Ym.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Ka,type:t,key:s,ref:a,props:r,_owner:bh.current}}function Z_(t,e){return{$$typeof:Ka,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function wh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ka}function J_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Gm=/\/+/g;function _h(t,e){return typeof t=="object"&&t!==null&&t.key!=null?J_(""+t.key):e.toString(36)}function Cl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Ka:case z_:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+_h(a,0):i,Hm(r)?(n="",t!=null&&(n=t.replace(Gm,"$&/")+"/"),Cl(r,e,n,"",function(c){return c})):r!=null&&(wh(r)&&(r=Z_(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Gm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Hm(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+_h(s,o);a+=Cl(s,e,n,l,r)}else if(l=Y_(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+_h(s,o++),a+=Cl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Rl(t,e,n){if(t==null)return t;var i=[],r=0;return Cl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function K_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var ln={current:null},Pl={transition:null},$_={ReactCurrentDispatcher:ln,ReactCurrentBatchConfig:Pl,ReactCurrentOwner:bh};function Jm(){throw Error("act(...) is not supported in production builds of React.")}We.Children={map:Rl,forEach:function(t,e,n){Rl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Rl(t,function(){e++}),e},toArray:function(t){return Rl(t,function(e){return e})||[]},only:function(t){if(!wh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};We.Component=Ls;We.Fragment=F_;We.Profiler=H_;We.PureComponent=Mh;We.StrictMode=B_;We.Suspense=j_;We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$_;We.act=Jm;We.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Wm({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=bh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)qm.call(e,l)&&!Ym.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Ka,type:t.type,key:r,ref:s,props:i,_owner:a}};We.createContext=function(t){return t={$$typeof:V_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:G_,_context:t},t.Consumer=t};We.createElement=Zm;We.createFactory=function(t){var e=Zm.bind(null,t);return e.type=t,e};We.createRef=function(){return{current:null}};We.forwardRef=function(t){return{$$typeof:W_,render:t}};We.isValidElement=wh;We.lazy=function(t){return{$$typeof:q_,_payload:{_status:-1,_result:t},_init:K_}};We.memo=function(t,e){return{$$typeof:X_,type:t,compare:e===void 0?null:e}};We.startTransition=function(t){var e=Pl.transition;Pl.transition={};try{t()}finally{Pl.transition=e}};We.unstable_act=Jm;We.useCallback=function(t,e){return ln.current.useCallback(t,e)};We.useContext=function(t){return ln.current.useContext(t)};We.useDebugValue=function(){};We.useDeferredValue=function(t){return ln.current.useDeferredValue(t)};We.useEffect=function(t,e){return ln.current.useEffect(t,e)};We.useId=function(){return ln.current.useId()};We.useImperativeHandle=function(t,e,n){return ln.current.useImperativeHandle(t,e,n)};We.useInsertionEffect=function(t,e){return ln.current.useInsertionEffect(t,e)};We.useLayoutEffect=function(t,e){return ln.current.useLayoutEffect(t,e)};We.useMemo=function(t,e){return ln.current.useMemo(t,e)};We.useReducer=function(t,e,n){return ln.current.useReducer(t,e,n)};We.useRef=function(t){return ln.current.useRef(t)};We.useState=function(t){return ln.current.useState(t)};We.useSyncExternalStore=function(t,e,n){return ln.current.useSyncExternalStore(t,e,n)};We.useTransition=function(){return ln.current.useTransition()};We.version="18.3.1"});var $a=Ii((Gw,$m)=>{"use strict";$m.exports=Km()});var lg=Ii(rt=>{"use strict";function Rh(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<Ll(r,e))t[i]=e,t[n]=r,n=i;else break e}}function ii(t){return t.length===0?null:t[0]}function Il(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var a=2*(i+1)-1,o=t[a],l=a+1,c=t[l];if(0>Ll(o,n))l<r&&0>Ll(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[a]=n,i=a);else if(l<r&&0>Ll(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function Ll(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(Qm=performance,rt.unstable_now=function(){return Qm.now()}):(Eh=Date,eg=Eh.now(),rt.unstable_now=function(){return Eh.now()-eg});var Qm,Eh,eg,Mi=[],ar=[],Q_=1,Hn=null,Jt=3,Dl=!1,Yr=!1,eo=!1,ig=typeof setTimeout=="function"?setTimeout:null,rg=typeof clearTimeout=="function"?clearTimeout:null,tg=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ch(t){for(var e=ii(ar);e!==null;){if(e.callback===null)Il(ar);else if(e.startTime<=t)Il(ar),e.sortIndex=e.expirationTime,Rh(Mi,e);else break;e=ii(ar)}}function Ph(t){if(eo=!1,Ch(t),!Yr)if(ii(Mi)!==null)Yr=!0,Nh(Lh);else{var e=ii(ar);e!==null&&Ih(Ph,e.startTime-t)}}function Lh(t,e){Yr=!1,eo&&(eo=!1,rg(to),to=-1),Dl=!0;var n=Jt;try{for(Ch(e),Hn=ii(Mi);Hn!==null&&(!(Hn.expirationTime>e)||t&&!og());){var i=Hn.callback;if(typeof i=="function"){Hn.callback=null,Jt=Hn.priorityLevel;var r=i(Hn.expirationTime<=e);e=rt.unstable_now(),typeof r=="function"?Hn.callback=r:Hn===ii(Mi)&&Il(Mi),Ch(e)}else Il(Mi);Hn=ii(Mi)}if(Hn!==null)var s=!0;else{var a=ii(ar);a!==null&&Ih(Ph,a.startTime-e),s=!1}return s}finally{Hn=null,Jt=n,Dl=!1}}var Ul=!1,Nl=null,to=-1,sg=5,ag=-1;function og(){return!(rt.unstable_now()-ag<sg)}function Th(){if(Nl!==null){var t=rt.unstable_now();ag=t;var e=!0;try{e=Nl(!0,t)}finally{e?Qa():(Ul=!1,Nl=null)}}else Ul=!1}var Qa;typeof tg=="function"?Qa=function(){tg(Th)}:typeof MessageChannel<"u"?(Ah=new MessageChannel,ng=Ah.port2,Ah.port1.onmessage=Th,Qa=function(){ng.postMessage(null)}):Qa=function(){ig(Th,0)};var Ah,ng;function Nh(t){Nl=t,Ul||(Ul=!0,Qa())}function Ih(t,e){to=ig(function(){t(rt.unstable_now())},e)}rt.unstable_IdlePriority=5;rt.unstable_ImmediatePriority=1;rt.unstable_LowPriority=4;rt.unstable_NormalPriority=3;rt.unstable_Profiling=null;rt.unstable_UserBlockingPriority=2;rt.unstable_cancelCallback=function(t){t.callback=null};rt.unstable_continueExecution=function(){Yr||Dl||(Yr=!0,Nh(Lh))};rt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):sg=0<t?Math.floor(1e3/t):5};rt.unstable_getCurrentPriorityLevel=function(){return Jt};rt.unstable_getFirstCallbackNode=function(){return ii(Mi)};rt.unstable_next=function(t){switch(Jt){case 1:case 2:case 3:var e=3;break;default:e=Jt}var n=Jt;Jt=e;try{return t()}finally{Jt=n}};rt.unstable_pauseExecution=function(){};rt.unstable_requestPaint=function(){};rt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Jt;Jt=t;try{return e()}finally{Jt=n}};rt.unstable_scheduleCallback=function(t,e,n){var i=rt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:Q_++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,Rh(ar,t),ii(Mi)===null&&t===ii(ar)&&(eo?(rg(to),to=-1):eo=!0,Ih(Ph,n-i))):(t.sortIndex=r,Rh(Mi,t),Yr||Dl||(Yr=!0,Nh(Lh))),t};rt.unstable_shouldYield=og;rt.unstable_wrapCallback=function(t){var e=Jt;return function(){var n=Jt;Jt=e;try{return t.apply(this,arguments)}finally{Jt=n}}}});var ug=Ii((Ww,cg)=>{"use strict";cg.exports=lg()});var fy=Ii(In=>{"use strict";var e1=$a(),Ln=ug();function ce(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var v0=new Set,wo={};function os(t,e){$s(t,e),$s(t+"Capture",e)}function $s(t,e){for(wo[t]=e,t=0;t<e.length;t++)v0.add(e[t])}var Fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nd=Object.prototype.hasOwnProperty,t1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,hg={},dg={};function n1(t){return nd.call(dg,t)?!0:nd.call(hg,t)?!1:t1.test(t)?dg[t]=!0:(hg[t]=!0,!1)}function i1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function r1(t,e,n,i){if(e===null||typeof e>"u"||i1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function hn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Vt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Vt[t]=new hn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Vt[e]=new hn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Vt[t]=new hn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Vt[t]=new hn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Vt[t]=new hn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Vt[t]=new hn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Vt[t]=new hn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Vt[t]=new hn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Vt[t]=new hn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Yd=/[\-:]([a-z])/g;function Zd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Yd,Zd);Vt[e]=new hn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Yd,Zd);Vt[e]=new hn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Yd,Zd);Vt[e]=new hn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Vt[t]=new hn(t,1,!1,t.toLowerCase(),null,!1,!1)});Vt.xlinkHref=new hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Vt[t]=new hn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Jd(t,e,n,i){var r=Vt.hasOwnProperty(e)?Vt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(r1(e,n,r,i)&&(n=null),i||r===null?n1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Vi=e1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ol=Symbol.for("react.element"),Ds=Symbol.for("react.portal"),Us=Symbol.for("react.fragment"),Kd=Symbol.for("react.strict_mode"),id=Symbol.for("react.profiler"),y0=Symbol.for("react.provider"),x0=Symbol.for("react.context"),$d=Symbol.for("react.forward_ref"),rd=Symbol.for("react.suspense"),sd=Symbol.for("react.suspense_list"),Qd=Symbol.for("react.memo"),lr=Symbol.for("react.lazy"),_0=Symbol.for("react.offscreen"),pg=Symbol.iterator;function no(t){return t===null||typeof t!="object"?null:(t=pg&&t[pg]||t["@@iterator"],typeof t=="function"?t:null)}var mt=Object.assign,Dh;function uo(t){if(Dh===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Dh=e&&e[1]||""}return`
`+Dh+t}var Uh=!1;function Oh(t,e){if(!t||Uh)return"";Uh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Uh=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?uo(t):""}function s1(t){switch(t.tag){case 5:return uo(t.type);case 16:return uo("Lazy");case 13:return uo("Suspense");case 19:return uo("SuspenseList");case 0:case 2:case 15:return t=Oh(t.type,!1),t;case 11:return t=Oh(t.type.render,!1),t;case 1:return t=Oh(t.type,!0),t;default:return""}}function ad(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Us:return"Fragment";case Ds:return"Portal";case id:return"Profiler";case Kd:return"StrictMode";case rd:return"Suspense";case sd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case x0:return(t.displayName||"Context")+".Consumer";case y0:return(t._context.displayName||"Context")+".Provider";case $d:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Qd:return e=t.displayName||null,e!==null?e:ad(t.type)||"Memo";case lr:e=t._payload,t=t._init;try{return ad(t(e))}catch{}}return null}function a1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ad(e);case 8:return e===Kd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Sr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function M0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function o1(t){var e=M0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function kl(t){t._valueTracker||(t._valueTracker=o1(t))}function S0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=M0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function hc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function od(t,e){var n=e.checked;return mt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function fg(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Sr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function b0(t,e){e=e.checked,e!=null&&Jd(t,"checked",e,!1)}function ld(t,e){b0(t,e);var n=Sr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?cd(t,e.type,n):e.hasOwnProperty("defaultValue")&&cd(t,e.type,Sr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function mg(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function cd(t,e,n){(e!=="number"||hc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ho=Array.isArray;function Xs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Sr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ud(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ce(91));return mt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function gg(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ce(92));if(ho(n)){if(1<n.length)throw Error(ce(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Sr(n)}}function w0(t,e){var n=Sr(e.value),i=Sr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function vg(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function E0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function hd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?E0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var zl,T0=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(zl=zl||document.createElement("div"),zl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=zl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Eo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var mo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},l1=["Webkit","ms","Moz","O"];Object.keys(mo).forEach(function(t){l1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),mo[e]=mo[t]})});function A0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||mo.hasOwnProperty(t)&&mo[t]?(""+e).trim():e+"px"}function R0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=A0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var c1=mt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dd(t,e){if(e){if(c1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ce(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ce(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ce(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ce(62))}}function pd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fd=null;function ep(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var md=null,qs=null,Ys=null;function yg(t){if(t=Vo(t)){if(typeof md!="function")throw Error(ce(280));var e=t.stateNode;e&&(e=Fc(e),md(t.stateNode,t.type,e))}}function C0(t){qs?Ys?Ys.push(t):Ys=[t]:qs=t}function P0(){if(qs){var t=qs,e=Ys;if(Ys=qs=null,yg(t),e)for(t=0;t<e.length;t++)yg(e[t])}}function L0(t,e){return t(e)}function N0(){}var kh=!1;function I0(t,e,n){if(kh)return t(e,n);kh=!0;try{return L0(t,e,n)}finally{kh=!1,(qs!==null||Ys!==null)&&(N0(),P0())}}function To(t,e){var n=t.stateNode;if(n===null)return null;var i=Fc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ce(231,e,typeof n));return n}var gd=!1;if(Fi)try{Ns={},Object.defineProperty(Ns,"passive",{get:function(){gd=!0}}),window.addEventListener("test",Ns,Ns),window.removeEventListener("test",Ns,Ns)}catch{gd=!1}var Ns;function u1(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var go=!1,dc=null,pc=!1,vd=null,h1={onError:function(t){go=!0,dc=t}};function d1(t,e,n,i,r,s,a,o,l){go=!1,dc=null,u1.apply(h1,arguments)}function p1(t,e,n,i,r,s,a,o,l){if(d1.apply(this,arguments),go){if(go){var c=dc;go=!1,dc=null}else throw Error(ce(198));pc||(pc=!0,vd=c)}}function ls(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function D0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function xg(t){if(ls(t)!==t)throw Error(ce(188))}function f1(t){var e=t.alternate;if(!e){if(e=ls(t),e===null)throw Error(ce(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return xg(r),t;if(s===i)return xg(r),e;s=s.sibling}throw Error(ce(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(ce(189))}}if(n.alternate!==i)throw Error(ce(190))}if(n.tag!==3)throw Error(ce(188));return n.stateNode.current===n?t:e}function U0(t){return t=f1(t),t!==null?O0(t):null}function O0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=O0(t);if(e!==null)return e;t=t.sibling}return null}var k0=Ln.unstable_scheduleCallback,_g=Ln.unstable_cancelCallback,m1=Ln.unstable_shouldYield,g1=Ln.unstable_requestPaint,St=Ln.unstable_now,v1=Ln.unstable_getCurrentPriorityLevel,tp=Ln.unstable_ImmediatePriority,z0=Ln.unstable_UserBlockingPriority,fc=Ln.unstable_NormalPriority,y1=Ln.unstable_LowPriority,F0=Ln.unstable_IdlePriority,Uc=null,Ei=null;function x1(t){if(Ei&&typeof Ei.onCommitFiberRoot=="function")try{Ei.onCommitFiberRoot(Uc,t,void 0,(t.current.flags&128)===128)}catch{}}var li=Math.clz32?Math.clz32:S1,_1=Math.log,M1=Math.LN2;function S1(t){return t>>>=0,t===0?32:31-(_1(t)/M1|0)|0}var Fl=64,Bl=4194304;function po(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function mc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=po(o):(s&=a,s!==0&&(i=po(s)))}else a=n&~r,a!==0?i=po(a):s!==0&&(i=po(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-li(e),r=1<<n,i|=t[n],e&=~r;return i}function b1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function w1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-li(s),o=1<<a,l=r[a];l===-1?((o&n)===0||(o&i)!==0)&&(r[a]=b1(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function yd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function B0(){var t=Fl;return Fl<<=1,(Fl&4194240)===0&&(Fl=64),t}function zh(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ho(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-li(e),t[e]=n}function E1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-li(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function np(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-li(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Ke=0;function H0(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var G0,ip,V0,W0,j0,xd=!1,Hl=[],fr=null,mr=null,gr=null,Ao=new Map,Ro=new Map,ur=[],T1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Mg(t,e){switch(t){case"focusin":case"focusout":fr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":Ao.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ro.delete(e.pointerId)}}function io(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Vo(e),e!==null&&ip(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function A1(t,e,n,i,r){switch(e){case"focusin":return fr=io(fr,t,e,n,i,r),!0;case"dragenter":return mr=io(mr,t,e,n,i,r),!0;case"mouseover":return gr=io(gr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ao.set(s,io(Ao.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ro.set(s,io(Ro.get(s)||null,t,e,n,i,r)),!0}return!1}function X0(t){var e=Kr(t.target);if(e!==null){var n=ls(e);if(n!==null){if(e=n.tag,e===13){if(e=D0(n),e!==null){t.blockedOn=e,j0(t.priority,function(){V0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=_d(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);fd=i,n.target.dispatchEvent(i),fd=null}else return e=Vo(n),e!==null&&ip(e),t.blockedOn=n,!1;e.shift()}return!0}function Sg(t,e,n){tc(t)&&n.delete(e)}function R1(){xd=!1,fr!==null&&tc(fr)&&(fr=null),mr!==null&&tc(mr)&&(mr=null),gr!==null&&tc(gr)&&(gr=null),Ao.forEach(Sg),Ro.forEach(Sg)}function ro(t,e){t.blockedOn===e&&(t.blockedOn=null,xd||(xd=!0,Ln.unstable_scheduleCallback(Ln.unstable_NormalPriority,R1)))}function Co(t){function e(r){return ro(r,t)}if(0<Hl.length){ro(Hl[0],t);for(var n=1;n<Hl.length;n++){var i=Hl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(fr!==null&&ro(fr,t),mr!==null&&ro(mr,t),gr!==null&&ro(gr,t),Ao.forEach(e),Ro.forEach(e),n=0;n<ur.length;n++)i=ur[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ur.length&&(n=ur[0],n.blockedOn===null);)X0(n),n.blockedOn===null&&ur.shift()}var Zs=Vi.ReactCurrentBatchConfig,gc=!0;function C1(t,e,n,i){var r=Ke,s=Zs.transition;Zs.transition=null;try{Ke=1,rp(t,e,n,i)}finally{Ke=r,Zs.transition=s}}function P1(t,e,n,i){var r=Ke,s=Zs.transition;Zs.transition=null;try{Ke=4,rp(t,e,n,i)}finally{Ke=r,Zs.transition=s}}function rp(t,e,n,i){if(gc){var r=_d(t,e,n,i);if(r===null)jh(t,e,i,vc,n),Mg(t,i);else if(A1(r,t,e,n,i))i.stopPropagation();else if(Mg(t,i),e&4&&-1<T1.indexOf(t)){for(;r!==null;){var s=Vo(r);if(s!==null&&G0(s),s=_d(t,e,n,i),s===null&&jh(t,e,i,vc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else jh(t,e,i,null,n)}}var vc=null;function _d(t,e,n,i){if(vc=null,t=ep(i),t=Kr(t),t!==null)if(e=ls(t),e===null)t=null;else if(n=e.tag,n===13){if(t=D0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return vc=t,null}function q0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(v1()){case tp:return 1;case z0:return 4;case fc:case y1:return 16;case F0:return 536870912;default:return 16}default:return 16}}var dr=null,sp=null,nc=null;function Y0(){if(nc)return nc;var t,e=sp,n=e.length,i,r="value"in dr?dr.value:dr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return nc=r.slice(t,1<i?1-i:void 0)}function ic(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function bg(){return!1}function Nn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Gl:bg,this.isPropagationStopped=bg,this}return mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),e}var sa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ap=Nn(sa),Go=mt({},sa,{view:0,detail:0}),L1=Nn(Go),Fh,Bh,so,Oc=mt({},Go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:op,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==so&&(so&&t.type==="mousemove"?(Fh=t.screenX-so.screenX,Bh=t.screenY-so.screenY):Bh=Fh=0,so=t),Fh)},movementY:function(t){return"movementY"in t?t.movementY:Bh}}),wg=Nn(Oc),N1=mt({},Oc,{dataTransfer:0}),I1=Nn(N1),D1=mt({},Go,{relatedTarget:0}),Hh=Nn(D1),U1=mt({},sa,{animationName:0,elapsedTime:0,pseudoElement:0}),O1=Nn(U1),k1=mt({},sa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),z1=Nn(k1),F1=mt({},sa,{data:0}),Eg=Nn(F1),B1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},H1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},G1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function V1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=G1[t])?!!e[t]:!1}function op(){return V1}var W1=mt({},Go,{key:function(t){if(t.key){var e=B1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ic(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?H1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:op,charCode:function(t){return t.type==="keypress"?ic(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ic(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),j1=Nn(W1),X1=mt({},Oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tg=Nn(X1),q1=mt({},Go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:op}),Y1=Nn(q1),Z1=mt({},sa,{propertyName:0,elapsedTime:0,pseudoElement:0}),J1=Nn(Z1),K1=mt({},Oc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$1=Nn(K1),Q1=[9,13,27,32],lp=Fi&&"CompositionEvent"in window,vo=null;Fi&&"documentMode"in document&&(vo=document.documentMode);var eM=Fi&&"TextEvent"in window&&!vo,Z0=Fi&&(!lp||vo&&8<vo&&11>=vo),Ag=" ",Rg=!1;function J0(t,e){switch(t){case"keyup":return Q1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function K0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Os=!1;function tM(t,e){switch(t){case"compositionend":return K0(e);case"keypress":return e.which!==32?null:(Rg=!0,Ag);case"textInput":return t=e.data,t===Ag&&Rg?null:t;default:return null}}function nM(t,e){if(Os)return t==="compositionend"||!lp&&J0(t,e)?(t=Y0(),nc=sp=dr=null,Os=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Z0&&e.locale!=="ko"?null:e.data;default:return null}}var iM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!iM[t.type]:e==="textarea"}function $0(t,e,n,i){C0(i),e=yc(e,"onChange"),0<e.length&&(n=new ap("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var yo=null,Po=null;function rM(t){cv(t,0)}function kc(t){var e=Fs(t);if(S0(e))return t}function sM(t,e){if(t==="change")return e}var Q0=!1;Fi&&(Fi?(Wl="oninput"in document,Wl||(Gh=document.createElement("div"),Gh.setAttribute("oninput","return;"),Wl=typeof Gh.oninput=="function"),Vl=Wl):Vl=!1,Q0=Vl&&(!document.documentMode||9<document.documentMode));var Vl,Wl,Gh;function Pg(){yo&&(yo.detachEvent("onpropertychange",ev),Po=yo=null)}function ev(t){if(t.propertyName==="value"&&kc(Po)){var e=[];$0(e,Po,t,ep(t)),I0(rM,e)}}function aM(t,e,n){t==="focusin"?(Pg(),yo=e,Po=n,yo.attachEvent("onpropertychange",ev)):t==="focusout"&&Pg()}function oM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kc(Po)}function lM(t,e){if(t==="click")return kc(e)}function cM(t,e){if(t==="input"||t==="change")return kc(e)}function uM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ui=typeof Object.is=="function"?Object.is:uM;function Lo(t,e){if(ui(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!nd.call(e,r)||!ui(t[r],e[r]))return!1}return!0}function Lg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ng(t,e){var n=Lg(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Lg(n)}}function tv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?tv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function nv(){for(var t=window,e=hc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=hc(t.document)}return e}function cp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function hM(t){var e=nv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&tv(n.ownerDocument.documentElement,n)){if(i!==null&&cp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Ng(n,s);var a=Ng(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var dM=Fi&&"documentMode"in document&&11>=document.documentMode,ks=null,Md=null,xo=null,Sd=!1;function Ig(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Sd||ks==null||ks!==hc(i)||(i=ks,"selectionStart"in i&&cp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),xo&&Lo(xo,i)||(xo=i,i=yc(Md,"onSelect"),0<i.length&&(e=new ap("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ks)))}function jl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var zs={animationend:jl("Animation","AnimationEnd"),animationiteration:jl("Animation","AnimationIteration"),animationstart:jl("Animation","AnimationStart"),transitionend:jl("Transition","TransitionEnd")},Vh={},iv={};Fi&&(iv=document.createElement("div").style,"AnimationEvent"in window||(delete zs.animationend.animation,delete zs.animationiteration.animation,delete zs.animationstart.animation),"TransitionEvent"in window||delete zs.transitionend.transition);function zc(t){if(Vh[t])return Vh[t];if(!zs[t])return t;var e=zs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in iv)return Vh[t]=e[n];return t}var rv=zc("animationend"),sv=zc("animationiteration"),av=zc("animationstart"),ov=zc("transitionend"),lv=new Map,Dg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wr(t,e){lv.set(t,e),os(e,[t])}for(Xl=0;Xl<Dg.length;Xl++)ql=Dg[Xl],Ug=ql.toLowerCase(),Og=ql[0].toUpperCase()+ql.slice(1),wr(Ug,"on"+Og);var ql,Ug,Og,Xl;wr(rv,"onAnimationEnd");wr(sv,"onAnimationIteration");wr(av,"onAnimationStart");wr("dblclick","onDoubleClick");wr("focusin","onFocus");wr("focusout","onBlur");wr(ov,"onTransitionEnd");$s("onMouseEnter",["mouseout","mouseover"]);$s("onMouseLeave",["mouseout","mouseover"]);$s("onPointerEnter",["pointerout","pointerover"]);$s("onPointerLeave",["pointerout","pointerover"]);os("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));os("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));os("onBeforeInput",["compositionend","keypress","textInput","paste"]);os("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));os("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));os("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pM=new Set("cancel close invalid load scroll toggle".split(" ").concat(fo));function kg(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,p1(i,e,void 0,t),t.currentTarget=null}function cv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;kg(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;kg(r,o,c),s=l}}}if(pc)throw t=vd,pc=!1,vd=null,t}function at(t,e){var n=e[Ad];n===void 0&&(n=e[Ad]=new Set);var i=t+"__bubble";n.has(i)||(uv(e,t,2,!1),n.add(i))}function Wh(t,e,n){var i=0;e&&(i|=4),uv(n,t,i,e)}var Yl="_reactListening"+Math.random().toString(36).slice(2);function No(t){if(!t[Yl]){t[Yl]=!0,v0.forEach(function(n){n!=="selectionchange"&&(pM.has(n)||Wh(n,!1,t),Wh(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Yl]||(e[Yl]=!0,Wh("selectionchange",!1,e))}}function uv(t,e,n,i){switch(q0(e)){case 1:var r=C1;break;case 4:r=P1;break;default:r=rp}n=r.bind(null,e,n,t),r=void 0,!gd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function jh(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Kr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}I0(function(){var c=s,u=ep(n),d=[];e:{var h=lv.get(t);if(h!==void 0){var f=ap,v=t;switch(t){case"keypress":if(ic(n)===0)break e;case"keydown":case"keyup":f=j1;break;case"focusin":v="focus",f=Hh;break;case"focusout":v="blur",f=Hh;break;case"beforeblur":case"afterblur":f=Hh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=wg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=I1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=Y1;break;case rv:case sv:case av:f=O1;break;case ov:f=J1;break;case"scroll":f=L1;break;case"wheel":f=$1;break;case"copy":case"cut":case"paste":f=z1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Tg}var x=(e&4)!==0,g=!x&&t==="scroll",y=x?h!==null?h+"Capture":null:h;x=[];for(var p=c,m;p!==null;){m=p;var _=m.stateNode;if(m.tag===5&&_!==null&&(m=_,y!==null&&(_=To(p,y),_!=null&&x.push(Io(p,_,m)))),g)break;p=p.return}0<x.length&&(h=new f(h,v,null,n,u),d.push({event:h,listeners:x}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",h&&n!==fd&&(v=n.relatedTarget||n.fromElement)&&(Kr(v)||v[Bi]))break e;if((f||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,f?(v=n.relatedTarget||n.toElement,f=c,v=v?Kr(v):null,v!==null&&(g=ls(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(f=null,v=c),f!==v)){if(x=wg,_="onMouseLeave",y="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(x=Tg,_="onPointerLeave",y="onPointerEnter",p="pointer"),g=f==null?h:Fs(f),m=v==null?h:Fs(v),h=new x(_,p+"leave",f,n,u),h.target=g,h.relatedTarget=m,_=null,Kr(u)===c&&(x=new x(y,p+"enter",v,n,u),x.target=m,x.relatedTarget=g,_=x),g=_,f&&v)t:{for(x=f,y=v,p=0,m=x;m;m=Is(m))p++;for(m=0,_=y;_;_=Is(_))m++;for(;0<p-m;)x=Is(x),p--;for(;0<m-p;)y=Is(y),m--;for(;p--;){if(x===y||y!==null&&x===y.alternate)break t;x=Is(x),y=Is(y)}x=null}else x=null;f!==null&&zg(d,h,f,x,!1),v!==null&&g!==null&&zg(d,g,v,x,!0)}}e:{if(h=c?Fs(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var T=sM;else if(Cg(h))if(Q0)T=cM;else{T=oM;var w=aM}else(f=h.nodeName)&&f.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=lM);if(T&&(T=T(t,c))){$0(d,T,n,u);break e}w&&w(t,h,c),t==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&cd(h,"number",h.value)}switch(w=c?Fs(c):window,t){case"focusin":(Cg(w)||w.contentEditable==="true")&&(ks=w,Md=c,xo=null);break;case"focusout":xo=Md=ks=null;break;case"mousedown":Sd=!0;break;case"contextmenu":case"mouseup":case"dragend":Sd=!1,Ig(d,n,u);break;case"selectionchange":if(dM)break;case"keydown":case"keyup":Ig(d,n,u)}var b;if(lp)e:{switch(t){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Os?J0(t,n)&&(C="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(Z0&&n.locale!=="ko"&&(Os||C!=="onCompositionStart"?C==="onCompositionEnd"&&Os&&(b=Y0()):(dr=u,sp="value"in dr?dr.value:dr.textContent,Os=!0)),w=yc(c,C),0<w.length&&(C=new Eg(C,t,null,n,u),d.push({event:C,listeners:w}),b?C.data=b:(b=K0(n),b!==null&&(C.data=b)))),(b=eM?tM(t,n):nM(t,n))&&(c=yc(c,"onBeforeInput"),0<c.length&&(u=new Eg("onBeforeInput","beforeinput",null,n,u),d.push({event:u,listeners:c}),u.data=b))}cv(d,e)})}function Io(t,e,n){return{instance:t,listener:e,currentTarget:n}}function yc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=To(t,n),s!=null&&i.unshift(Io(t,s,r)),s=To(t,e),s!=null&&i.push(Io(t,s,r))),t=t.return}return i}function Is(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function zg(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=To(n,s),l!=null&&a.unshift(Io(n,l,o))):r||(l=To(n,s),l!=null&&a.push(Io(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var fM=/\r\n?/g,mM=/\u0000|\uFFFD/g;function Fg(t){return(typeof t=="string"?t:""+t).replace(fM,`
`).replace(mM,"")}function Zl(t,e,n){if(e=Fg(e),Fg(t)!==e&&n)throw Error(ce(425))}function xc(){}var bd=null,wd=null;function Ed(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Td=typeof setTimeout=="function"?setTimeout:void 0,gM=typeof clearTimeout=="function"?clearTimeout:void 0,Bg=typeof Promise=="function"?Promise:void 0,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof Bg<"u"?function(t){return Bg.resolve(null).then(t).catch(yM)}:Td;function yM(t){setTimeout(function(){throw t})}function Xh(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Co(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Co(e)}function vr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Hg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var aa=Math.random().toString(36).slice(2),wi="__reactFiber$"+aa,Do="__reactProps$"+aa,Bi="__reactContainer$"+aa,Ad="__reactEvents$"+aa,xM="__reactListeners$"+aa,_M="__reactHandles$"+aa;function Kr(t){var e=t[wi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Bi]||n[wi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Hg(t);t!==null;){if(n=t[wi])return n;t=Hg(t)}return e}t=n,n=t.parentNode}return null}function Vo(t){return t=t[wi]||t[Bi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Fs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ce(33))}function Fc(t){return t[Do]||null}var Rd=[],Bs=-1;function Er(t){return{current:t}}function ot(t){0>Bs||(t.current=Rd[Bs],Rd[Bs]=null,Bs--)}function st(t,e){Bs++,Rd[Bs]=t.current,t.current=e}var br={},en=Er(br),xn=Er(!1),ns=br;function Qs(t,e){var n=t.type.contextTypes;if(!n)return br;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function _n(t){return t=t.childContextTypes,t!=null}function _c(){ot(xn),ot(en)}function Gg(t,e,n){if(en.current!==br)throw Error(ce(168));st(en,e),st(xn,n)}function hv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ce(108,a1(t)||"Unknown",r));return mt({},n,i)}function Mc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||br,ns=en.current,st(en,t),st(xn,xn.current),!0}function Vg(t,e,n){var i=t.stateNode;if(!i)throw Error(ce(169));n?(t=hv(t,e,ns),i.__reactInternalMemoizedMergedChildContext=t,ot(xn),ot(en),st(en,t)):ot(xn),st(xn,n)}var Ui=null,Bc=!1,qh=!1;function dv(t){Ui===null?Ui=[t]:Ui.push(t)}function MM(t){Bc=!0,dv(t)}function Tr(){if(!qh&&Ui!==null){qh=!0;var t=0,e=Ke;try{var n=Ui;for(Ke=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ui=null,Bc=!1}catch(r){throw Ui!==null&&(Ui=Ui.slice(t+1)),k0(tp,Tr),r}finally{Ke=e,qh=!1}}return null}var Hs=[],Gs=0,Sc=null,bc=0,Gn=[],Vn=0,is=null,Oi=1,ki="";function Zr(t,e){Hs[Gs++]=bc,Hs[Gs++]=Sc,Sc=t,bc=e}function pv(t,e,n){Gn[Vn++]=Oi,Gn[Vn++]=ki,Gn[Vn++]=is,is=t;var i=Oi;t=ki;var r=32-li(i)-1;i&=~(1<<r),n+=1;var s=32-li(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Oi=1<<32-li(e)+r|n<<r|i,ki=s+t}else Oi=1<<s|n<<r|i,ki=t}function up(t){t.return!==null&&(Zr(t,1),pv(t,1,0))}function hp(t){for(;t===Sc;)Sc=Hs[--Gs],Hs[Gs]=null,bc=Hs[--Gs],Hs[Gs]=null;for(;t===is;)is=Gn[--Vn],Gn[Vn]=null,ki=Gn[--Vn],Gn[Vn]=null,Oi=Gn[--Vn],Gn[Vn]=null}var Pn=null,Cn=null,ct=!1,oi=null;function fv(t,e){var n=Wn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Wg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Pn=t,Cn=vr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Pn=t,Cn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=is!==null?{id:Oi,overflow:ki}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Wn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Pn=t,Cn=null,!0):!1;default:return!1}}function Cd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Pd(t){if(ct){var e=Cn;if(e){var n=e;if(!Wg(t,e)){if(Cd(t))throw Error(ce(418));e=vr(n.nextSibling);var i=Pn;e&&Wg(t,e)?fv(i,n):(t.flags=t.flags&-4097|2,ct=!1,Pn=t)}}else{if(Cd(t))throw Error(ce(418));t.flags=t.flags&-4097|2,ct=!1,Pn=t}}}function jg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Pn=t}function Jl(t){if(t!==Pn)return!1;if(!ct)return jg(t),ct=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Ed(t.type,t.memoizedProps)),e&&(e=Cn)){if(Cd(t))throw mv(),Error(ce(418));for(;e;)fv(t,e),e=vr(e.nextSibling)}if(jg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ce(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Cn=vr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Cn=null}}else Cn=Pn?vr(t.stateNode.nextSibling):null;return!0}function mv(){for(var t=Cn;t;)t=vr(t.nextSibling)}function ea(){Cn=Pn=null,ct=!1}function dp(t){oi===null?oi=[t]:oi.push(t)}var SM=Vi.ReactCurrentBatchConfig;function ao(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ce(309));var i=n.stateNode}if(!i)throw Error(ce(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(ce(284));if(!n._owner)throw Error(ce(290,t))}return t}function Kl(t,e){throw t=Object.prototype.toString.call(e),Error(ce(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Xg(t){var e=t._init;return e(t._payload)}function gv(t){function e(y,p){if(t){var m=y.deletions;m===null?(y.deletions=[p],y.flags|=16):m.push(p)}}function n(y,p){if(!t)return null;for(;p!==null;)e(y,p),p=p.sibling;return null}function i(y,p){for(y=new Map;p!==null;)p.key!==null?y.set(p.key,p):y.set(p.index,p),p=p.sibling;return y}function r(y,p){return y=Mr(y,p),y.index=0,y.sibling=null,y}function s(y,p,m){return y.index=m,t?(m=y.alternate,m!==null?(m=m.index,m<p?(y.flags|=2,p):m):(y.flags|=2,p)):(y.flags|=1048576,p)}function a(y){return t&&y.alternate===null&&(y.flags|=2),y}function o(y,p,m,_){return p===null||p.tag!==6?(p=ed(m,y.mode,_),p.return=y,p):(p=r(p,m),p.return=y,p)}function l(y,p,m,_){var T=m.type;return T===Us?u(y,p,m.props.children,_,m.key):p!==null&&(p.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===lr&&Xg(T)===p.type)?(_=r(p,m.props),_.ref=ao(y,p,m),_.return=y,_):(_=uc(m.type,m.key,m.props,null,y.mode,_),_.ref=ao(y,p,m),_.return=y,_)}function c(y,p,m,_){return p===null||p.tag!==4||p.stateNode.containerInfo!==m.containerInfo||p.stateNode.implementation!==m.implementation?(p=td(m,y.mode,_),p.return=y,p):(p=r(p,m.children||[]),p.return=y,p)}function u(y,p,m,_,T){return p===null||p.tag!==7?(p=ts(m,y.mode,_,T),p.return=y,p):(p=r(p,m),p.return=y,p)}function d(y,p,m){if(typeof p=="string"&&p!==""||typeof p=="number")return p=ed(""+p,y.mode,m),p.return=y,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ol:return m=uc(p.type,p.key,p.props,null,y.mode,m),m.ref=ao(y,null,p),m.return=y,m;case Ds:return p=td(p,y.mode,m),p.return=y,p;case lr:var _=p._init;return d(y,_(p._payload),m)}if(ho(p)||no(p))return p=ts(p,y.mode,m,null),p.return=y,p;Kl(y,p)}return null}function h(y,p,m,_){var T=p!==null?p.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return T!==null?null:o(y,p,""+m,_);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ol:return m.key===T?l(y,p,m,_):null;case Ds:return m.key===T?c(y,p,m,_):null;case lr:return T=m._init,h(y,p,T(m._payload),_)}if(ho(m)||no(m))return T!==null?null:u(y,p,m,_,null);Kl(y,m)}return null}function f(y,p,m,_,T){if(typeof _=="string"&&_!==""||typeof _=="number")return y=y.get(m)||null,o(p,y,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ol:return y=y.get(_.key===null?m:_.key)||null,l(p,y,_,T);case Ds:return y=y.get(_.key===null?m:_.key)||null,c(p,y,_,T);case lr:var w=_._init;return f(y,p,m,w(_._payload),T)}if(ho(_)||no(_))return y=y.get(m)||null,u(p,y,_,T,null);Kl(p,_)}return null}function v(y,p,m,_){for(var T=null,w=null,b=p,C=p=0,L=null;b!==null&&C<m.length;C++){b.index>C?(L=b,b=null):L=b.sibling;var D=h(y,b,m[C],_);if(D===null){b===null&&(b=L);break}t&&b&&D.alternate===null&&e(y,b),p=s(D,p,C),w===null?T=D:w.sibling=D,w=D,b=L}if(C===m.length)return n(y,b),ct&&Zr(y,C),T;if(b===null){for(;C<m.length;C++)b=d(y,m[C],_),b!==null&&(p=s(b,p,C),w===null?T=b:w.sibling=b,w=b);return ct&&Zr(y,C),T}for(b=i(y,b);C<m.length;C++)L=f(b,y,C,m[C],_),L!==null&&(t&&L.alternate!==null&&b.delete(L.key===null?C:L.key),p=s(L,p,C),w===null?T=L:w.sibling=L,w=L);return t&&b.forEach(function(Z){return e(y,Z)}),ct&&Zr(y,C),T}function x(y,p,m,_){var T=no(m);if(typeof T!="function")throw Error(ce(150));if(m=T.call(m),m==null)throw Error(ce(151));for(var w=T=null,b=p,C=p=0,L=null,D=m.next();b!==null&&!D.done;C++,D=m.next()){b.index>C?(L=b,b=null):L=b.sibling;var Z=h(y,b,D.value,_);if(Z===null){b===null&&(b=L);break}t&&b&&Z.alternate===null&&e(y,b),p=s(Z,p,C),w===null?T=Z:w.sibling=Z,w=Z,b=L}if(D.done)return n(y,b),ct&&Zr(y,C),T;if(b===null){for(;!D.done;C++,D=m.next())D=d(y,D.value,_),D!==null&&(p=s(D,p,C),w===null?T=D:w.sibling=D,w=D);return ct&&Zr(y,C),T}for(b=i(y,b);!D.done;C++,D=m.next())D=f(b,y,C,D.value,_),D!==null&&(t&&D.alternate!==null&&b.delete(D.key===null?C:D.key),p=s(D,p,C),w===null?T=D:w.sibling=D,w=D);return t&&b.forEach(function(P){return e(y,P)}),ct&&Zr(y,C),T}function g(y,p,m,_){if(typeof m=="object"&&m!==null&&m.type===Us&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Ol:e:{for(var T=m.key,w=p;w!==null;){if(w.key===T){if(T=m.type,T===Us){if(w.tag===7){n(y,w.sibling),p=r(w,m.props.children),p.return=y,y=p;break e}}else if(w.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===lr&&Xg(T)===w.type){n(y,w.sibling),p=r(w,m.props),p.ref=ao(y,w,m),p.return=y,y=p;break e}n(y,w);break}else e(y,w);w=w.sibling}m.type===Us?(p=ts(m.props.children,y.mode,_,m.key),p.return=y,y=p):(_=uc(m.type,m.key,m.props,null,y.mode,_),_.ref=ao(y,p,m),_.return=y,y=_)}return a(y);case Ds:e:{for(w=m.key;p!==null;){if(p.key===w)if(p.tag===4&&p.stateNode.containerInfo===m.containerInfo&&p.stateNode.implementation===m.implementation){n(y,p.sibling),p=r(p,m.children||[]),p.return=y,y=p;break e}else{n(y,p);break}else e(y,p);p=p.sibling}p=td(m,y.mode,_),p.return=y,y=p}return a(y);case lr:return w=m._init,g(y,p,w(m._payload),_)}if(ho(m))return v(y,p,m,_);if(no(m))return x(y,p,m,_);Kl(y,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,p!==null&&p.tag===6?(n(y,p.sibling),p=r(p,m),p.return=y,y=p):(n(y,p),p=ed(m,y.mode,_),p.return=y,y=p),a(y)):n(y,p)}return g}var ta=gv(!0),vv=gv(!1),wc=Er(null),Ec=null,Vs=null,pp=null;function fp(){pp=Vs=Ec=null}function mp(t){var e=wc.current;ot(wc),t._currentValue=e}function Ld(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Js(t,e){Ec=t,pp=Vs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(yn=!0),t.firstContext=null)}function Xn(t){var e=t._currentValue;if(pp!==t)if(t={context:t,memoizedValue:e,next:null},Vs===null){if(Ec===null)throw Error(ce(308));Vs=t,Ec.dependencies={lanes:0,firstContext:t}}else Vs=Vs.next=t;return e}var $r=null;function gp(t){$r===null?$r=[t]:$r.push(t)}function yv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,gp(e)):(n.next=r.next,r.next=n),e.interleaved=n,Hi(t,i)}function Hi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var cr=!1;function vp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function zi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function yr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Ye&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Hi(t,n)}return r=i.interleaved,r===null?(e.next=e,gp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Hi(t,n)}function rc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,np(t,n)}}function qg(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Tc(t,e,n,i){var r=t.updateQueue;cr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=t.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,u=c=l=null,o=s;do{var h=o.lane,f=o.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=t,x=o;switch(h=e,f=n,x.tag){case 1:if(v=x.payload,typeof v=="function"){d=v.call(f,d,h);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,h=typeof v=="function"?v.call(f,d,h):v,h==null)break e;d=mt({},d,h);break e;case 2:cr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else f={eventTime:f,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=d):u=u.next=f,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ss|=a,t.lanes=a,t.memoizedState=d}}function Yg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ce(191,r));r.call(i)}}}var Wo={},Ti=Er(Wo),Uo=Er(Wo),Oo=Er(Wo);function Qr(t){if(t===Wo)throw Error(ce(174));return t}function yp(t,e){switch(st(Oo,e),st(Uo,t),st(Ti,Wo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:hd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=hd(e,t)}ot(Ti),st(Ti,e)}function na(){ot(Ti),ot(Uo),ot(Oo)}function _v(t){Qr(Oo.current);var e=Qr(Ti.current),n=hd(e,t.type);e!==n&&(st(Uo,t),st(Ti,n))}function xp(t){Uo.current===t&&(ot(Ti),ot(Uo))}var pt=Er(0);function Ac(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Yh=[];function _p(){for(var t=0;t<Yh.length;t++)Yh[t]._workInProgressVersionPrimary=null;Yh.length=0}var sc=Vi.ReactCurrentDispatcher,Zh=Vi.ReactCurrentBatchConfig,rs=0,ft=null,Ct=null,Ut=null,Rc=!1,_o=!1,ko=0,bM=0;function Kt(){throw Error(ce(321))}function Mp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ui(t[n],e[n]))return!1;return!0}function Sp(t,e,n,i,r,s){if(rs=s,ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,sc.current=t===null||t.memoizedState===null?AM:RM,t=n(i,r),_o){s=0;do{if(_o=!1,ko=0,25<=s)throw Error(ce(301));s+=1,Ut=Ct=null,e.updateQueue=null,sc.current=CM,t=n(i,r)}while(_o)}if(sc.current=Cc,e=Ct!==null&&Ct.next!==null,rs=0,Ut=Ct=ft=null,Rc=!1,e)throw Error(ce(300));return t}function bp(){var t=ko!==0;return ko=0,t}function bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ut===null?ft.memoizedState=Ut=t:Ut=Ut.next=t,Ut}function qn(){if(Ct===null){var t=ft.alternate;t=t!==null?t.memoizedState:null}else t=Ct.next;var e=Ut===null?ft.memoizedState:Ut.next;if(e!==null)Ut=e,Ct=t;else{if(t===null)throw Error(ce(310));Ct=t,t={memoizedState:Ct.memoizedState,baseState:Ct.baseState,baseQueue:Ct.baseQueue,queue:Ct.queue,next:null},Ut===null?ft.memoizedState=Ut=t:Ut=Ut.next=t}return Ut}function zo(t,e){return typeof e=="function"?e(t):e}function Jh(t){var e=qn(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=Ct,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((rs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,ft.lanes|=u,ss|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,ui(i,e.memoizedState)||(yn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,ft.lanes|=s,ss|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Kh(t){var e=qn(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);ui(s,e.memoizedState)||(yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Mv(){}function Sv(t,e){var n=ft,i=qn(),r=e(),s=!ui(i.memoizedState,r);if(s&&(i.memoizedState=r,yn=!0),i=i.queue,wp(Ev.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Ut!==null&&Ut.memoizedState.tag&1){if(n.flags|=2048,Fo(9,wv.bind(null,n,i,r,e),void 0,null),Ot===null)throw Error(ce(349));(rs&30)!==0||bv(n,e,r)}return r}function bv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ft.updateQueue,e===null?(e={lastEffect:null,stores:null},ft.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function wv(t,e,n,i){e.value=n,e.getSnapshot=i,Tv(e)&&Av(t)}function Ev(t,e,n){return n(function(){Tv(e)&&Av(t)})}function Tv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ui(t,n)}catch{return!0}}function Av(t){var e=Hi(t,1);e!==null&&ci(e,t,1,-1)}function Zg(t){var e=bi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:t},e.queue=t,t=t.dispatch=TM.bind(null,ft,t),[e.memoizedState,t]}function Fo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=ft.updateQueue,e===null?(e={lastEffect:null,stores:null},ft.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Rv(){return qn().memoizedState}function ac(t,e,n,i){var r=bi();ft.flags|=t,r.memoizedState=Fo(1|e,n,void 0,i===void 0?null:i)}function Hc(t,e,n,i){var r=qn();i=i===void 0?null:i;var s=void 0;if(Ct!==null){var a=Ct.memoizedState;if(s=a.destroy,i!==null&&Mp(i,a.deps)){r.memoizedState=Fo(e,n,s,i);return}}ft.flags|=t,r.memoizedState=Fo(1|e,n,s,i)}function Jg(t,e){return ac(8390656,8,t,e)}function wp(t,e){return Hc(2048,8,t,e)}function Cv(t,e){return Hc(4,2,t,e)}function Pv(t,e){return Hc(4,4,t,e)}function Lv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Nv(t,e,n){return n=n!=null?n.concat([t]):null,Hc(4,4,Lv.bind(null,e,t),n)}function Ep(){}function Iv(t,e){var n=qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Dv(t,e){var n=qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Uv(t,e,n){return(rs&21)===0?(t.baseState&&(t.baseState=!1,yn=!0),t.memoizedState=n):(ui(n,e)||(n=B0(),ft.lanes|=n,ss|=n,t.baseState=!0),e)}function wM(t,e){var n=Ke;Ke=n!==0&&4>n?n:4,t(!0);var i=Zh.transition;Zh.transition={};try{t(!1),e()}finally{Ke=n,Zh.transition=i}}function Ov(){return qn().memoizedState}function EM(t,e,n){var i=_r(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},kv(t))zv(e,n);else if(n=yv(t,e,n,i),n!==null){var r=un();ci(n,t,i,r),Fv(n,e,i)}}function TM(t,e,n){var i=_r(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(kv(t))zv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,ui(o,a)){var l=e.interleaved;l===null?(r.next=r,gp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}n=yv(t,e,r,i),n!==null&&(r=un(),ci(n,t,i,r),Fv(n,e,i))}}function kv(t){var e=t.alternate;return t===ft||e!==null&&e===ft}function zv(t,e){_o=Rc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Fv(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,np(t,n)}}var Cc={readContext:Xn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},AM={readContext:Xn,useCallback:function(t,e){return bi().memoizedState=[t,e===void 0?null:e],t},useContext:Xn,useEffect:Jg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ac(4194308,4,Lv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ac(4194308,4,t,e)},useInsertionEffect:function(t,e){return ac(4,2,t,e)},useMemo:function(t,e){var n=bi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=bi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=EM.bind(null,ft,t),[i.memoizedState,t]},useRef:function(t){var e=bi();return t={current:t},e.memoizedState=t},useState:Zg,useDebugValue:Ep,useDeferredValue:function(t){return bi().memoizedState=t},useTransition:function(){var t=Zg(!1),e=t[0];return t=wM.bind(null,t[1]),bi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=ft,r=bi();if(ct){if(n===void 0)throw Error(ce(407));n=n()}else{if(n=e(),Ot===null)throw Error(ce(349));(rs&30)!==0||bv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Jg(Ev.bind(null,i,s,t),[t]),i.flags|=2048,Fo(9,wv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=bi(),e=Ot.identifierPrefix;if(ct){var n=ki,i=Oi;n=(i&~(1<<32-li(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ko++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=bM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},RM={readContext:Xn,useCallback:Iv,useContext:Xn,useEffect:wp,useImperativeHandle:Nv,useInsertionEffect:Cv,useLayoutEffect:Pv,useMemo:Dv,useReducer:Jh,useRef:Rv,useState:function(){return Jh(zo)},useDebugValue:Ep,useDeferredValue:function(t){var e=qn();return Uv(e,Ct.memoizedState,t)},useTransition:function(){var t=Jh(zo)[0],e=qn().memoizedState;return[t,e]},useMutableSource:Mv,useSyncExternalStore:Sv,useId:Ov,unstable_isNewReconciler:!1},CM={readContext:Xn,useCallback:Iv,useContext:Xn,useEffect:wp,useImperativeHandle:Nv,useInsertionEffect:Cv,useLayoutEffect:Pv,useMemo:Dv,useReducer:Kh,useRef:Rv,useState:function(){return Kh(zo)},useDebugValue:Ep,useDeferredValue:function(t){var e=qn();return Ct===null?e.memoizedState=t:Uv(e,Ct.memoizedState,t)},useTransition:function(){var t=Kh(zo)[0],e=qn().memoizedState;return[t,e]},useMutableSource:Mv,useSyncExternalStore:Sv,useId:Ov,unstable_isNewReconciler:!1};function si(t,e){if(t&&t.defaultProps){e=mt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Nd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:mt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Gc={isMounted:function(t){return(t=t._reactInternals)?ls(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=un(),r=_r(t),s=zi(i,r);s.payload=e,n!=null&&(s.callback=n),e=yr(t,s,r),e!==null&&(ci(e,t,r,i),rc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=un(),r=_r(t),s=zi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=yr(t,s,r),e!==null&&(ci(e,t,r,i),rc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=un(),i=_r(t),r=zi(n,i);r.tag=2,e!=null&&(r.callback=e),e=yr(t,r,i),e!==null&&(ci(e,t,i,n),rc(e,t,i))}};function Kg(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Lo(n,i)||!Lo(r,s):!0}function Bv(t,e,n){var i=!1,r=br,s=e.contextType;return typeof s=="object"&&s!==null?s=Xn(s):(r=_n(e)?ns:en.current,i=e.contextTypes,s=(i=i!=null)?Qs(t,r):br),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Gc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function $g(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Gc.enqueueReplaceState(e,e.state,null)}function Id(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},vp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Xn(s):(s=_n(e)?ns:en.current,r.context=Qs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Gc.enqueueReplaceState(r,r.state,null),Tc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ia(t,e){try{var n="",i=e;do n+=s1(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function $h(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Dd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var PM=typeof WeakMap=="function"?WeakMap:Map;function Hv(t,e,n){n=zi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Lc||(Lc=!0,Wd=i),Dd(t,e)},n}function Gv(t,e,n){n=zi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Dd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Dd(t,e),typeof i!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Qg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new PM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=WM.bind(null,t,e,n),e.then(t,t))}function e0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function t0(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=zi(-1,1),e.tag=2,yr(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var LM=Vi.ReactCurrentOwner,yn=!1;function cn(t,e,n,i){e.child=t===null?vv(e,null,n,i):ta(e,t.child,n,i)}function n0(t,e,n,i,r){n=n.render;var s=e.ref;return Js(e,r),i=Sp(t,e,n,i,s,r),n=bp(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Gi(t,e,r)):(ct&&n&&up(e),e.flags|=1,cn(t,e,i,r),e.child)}function i0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Vv(t,e,s,i,r)):(t=uc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Lo,n(a,i)&&t.ref===e.ref)return Gi(t,e,r)}return e.flags|=1,t=Mr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Vv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Lo(s,i)&&t.ref===e.ref)if(yn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(yn=!0);else return e.lanes=t.lanes,Gi(t,e,r)}return Ud(t,e,n,i,r)}function Wv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},st(js,Rn),Rn|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,st(js,Rn),Rn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,st(js,Rn),Rn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,st(js,Rn),Rn|=i;return cn(t,e,r,n),e.child}function jv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ud(t,e,n,i,r){var s=_n(n)?ns:en.current;return s=Qs(e,s),Js(e,r),n=Sp(t,e,n,i,s,r),i=bp(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Gi(t,e,r)):(ct&&i&&up(e),e.flags|=1,cn(t,e,n,r),e.child)}function r0(t,e,n,i,r){if(_n(n)){var s=!0;Mc(e)}else s=!1;if(Js(e,r),e.stateNode===null)oc(t,e),Bv(e,n,i),Id(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=Xn(c):(c=_n(n)?ns:en.current,c=Qs(e,c));var u=n.getDerivedStateFromProps,d=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&$g(e,a,i,c),cr=!1;var h=e.memoizedState;a.state=h,Tc(e,i,a,r),l=e.memoizedState,o!==i||h!==l||xn.current||cr?(typeof u=="function"&&(Nd(e,n,u,i),l=e.memoizedState),(o=cr||Kg(e,n,o,i,h,l,c))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,xv(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:si(e.type,o),a.props=c,d=e.pendingProps,h=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Xn(l):(l=_n(n)?ns:en.current,l=Qs(e,l));var f=n.getDerivedStateFromProps;(u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||h!==l)&&$g(e,a,i,l),cr=!1,h=e.memoizedState,a.state=h,Tc(e,i,a,r);var v=e.memoizedState;o!==d||h!==v||xn.current||cr?(typeof f=="function"&&(Nd(e,n,f,i),v=e.memoizedState),(c=cr||Kg(e,n,c,i,h,v,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,v,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),a.props=i,a.state=v,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Od(t,e,n,i,s,r)}function Od(t,e,n,i,r,s){jv(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Vg(e,n,!1),Gi(t,e,s);i=e.stateNode,LM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ta(e,t.child,null,s),e.child=ta(e,null,o,s)):cn(t,e,o,s),e.memoizedState=i.state,r&&Vg(e,n,!0),e.child}function Xv(t){var e=t.stateNode;e.pendingContext?Gg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Gg(t,e.context,!1),yp(t,e.containerInfo)}function s0(t,e,n,i,r){return ea(),dp(r),e.flags|=256,cn(t,e,n,i),e.child}var kd={dehydrated:null,treeContext:null,retryLane:0};function zd(t){return{baseLanes:t,cachePool:null,transitions:null}}function qv(t,e,n){var i=e.pendingProps,r=pt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),st(pt,r&1),t===null)return Pd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=a):s=jc(a,i,0,null),t=ts(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=zd(n),e.memoizedState=kd,t):Tp(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return NM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return(a&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Mr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Mr(o,s):(s=ts(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?zd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=kd,i}return s=t.child,t=s.sibling,i=Mr(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Tp(t,e){return e=jc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function $l(t,e,n,i){return i!==null&&dp(i),ta(e,t.child,null,n),t=Tp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function NM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=$h(Error(ce(422))),$l(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=jc({mode:"visible",children:i.children},r,0,null),s=ts(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&ta(e,t.child,null,a),e.child.memoizedState=zd(a),e.memoizedState=kd,s);if((e.mode&1)===0)return $l(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ce(419)),i=$h(s,i,void 0),$l(t,e,a,i)}if(o=(a&t.childLanes)!==0,yn||o){if(i=Ot,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|a))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Hi(t,r),ci(i,t,r,-1))}return Np(),i=$h(Error(ce(421))),$l(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=jM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Cn=vr(r.nextSibling),Pn=e,ct=!0,oi=null,t!==null&&(Gn[Vn++]=Oi,Gn[Vn++]=ki,Gn[Vn++]=is,Oi=t.id,ki=t.overflow,is=e),e=Tp(e,i.children),e.flags|=4096,e)}function a0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Ld(t.return,e,n)}function Qh(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Yv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(cn(t,e,i.children,n),i=pt.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&a0(t,n,e);else if(t.tag===19)a0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(st(pt,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Ac(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Qh(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Ac(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Qh(e,!0,n,null,s);break;case"together":Qh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function oc(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Gi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ss|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(ce(153));if(e.child!==null){for(t=e.child,n=Mr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Mr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function IM(t,e,n){switch(e.tag){case 3:Xv(e),ea();break;case 5:_v(e);break;case 1:_n(e.type)&&Mc(e);break;case 4:yp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;st(wc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(st(pt,pt.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?qv(t,e,n):(st(pt,pt.current&1),t=Gi(t,e,n),t!==null?t.sibling:null);st(pt,pt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return Yv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),st(pt,pt.current),i)break;return null;case 22:case 23:return e.lanes=0,Wv(t,e,n)}return Gi(t,e,n)}var Zv,Fd,Jv,Kv;Zv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Fd=function(){};Jv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Qr(Ti.current);var s=null;switch(n){case"input":r=od(t,r),i=od(t,i),s=[];break;case"select":r=mt({},r,{value:void 0}),i=mt({},i,{value:void 0}),s=[];break;case"textarea":r=ud(t,r),i=ud(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=xc)}dd(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(wo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r?.[c],i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(wo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&at("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Kv=function(t,e,n,i){n!==i&&(e.flags|=4)};function oo(t,e){if(!ct)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function $t(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function DM(t,e,n){var i=e.pendingProps;switch(hp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $t(e),null;case 1:return _n(e.type)&&_c(),$t(e),null;case 3:return i=e.stateNode,na(),ot(xn),ot(en),_p(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Jl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,oi!==null&&(qd(oi),oi=null))),Fd(t,e),$t(e),null;case 5:xp(e);var r=Qr(Oo.current);if(n=e.type,t!==null&&e.stateNode!=null)Jv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ce(166));return $t(e),null}if(t=Qr(Ti.current),Jl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[wi]=e,i[Do]=s,t=(e.mode&1)!==0,n){case"dialog":at("cancel",i),at("close",i);break;case"iframe":case"object":case"embed":at("load",i);break;case"video":case"audio":for(r=0;r<fo.length;r++)at(fo[r],i);break;case"source":at("error",i);break;case"img":case"image":case"link":at("error",i),at("load",i);break;case"details":at("toggle",i);break;case"input":fg(i,s),at("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},at("invalid",i);break;case"textarea":gg(i,s),at("invalid",i)}dd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Zl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Zl(i.textContent,o,t),r=["children",""+o]):wo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&at("scroll",i)}switch(n){case"input":kl(i),mg(i,s,!0);break;case"textarea":kl(i),vg(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=xc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=E0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[wi]=e,t[Do]=i,Zv(t,e,!1,!1),e.stateNode=t;e:{switch(a=pd(n,i),n){case"dialog":at("cancel",t),at("close",t),r=i;break;case"iframe":case"object":case"embed":at("load",t),r=i;break;case"video":case"audio":for(r=0;r<fo.length;r++)at(fo[r],t);r=i;break;case"source":at("error",t),r=i;break;case"img":case"image":case"link":at("error",t),at("load",t),r=i;break;case"details":at("toggle",t),r=i;break;case"input":fg(t,i),r=od(t,i),at("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=mt({},i,{value:void 0}),at("invalid",t);break;case"textarea":gg(t,i),r=ud(t,i),at("invalid",t);break;default:r=i}dd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?R0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&T0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Eo(t,l):typeof l=="number"&&Eo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(wo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&at("scroll",t):l!=null&&Jd(t,s,l,a))}switch(n){case"input":kl(t),mg(t,i,!1);break;case"textarea":kl(t),vg(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Sr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Xs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Xs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=xc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return $t(e),null;case 6:if(t&&e.stateNode!=null)Kv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ce(166));if(n=Qr(Oo.current),Qr(Ti.current),Jl(e)){if(i=e.stateNode,n=e.memoizedProps,i[wi]=e,(s=i.nodeValue!==n)&&(t=Pn,t!==null))switch(t.tag){case 3:Zl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Zl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[wi]=e,e.stateNode=i}return $t(e),null;case 13:if(ot(pt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ct&&Cn!==null&&(e.mode&1)!==0&&(e.flags&128)===0)mv(),ea(),e.flags|=98560,s=!1;else if(s=Jl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ce(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ce(317));s[wi]=e}else ea(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;$t(e),s=!1}else oi!==null&&(qd(oi),oi=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(pt.current&1)!==0?Pt===0&&(Pt=3):Np())),e.updateQueue!==null&&(e.flags|=4),$t(e),null);case 4:return na(),Fd(t,e),t===null&&No(e.stateNode.containerInfo),$t(e),null;case 10:return mp(e.type._context),$t(e),null;case 17:return _n(e.type)&&_c(),$t(e),null;case 19:if(ot(pt),s=e.memoizedState,s===null)return $t(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)oo(s,!1);else{if(Pt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=Ac(t),a!==null){for(e.flags|=128,oo(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return st(pt,pt.current&1|2),e.child}t=t.sibling}s.tail!==null&&St()>ra&&(e.flags|=128,i=!0,oo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Ac(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),oo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ct)return $t(e),null}else 2*St()-s.renderingStartTime>ra&&n!==1073741824&&(e.flags|=128,i=!0,oo(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=St(),e.sibling=null,n=pt.current,st(pt,i?n&1|2:n&1),e):($t(e),null);case 22:case 23:return Lp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(Rn&1073741824)!==0&&($t(e),e.subtreeFlags&6&&(e.flags|=8192)):$t(e),null;case 24:return null;case 25:return null}throw Error(ce(156,e.tag))}function UM(t,e){switch(hp(e),e.tag){case 1:return _n(e.type)&&_c(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return na(),ot(xn),ot(en),_p(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return xp(e),null;case 13:if(ot(pt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ce(340));ea()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ot(pt),null;case 4:return na(),null;case 10:return mp(e.type._context),null;case 22:case 23:return Lp(),null;case 24:return null;default:return null}}var Ql=!1,Qt=!1,OM=typeof WeakSet=="function"?WeakSet:Set,_e=null;function Ws(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){yt(t,e,i)}else n.current=null}function Bd(t,e,n){try{n()}catch(i){yt(t,e,i)}}var o0=!1;function kM(t,e){if(bd=gc,t=nv(),cp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,u=0,d=t,h=null;t:for(;;){for(var f;d!==n||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===t)break t;if(h===n&&++c===r&&(o=a),h===s&&++u===i&&(l=a),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(wd={focusedElem:t,selectionRange:n},gc=!1,_e=e;_e!==null;)if(e=_e,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,_e=t;else for(;_e!==null;){e=_e;try{var v=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var x=v.memoizedProps,g=v.memoizedState,y=e.stateNode,p=y.getSnapshotBeforeUpdate(e.elementType===e.type?x:si(e.type,x),g);y.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var m=e.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ce(163))}}catch(_){yt(e,e.return,_)}if(t=e.sibling,t!==null){t.return=e.return,_e=t;break}_e=e.return}return v=o0,o0=!1,v}function Mo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Bd(e,n,s)}r=r.next}while(r!==i)}}function Vc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Hd(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function $v(t){var e=t.alternate;e!==null&&(t.alternate=null,$v(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[wi],delete e[Do],delete e[Ad],delete e[xM],delete e[_M])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Qv(t){return t.tag===5||t.tag===3||t.tag===4}function l0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Qv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Gd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=xc));else if(i!==4&&(t=t.child,t!==null))for(Gd(t,e,n),t=t.sibling;t!==null;)Gd(t,e,n),t=t.sibling}function Vd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Vd(t,e,n),t=t.sibling;t!==null;)Vd(t,e,n),t=t.sibling}var Ht=null,ai=!1;function or(t,e,n){for(n=n.child;n!==null;)ey(t,e,n),n=n.sibling}function ey(t,e,n){if(Ei&&typeof Ei.onCommitFiberUnmount=="function")try{Ei.onCommitFiberUnmount(Uc,n)}catch{}switch(n.tag){case 5:Qt||Ws(n,e);case 6:var i=Ht,r=ai;Ht=null,or(t,e,n),Ht=i,ai=r,Ht!==null&&(ai?(t=Ht,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ht.removeChild(n.stateNode));break;case 18:Ht!==null&&(ai?(t=Ht,n=n.stateNode,t.nodeType===8?Xh(t.parentNode,n):t.nodeType===1&&Xh(t,n),Co(t)):Xh(Ht,n.stateNode));break;case 4:i=Ht,r=ai,Ht=n.stateNode.containerInfo,ai=!0,or(t,e,n),Ht=i,ai=r;break;case 0:case 11:case 14:case 15:if(!Qt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&((s&2)!==0||(s&4)!==0)&&Bd(n,e,a),r=r.next}while(r!==i)}or(t,e,n);break;case 1:if(!Qt&&(Ws(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){yt(n,e,o)}or(t,e,n);break;case 21:or(t,e,n);break;case 22:n.mode&1?(Qt=(i=Qt)||n.memoizedState!==null,or(t,e,n),Qt=i):or(t,e,n);break;default:or(t,e,n)}}function c0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new OM),e.forEach(function(i){var r=XM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ri(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Ht=o.stateNode,ai=!1;break e;case 3:Ht=o.stateNode.containerInfo,ai=!0;break e;case 4:Ht=o.stateNode.containerInfo,ai=!0;break e}o=o.return}if(Ht===null)throw Error(ce(160));ey(s,a,r),Ht=null,ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){yt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ty(e,t),e=e.sibling}function ty(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ri(e,t),Si(t),i&4){try{Mo(3,t,t.return),Vc(3,t)}catch(x){yt(t,t.return,x)}try{Mo(5,t,t.return)}catch(x){yt(t,t.return,x)}}break;case 1:ri(e,t),Si(t),i&512&&n!==null&&Ws(n,n.return);break;case 5:if(ri(e,t),Si(t),i&512&&n!==null&&Ws(n,n.return),t.flags&32){var r=t.stateNode;try{Eo(r,"")}catch(x){yt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&b0(r,s),pd(o,a);var c=pd(o,s);for(a=0;a<l.length;a+=2){var u=l[a],d=l[a+1];u==="style"?R0(r,d):u==="dangerouslySetInnerHTML"?T0(r,d):u==="children"?Eo(r,d):Jd(r,u,d,c)}switch(o){case"input":ld(r,s);break;case"textarea":w0(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?Xs(r,!!s.multiple,f,!1):h!==!!s.multiple&&(s.defaultValue!=null?Xs(r,!!s.multiple,s.defaultValue,!0):Xs(r,!!s.multiple,s.multiple?[]:"",!1))}r[Do]=s}catch(x){yt(t,t.return,x)}}break;case 6:if(ri(e,t),Si(t),i&4){if(t.stateNode===null)throw Error(ce(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){yt(t,t.return,x)}}break;case 3:if(ri(e,t),Si(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Co(e.containerInfo)}catch(x){yt(t,t.return,x)}break;case 4:ri(e,t),Si(t);break;case 13:ri(e,t),Si(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Cp=St())),i&4&&c0(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(Qt=(c=Qt)||u,ri(e,t),Qt=c):ri(e,t),Si(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&(t.mode&1)!==0)for(_e=t,u=t.child;u!==null;){for(d=_e=u;_e!==null;){switch(h=_e,f=h.child,h.tag){case 0:case 11:case 14:case 15:Mo(4,h,h.return);break;case 1:Ws(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(x){yt(i,n,x)}}break;case 5:Ws(h,h.return);break;case 22:if(h.memoizedState!==null){h0(d);continue}}f!==null?(f.return=h,_e=f):h0(d)}u=u.sibling}e:for(u=null,d=t;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=A0("display",a))}catch(x){yt(t,t.return,x)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(x){yt(t,t.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:ri(e,t),Si(t),i&4&&c0(t);break;case 21:break;default:ri(e,t),Si(t)}}function Si(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Qv(n)){var i=n;break e}n=n.return}throw Error(ce(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Eo(r,""),i.flags&=-33);var s=l0(t);Vd(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=l0(t);Gd(t,o,a);break;default:throw Error(ce(161))}}catch(l){yt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function zM(t,e,n){_e=t,ny(t,e,n)}function ny(t,e,n){for(var i=(t.mode&1)!==0;_e!==null;){var r=_e,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Ql;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Qt;o=Ql;var c=Qt;if(Ql=a,(Qt=l)&&!c)for(_e=r;_e!==null;)a=_e,l=a.child,a.tag===22&&a.memoizedState!==null?d0(r):l!==null?(l.return=a,_e=l):d0(r);for(;s!==null;)_e=s,ny(s,e,n),s=s.sibling;_e=r,Ql=o,Qt=c}u0(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,_e=s):u0(t,e,n)}}function u0(t){for(;_e!==null;){var e=_e;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:Qt||Vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Qt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:si(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Yg(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Yg(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&Co(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ce(163))}Qt||e.flags&512&&Hd(e)}catch(h){yt(e,e.return,h)}}if(e===t){_e=null;break}if(n=e.sibling,n!==null){n.return=e.return,_e=n;break}_e=e.return}}function h0(t){for(;_e!==null;){var e=_e;if(e===t){_e=null;break}var n=e.sibling;if(n!==null){n.return=e.return,_e=n;break}_e=e.return}}function d0(t){for(;_e!==null;){var e=_e;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Vc(4,e)}catch(l){yt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){yt(e,r,l)}}var s=e.return;try{Hd(e)}catch(l){yt(e,s,l)}break;case 5:var a=e.return;try{Hd(e)}catch(l){yt(e,a,l)}}}catch(l){yt(e,e.return,l)}if(e===t){_e=null;break}var o=e.sibling;if(o!==null){o.return=e.return,_e=o;break}_e=e.return}}var FM=Math.ceil,Pc=Vi.ReactCurrentDispatcher,Ap=Vi.ReactCurrentOwner,jn=Vi.ReactCurrentBatchConfig,Ye=0,Ot=null,bt=null,Gt=0,Rn=0,js=Er(0),Pt=0,Bo=null,ss=0,Wc=0,Rp=0,So=null,vn=null,Cp=0,ra=1/0,Di=null,Lc=!1,Wd=null,xr=null,ec=!1,pr=null,Nc=0,bo=0,jd=null,lc=-1,cc=0;function un(){return(Ye&6)!==0?St():lc!==-1?lc:lc=St()}function _r(t){return(t.mode&1)===0?1:(Ye&2)!==0&&Gt!==0?Gt&-Gt:SM.transition!==null?(cc===0&&(cc=B0()),cc):(t=Ke,t!==0||(t=window.event,t=t===void 0?16:q0(t.type)),t)}function ci(t,e,n,i){if(50<bo)throw bo=0,jd=null,Error(ce(185));Ho(t,n,i),((Ye&2)===0||t!==Ot)&&(t===Ot&&((Ye&2)===0&&(Wc|=n),Pt===4&&hr(t,Gt)),Mn(t,i),n===1&&Ye===0&&(e.mode&1)===0&&(ra=St()+500,Bc&&Tr()))}function Mn(t,e){var n=t.callbackNode;w1(t,e);var i=mc(t,t===Ot?Gt:0);if(i===0)n!==null&&_g(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&_g(n),e===1)t.tag===0?MM(p0.bind(null,t)):dv(p0.bind(null,t)),vM(function(){(Ye&6)===0&&Tr()}),n=null;else{switch(H0(i)){case 1:n=tp;break;case 4:n=z0;break;case 16:n=fc;break;case 536870912:n=F0;break;default:n=fc}n=uy(n,iy.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function iy(t,e){if(lc=-1,cc=0,(Ye&6)!==0)throw Error(ce(327));var n=t.callbackNode;if(Ks()&&t.callbackNode!==n)return null;var i=mc(t,t===Ot?Gt:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=Ic(t,i);else{e=i;var r=Ye;Ye|=2;var s=sy();(Ot!==t||Gt!==e)&&(Di=null,ra=St()+500,es(t,e));do try{GM();break}catch(o){ry(t,o)}while(!0);fp(),Pc.current=s,Ye=r,bt!==null?e=0:(Ot=null,Gt=0,e=Pt)}if(e!==0){if(e===2&&(r=yd(t),r!==0&&(i=r,e=Xd(t,r))),e===1)throw n=Bo,es(t,0),hr(t,i),Mn(t,St()),n;if(e===6)hr(t,i);else{if(r=t.current.alternate,(i&30)===0&&!BM(r)&&(e=Ic(t,i),e===2&&(s=yd(t),s!==0&&(i=s,e=Xd(t,s))),e===1))throw n=Bo,es(t,0),hr(t,i),Mn(t,St()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ce(345));case 2:Jr(t,vn,Di);break;case 3:if(hr(t,i),(i&130023424)===i&&(e=Cp+500-St(),10<e)){if(mc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){un(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Td(Jr.bind(null,t,vn,Di),e);break}Jr(t,vn,Di);break;case 4:if(hr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-li(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=St()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*FM(i/1960))-i,10<i){t.timeoutHandle=Td(Jr.bind(null,t,vn,Di),i);break}Jr(t,vn,Di);break;case 5:Jr(t,vn,Di);break;default:throw Error(ce(329))}}}return Mn(t,St()),t.callbackNode===n?iy.bind(null,t):null}function Xd(t,e){var n=So;return t.current.memoizedState.isDehydrated&&(es(t,e).flags|=256),t=Ic(t,e),t!==2&&(e=vn,vn=n,e!==null&&qd(e)),t}function qd(t){vn===null?vn=t:vn.push.apply(vn,t)}function BM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ui(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function hr(t,e){for(e&=~Rp,e&=~Wc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-li(e),i=1<<n;t[n]=-1,e&=~i}}function p0(t){if((Ye&6)!==0)throw Error(ce(327));Ks();var e=mc(t,0);if((e&1)===0)return Mn(t,St()),null;var n=Ic(t,e);if(t.tag!==0&&n===2){var i=yd(t);i!==0&&(e=i,n=Xd(t,i))}if(n===1)throw n=Bo,es(t,0),hr(t,e),Mn(t,St()),n;if(n===6)throw Error(ce(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Jr(t,vn,Di),Mn(t,St()),null}function Pp(t,e){var n=Ye;Ye|=1;try{return t(e)}finally{Ye=n,Ye===0&&(ra=St()+500,Bc&&Tr())}}function as(t){pr!==null&&pr.tag===0&&(Ye&6)===0&&Ks();var e=Ye;Ye|=1;var n=jn.transition,i=Ke;try{if(jn.transition=null,Ke=1,t)return t()}finally{Ke=i,jn.transition=n,Ye=e,(Ye&6)===0&&Tr()}}function Lp(){Rn=js.current,ot(js)}function es(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,gM(n)),bt!==null)for(n=bt.return;n!==null;){var i=n;switch(hp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&_c();break;case 3:na(),ot(xn),ot(en),_p();break;case 5:xp(i);break;case 4:na();break;case 13:ot(pt);break;case 19:ot(pt);break;case 10:mp(i.type._context);break;case 22:case 23:Lp()}n=n.return}if(Ot=t,bt=t=Mr(t.current,null),Gt=Rn=e,Pt=0,Bo=null,Rp=Wc=ss=0,vn=So=null,$r!==null){for(e=0;e<$r.length;e++)if(n=$r[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}$r=null}return t}function ry(t,e){do{var n=bt;try{if(fp(),sc.current=Cc,Rc){for(var i=ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Rc=!1}if(rs=0,Ut=Ct=ft=null,_o=!1,ko=0,Ap.current=null,n===null||n.return===null){Pt=1,Bo=e,bt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=Gt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,d=u.tag;if((u.mode&1)===0&&(d===0||d===11||d===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var f=e0(a);if(f!==null){f.flags&=-257,t0(f,a,o,s,e),f.mode&1&&Qg(s,c,e),e=f,l=c;var v=e.updateQueue;if(v===null){var x=new Set;x.add(l),e.updateQueue=x}else v.add(l);break e}else{if((e&1)===0){Qg(s,c,e),Np();break e}l=Error(ce(426))}}else if(ct&&o.mode&1){var g=e0(a);if(g!==null){(g.flags&65536)===0&&(g.flags|=256),t0(g,a,o,s,e),dp(ia(l,o));break e}}s=l=ia(l,o),Pt!==4&&(Pt=2),So===null?So=[s]:So.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var y=Hv(s,l,e);qg(s,y);break e;case 1:o=l;var p=s.type,m=s.stateNode;if((s.flags&128)===0&&(typeof p.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(xr===null||!xr.has(m)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=Gv(s,o,e);qg(s,_);break e}}s=s.return}while(s!==null)}oy(n)}catch(T){e=T,bt===n&&n!==null&&(bt=n=n.return);continue}break}while(!0)}function sy(){var t=Pc.current;return Pc.current=Cc,t===null?Cc:t}function Np(){(Pt===0||Pt===3||Pt===2)&&(Pt=4),Ot===null||(ss&268435455)===0&&(Wc&268435455)===0||hr(Ot,Gt)}function Ic(t,e){var n=Ye;Ye|=2;var i=sy();(Ot!==t||Gt!==e)&&(Di=null,es(t,e));do try{HM();break}catch(r){ry(t,r)}while(!0);if(fp(),Ye=n,Pc.current=i,bt!==null)throw Error(ce(261));return Ot=null,Gt=0,Pt}function HM(){for(;bt!==null;)ay(bt)}function GM(){for(;bt!==null&&!m1();)ay(bt)}function ay(t){var e=cy(t.alternate,t,Rn);t.memoizedProps=t.pendingProps,e===null?oy(t):bt=e,Ap.current=null}function oy(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=DM(n,e,Rn),n!==null){bt=n;return}}else{if(n=UM(n,e),n!==null){n.flags&=32767,bt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Pt=6,bt=null;return}}if(e=e.sibling,e!==null){bt=e;return}bt=e=t}while(e!==null);Pt===0&&(Pt=5)}function Jr(t,e,n){var i=Ke,r=jn.transition;try{jn.transition=null,Ke=1,VM(t,e,n,i)}finally{jn.transition=r,Ke=i}return null}function VM(t,e,n,i){do Ks();while(pr!==null);if((Ye&6)!==0)throw Error(ce(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ce(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(E1(t,s),t===Ot&&(bt=Ot=null,Gt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||ec||(ec=!0,uy(fc,function(){return Ks(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=jn.transition,jn.transition=null;var a=Ke;Ke=1;var o=Ye;Ye|=4,Ap.current=null,kM(t,n),ty(n,t),hM(wd),gc=!!bd,wd=bd=null,t.current=n,zM(n,t,r),g1(),Ye=o,Ke=a,jn.transition=s}else t.current=n;if(ec&&(ec=!1,pr=t,Nc=r),s=t.pendingLanes,s===0&&(xr=null),x1(n.stateNode,i),Mn(t,St()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Lc)throw Lc=!1,t=Wd,Wd=null,t;return(Nc&1)!==0&&t.tag!==0&&Ks(),s=t.pendingLanes,(s&1)!==0?t===jd?bo++:(bo=0,jd=t):bo=0,Tr(),null}function Ks(){if(pr!==null){var t=H0(Nc),e=jn.transition,n=Ke;try{if(jn.transition=null,Ke=16>t?16:t,pr===null)var i=!1;else{if(t=pr,pr=null,Nc=0,(Ye&6)!==0)throw Error(ce(331));var r=Ye;for(Ye|=4,_e=t.current;_e!==null;){var s=_e,a=s.child;if((_e.flags&16)!==0){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(_e=c;_e!==null;){var u=_e;switch(u.tag){case 0:case 11:case 15:Mo(8,u,s)}var d=u.child;if(d!==null)d.return=u,_e=d;else for(;_e!==null;){u=_e;var h=u.sibling,f=u.return;if($v(u),u===c){_e=null;break}if(h!==null){h.return=f,_e=h;break}_e=f}}}var v=s.alternate;if(v!==null){var x=v.child;if(x!==null){v.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}_e=s}}if((s.subtreeFlags&2064)!==0&&a!==null)a.return=s,_e=a;else e:for(;_e!==null;){if(s=_e,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:Mo(9,s,s.return)}var y=s.sibling;if(y!==null){y.return=s.return,_e=y;break e}_e=s.return}}var p=t.current;for(_e=p;_e!==null;){a=_e;var m=a.child;if((a.subtreeFlags&2064)!==0&&m!==null)m.return=a,_e=m;else e:for(a=p;_e!==null;){if(o=_e,(o.flags&2048)!==0)try{switch(o.tag){case 0:case 11:case 15:Vc(9,o)}}catch(T){yt(o,o.return,T)}if(o===a){_e=null;break e}var _=o.sibling;if(_!==null){_.return=o.return,_e=_;break e}_e=o.return}}if(Ye=r,Tr(),Ei&&typeof Ei.onPostCommitFiberRoot=="function")try{Ei.onPostCommitFiberRoot(Uc,t)}catch{}i=!0}return i}finally{Ke=n,jn.transition=e}}return!1}function f0(t,e,n){e=ia(n,e),e=Hv(t,e,1),t=yr(t,e,1),e=un(),t!==null&&(Ho(t,1,e),Mn(t,e))}function yt(t,e,n){if(t.tag===3)f0(t,t,n);else for(;e!==null;){if(e.tag===3){f0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(xr===null||!xr.has(i))){t=ia(n,t),t=Gv(e,t,1),e=yr(e,t,1),t=un(),e!==null&&(Ho(e,1,t),Mn(e,t));break}}e=e.return}}function WM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=un(),t.pingedLanes|=t.suspendedLanes&n,Ot===t&&(Gt&n)===n&&(Pt===4||Pt===3&&(Gt&130023424)===Gt&&500>St()-Cp?es(t,0):Rp|=n),Mn(t,e)}function ly(t,e){e===0&&((t.mode&1)===0?e=1:(e=Bl,Bl<<=1,(Bl&130023424)===0&&(Bl=4194304)));var n=un();t=Hi(t,e),t!==null&&(Ho(t,e,n),Mn(t,n))}function jM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),ly(t,n)}function XM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ce(314))}i!==null&&i.delete(e),ly(t,n)}var cy;cy=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||xn.current)yn=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return yn=!1,IM(t,e,n);yn=(t.flags&131072)!==0}else yn=!1,ct&&(e.flags&1048576)!==0&&pv(e,bc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;oc(t,e),t=e.pendingProps;var r=Qs(e,en.current);Js(e,n),r=Sp(null,e,i,t,r,n);var s=bp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,_n(i)?(s=!0,Mc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,vp(e),r.updater=Gc,e.stateNode=r,r._reactInternals=e,Id(e,i,t,n),e=Od(null,e,i,!0,s,n)):(e.tag=0,ct&&s&&up(e),cn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(oc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=YM(i),t=si(i,t),r){case 0:e=Ud(null,e,i,t,n);break e;case 1:e=r0(null,e,i,t,n);break e;case 11:e=n0(null,e,i,t,n);break e;case 14:e=i0(null,e,i,si(i.type,t),n);break e}throw Error(ce(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),Ud(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),r0(t,e,i,r,n);case 3:e:{if(Xv(e),t===null)throw Error(ce(387));i=e.pendingProps,s=e.memoizedState,r=s.element,xv(t,e),Tc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ia(Error(ce(423)),e),e=s0(t,e,i,n,r);break e}else if(i!==r){r=ia(Error(ce(424)),e),e=s0(t,e,i,n,r);break e}else for(Cn=vr(e.stateNode.containerInfo.firstChild),Pn=e,ct=!0,oi=null,n=vv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ea(),i===r){e=Gi(t,e,n);break e}cn(t,e,i,n)}e=e.child}return e;case 5:return _v(e),t===null&&Pd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Ed(i,r)?a=null:s!==null&&Ed(i,s)&&(e.flags|=32),jv(t,e),cn(t,e,a,n),e.child;case 6:return t===null&&Pd(e),null;case 13:return qv(t,e,n);case 4:return yp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ta(e,null,i,n):cn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),n0(t,e,i,r,n);case 7:return cn(t,e,e.pendingProps,n),e.child;case 8:return cn(t,e,e.pendingProps.children,n),e.child;case 12:return cn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,st(wc,i._currentValue),i._currentValue=a,s!==null)if(ui(s.value,a)){if(s.children===r.children&&!xn.current){e=Gi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=zi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Ld(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ce(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Ld(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}cn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Js(e,n),r=Xn(r),i=i(r),e.flags|=1,cn(t,e,i,n),e.child;case 14:return i=e.type,r=si(i,e.pendingProps),r=si(i.type,r),i0(t,e,i,r,n);case 15:return Vv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:si(i,r),oc(t,e),e.tag=1,_n(i)?(t=!0,Mc(e)):t=!1,Js(e,n),Bv(e,i,r),Id(e,i,r,n),Od(null,e,i,!0,t,n);case 19:return Yv(t,e,n);case 22:return Wv(t,e,n)}throw Error(ce(156,e.tag))};function uy(t,e){return k0(t,e)}function qM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,e,n,i){return new qM(t,e,n,i)}function Ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function YM(t){if(typeof t=="function")return Ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===$d)return 11;if(t===Qd)return 14}return 2}function Mr(t,e){var n=t.alternate;return n===null?(n=Wn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function uc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Ip(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Us:return ts(n.children,r,s,e);case Kd:a=8,r|=8;break;case id:return t=Wn(12,n,e,r|2),t.elementType=id,t.lanes=s,t;case rd:return t=Wn(13,n,e,r),t.elementType=rd,t.lanes=s,t;case sd:return t=Wn(19,n,e,r),t.elementType=sd,t.lanes=s,t;case _0:return jc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case y0:a=10;break e;case x0:a=9;break e;case $d:a=11;break e;case Qd:a=14;break e;case lr:a=16,i=null;break e}throw Error(ce(130,t==null?t:typeof t,""))}return e=Wn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ts(t,e,n,i){return t=Wn(7,t,i,e),t.lanes=n,t}function jc(t,e,n,i){return t=Wn(22,t,i,e),t.elementType=_0,t.lanes=n,t.stateNode={isHidden:!1},t}function ed(t,e,n){return t=Wn(6,t,null,e),t.lanes=n,t}function td(t,e,n){return e=Wn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function ZM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zh(0),this.expirationTimes=zh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Dp(t,e,n,i,r,s,a,o,l){return t=new ZM(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Wn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},vp(s),t}function JM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ds,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function hy(t){if(!t)return br;t=t._reactInternals;e:{if(ls(t)!==t||t.tag!==1)throw Error(ce(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(_n(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ce(171))}if(t.tag===1){var n=t.type;if(_n(n))return hv(t,n,e)}return e}function dy(t,e,n,i,r,s,a,o,l){return t=Dp(n,i,!0,t,r,s,a,o,l),t.context=hy(null),n=t.current,i=un(),r=_r(n),s=zi(i,r),s.callback=e??null,yr(n,s,r),t.current.lanes=r,Ho(t,r,i),Mn(t,i),t}function Xc(t,e,n,i){var r=e.current,s=un(),a=_r(r);return n=hy(n),e.context===null?e.context=n:e.pendingContext=n,e=zi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=yr(r,e,a),t!==null&&(ci(t,r,a,s),rc(t,r,a)),a}function Dc(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function m0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Up(t,e){m0(t,e),(t=t.alternate)&&m0(t,e)}function KM(){return null}var py=typeof reportError=="function"?reportError:function(t){console.error(t)};function Op(t){this._internalRoot=t}qc.prototype.render=Op.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ce(409));Xc(t,e,null,null)};qc.prototype.unmount=Op.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;as(function(){Xc(null,t,null,null)}),e[Bi]=null}};function qc(t){this._internalRoot=t}qc.prototype.unstable_scheduleHydration=function(t){if(t){var e=W0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ur.length&&e!==0&&e<ur[n].priority;n++);ur.splice(n,0,t),n===0&&X0(t)}};function kp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Yc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function g0(){}function $M(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Dc(a);s.call(c)}}var a=dy(e,i,t,0,null,!1,!1,"",g0);return t._reactRootContainer=a,t[Bi]=a.current,No(t.nodeType===8?t.parentNode:t),as(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Dc(l);o.call(c)}}var l=Dp(t,0,!1,null,null,!1,!1,"",g0);return t._reactRootContainer=l,t[Bi]=l.current,No(t.nodeType===8?t.parentNode:t),as(function(){Xc(e,l,n,i)}),l}function Zc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Dc(a);o.call(l)}}Xc(e,a,t,r)}else a=$M(n,e,t,r,i);return Dc(a)}G0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=po(e.pendingLanes);n!==0&&(np(e,n|1),Mn(e,St()),(Ye&6)===0&&(ra=St()+500,Tr()))}break;case 13:as(function(){var i=Hi(t,1);if(i!==null){var r=un();ci(i,t,1,r)}}),Up(t,1)}};ip=function(t){if(t.tag===13){var e=Hi(t,134217728);if(e!==null){var n=un();ci(e,t,134217728,n)}Up(t,134217728)}};V0=function(t){if(t.tag===13){var e=_r(t),n=Hi(t,e);if(n!==null){var i=un();ci(n,t,e,i)}Up(t,e)}};W0=function(){return Ke};j0=function(t,e){var n=Ke;try{return Ke=t,e()}finally{Ke=n}};md=function(t,e,n){switch(e){case"input":if(ld(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Fc(i);if(!r)throw Error(ce(90));S0(i),ld(i,r)}}}break;case"textarea":w0(t,n);break;case"select":e=n.value,e!=null&&Xs(t,!!n.multiple,e,!1)}};L0=Pp;N0=as;var QM={usingClientEntryPoint:!1,Events:[Vo,Fs,Fc,C0,P0,Pp]},lo={findFiberByHostInstance:Kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},eS={bundleType:lo.bundleType,version:lo.version,rendererPackageName:lo.rendererPackageName,rendererConfig:lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Vi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=U0(t),t===null?null:t.stateNode},findFiberByHostInstance:lo.findFiberByHostInstance||KM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(co=__REACT_DEVTOOLS_GLOBAL_HOOK__,!co.isDisabled&&co.supportsFiber))try{Uc=co.inject(eS),Ei=co}catch{}var co;In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=QM;In.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kp(e))throw Error(ce(200));return JM(t,e,null,n)};In.createRoot=function(t,e){if(!kp(t))throw Error(ce(299));var n=!1,i="",r=py;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Dp(t,1,!1,null,null,n,!1,i,r),t[Bi]=e.current,No(t.nodeType===8?t.parentNode:t),new Op(e)};In.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ce(188)):(t=Object.keys(t).join(","),Error(ce(268,t)));return t=U0(e),t=t===null?null:t.stateNode,t};In.flushSync=function(t){return as(t)};In.hydrate=function(t,e,n){if(!Yc(e))throw Error(ce(200));return Zc(null,t,e,!0,n)};In.hydrateRoot=function(t,e,n){if(!kp(t))throw Error(ce(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=py;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=dy(e,null,t,1,n??null,r,!1,s,a),t[Bi]=e.current,No(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new qc(e)};In.render=function(t,e,n){if(!Yc(e))throw Error(ce(200));return Zc(null,t,e,!1,n)};In.unmountComponentAtNode=function(t){if(!Yc(t))throw Error(ce(40));return t._reactRootContainer?(as(function(){Zc(null,null,t,!1,function(){t._reactRootContainer=null,t[Bi]=null})}),!0):!1};In.unstable_batchedUpdates=Pp;In.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Yc(n))throw Error(ce(200));if(t==null||t._reactInternals===void 0)throw Error(ce(38));return Zc(t,e,n,!1,i)};In.version="18.3.1-next-f1338f8080-20240426"});var vy=Ii((Xw,gy)=>{"use strict";function my(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(my)}catch(t){console.error(t)}}my(),gy.exports=fy()});var xy=Ii(zp=>{"use strict";var yy=vy();zp.createRoot=yy.createRoot,zp.hydrateRoot=yy.hydrateRoot;var qw});var S_=Ii(vh=>{"use strict";var Cw=$a(),Pw=Symbol.for("react.element"),Lw=Symbol.for("react.fragment"),Nw=Object.prototype.hasOwnProperty,Iw=Cw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Dw={key:!0,ref:!0,__self:!0,__source:!0};function M_(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Nw.call(e,i)&&!Dw.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Pw,type:t,key:s,ref:a,props:r,_owner:Iw.current}}vh.Fragment=Lw;vh.jsx=M_;vh.jsxs=M_});var _l=Ii((RT,b_)=>{"use strict";b_.exports=S_()});var A_=qr(xy());var Le=qr($a());var _y=qr($a());function My(t,e){let[n,i]=(0,_y.useState)(()=>{try{let s=window.localStorage.getItem(t);if(s)return JSON.parse(s)}catch{}return e});return[n,s=>{i(s);try{window.localStorage.setItem(t,JSON.stringify(s))}catch{}},{ready:!0,message:""}]}var Jc=[{id:"koko",name:"\u0643\u0648\u0643\u0648",tag:"\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u060C \u0645\u062A\u0648\u0627\u0632\u0646\u0629",color:"#73a89a",speed:0,handling:0,nitro:0,price:0},{id:"rocket",name:"\u0627\u0644\u0635\u0627\u0631\u0648\u062E",tag:"\u0623\u0633\u0631\u0639 \u0639\u0631\u0628\u064A\u0629\u060C \u0628\u0633 \u062A\u062D\u0643\u0645\u0647\u0627 \u062A\u0642\u064A\u0644",color:"#ed313e",speed:3,handling:-1,nitro:1,price:1200},{id:"tiger",name:"\u0627\u0644\u0646\u0645\u0631",tag:"\u062A\u062D\u0643\u0645 \u0633\u0631\u064A\u0639 \u0641\u064A \u0627\u0644\u0632\u062D\u0645\u0629",color:"#d98324",speed:1,handling:3,nitro:0,price:1400},{id:"shadow",name:"\u0627\u0644\u0638\u0644",tag:"\u0623\u0642\u0648\u0649 \u0639\u0631\u0628\u064A\u0629 \u0641\u064A \u0627\u0644\u062C\u0631\u0627\u062C",color:"#6b7f8a",speed:2,handling:2,nitro:2,price:2600}],Sy=["#73a89a","#ed313e","#d98324","#4d7ea8","#3a3437","#e8e2da"],Fp=["#e8e2da","#161214","#c9a227","#ed313e","#4d7ea8"],by=["\u0628\u062F\u0648\u0646","\u0635\u063A\u064A\u0631","\u0643\u0628\u064A\u0631"],Bp=[{key:"engine",name:"\u0627\u0644\u0645\u062D\u0631\u0643",desc:"\u0633\u0631\u0639\u0629 \u0642\u0635\u0648\u0649 \u0623\u0639\u0644\u0649 \u0648\u0633\u062D\u0628 \u0623\u0642\u0648\u0649",max:5,costs:[300,600,1200,2e3,3200]},{key:"nitro",name:"\u0627\u0644\u0646\u0627\u064A\u062A\u0631\u0648",desc:"\u062A\u0627\u0646\u0643 \u0623\u0643\u0628\u0631 \u0648\u062F\u0641\u0639\u0629 \u0623\u0642\u0648\u0649",max:5,costs:[350,700,1300,2100,3300]},{key:"brake",name:"\u0627\u0644\u0641\u0631\u0627\u0645\u0644",desc:"\u062A\u062D\u0643\u0645 \u0623\u0633\u0631\u0639 \u0648\u0641\u0631\u0645\u0644\u0629 \u0623\u0642\u0631\u0628",max:5,costs:[250,500,1e3,1800,2800]}],$c=[{id:"coins50",title:"\u0627\u062C\u0645\u0639 50 \u0639\u0645\u0644\u0629 \u0641\u064A \u0644\u0641\u0629 \u0648\u0627\u062D\u062F\u0629",metric:"coins",target:50,reward:350},{id:"dist1000",title:"\u0627\u0645\u0634\u064A 1000 \u0645\u062A\u0631 \u0641\u064A \u0644\u0641\u0629 \u0648\u0627\u062D\u062F\u0629",metric:"distance",target:1e3,reward:400},{id:"near10",title:"\u0639\u062F\u0651\u064A 10 \u0639\u0631\u0628\u064A\u0627\u062A \u0642\u0631\u064A\u0628\u0629 \u0645\u0646\u0643 \u0641\u064A \u0644\u0641\u0629",metric:"nearMisses",target:10,reward:300},{id:"score3000",title:"\u0627\u0639\u0645\u0644 3000 \u0646\u0642\u0637\u0629 \u0641\u064A \u0644\u0641\u0629 \u0648\u0627\u062D\u062F\u0629",metric:"score",target:3e3,reward:400}],Hp=[300,400,500,600,800,1200,2e3],Kc=[{id:"day",name:"\u0646\u0647\u0627\u0631",desc:"\u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0639\u0627\u062F\u064A",night:!1,density:1,boost:1},{id:"night",name:"\u0644\u064A\u0644",desc:"\u0646\u0642\u0637 \xD72",night:!0,density:1,boost:2},{id:"rush",name:"\u0632\u062D\u0645\u0629",desc:"\u0639\u0631\u0628\u064A\u0627\u062A \u0623\u0643\u062A\u0631 \u0648\u0646\u0642\u0637 \xD71.5",night:!1,density:1.7,boost:1.5}];function tS(t){return Kc.find(e=>e.id===t)||Kc[0]}var Ar={v:3,coins:500,best:0,bestDistance:0,bestRun:null,car:"koko",cars:["koko"],paint:{},wheels:{},spoiler:{},up:{engine:0,nitro:0,brake:0},control:"buttons",camera:"behind",mode:"day",modeBest:{},sound:!0,runs:0,totalDistance:0,lastDaily:"",dailyStreak:0,missions:{date:"",done:{}},seenIntro:!1};function jo(t){return Jc.find(e=>e.id===t)||Jc[0]}function Qc(t,e){return t.paint[e]||jo(e).color}function Gp(t,e){return t.wheels[e]||Fp[0]}function Vp(t,e){return t.spoiler[e]??0}function wy(t){let e=jo(t.car),n=tS(t.mode);return{night:n.night,density:n.density,boost:n.boost,maxSpeed:430+e.speed*32+t.up.engine*34,accel:165+t.up.engine*16,steer:300+e.handling*28+t.up.brake*30,brake:540+t.up.brake*60,nitroCap:60+e.nitro*20+t.up.nitro*26,color:Qc(t,t.car),wheel:Gp(t,t.car),spoiler:Vp(t,t.car),sound:t.sound,camera:t.camera,bestDistance:t.bestDistance}}function eu(t,e){return e>=t.max?null:t.costs[e]??null}function tu(){let t=new Date;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function Ey(){let t=new Date;return t.setDate(t.getDate()-1),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var Kx=1,nS=2,Zi=3,kr=0,bn=1;var Tm=2;var fs=100;var Af=204,Rf=205;var Am=0,iS=1,rS=2,Ur=0,sS=1,aS=2,oS=3,Rm=4,lS=5,cS=6;var $x=300,Aa=301,Ra=302,sl=303,Cf=304,hh=306,Ca=1e3,Ki=1001,Pf=1002,pn=1003,Ty=1004;var Wp=1005;var fi=1006,uS=1007;var Iu=1008;var ys=1009;var Cm=1012,Qx=1013,Ir=1014,Dr=1015,al=1016,e_=1017,t_=1018,xs=1020;var Zn=1023;var _s=1026,Pa=1027;var n_=1029;var i_=1031,r_=1033,jp=33776,Xp=33777,qp=33778,Yp=33779,Ay=35840,Ry=35841,Cy=35842,Py=35843,s_=36196,Ly=37492,Ny=37496,Iy=37808,Dy=37809,Uy=37810,Oy=37811,ky=37812,zy=37813,Fy=37814,By=37815,Hy=37816,Gy=37817,Vy=37818,Wy=37819,jy=37820,Xy=37821,Zp=36492,qy=36494,Yy=36495;var Zy=36284,Jy=36285,Ky=36286;var Du=2300,Uu=2301,Jp=2302,$y=2400,Qy=2401,ex=2402;var a_=3e3,Ms=3001;var Ri="",Lt="srgb",$i="srgb-linear",Pm="display-p3",dh="display-p3-linear",Ou="linear",lt="srgb",ku="rec709",zu="p3";var oa=7680;var tx=35044;var nx="300 es",Lf=1035,La=2e3,Fu=2001,zr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(n);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nu=Math.PI/180,Bu=180/Math.PI;function Ba(){let t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(tn[255&t]+tn[t>>8&255]+tn[t>>16&255]+tn[t>>24&255]+"-"+tn[255&e]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[63&n|128]+tn[n>>8&255]+"-"+tn[n>>16&255]+tn[n>>24&255]+tn[255&i]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function zt(t,e,n){return Math.max(e,Math.min(n,t))}function hS(t,e){return(t%e+e)%e}function Kp(t,e,n){return(1-n)*t+n*e}function ix(t){return(t&t-1)==0&&t!==0}function Nf(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Xo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Sn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}var ue=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class t{constructor(e,n,i,r,s,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],v=i[8],x=r[0],g=r[3],y=r[6],p=r[1],m=r[4],_=r[7],T=r[2],w=r[5],b=r[8];return s[0]=a*x+o*p+l*T,s[3]=a*g+o*m+l*w,s[6]=a*y+o*_+l*b,s[1]=c*x+u*p+d*T,s[4]=c*g+u*m+d*w,s[7]=c*y+u*_+d*b,s[2]=h*x+f*p+v*T,s[5]=h*g+f*m+v*w,s[8]=h*y+f*_+v*b,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,v=n*d+i*h+r*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=f*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply($p.makeScale(e,n)),this}rotate(e){return this.premultiply($p.makeRotation(-e)),this}translate(e,n){return this.premultiply($p.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$p=new Ve;function o_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Hu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function dS(){let t=Hu("canvas");return t.style.display="block",t}var rx={};function el(t){t in rx||(rx[t]=!0,console.warn(t))}var sx=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ax=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),nu={[$i]:{transfer:Ou,primaries:ku,toReference:t=>t,fromReference:t=>t},[Lt]:{transfer:lt,primaries:ku,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[dh]:{transfer:Ou,primaries:zu,toReference:t=>t.applyMatrix3(ax),fromReference:t=>t.applyMatrix3(sx)},[Pm]:{transfer:lt,primaries:zu,toReference:t=>t.convertSRGBToLinear().applyMatrix3(ax),fromReference:t=>t.applyMatrix3(sx).convertLinearToSRGB()}},pS=new Set([$i,dh]),et={enabled:!0,_workingColorSpace:$i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!pS.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=nu[e].toReference;return(0,nu[n].fromReference)(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return nu[t].primaries},getTransfer:function(t){return t===Ri?Ou:nu[t].transfer}};function Ea(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function Qp(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}var la,Gu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{la===void 0&&(la=Hu("canvas")),la.width=e.width,la.height=e.height;let i=la.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=la}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Hu("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ea(s[a]/255);return i.putImageData(r,0,0),n}if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(255*Ea(n[i]/255)):n[i]=Ea(n[i]);return{data:n,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fS=0,Vu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fS++}),this.uuid=Ba(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ef(r[a].image)):s.push(ef(r[a]))}else s=ef(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function ef(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Gu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mS=0,On=class t extends zr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=t.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=Ba(),this.name="",this.source=new Vu(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(el("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ms?Lt:Ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ca:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Pf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ca:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Pf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return el("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Lt?Ms:a_}set encoding(e){el("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ms?Lt:Ri}};On.DEFAULT_IMAGE=null,On.DEFAULT_MAPPING=$x,On.DEFAULT_ANISOTROPY=1;var Et=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],v=l[9],x=l[2],g=l[6],y=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(v+g)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let m=(c+1)/2,_=(f+1)/2,T=(y+1)/2,w=(u+h)/4,b=(d+x)/4,C=(v+g)/4;return m>_&&m>T?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=w/i,s=b/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=w/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=b/s,r=C/s),this.set(i,r,s,n),this}let p=Math.sqrt((g-v)*(g-v)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(p)<.001&&(p=1),this.x=(g-v)/p,this.y=(d-x)/p,this.z=(h-u)/p,this.w=Math.acos((c+f+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},If=class extends zr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Et(0,0,e,n),this.scissorTest=!1,this.viewport=new Et(0,0,e,n);let r={width:e,height:n,depth:1};i.encoding!==void 0&&(el("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ms?Lt:Ri),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new On(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){this.width===e&&this.height===n&&this.depth===i||(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Vu(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class extends If{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Wu=class extends On{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Df=class extends On{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],f=s[a+1],v=s[a+2],x=s[a+3];if(o===0)return e[n+0]=l,e[n+1]=c,e[n+2]=u,void(e[n+3]=d);if(o===1)return e[n+0]=h,e[n+1]=f,e[n+2]=v,void(e[n+3]=x);if(d!==x||l!==h||c!==f||u!==v){let g=1-o,y=l*h+c*f+u*v+d*x,p=y>=0?1:-1,m=1-y*y;if(m>Number.EPSILON){let T=Math.sqrt(m),w=Math.atan2(T,y*p);g=Math.sin(g*w)/T,o=Math.sin(o*w)/T}let _=o*p;if(l=l*g+h*_,c=c*g+f*_,u=u*g+v*_,d=d*g+x*_,g===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],f=s[a+2],v=s[a+3];return e[n]=o*v+u*d+l*f-c*h,e[n+1]=l*v+u*h+c*d-o*f,e[n+2]=c*v+u*f+o*h-l*d,e[n+3]=u*v-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),f=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d-h*f*v;break;case"YXZ":this._x=h*u*d+c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d+h*f*v;break;case"ZXY":this._x=h*u*d-c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d-h*f*v;break;case"ZYX":this._x=h*u*d-c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d+h*f*v;break;case"YZX":this._x=h*u*d+c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d-h*f*v;break;case"XZY":this._x=h*u*d-c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d+h*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-n;return this._w=f*a+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-n)*u)/c,h=Math.sin(n*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ox.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ox.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tf.copy(this).projectOnVector(e),this.sub(tf)}reflect(e){return this.sub(tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,4*n)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,3*n)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tf=new R,ox=new kn,gi=class{constructor(e=new R(1/0,1/0,1/0),n=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(hi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(hi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=hi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(s,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),iu.copy(i.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),ru.subVectors(this.max,qo),ca.subVectors(e.a,qo),ua.subVectors(e.b,qo),ha.subVectors(e.c,qo),Rr.subVectors(ua,ca),Cr.subVectors(ha,ua),cs.subVectors(ca,ha);let n=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-cs.z,cs.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,cs.z,0,-cs.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-cs.y,cs.x,0];return!!nf(n,ca,ua,ha,ru)&&(n=[1,0,0,0,1,0,0,0,1],!!nf(n,ca,ua,ha,ru)&&(su.crossVectors(Rr,Cr),n=[su.x,su.y,su.z],nf(n,ca,ua,ha,ru)))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(hi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wi=[new R,new R,new R,new R,new R,new R,new R,new R],hi=new R,iu=new gi,ca=new R,ua=new R,ha=new R,Rr=new R,Cr=new R,cs=new R,qo=new R,ru=new R,su=new R,us=new R;function nf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){us.fromArray(t,s);let o=r.x*Math.abs(us.x)+r.y*Math.abs(us.y)+r.z*Math.abs(us.z),l=e.dot(us),c=n.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gS=new gi,Yo=new R,rf=new R,vi=class{constructor(e=new R,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):gS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let n=Yo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=.5*(i-this.radius);this.center.addScaledVector(Yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(rf)),this.expandByPoint(Yo.copy(e.center).sub(rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new R,sf=new R,au=new R,Pr=new R,af=new R,ou=new R,of=new R,Na=class{constructor(e=new R,n=new R(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,n),ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){sf.copy(e).add(n).multiplyScalar(.5),au.copy(n).sub(e).normalize(),Pr.copy(this.origin).sub(sf);let s=.5*e.distanceTo(n),a=-this.direction.dot(au),o=Pr.dot(this.direction),l=-Pr.dot(au),c=Pr.lengthSq(),u=Math.abs(1-a*a),d,h,f,v;if(u>0)if(d=a*l-o,h=a*o-l,v=s*u,d>=0)if(h>=-v)if(h<=v){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-v?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=v?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(sf).addScaledVector(au,h),f}intersectSphere(e,n){ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0?!0:e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,n)))}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,n,i,r,s){af.subVectors(n,e),ou.subVectors(i,e),of.crossVectors(af,ou);let a,o=this.direction.dot(of);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Pr.subVectors(this.origin,e);let l=a*this.direction.dot(ou.crossVectors(Pr,ou));if(l<0)return null;let c=a*this.direction.dot(af.cross(Pr));if(c<0||l+c>o)return null;let u=-a*Pr.dot(of);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class t{constructor(e,n,i,r,s,a,o,l,c,u,d,h,f,v,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,d,h,f,v,x,g)}set(e,n,i,r,s,a,o,l,c,u,d,h,f,v,x,g){let y=this.elements;return y[0]=e,y[4]=n,y[8]=i,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=u,y[10]=d,y[14]=h,y[3]=f,y[7]=v,y[11]=x,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/da.setFromMatrixColumn(e,0).length(),s=1/da.setFromMatrixColumn(e,1).length(),a=1/da.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,f=a*d,v=o*u,x=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=f+v*c,n[5]=h-x*c,n[9]=-o*l,n[2]=x-h*c,n[6]=v+f*c,n[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,v=c*u,x=c*d;n[0]=h+x*o,n[4]=v*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=f*o-v,n[6]=x+h*o,n[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,v=c*u,x=c*d;n[0]=h-x*o,n[4]=-a*d,n[8]=v+f*o,n[1]=f+v*o,n[5]=a*u,n[9]=x-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,v=o*u,x=o*d;n[0]=l*u,n[4]=v*c-f,n[8]=h*c+x,n[1]=l*d,n[5]=x*c+h,n[9]=f*c-v,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,v=o*l,x=o*c;n[0]=l*u,n[4]=x-h*d,n[8]=v*d+f,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*d+v,n[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,f=a*c,v=o*l,x=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+x,n[5]=a*u,n[9]=f*d-v,n[2]=v*d-f,n[6]=o*u,n[10]=x*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vS,e,yS)}lookAt(e,n,i){let r=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Lr.crossVectors(i,Dn),Lr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Lr.crossVectors(i,Dn)),Lr.normalize(),lu.crossVectors(Dn,Lr),r[0]=Lr.x,r[4]=lu.x,r[8]=Dn.x,r[1]=Lr.y,r[5]=lu.y,r[9]=Dn.y,r[2]=Lr.z,r[6]=lu.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],v=i[2],x=i[6],g=i[10],y=i[14],p=i[3],m=i[7],_=i[11],T=i[15],w=r[0],b=r[4],C=r[8],L=r[12],D=r[1],Z=r[5],P=r[9],j=r[13],Y=r[2],le=r[6],me=r[10],ie=r[14],$=r[3],re=r[7],V=r[11],K=r[15];return s[0]=a*w+o*D+l*Y+c*$,s[4]=a*b+o*Z+l*le+c*re,s[8]=a*C+o*P+l*me+c*V,s[12]=a*L+o*j+l*ie+c*K,s[1]=u*w+d*D+h*Y+f*$,s[5]=u*b+d*Z+h*le+f*re,s[9]=u*C+d*P+h*me+f*V,s[13]=u*L+d*j+h*ie+f*K,s[2]=v*w+x*D+g*Y+y*$,s[6]=v*b+x*Z+g*le+y*re,s[10]=v*C+x*P+g*me+y*V,s[14]=v*L+x*j+g*ie+y*K,s[3]=p*w+m*D+_*Y+T*$,s[7]=p*b+m*Z+_*le+T*re,s[11]=p*C+m*P+_*me+T*V,s[15]=p*L+m*j+_*ie+T*K,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14];return e[3]*(+s*l*d-r*c*d-s*o*h+i*c*h+r*o*f-i*l*f)+e[7]*(+n*l*f-n*c*h+s*a*h-r*a*f+r*c*u-s*l*u)+e[11]*(+n*c*d-n*o*f-s*a*d+i*a*f+s*o*u-i*c*u)+e[15]*(-r*o*u-n*l*d+n*o*h+r*a*d-i*a*h+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],v=e[12],x=e[13],g=e[14],y=e[15],p=d*g*c-x*h*c+x*l*f-o*g*f-d*l*y+o*h*y,m=v*h*c-u*g*c-v*l*f+a*g*f+u*l*y-a*h*y,_=u*x*c-v*d*c+v*o*f-a*x*f-u*o*y+a*d*y,T=v*d*l-u*x*l-v*o*h+a*x*h+u*o*g-a*d*g,w=n*p+i*m+r*_+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=p*b,e[1]=(x*h*s-d*g*s-x*r*f+i*g*f+d*r*y-i*h*y)*b,e[2]=(o*g*s-x*l*s+x*r*c-i*g*c-o*r*y+i*l*y)*b,e[3]=(d*l*s-o*h*s-d*r*c+i*h*c+o*r*f-i*l*f)*b,e[4]=m*b,e[5]=(u*g*s-v*h*s+v*r*f-n*g*f-u*r*y+n*h*y)*b,e[6]=(v*l*s-a*g*s-v*r*c+n*g*c+a*r*y-n*l*y)*b,e[7]=(a*h*s-u*l*s+u*r*c-n*h*c-a*r*f+n*l*f)*b,e[8]=_*b,e[9]=(v*d*s-u*x*s-v*i*f+n*x*f+u*i*y-n*d*y)*b,e[10]=(a*x*s-v*o*s+v*i*c-n*x*c-a*i*y+n*o*y)*b,e[11]=(u*o*s-a*d*s-u*i*c+n*d*c+a*i*f-n*o*f)*b,e[12]=T*b,e[13]=(u*x*r-v*d*r+v*i*h-n*x*h-u*i*g+n*d*g)*b,e[14]=(v*o*r-a*x*r-v*i*l+n*x*l+a*i*g-n*o*g)*b,e[15]=(a*d*r-u*o*r+u*i*l-n*d*l-a*i*h+n*o*h)*b,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,v=s*d,x=a*u,g=a*d,y=o*d,p=l*c,m=l*u,_=l*d,T=i.x,w=i.y,b=i.z;return r[0]=(1-(x+y))*T,r[1]=(f+_)*T,r[2]=(v-m)*T,r[3]=0,r[4]=(f-_)*w,r[5]=(1-(h+y))*w,r[6]=(g+p)*w,r[7]=0,r[8]=(v+m)*b,r[9]=(g-p)*b,r[10]=(1-(h+x))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=da.set(r[0],r[1],r[2]).length(),a=da.set(r[4],r[5],r[6]).length(),o=da.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],di.copy(this);let l=1/s,c=1/a,u=1/o;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=c,di.elements[5]*=c,di.elements[6]*=c,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,n.setFromRotationMatrix(di),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),h=(i+r)/(i-r),f,v;if(o===La)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==Fu)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),v=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=2e3){let l=this.elements,c=1/(n-e),u=1/(i-r),d=1/(a-s),h=(n+e)*c,f=(i+r)*u,v,x;if(o===La)v=(a+s)*d,x=-2*d;else{if(o!==Fu)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=s*d,x=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},da=new R,di=new De,vS=new R(0,0,0),yS=new R(1,1,1),Lr=new R,lu=new R,Dn=new R,lx=new De,cx=new kn,Ss=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return lx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lx,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return cx.setFromEuler(this),this.setFromQuaternion(cx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ss.DEFAULT_ORDER="XYZ";var ju=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},xS=0,ux=new R,pa=new kn,Xi=new De,cu=new R,Zo=new R,_S=new R,MS=new kn,hx=new R(1,0,0),dx=new R(0,1,0),px=new R(0,0,1),SS={type:"added"},bS={type:"removed"},Tt=class t extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xS++}),this.uuid=Ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new R,n=new Ss,i=new kn,r=new R(1,1,1);n._onChange((function(){i.setFromEuler(n,!1)})),i._onChange((function(){n.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Ve}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return pa.setFromAxisAngle(e,n),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,n){return pa.setFromAxisAngle(e,n),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(hx,e)}rotateY(e){return this.rotateOnAxis(dx,e)}rotateZ(e){return this.rotateOnAxis(px,e)}translateOnAxis(e,n){return ux.copy(e).applyQuaternion(this.quaternion),this.position.add(ux.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(hx,e)}translateY(e){return this.translateOnAxis(dx,e)}translateZ(e){return this.translateOnAxis(px,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?cu.copy(e):cu.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Zo,cu,this.up):Xi.lookAt(cu,Zo,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),pa.setFromRotationMatrix(Xi),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(SS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(bS)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,_S),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,MS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++){let s=n[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new R(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new R,qi=new R,lf=new R,Yi=new R,fa=new R,ma=new R,fx=new R,cf=new R,uf=new R,hf=new R,uu=!1,vs=class t{constructor(e=new R,n=new R,i=new R){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),pi.subVectors(e,n),r.cross(pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){pi.subVectors(r,n),qi.subVectors(i,n),lf.subVectors(e,n);let a=pi.dot(pi),o=pi.dot(qi),l=pi.dot(lf),c=qi.dot(qi),u=qi.dot(lf),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,v=(a*u-o*l)*h;return s.set(1-f-v,v,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Yi)!==null&&Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getUV(e,n,i,r,s,a,o,l){return uu===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),uu=!0),this.getInterpolation(e,n,i,r,s,a,o,l)}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static isFrontFacing(e,n,i,r){return pi.subVectors(i,n),qi.subVectors(e,n),pi.cross(qi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),.5*pi.cross(qi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return uu===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),uu=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;fa.subVectors(r,i),ma.subVectors(s,i),cf.subVectors(e,i);let l=fa.dot(cf),c=ma.dot(cf);if(l<=0&&c<=0)return n.copy(i);uf.subVectors(e,r);let u=fa.dot(uf),d=ma.dot(uf);if(u>=0&&d<=u)return n.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(fa,a);hf.subVectors(e,s);let f=fa.dot(hf),v=ma.dot(hf);if(v>=0&&f<=v)return n.copy(s);let x=f*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(ma,o);let g=u*v-f*d;if(g<=0&&d-u>=0&&f-v>=0)return fx.subVectors(s,r),o=(d-u)/(d-u+(f-v)),n.copy(r).addScaledVector(fx,o);let y=1/(g+x+h);return a=x*y,o=h*y,n.copy(i).addScaledVector(fa,a).addScaledVector(ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},l_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},hu={h:0,s:0,l:0};function df(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}var Pe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=et.workingColorSpace){return this.r=e,this.g=n,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=et.workingColorSpace){if(e=hS(e,1),n=zt(n,0,1),i=zt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=df(a,s,e+1/3),this.g=df(a,s,e),this.b=df(a,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,n=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Lt){let i=l_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}copyLinearToSRGB(e){return this.r=Qp(e.r),this.g=Qp(e.g),this.b=Qp(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return et.fromWorkingColorSpace(nn.copy(this),e),65536*Math.round(zt(255*nn.r,0,255))+256*Math.round(zt(255*nn.g,0,255))+Math.round(zt(255*nn.b,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=et.workingColorSpace){et.fromWorkingColorSpace(nn.copy(this),n);let i=nn.r,r=nn.g,s=nn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=et.workingColorSpace){return et.fromWorkingColorSpace(nn.copy(this),n),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Lt){et.fromWorkingColorSpace(nn.copy(this),e);let n=nn.r,i=nn.g,r=nn.b;return e!==Lt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*n)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,n,i){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+n,Nr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Nr),e.getHSL(hu);let i=Kp(Nr.h,hu.h,n),r=Kp(Nr.s,hu.s,n),s=Kp(Nr.l,hu.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Pe;Pe.NAMES=l_;var wS=0,Fr=class extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=Ba(),this.name="",this.type="Material",this.blending=1,this.side=kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Rf,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i:console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`)}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==kr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Af&&(i.blendSrc=this.blendSrc),this.blendDst!==Rf&&(i.blendDst=this.blendDst),this.blendEquation!==fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==oa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==oa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jn=class extends Fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kw=ES();function ES(){let t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(8388608&c)==0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var wt=new R,du=new ue,Ft=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=tx,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Dr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)du.fromBufferAttribute(this,n),du.applyMatrix3(e),this.setXY(n,du.x,du.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix3(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix4(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyNormalMatrix(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.transformDirection(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Xo(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),r=Sn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),r=Sn(r,this.array),s=Sn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tx&&(e.usage=this.usage),e}};var Xu=class extends Ft{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var qu=class extends Ft{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Ie=class extends Ft{constructor(e,n,i){super(new Float32Array(e),n,i)}};var TS=0,Yn=new De,pf=new Tt,ga=new R,Un=new gi,Jo=new gi,kt=new R,xt=class t extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TS++}),this.uuid=Ba(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o_(e)?qu:Xu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,n,i){return Yn.makeTranslation(e,n,i),this.applyMatrix4(Yn),this}scale(e,n,i){return Yn.makeScale(e,n,i),this.applyMatrix4(Yn),this}lookAt(e){return pf.lookAt(e),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ie(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new R,1/0);if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Jo.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(Un.min,Jo.min),Un.expandByPoint(kt),kt.addVectors(Un.max,Jo.max),Un.expandByPoint(kt)):(Un.expandByPoint(Jo.min),Un.expandByPoint(Jo.max))}Un.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(kt));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)kt.fromBufferAttribute(o,c),l&&(ga.fromBufferAttribute(e,c),kt.add(ga)),r=Math.max(r,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=n.position.array,s=n.normal.array,a=n.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let D=0;D<o;D++)c[D]=new R,u[D]=new R;let d=new R,h=new R,f=new R,v=new ue,x=new ue,g=new ue,y=new R,p=new R;function m(D,Z,P){d.fromArray(r,3*D),h.fromArray(r,3*Z),f.fromArray(r,3*P),v.fromArray(a,2*D),x.fromArray(a,2*Z),g.fromArray(a,2*P),h.sub(d),f.sub(d),x.sub(v),g.sub(v);let j=1/(x.x*g.y-g.x*x.y);isFinite(j)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-x.y).multiplyScalar(j),p.copy(f).multiplyScalar(x.x).addScaledVector(h,-g.x).multiplyScalar(j),c[D].add(y),c[Z].add(y),c[P].add(y),u[D].add(p),u[Z].add(p),u[P].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let D=0,Z=_.length;D<Z;++D){let P=_[D],j=P.start;for(let Y=j,le=j+P.count;Y<le;Y+=3)m(i[Y+0],i[Y+1],i[Y+2])}let T=new R,w=new R,b=new R,C=new R;function L(D){b.fromArray(s,3*D),C.copy(b);let Z=c[D];T.copy(Z),T.sub(b.multiplyScalar(b.dot(Z))).normalize(),w.crossVectors(C,Z);let P=w.dot(u[D])<0?-1:1;l[4*D]=T.x,l[4*D+1]=T.y,l[4*D+2]=T.z,l[4*D+3]=P}for(let D=0,Z=_.length;D<Z;++D){let P=_[D],j=P.start;for(let Y=j,le=j+P.count;Y<le;Y+=3)L(i[Y+0]),L(i[Y+1]),L(i[Y+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(3*n.count),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new R,s=new R,a=new R,o=new R,l=new R,c=new R,u=new R,d=new R;if(e)for(let h=0,f=e.count;h<f;h+=3){let v=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)kt.fromBufferAttribute(e,n),kt.normalize(),e.setXYZ(n,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,v=0;for(let x=0,g=l.length;x<g;x++){f=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*u;for(let y=0;y<u;y++)h[v++]=c[f++]}return new Ft(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);n.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=e(c[u],i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mx=new De,hs=new Na,pu=new vi,gx=new R,va=new R,ya=new R,xa=new R,ff=new R,fu=new R,mu=new ue,gu=new ue,vu=new ue,vx=new R,yx=new R,xx=new R,yu=new R,xu=new R,Me=class extends Tt{constructor(e=new xt,n=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){fu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(ff.fromBufferAttribute(d,e),a?fu.addScaledVector(ff,u):fu.addScaledVector(ff.sub(n),u))}n.add(fu)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),pu.copy(i.boundingSphere),pu.applyMatrix4(s),hs.copy(e.ray).recast(e.near),pu.containsPoint(hs.origin)===!1&&(hs.intersectSphere(pu,gx)===null||hs.origin.distanceToSquared(gx)>(e.far-e.near)**2))return;mx.copy(s).invert(),hs.copy(e.ray).applyMatrix4(mx),i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,n,hs)}}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=h.length;v<x;v++){let g=h[v],y=a[g.materialIndex];for(let p=Math.max(g.start,f.start),m=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));p<m;p+=3)r=_u(this,y,e,i,c,u,d,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=g.materialIndex,n.push(r))}else for(let v=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);v<x;v+=3)r=_u(this,a,e,i,c,u,d,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),n.push(r));else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=h.length;v<x;v++){let g=h[v],y=a[g.materialIndex];for(let p=Math.max(g.start,f.start),m=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));p<m;p+=3)r=_u(this,y,e,i,c,u,d,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=g.materialIndex,n.push(r))}else for(let v=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);v<x;v+=3)r=_u(this,a,e,i,c,u,d,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}};function _u(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,va),t.getVertexPosition(l,ya),t.getVertexPosition(c,xa);let u=(function(d,h,f,v,x,g,y,p){let m;if(m=h.side===bn?v.intersectTriangle(y,g,x,!0,p):v.intersectTriangle(x,g,y,h.side===kr,p),m===null)return null;xu.copy(p),xu.applyMatrix4(d.matrixWorld);let _=f.ray.origin.distanceTo(xu);return _<f.near||_>f.far?null:{distance:_,point:xu.clone(),object:d}})(t,e,n,i,va,ya,xa,yu);if(u){r&&(mu.fromBufferAttribute(r,o),gu.fromBufferAttribute(r,l),vu.fromBufferAttribute(r,c),u.uv=vs.getInterpolation(yu,va,ya,xa,mu,gu,vu,new ue)),s&&(mu.fromBufferAttribute(s,o),gu.fromBufferAttribute(s,l),vu.fromBufferAttribute(s,c),u.uv1=vs.getInterpolation(yu,va,ya,xa,mu,gu,vu,new ue),u.uv2=u.uv1),a&&(vx.fromBufferAttribute(a,o),yx.fromBufferAttribute(a,l),xx.fromBufferAttribute(a,c),u.normal=vs.getInterpolation(yu,va,ya,xa,vx,yx,xx,new R),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};vs.getNormal(va,ya,xa,d.normal),u.face=d}return u}var $e=class t extends xt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;function v(x,g,y,p,m,_,T,w,b,C,L){let D=_/b,Z=T/C,P=_/2,j=T/2,Y=w/2,le=b+1,me=C+1,ie=0,$=0,re=new R;for(let V=0;V<me;V++){let K=V*Z-j;for(let de=0;de<le;de++){let M=de*D-P;re[x]=M*p,re[g]=K*m,re[y]=Y,c.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[y]=w>0?1:-1,u.push(re.x,re.y,re.z),d.push(de/b),d.push(1-V/C),ie+=1}}for(let V=0;V<C;V++)for(let K=0;K<b;K++){let de=h+K+le*V,M=h+K+le*(V+1),S=h+(K+1)+le*(V+1),I=h+(K+1)+le*V;l.push(de,M,I),l.push(M,S,I),$+=6}o.addGroup(f,$,L),f+=$,h+=ie}v("z","y","x",-1,-1,i,n,e,a,s,0),v("z","y","x",1,-1,i,n,-e,a,s,1),v("x","z","y",1,1,e,i,n,r,a,2),v("x","z","y",1,-1,e,i,-n,r,a,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ia(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function dn(t){let e={};for(let n=0;n<t.length;n++){let i=Ia(t[n]);for(let r in i)e[r]=i[r]}return e}function c_(t){return t.getRenderTarget()===null?t.outputColorSpace:et.workingColorSpace}var AS={clone:Ia,merge:dn},er=class extends Fr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ia(e.uniforms),this.uniformsGroups=(function(n){let i=[];for(let r=0;r<n.length;r++)i.push(n[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},ol=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=La}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rn=class extends ol{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=2*Bu*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Nu*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Bu*Math.atan(Math.tan(.5*Nu*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(.5*Nu*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},_a=-90,Uf=class extends Tt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rn(_a,1,e,n);r.layers=this.layers,this.add(r);let s=new rn(_a,1,e,n);s.layers=this.layers,this.add(s);let a=new rn(_a,1,e,n);a.layers=this.layers,this.add(a);let o=new rn(_a,1,e,n);o.layers=this.layers,this.add(o);let l=new rn(_a,1,e,n);l.layers=this.layers,this.add(l);let c=new rn(_a,1,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===La)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Fu)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(d,h,f),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Yu=class extends On{constructor(e,n,i,r,s,a,o,l,c,u){super(e=e!==void 0?e:[],n=n!==void 0?n:Aa,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Of=class extends Qi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(el("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ms?Lt:Ri),this.texture=new Yu(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0&&n.generateMipmaps,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:fi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $e(5,5,5),s=new er({name:"CubemapFromEquirect",uniforms:Ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:0});s.uniforms.tEquirect.value=n;let a=new Me(r,s),o=n.minFilter;return n.minFilter===Iu&&(n.minFilter=fi),new Uf(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},mf=new R,RS=new R,CS=new Ve,Ji=class{constructor(e=new R(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=mf.subVectors(i,n).cross(RS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(mf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||CS.getNormalMatrix(e),r=this.coplanarPoint(mf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new vi,Mu=new R,Da=class{constructor(e=new Ji,n=new Ji,i=new Ji,r=new Ji,s=new Ji,a=new Ji){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],h=r[7],f=r[8],v=r[9],x=r[10],g=r[11],y=r[12],p=r[13],m=r[14],_=r[15];if(i[0].setComponents(l-s,h-c,g-f,_-y).normalize(),i[1].setComponents(l+s,h+c,g+f,_+y).normalize(),i[2].setComponents(l+a,h+u,g+v,_+p).normalize(),i[3].setComponents(l-a,h-u,g-v,_-p).normalize(),i[4].setComponents(l-o,h-d,g-x,_-m).normalize(),n===La)i[5].setComponents(l+o,h+d,g+x,_+m).normalize();else{if(n!==Fu)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);i[5].setComponents(o,d,x,m).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Mu.x=r.normal.x>0?e.max.x:e.min.x,Mu.y=r.normal.y>0?e.max.y:e.min.y,Mu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mu)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function u_(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function PS(t,e){let n=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);s&&(t.deleteBuffer(s.buffer),i.delete(r))},update:function(r,s){if(r.isGLBufferAttribute){let o=i.get(r);return void((!o||o.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);if(a===void 0)i.set(r,(function(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=t.createBuffer(),f;if(t.bindBuffer(l,h),t.bufferData(l,c,u),o.onUploadCallback(),c instanceof Float32Array)f=t.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!n)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=t.HALF_FLOAT}else f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);f=t.UNSIGNED_BYTE}return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(r,s));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let u=l.array,d=l._updateRange,h=l.updateRanges;if(t.bindBuffer(c,o),d.count===-1&&h.length===0&&t.bufferSubData(c,0,u),h.length!==0){for(let f=0,v=h.length;f<v;f++){let x=h[f];n?t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count):t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u.subarray(x.start,x.start+x.count))}l.clearUpdateRanges()}d.count!==-1&&(n?t.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):t.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,r,s),a.version=r.version}}}}var Kn=class t extends xt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=n/l,f=[],v=[],x=[],g=[];for(let y=0;y<u;y++){let p=y*h-a;for(let m=0;m<c;m++){let _=m*d-s;v.push(_,-p,0),x.push(0,0,1),g.push(m/o),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let p=0;p<o;p++){let m=p+c*y,_=p+c*(y+1),T=p+1+c*(y+1),w=p+1+c*y;f.push(m,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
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
}`},pe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ai={basic:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:dn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:dn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:dn([pe.points,pe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:dn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:dn([pe.common,pe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:dn([pe.sprite,pe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:dn([pe.common,pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:dn([pe.lights,pe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Ai.physical={uniforms:dn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Su={r:0,b:0,g:0};function LS(t,e,n,i,r,s,a){let o=new Pe(0),l,c,u=s===!0?0:1,d=null,h=0,f=null;function v(x,g){x.getRGB(Su,c_(t)),i.buffers.color.setClear(Su.r,Su.g,Su.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(x,g=1){o.set(x),u=g,v(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(x){u=x,v(o,u)},render:function(x,g){let y=!1,p=g.isScene===!0?g.background:null;p&&p.isTexture&&(p=(g.backgroundBlurriness>0?n:e).get(p)),p===null?v(o,u):p&&p.isColor&&(v(p,1),y=!0);let m=t.xr.getEnvironmentBlendMode();m==="additive"?i.buffers.color.setClear(0,0,0,1,a):m==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),p&&(p.isCubeTexture||p.mapping===hh)?(c===void 0&&(c=new Me(new $e(1,1,1),new er({name:"BackgroundCubeMaterial",uniforms:Ia(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=et.getTransfer(p.colorSpace)!==lt,d===p&&h===p.version&&f===t.toneMapping||(c.material.needsUpdate=!0,d=p,h=p.version,f=t.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Me(new Kn(2,2),new er({name:"BackgroundMaterial",uniforms:Ia(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:kr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=et.getTransfer(p.colorSpace)!==lt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),d===p&&h===p.version&&f===t.toneMapping||(l.material.needsUpdate=!0,d=p,h=p.version,f=t.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}}}function NS(t,e,n,i){let r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=f(null),c=l,u=!1;function d(T){return i.isWebGL2?t.bindVertexArray(T):s.bindVertexArrayOES(T)}function h(T){return i.isWebGL2?t.deleteVertexArray(T):s.deleteVertexArrayOES(T)}function f(T){let w=[],b=[],C=[];for(let L=0;L<r;L++)w[L]=0,b[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:b,attributeDivisors:C,object:T,attributes:{},index:null}}function v(){let T=c.newAttributes;for(let w=0,b=T.length;w<b;w++)T[w]=0}function x(T){g(T,0)}function g(T,w){let b=c.newAttributes,C=c.enabledAttributes,L=c.attributeDivisors;b[T]=1,C[T]===0&&(t.enableVertexAttribArray(T),C[T]=1),L[T]!==w&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,w),L[T]=w)}function y(){let T=c.newAttributes,w=c.enabledAttributes;for(let b=0,C=w.length;b<C;b++)w[b]!==T[b]&&(t.disableVertexAttribArray(b),w[b]=0)}function p(T,w,b,C,L,D,Z){Z===!0?t.vertexAttribIPointer(T,w,b,L,D):t.vertexAttribPointer(T,w,b,C,L,D)}function m(){_(),u=!0,c!==l&&(c=l,d(c.object))}function _(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(T,w,b,C,L){let D=!1;if(a){let Z=(function(P,j,Y){let le=Y.wireframe===!0,me=o[P.id];me===void 0&&(me={},o[P.id]=me);let ie=me[j.id];ie===void 0&&(ie={},me[j.id]=ie);let $=ie[le];return $===void 0&&($=f(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),ie[le]=$),$})(C,b,w);c!==Z&&(c=Z,d(c.object)),D=(function(P,j,Y,le){let me=c.attributes,ie=j.attributes,$=0,re=Y.getAttributes();for(let V in re)if(re[V].location>=0){let K=me[V],de=ie[V];if(de===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),K===void 0||K.attribute!==de||de&&K.data!==de.data)return!0;$++}return c.attributesNum!==$||c.index!==le})(T,C,b,L),D&&(function(P,j,Y,le){let me={},ie=j.attributes,$=0,re=Y.getAttributes();for(let V in re)if(re[V].location>=0){let K=ie[V];K===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let de={};de.attribute=K,K&&K.data&&(de.data=K.data),me[V]=de,$++}c.attributes=me,c.attributesNum=$,c.index=le})(T,C,b,L)}else{let Z=w.wireframe===!0;c.geometry===C.id&&c.program===b.id&&c.wireframe===Z||(c.geometry=C.id,c.program=b.id,c.wireframe=Z,D=!0)}L!==null&&n.update(L,t.ELEMENT_ARRAY_BUFFER),(D||u)&&(u=!1,(function(Z,P,j,Y){if(i.isWebGL2===!1&&(Z.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let le=Y.attributes,me=j.getAttributes(),ie=P.defaultAttributeValues;for(let $ in me){let re=me[$];if(re.location>=0){let V=le[$];if(V===void 0&&($==="instanceMatrix"&&Z.instanceMatrix&&(V=Z.instanceMatrix),$==="instanceColor"&&Z.instanceColor&&(V=Z.instanceColor)),V!==void 0){let K=V.normalized,de=V.itemSize,M=n.get(V);if(M===void 0)continue;let S=M.buffer,I=M.type,B=M.bytesPerElement,N=i.isWebGL2===!0&&(I===t.INT||I===t.UNSIGNED_INT||V.gpuType===Qx);if(V.isInterleavedBufferAttribute){let q=V.data,k=q.stride,z=V.offset;if(q.isInstancedInterleavedBuffer){for(let O=0;O<re.locationSize;O++)g(re.location+O,q.meshPerAttribute);Z.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let O=0;O<re.locationSize;O++)x(re.location+O);t.bindBuffer(t.ARRAY_BUFFER,S);for(let O=0;O<re.locationSize;O++)p(re.location+O,de/re.locationSize,I,K,k*B,(z+de/re.locationSize*O)*B,N)}else{if(V.isInstancedBufferAttribute){for(let q=0;q<re.locationSize;q++)g(re.location+q,V.meshPerAttribute);Z.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let q=0;q<re.locationSize;q++)x(re.location+q);t.bindBuffer(t.ARRAY_BUFFER,S);for(let q=0;q<re.locationSize;q++)p(re.location+q,de/re.locationSize,I,K,de*B,de/re.locationSize*q*B,N)}}else if(ie!==void 0){let K=ie[$];if(K!==void 0)switch(K.length){case 2:t.vertexAttrib2fv(re.location,K);break;case 3:t.vertexAttrib3fv(re.location,K);break;case 4:t.vertexAttrib4fv(re.location,K);break;default:t.vertexAttrib1fv(re.location,K)}}}}y()})(T,w,b,C),L!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(L).buffer))},reset:m,resetDefaultState:_,dispose:function(){m();for(let T in o){let w=o[T];for(let b in w){let C=w[b];for(let L in C)h(C[L].object),delete C[L];delete w[b]}delete o[T]}},releaseStatesOfGeometry:function(T){if(o[T.id]===void 0)return;let w=o[T.id];for(let b in w){let C=w[b];for(let L in C)h(C[L].object),delete C[L];delete w[b]}delete o[T.id]},releaseStatesOfProgram:function(T){for(let w in o){let b=o[w];if(b[T.id]===void 0)continue;let C=b[T.id];for(let L in C)h(C[L].object),delete C[L];delete b[T.id]}},initAttributes:v,enableAttribute:x,disableUnusedAttributes:y}}function IS(t,e,n,i){let r=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){t.drawArrays(s,a,o),n.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,u;if(r)c=t,u="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),u="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[u](s,a,o,l),n.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let u=0;u<l;u++)this.render(a[u],o[u]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let u=0;for(let d=0;d<l;d++)u+=o[d];n.update(u,s,1)}}}function DS(t,e,n){let i;function r(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=n.logarithmicDepthBuffer===!0,u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),v=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),p=d>0,m=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:h,maxCubemapSize:f,maxAttributes:v,maxVertexUniforms:x,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:p,floatFragmentTextures:m,floatVertexTextures:p&&m,maxSamples:s?t.getParameter(t.MAX_SAMPLES):0}}function US(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Ji,o=new Ve,l={value:null,needsUpdate:!1};function c(u,d,h,f){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,f!==!0||x===null){let g=h+4*v,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let p=0,m=h;p!==v;++p,m+=4)a.copy(u[p]).applyMatrix4(y,o),a.normal.toArray(x,m),x[m+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||r;return r=d,i=u.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=c(u,d,0)},this.setState=function(u,d,h){let f=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,g=t.get(u);if(!r||f===null||f.length===0||s&&!x)s?c(null):(function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,p=4*y,m=g.clippingState||null;l.value=m,m=c(f,d,p,h);for(let _=0;_!==p;++_)m[_]=n[_];g.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}}}function OS(t){let e=new WeakMap;function n(r,s){return s===sl?r.mapping=Aa:s===Cf&&(r.mapping=Ra),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===sl||s===Cf){if(e.has(r))return n(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Of(a.height/2);return o.fromEquirectangularTexture(t,r),e.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Zu=class extends ol{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},_x=[.125,.215,.35,.446,.526,.582],Ko=20,gf=new Zu,Mx=new Pe,vf=null,yf=0,xf=0,ps=(1+Math.sqrt(5))/2,Ma=1/ps,Sx=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,ps,Ma),new R(0,ps,-Ma),new R(Ma,0,ps),new R(-Ma,0,ps),new R(ps,Ma,0),new R(-ps,Ma,0)],Ua=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){vf=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ex(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vf,yf,xf),e.scissorTest=!1,bu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Aa||e.mapping===Ra?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vf=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:al,format:Zn,colorSpace:$i,depthBuffer:!1},r=bx(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bx(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],u=a,d=a-4+1+_x.length;for(let h=0;h<d;h++){let f=Math.pow(2,u);l.push(f);let v=1/f;h>a-4?v=_x[h-a+4-1]:h===0&&(v=0),c.push(v);let x=1/(f-2),g=-x,y=1+x,p=[g,g,y,g,y,y,g,g,y,y,g,y],m=6,_=6,T=3,w=2,b=1,C=new Float32Array(T*_*m),L=new Float32Array(w*_*m),D=new Float32Array(b*_*m);for(let P=0;P<m;P++){let j=P%3*2/3-1,Y=P>2?0:-1,le=[j,Y,0,j+2/3,Y,0,j+2/3,Y+1,0,j,Y,0,j+2/3,Y+1,0,j,Y+1,0];C.set(le,T*_*P),L.set(p,w*_*P);let me=[P,P,P,P,P,P];D.set(me,b*_*P)}let Z=new xt;Z.setAttribute("position",new Ft(C,T)),Z.setAttribute("uv",new Ft(L,w)),Z.setAttribute("faceIndex",new Ft(D,b)),o.push(Z),u>4&&u--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ko),u=new R(0,1,0);return new er({name:"SphericalGaussianBlur",defines:{n:Ko,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Lm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,n)}return r}_compileMaterial(e){let n=new Me(this._lodPlanes[0],e);this._renderer.compile(n,gf)}_sceneToCubeUV(e,n,i,r){let s=new rn(90,1,n,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,u=l.toneMapping;l.getClearColor(Mx),l.toneMapping=Ur,l.autoClear=!1;let d=new Jn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),h=new Me(new $e,d),f=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,f=!0):(d.color.copy(Mx),f=!0);for(let x=0;x<6;x++){let g=x%3;g===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):g===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let y=this._cubeSize;bu(r,g*y,x>2?y:0,y,y),l.setRenderTarget(r),f&&l.render(h,s),l.render(e,s)}h.geometry.dispose(),h.material.dispose(),l.toneMapping=u,l.autoClear=c,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Aa||e.mapping===Ra;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ex()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wx());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;bu(n,0,0,3*o,2*o),i.setRenderTarget(n),i.render(a,gf)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sx[(r-1)%Sx.length];this._blur(e,r-1,r,s,a)}n.autoClear=i}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=new Me(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[i]-1,f=isFinite(s)?Math.PI/(2*h):2*Math.PI/39,v=s/f,x=isFinite(s)?1+Math.floor(3*v):Ko;x>Ko&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let g=[],y=0;for(let _=0;_<Ko;++_){let T=_/v,w=Math.exp(-T*T/2);g.push(w),_===0?y+=w:_<x&&(y+=2*w)}for(let _=0;_<g.length;_++)g[_]=g[_]/y;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:p}=this;d.dTheta.value=f,d.mipInt.value=p-i;let m=this._sizeLods[r];bu(n,3*m*(r>p-4?r-p+4:0),4*(this._cubeSize-m),3*m,2*m),l.setRenderTarget(n),l.render(u,gf)}};function bx(t,e,n){let i=new Qi(t,e,n);return i.texture.mapping=hh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bu(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function wx(){return new er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ex(){return new er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Lm(){return`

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
	`}function kS(t){let e=new WeakMap,n=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===sl||s===Cf,o=s===Aa||s===Ra;if(a||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return n===null&&(n=new Ua(t)),l=a?n.fromEquirectangular(r,l):n.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(a&&l&&l.height>0||o&&l&&(function(c){let u=0,d=6;for(let h=0;h<d;h++)c[h]!==void 0&&u++;return u===d})(l)){n===null&&(n=new Ua(t));let c=a?n.fromEquirectangular(r):n.fromCubemap(r);return e.set(r,c),r.addEventListener("dispose",i),c.texture}return null}}}return r},dispose:function(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function zS(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function FS(t,e,n,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let h=c.morphAttributes[d];for(let f=0,v=h.length;f<v;f++)e.remove(h[f])}c.removeEventListener("dispose",a),delete r[c.id];let u=s.get(c);u&&(e.remove(u),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(l){let c=[],u=l.index,d=l.attributes.position,h=0;if(u!==null){let x=u.array;h=u.version;for(let g=0,y=x.length;g<y;g+=3){let p=x[g+0],m=x[g+1],_=x[g+2];c.push(p,m,m,_,_,p)}}else{if(d===void 0)return;{let x=d.array;h=d.version;for(let g=0,y=x.length/3-1;g<y;g+=3){let p=g+0,m=g+1,_=g+2;c.push(p,m,m,_,_,p)}}}let f=new(o_(c)?qu:Xu)(c,1);f.version=h;let v=s.get(l);v&&e.remove(v),s.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],t.ARRAY_BUFFER);let u=l.morphAttributes;for(let d in u){let h=u[d];for(let f=0,v=h.length;f<v;f++)e.update(h[f],t.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let u=l.index;u!==null&&c.version<u.version&&o(l)}else o(l);return s.get(l)}}}function BS(t,e,n,i){let r=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){t.drawElements(s,c,a,l*o),n.update(c,s,1)},this.renderInstances=function(l,c,u){if(u===0)return;let d,h;if(r)d=t,h="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[h](s,c,a,l*o,u),n.update(c,s,u)},this.renderMultiDraw=function(l,c,u){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<u;h++)this.render(l[h]/o,c[h]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];n.update(h,s,1)}}}function HS(t){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function GS(t,e){return t[0]-e[0]}function VS(t,e){return Math.abs(e[1])-Math.abs(t[1])}function WS(t,e,n){let i={},r=new Float32Array(8),s=new WeakMap,a=new Et,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,u){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0,v=s.get(c);if(v===void 0||v.count!==f){let j=function(){Z.dispose(),s.delete(c),c.removeEventListener("dispose",j)};v!==void 0&&v.texture.dispose();let y=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,m=c.morphAttributes.color!==void 0,_=c.morphAttributes.position||[],T=c.morphAttributes.normal||[],w=c.morphAttributes.color||[],b=0;y===!0&&(b=1),p===!0&&(b=2),m===!0&&(b=3);let C=c.attributes.position.count*b,L=1;C>e.maxTextureSize&&(L=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let D=new Float32Array(C*L*4*f),Z=new Wu(D,C,L,f);Z.type=Dr,Z.needsUpdate=!0;let P=4*b;for(let Y=0;Y<f;Y++){let le=_[Y],me=T[Y],ie=w[Y],$=C*L*4*Y;for(let re=0;re<le.count;re++){let V=re*P;y===!0&&(a.fromBufferAttribute(le,re),D[$+V+0]=a.x,D[$+V+1]=a.y,D[$+V+2]=a.z,D[$+V+3]=0),p===!0&&(a.fromBufferAttribute(me,re),D[$+V+4]=a.x,D[$+V+5]=a.y,D[$+V+6]=a.z,D[$+V+7]=0),m===!0&&(a.fromBufferAttribute(ie,re),D[$+V+8]=a.x,D[$+V+9]=a.y,D[$+V+10]=a.z,D[$+V+11]=ie.itemSize===4?a.w:1)}}v={count:f,texture:Z,size:new ue(C,L)},s.set(c,v),c.addEventListener("dispose",j)}let x=0;for(let y=0;y<d.length;y++)x+=d[y];let g=c.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",g),u.getUniforms().setValue(t,"morphTargetInfluences",d),u.getUniforms().setValue(t,"morphTargetsTexture",v.texture,n),u.getUniforms().setValue(t,"morphTargetsTextureSize",v.size)}else{let h=d===void 0?0:d.length,f=i[c.id];if(f===void 0||f.length!==h){f=[];for(let p=0;p<h;p++)f[p]=[p,0];i[c.id]=f}for(let p=0;p<h;p++){let m=f[p];m[0]=p,m[1]=d[p]}f.sort(VS);for(let p=0;p<8;p++)p<h&&f[p][1]?(o[p][0]=f[p][0],o[p][1]=f[p][1]):(o[p][0]=Number.MAX_SAFE_INTEGER,o[p][1]=0);o.sort(GS);let v=c.morphAttributes.position,x=c.morphAttributes.normal,g=0;for(let p=0;p<8;p++){let m=o[p],_=m[0],T=m[1];_!==Number.MAX_SAFE_INTEGER&&T?(v&&c.getAttribute("morphTarget"+p)!==v[_]&&c.setAttribute("morphTarget"+p,v[_]),x&&c.getAttribute("morphNormal"+p)!==x[_]&&c.setAttribute("morphNormal"+p,x[_]),r[p]=T,g+=T):(v&&c.hasAttribute("morphTarget"+p)===!0&&c.deleteAttribute("morphTarget"+p),x&&c.hasAttribute("morphNormal"+p)===!0&&c.deleteAttribute("morphNormal"+p),r[p]=0)}let y=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",r)}}}}function jS(t,e,n,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==o&&(u.update(),r.set(u,o))}return c},dispose:function(){r=new WeakMap}}}var Ju=class extends On{constructor(e,n,i,r,s,a,o,l,c,u){if((u=u!==void 0?u:_s)!==_s&&u!==Pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===_s&&(i=Ir),i===void 0&&u===Pa&&(i=xs),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},h_=new On,d_=new Ju(1,1);d_.compareFunction=515;var p_=new Wu,f_=new Df,m_=new Yu,Tx=[],Ax=[],Rx=new Float32Array(16),Cx=new Float32Array(9),Px=new Float32Array(4);function Ha(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Tx[r];if(s===void 0&&(s=new Float32Array(r),Tx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Nt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function It(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ph(t,e){let n=Ax[e];n===void 0&&(n=new Int32Array(e),Ax[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function XS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function qS(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2fv(this.addr,e),It(n,e)}}function YS(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Nt(n,e))return;t.uniform3fv(this.addr,e),It(n,e)}}function ZS(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4fv(this.addr,e),It(n,e)}}function JS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),It(n,e)}else{if(Nt(n,i))return;Px.set(i),t.uniformMatrix2fv(this.addr,!1,Px),It(n,i)}}function KS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),It(n,e)}else{if(Nt(n,i))return;Cx.set(i),t.uniformMatrix3fv(this.addr,!1,Cx),It(n,i)}}function $S(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),It(n,e)}else{if(Nt(n,i))return;Rx.set(i),t.uniformMatrix4fv(this.addr,!1,Rx),It(n,i)}}function QS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function eb(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2iv(this.addr,e),It(n,e)}}function tb(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3iv(this.addr,e),It(n,e)}}function nb(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4iv(this.addr,e),It(n,e)}}function ib(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function rb(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2uiv(this.addr,e),It(n,e)}}function sb(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3uiv(this.addr,e),It(n,e)}}function ab(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4uiv(this.addr,e),It(n,e)}}function ob(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s=this.type===t.SAMPLER_2D_SHADOW?d_:h_;n.setTexture2D(e||s,r)}function lb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||f_,r)}function cb(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||m_,r)}function ub(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||p_,r)}function hb(t,e){t.uniform1fv(this.addr,e)}function db(t,e){let n=Ha(e,this.size,2);t.uniform2fv(this.addr,n)}function pb(t,e){let n=Ha(e,this.size,3);t.uniform3fv(this.addr,n)}function fb(t,e){let n=Ha(e,this.size,4);t.uniform4fv(this.addr,n)}function mb(t,e){let n=Ha(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function gb(t,e){let n=Ha(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function vb(t,e){let n=Ha(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function yb(t,e){t.uniform1iv(this.addr,e)}function xb(t,e){t.uniform2iv(this.addr,e)}function _b(t,e){t.uniform3iv(this.addr,e)}function Mb(t,e){t.uniform4iv(this.addr,e)}function Sb(t,e){t.uniform1uiv(this.addr,e)}function bb(t,e){t.uniform2uiv(this.addr,e)}function wb(t,e){t.uniform3uiv(this.addr,e)}function Eb(t,e){t.uniform4uiv(this.addr,e)}function Tb(t,e,n){let i=this.cache,r=e.length,s=ph(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||h_,s[a])}function Ab(t,e,n){let i=this.cache,r=e.length,s=ph(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||f_,s[a])}function Rb(t,e,n){let i=this.cache,r=e.length,s=ph(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||m_,s[a])}function Cb(t,e,n){let i=this.cache,r=e.length,s=ph(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||p_,s[a])}var kf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=(function(r){switch(r){case 5126:return XS;case 35664:return qS;case 35665:return YS;case 35666:return ZS;case 35674:return JS;case 35675:return KS;case 35676:return $S;case 5124:case 35670:return QS;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return rb;case 36295:return sb;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return ub}})(n.type)}},zf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=(function(r){switch(r){case 5126:return hb;case 35664:return db;case 35665:return pb;case 35666:return fb;case 35674:return mb;case 35675:return gb;case 35676:return vb;case 5124:case 35670:return yb;case 35667:case 35671:return xb;case 35668:case 35672:return _b;case 35669:case 35673:return Mb;case 5125:return Sb;case 36294:return bb;case 36295:return wb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}})(n.type)}},Ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;function Lx(t,e){t.seq.push(e),t.map[e.id]=e}function Pb(t,e,n){let i=t.name,r=i.length;for(_f.lastIndex=0;;){let s=_f.exec(i),a=_f.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Lx(n,c===void 0?new kf(o,t,e):new zf(o,t,e));break}{let u=n.map[o];u===void 0&&(u=new Ff(o),Lx(n,u)),n=u}}}var Ta=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r);Pb(s,e.getUniformLocation(n,s.name),this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function Nx(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Lb=37297,Nb=0;function Ix(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),u=[],d=Math.max(l-6,0),h=Math.min(l+6,c.length);for(let f=d;f<h;f++){let v=f+1;u.push(`${v===l?">":" "} ${v}: ${c[f]}`)}return u.join(`
`)})(t.getShaderSource(e),a)}return r}function Ib(t,e){let n=(function(i){let r=et.getPrimaries(et.workingColorSpace),s=et.getPrimaries(i),a;switch(r===s?a="":r===zu&&s===ku?a="LinearDisplayP3ToLinearSRGB":r===ku&&s===zu&&(a="LinearSRGBToLinearDisplayP3"),i){case $i:case dh:return[a,"LinearTransferOETF"];case Lt:case Pm:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Db(t,e){let n;switch(e){case sS:n="Linear";break;case aS:n="Reinhard";break;case oS:n="OptimizedCineon";break;case Rm:n="ACESFilmic";break;case cS:n="AgX";break;case lS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Sa(t){return t!==""}function Dx(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ux(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bf(t){return t.replace(Ub,kb)}var Ob=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kb(t,e){let n=Fe[e];if(n===void 0){let i=Ob.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");n=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Bf(n)}var zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ox(t){return t.replace(zb,Fb)}function Fb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kx(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bb(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=(function(P){let j="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===Kx?j="SHADOWMAP_TYPE_PCF":P.shadowMapType===nS?j="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===Zi&&(j="SHADOWMAP_TYPE_VSM"),j})(n),c=(function(P){let j="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Aa:case Ra:j="ENVMAP_TYPE_CUBE";break;case hh:j="ENVMAP_TYPE_CUBE_UV"}return j})(n),u=(function(P){let j="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Ra&&(j="ENVMAP_MODE_REFRACTION"),j})(n),d=(function(P){let j="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case Am:j="ENVMAP_BLENDING_MULTIPLY";break;case iS:j="ENVMAP_BLENDING_MIX";break;case rS:j="ENVMAP_BLENDING_ADD"}return j})(n),h=(function(P){let j=P.envMapCubeUVHeight;if(j===null)return null;let Y=Math.log2(j)-2,le=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,Y),112)),texelHeight:le,maxMip:Y}})(n),f=n.isWebGL2?"":(function(P){return[P.extensionDerivatives||P.envMapCubeUVHeight||P.bumpMap||P.normalMapTangentSpace||P.clearcoatNormalMap||P.flatShading||P.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(P.extensionFragDepth||P.logarithmicDepthBuffer)&&P.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",P.extensionDrawBuffers&&P.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(P.extensionShaderTextureLOD||P.envMap||P.transmission)&&P.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Sa).join(`
`)})(n),v=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Sa).join(`
`)})(n),x=(function(P){let j=[];for(let Y in P){let le=P[Y];le!==!1&&j.push("#define "+Y+" "+le)}return j.join(`
`)})(s),g=r.createProgram(),y,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Sa).join(`
`),y.length>0&&(y+=`
`),p=[f,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(y=[kx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[f,kx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ur?"#define TONE_MAPPING":"",n.toneMapping!==Ur?Fe.tonemapping_pars_fragment:"",n.toneMapping!==Ur?Db("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Ib("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Bf(a),a=Dx(a,n),a=Ux(a,n),o=Bf(o),o=Dx(o,n),o=Ux(o,n),a=Ox(a),o=Ox(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===nx?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===nx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+y+a,T=m+p+o,w=Nx(r,r.VERTEX_SHADER,_),b=Nx(r,r.FRAGMENT_SHADER,T);function C(P){if(t.debug.checkShaderErrors){let j=r.getProgramInfoLog(g).trim(),Y=r.getShaderInfoLog(w).trim(),le=r.getShaderInfoLog(b).trim(),me=!0,ie=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(me=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,w,b);else{let $=Ix(r,w,"vertex"),re=Ix(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+$+`
`+re)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):Y!==""&&le!==""||(ie=!1);ie&&(P.diagnostics={runnable:me,programLog:j,vertexShader:{log:Y,prefix:y},fragmentShader:{log:le,prefix:p}})}r.deleteShader(w),r.deleteShader(b),L=new Ta(r,g),D=(function(j,Y){let le={},me=j.getProgramParameter(Y,j.ACTIVE_ATTRIBUTES);for(let ie=0;ie<me;ie++){let $=j.getActiveAttrib(Y,ie),re=$.name,V=1;$.type===j.FLOAT_MAT2&&(V=2),$.type===j.FLOAT_MAT3&&(V=3),$.type===j.FLOAT_MAT4&&(V=4),le[re]={type:$.type,location:j.getAttribLocation(Y,re),locationSize:V}}return le})(r,g)}let L,D;r.attachShader(g,w),r.attachShader(g,b),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return L===void 0&&C(this),L},this.getAttributes=function(){return D===void 0&&C(this),D};let Z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=r.getProgramParameter(g,Lb)),Z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Nb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}var Hb=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Gf(e),n.set(e,i)),i}},Gf=class{constructor(e){this.id=Hb++,this.code=e,this.usedTimes=0}};function Gb(t,e,n,i,r,s,a){let o=new ju,l=new Hf,c=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return g===0?"uv":`uv${g}`}return{getParameters:function(g,y,p,m,_){let T=m.fog,w=_.geometry,b=g.isMeshStandardMaterial?m.environment:null,C=(g.isMeshStandardMaterial?n:e).get(g.envMap||b),L=C&&C.mapping===hh?C.image.height:null,D=v[g.type];g.precision!==null&&(f=r.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let Z=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,P=Z!==void 0?Z.length:0,j,Y,le,me,ie=0;if(w.morphAttributes.position!==void 0&&(ie=1),w.morphAttributes.normal!==void 0&&(ie=2),w.morphAttributes.color!==void 0&&(ie=3),D){let _t=Ai[D];j=_t.vertexShader,Y=_t.fragmentShader}else j=g.vertexShader,Y=g.fragmentShader,l.update(g),le=l.getVertexShaderID(g),me=l.getFragmentShaderID(g);let $=t.getRenderTarget(),re=_.isInstancedMesh===!0,V=_.isBatchedMesh===!0,K=!!g.map,de=!!g.matcap,M=!!C,S=!!g.aoMap,I=!!g.lightMap,B=!!g.bumpMap,N=!!g.normalMap,q=!!g.displacementMap,k=!!g.emissiveMap,z=!!g.metalnessMap,O=!!g.roughnessMap,G=g.anisotropy>0,J=g.clearcoat>0,E=g.iridescence>0,te=g.sheen>0,H=g.transmission>0,W=G&&!!g.anisotropyMap,ae=J&&!!g.clearcoatMap,he=J&&!!g.clearcoatNormalMap,ge=J&&!!g.clearcoatRoughnessMap,ye=E&&!!g.iridescenceMap,Re=E&&!!g.iridescenceThicknessMap,xe=te&&!!g.sheenColorMap,Se=te&&!!g.sheenRoughnessMap,Oe=!!g.specularMap,dt=!!g.specularColorMap,Te=!!g.specularIntensityMap,je=H&&!!g.transmissionMap,Be=H&&!!g.thicknessMap,Br=!!g.gradientMap,nr=!!g.alphaMap,Ts=g.alphaTest>0,fn=!!g.alphaHash,sn=!!g.extensions,Pi=!!w.attributes.uv1,Q=!!w.attributes.uv2,wn=!!w.attributes.uv3,En=Ur;return g.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(En=t.toneMapping)),{isWebGL2:u,shaderID:D,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:Y,defines:g.defines,customVertexShaderID:le,customFragmentShaderID:me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:V,instancing:re,instancingColor:re&&_.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:$===null?t.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:$i,map:K,matcap:de,envMap:M,envMapMode:M&&C.mapping,envMapCubeUVHeight:L,aoMap:S,lightMap:I,bumpMap:B,normalMap:N,displacementMap:h&&q,emissiveMap:k,normalMapObjectSpace:N&&g.normalMapType===1,normalMapTangentSpace:N&&g.normalMapType===0,metalnessMap:z,roughnessMap:O,anisotropy:G,anisotropyMap:W,clearcoat:J,clearcoatMap:ae,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,iridescence:E,iridescenceMap:ye,iridescenceThicknessMap:Re,sheen:te,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Oe,specularColorMap:dt,specularIntensityMap:Te,transmission:H,transmissionMap:je,thicknessMap:Be,gradientMap:Br,opaque:g.transparent===!1&&g.blending===1,alphaMap:nr,alphaTest:Ts,alphaHash:fn,combine:g.combine,mapUv:K&&x(g.map.channel),aoMapUv:S&&x(g.aoMap.channel),lightMapUv:I&&x(g.lightMap.channel),bumpMapUv:B&&x(g.bumpMap.channel),normalMapUv:N&&x(g.normalMap.channel),displacementMapUv:q&&x(g.displacementMap.channel),emissiveMapUv:k&&x(g.emissiveMap.channel),metalnessMapUv:z&&x(g.metalnessMap.channel),roughnessMapUv:O&&x(g.roughnessMap.channel),anisotropyMapUv:W&&x(g.anisotropyMap.channel),clearcoatMapUv:ae&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(g.sheenRoughnessMap.channel),specularMapUv:Oe&&x(g.specularMap.channel),specularColorMapUv:dt&&x(g.specularColorMap.channel),specularIntensityMapUv:Te&&x(g.specularIntensityMap.channel),transmissionMapUv:je&&x(g.transmissionMap.channel),thicknessMapUv:Be&&x(g.thicknessMap.channel),alphaMapUv:nr&&x(g.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(N||G),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,vertexUv1s:Pi,vertexUv2s:Q,vertexUv3s:wn,pointsUvs:_.isPoints===!0&&!!w.attributes.uv&&(K||nr),fog:!!T,useFog:g.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&p.length>0,shadowMapType:t.shadowMap.type,toneMapping:En,useLegacyLights:t._useLegacyLights,decodeVideoTexture:K&&g.map.isVideoTexture===!0&&et.getTransfer(g.map.colorSpace)===lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===2,flipSided:g.side===bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionDerivatives:sn&&g.extensions.derivatives===!0,extensionFragDepth:sn&&g.extensions.fragDepth===!0,extensionDrawBuffers:sn&&g.extensions.drawBuffers===!0,extensionShaderTextureLOD:sn&&g.extensions.shaderTextureLOD===!0,extensionClipCullDistance:sn&&g.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()}},getProgramCacheKey:function(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let p in g.defines)y.push(p),y.push(g.defines[p]);return g.isRawShaderMaterial===!1&&((function(p,m){p.push(m.precision),p.push(m.outputColorSpace),p.push(m.envMapMode),p.push(m.envMapCubeUVHeight),p.push(m.mapUv),p.push(m.alphaMapUv),p.push(m.lightMapUv),p.push(m.aoMapUv),p.push(m.bumpMapUv),p.push(m.normalMapUv),p.push(m.displacementMapUv),p.push(m.emissiveMapUv),p.push(m.metalnessMapUv),p.push(m.roughnessMapUv),p.push(m.anisotropyMapUv),p.push(m.clearcoatMapUv),p.push(m.clearcoatNormalMapUv),p.push(m.clearcoatRoughnessMapUv),p.push(m.iridescenceMapUv),p.push(m.iridescenceThicknessMapUv),p.push(m.sheenColorMapUv),p.push(m.sheenRoughnessMapUv),p.push(m.specularMapUv),p.push(m.specularColorMapUv),p.push(m.specularIntensityMapUv),p.push(m.transmissionMapUv),p.push(m.thicknessMapUv),p.push(m.combine),p.push(m.fogExp2),p.push(m.sizeAttenuation),p.push(m.morphTargetsCount),p.push(m.morphAttributeCount),p.push(m.numDirLights),p.push(m.numPointLights),p.push(m.numSpotLights),p.push(m.numSpotLightMaps),p.push(m.numHemiLights),p.push(m.numRectAreaLights),p.push(m.numDirLightShadows),p.push(m.numPointLightShadows),p.push(m.numSpotLightShadows),p.push(m.numSpotLightShadowsWithMaps),p.push(m.numLightProbes),p.push(m.shadowMapType),p.push(m.toneMapping),p.push(m.numClippingPlanes),p.push(m.numClipIntersection),p.push(m.depthPacking)})(y,g),(function(p,m){o.disableAll(),m.isWebGL2&&o.enable(0),m.supportsVertexTextures&&o.enable(1),m.instancing&&o.enable(2),m.instancingColor&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),p.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.skinning&&o.enable(4),m.morphTargets&&o.enable(5),m.morphNormals&&o.enable(6),m.morphColors&&o.enable(7),m.premultipliedAlpha&&o.enable(8),m.shadowMapEnabled&&o.enable(9),m.useLegacyLights&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),p.push(o.mask)})(y,g),y.push(t.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()},getUniforms:function(g){let y=v[g.type],p;if(y){let m=Ai[y];p=AS.clone(m.uniforms)}else p=g.uniforms;return p},acquireProgram:function(g,y){let p;for(let m=0,_=c.length;m<_;m++){let T=c[m];if(T.cacheKey===y){p=T,++p.usedTimes;break}}return p===void 0&&(p=new Bb(t,y,g,s),c.push(p)),p},releaseProgram:function(g){if(--g.usedTimes==0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),g.destroy()}},releaseShaderCache:function(g){l.remove(g)},programs:c,dispose:function(){l.dispose()}}}function Vb(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return n===void 0&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function Wb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function zx(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Fx(){let t=[],e=0,n=[],i=[],r=[];function s(a,o,l,c,u,d){let h=t[e];return h===void 0?(h={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:u,group:d},t[e]=h):(h.id=a.id,h.object=a,h.geometry=o,h.material=l,h.groupOrder=c,h.renderOrder=a.renderOrder,h.z=u,h.group=d),e++,h}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(a,o,l,c,u,d){let h=s(a,o,l,c,u,d);l.transmission>0?i.push(h):l.transparent===!0?r.push(h):n.push(h)},unshift:function(a,o,l,c,u,d){let h=s(a,o,l,c,u,d);l.transmission>0?i.unshift(h):l.transparent===!0?r.unshift(h):n.unshift(h)},finish:function(){for(let a=e,o=t.length;a<o;a++){let l=t[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){n.length>1&&n.sort(a||Wb),i.length>1&&i.sort(o||zx),r.length>1&&r.sort(o||zx)}}}function jb(){let t=new WeakMap;return{get:function(e,n){let i=t.get(e),r;return i===void 0?(r=new Fx,t.set(e,[r])):n>=i.length?(r=new Fx,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function Xb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new R,color:new Pe};break;case"SpotLight":n={position:new R,direction:new R,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new R,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new R,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":n={color:new Pe,position:new R,halfWidth:new R,halfHeight:new R}}return t[e.id]=n,n}}}var qb=0;function Yb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Zb(t,e){let n=new Xb,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let u;switch(c.type){case"DirectionalLight":case"SpotLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=u,u}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new R);let s=new R,a=new De,o=new De;return{setup:function(l,c){let u=0,d=0,h=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let f=0,v=0,x=0,g=0,y=0,p=0,m=0,_=0,T=0,w=0,b=0;l.sort(Yb);let C=c===!0?Math.PI:1;for(let D=0,Z=l.length;D<Z;D++){let P=l[D],j=P.color,Y=P.intensity,le=P.distance,me=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=j.r*Y*C,d+=j.g*Y*C,h+=j.b*Y*C;else if(P.isLightProbe){for(let ie=0;ie<9;ie++)r.probe[ie].addScaledVector(P.sh.coefficients[ie],Y);b++}else if(P.isDirectionalLight){let ie=n.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity*C),P.castShadow){let $=P.shadow,re=i.get(P);re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,r.directionalShadow[f]=re,r.directionalShadowMap[f]=me,r.directionalShadowMatrix[f]=P.shadow.matrix,p++}r.directional[f]=ie,f++}else if(P.isSpotLight){let ie=n.get(P);ie.position.setFromMatrixPosition(P.matrixWorld),ie.color.copy(j).multiplyScalar(Y*C),ie.distance=le,ie.coneCos=Math.cos(P.angle),ie.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ie.decay=P.decay,r.spot[x]=ie;let $=P.shadow;if(P.map&&(r.spotLightMap[T]=P.map,T++,$.updateMatrices(P),P.castShadow&&w++),r.spotLightMatrix[x]=$.matrix,P.castShadow){let re=i.get(P);re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,r.spotShadow[x]=re,r.spotShadowMap[x]=me,_++}x++}else if(P.isRectAreaLight){let ie=n.get(P);ie.color.copy(j).multiplyScalar(Y),ie.halfWidth.set(.5*P.width,0,0),ie.halfHeight.set(0,.5*P.height,0),r.rectArea[g]=ie,g++}else if(P.isPointLight){let ie=n.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity*C),ie.distance=P.distance,ie.decay=P.decay,P.castShadow){let $=P.shadow,re=i.get(P);re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,r.pointShadow[v]=re,r.pointShadowMap[v]=me,r.pointShadowMatrix[v]=P.shadow.matrix,m++}r.point[v]=ie,v++}else if(P.isHemisphereLight){let ie=n.get(P);ie.skyColor.copy(P.color).multiplyScalar(Y*C),ie.groundColor.copy(P.groundColor).multiplyScalar(Y*C),r.hemi[y]=ie,y++}}g>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pe.LTC_FLOAT_1,r.rectAreaLTC2=pe.LTC_FLOAT_2):(r.rectAreaLTC1=pe.LTC_HALF_1,r.rectAreaLTC2=pe.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pe.LTC_FLOAT_1,r.rectAreaLTC2=pe.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=pe.LTC_HALF_1,r.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=h;let L=r.hash;L.directionalLength===f&&L.pointLength===v&&L.spotLength===x&&L.rectAreaLength===g&&L.hemiLength===y&&L.numDirectionalShadows===p&&L.numPointShadows===m&&L.numSpotShadows===_&&L.numSpotMaps===T&&L.numLightProbes===b||(r.directional.length=f,r.spot.length=x,r.rectArea.length=g,r.point.length=v,r.hemi.length=y,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=_+T-w,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=w,r.numLightProbes=b,L.directionalLength=f,L.pointLength=v,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=y,L.numDirectionalShadows=p,L.numPointShadows=m,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=b,r.version=qb++)},setupView:function(l,c){let u=0,d=0,h=0,f=0,v=0,x=c.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){let p=l[g];if(p.isDirectionalLight){let m=r.directional[u];m.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),u++}else if(p.isSpotLight){let m=r.spot[h];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),h++}else if(p.isRectAreaLight){let m=r.rectArea[f];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(x),o.identity(),a.copy(p.matrixWorld),a.premultiply(x),o.extractRotation(a),m.halfWidth.set(.5*p.width,0,0),m.halfHeight.set(0,.5*p.height,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),f++}else if(p.isPointLight){let m=r.point[d];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(x),d++}else if(p.isHemisphereLight){let m=r.hemi[v];m.direction.setFromMatrixPosition(p.matrixWorld),m.direction.transformDirection(x),v++}}},state:r}}function Bx(t,e){let n=new Zb(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(s){n.setup(i,s)},setupLightsView:function(s){n.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){r.push(s)}}}function Jb(t,e){let n=new WeakMap;return{get:function(i,r=0){let s=n.get(i),a;return s===void 0?(a=new Bx(t,e),n.set(i,[a])):r>=s.length?(a=new Bx(t,e),s.push(a)):a=s[r],a},dispose:function(){n=new WeakMap}}}var Vf=class extends Fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wf=class extends Fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kb(t,e,n){let i=new Da,r=new ue,s=new ue,a=new Et,o=new Vf({depthPacking:3201}),l=new Wf,c={},u=n.maxTextureSize,d={[kr]:bn,[bn]:kr,2:2},h=new er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let v=new xt;v.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kx;let y=this.type;function p(w,b){let C=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qi(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(b,null,C,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(b,null,C,f,x,null)}function m(w,b,C,L){let D=null,Z=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(Z!==void 0)D=Z;else if(D=C.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let P=D.uuid,j=b.uuid,Y=c[P];Y===void 0&&(Y={},c[P]=Y);let le=Y[j];le===void 0&&(le=D.clone(),Y[j]=le,b.addEventListener("dispose",T)),D=le}return D.visible=b.visible,D.wireframe=b.wireframe,D.side=L===Zi?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:d[b.side],D.alphaMap=b.alphaMap,D.alphaTest=b.alphaTest,D.map=b.map,D.clipShadows=b.clipShadows,D.clippingPlanes=b.clippingPlanes,D.clipIntersection=b.clipIntersection,D.displacementMap=b.displacementMap,D.displacementScale=b.displacementScale,D.displacementBias=b.displacementBias,D.wireframeLinewidth=b.wireframeLinewidth,D.linewidth=b.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(t.properties.get(D).light=C),D}function _(w,b,C,L,D){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Zi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let P=e.update(w),j=w.material;if(Array.isArray(j)){let Y=P.groups;for(let le=0,me=Y.length;le<me;le++){let ie=Y[le],$=j[ie.materialIndex];if($&&$.visible){let re=m(w,$,L,D);w.onBeforeShadow(t,w,b,C,P,re,ie),t.renderBufferDirect(C,null,P,re,w,ie),w.onAfterShadow(t,w,b,C,P,re,ie)}}}else if(j.visible){let Y=m(w,j,L,D);w.onBeforeShadow(t,w,b,C,P,Y,null),t.renderBufferDirect(C,null,P,Y,w,null),w.onAfterShadow(t,w,b,C,P,Y,null)}}let Z=w.children;for(let P=0,j=Z.length;P<j;P++)_(Z[P],b,C,L,D)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],L=w.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}this.render=function(w,b,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let L=t.getRenderTarget(),D=t.getActiveCubeFace(),Z=t.getActiveMipmapLevel(),P=t.state;P.setBlending(0),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let j=y!==Zi&&this.type===Zi,Y=y===Zi&&this.type!==Zi;for(let le=0,me=w.length;le<me;le++){let ie=w[le],$=ie.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let re=$.getFrameExtents();if(r.multiply(re),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,$.mapSize.y=s.y)),$.map===null||j===!0||Y===!0){let K=this.type!==Zi?{minFilter:pn,magFilter:pn}:{};$.map!==null&&$.map.dispose(),$.map=new Qi(r.x,r.y,K),$.map.texture.name=ie.name+".shadowMap",$.camera.updateProjectionMatrix()}t.setRenderTarget($.map),t.clear();let V=$.getViewportCount();for(let K=0;K<V;K++){let de=$.getViewport(K);a.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),P.viewport(a),$.updateMatrices(ie,K),i=$.getFrustum(),_(b,C,$.camera,ie,this.type)}$.isPointLightShadow!==!0&&this.type===Zi&&p($,C),$.needsUpdate=!1}y=this.type,g.needsUpdate=!1,t.setRenderTarget(L,D,Z)}}function $b(t,e,n){let i=n.isWebGL2,r=new function(){let E=!1,te=new Et,H=null,W=new Et(0,0,0,0);return{setMask:function(ae){H===ae||E||(t.colorMask(ae,ae,ae,ae),H=ae)},setLocked:function(ae){E=ae},setClear:function(ae,he,ge,ye,Re){Re===!0&&(ae*=ye,he*=ye,ge*=ye),te.set(ae,he,ge,ye),W.equals(te)===!1&&(t.clearColor(ae,he,ge,ye),W.copy(te))},reset:function(){E=!1,H=null,W.set(-1,0,0,0)}}},s=new function(){let E=!1,te=null,H=null,W=null;return{setTest:function(ae){ae?B(t.DEPTH_TEST):N(t.DEPTH_TEST)},setMask:function(ae){te===ae||E||(t.depthMask(ae),te=ae)},setFunc:function(ae){if(H!==ae){switch(ae){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:default:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL)}H=ae}},setLocked:function(ae){E=ae},setClear:function(ae){W!==ae&&(t.clearDepth(ae),W=ae)},reset:function(){E=!1,te=null,H=null,W=null}}},a=new function(){let E=!1,te=null,H=null,W=null,ae=null,he=null,ge=null,ye=null,Re=null;return{setTest:function(xe){E||(xe?B(t.STENCIL_TEST):N(t.STENCIL_TEST))},setMask:function(xe){te===xe||E||(t.stencilMask(xe),te=xe)},setFunc:function(xe,Se,Oe){H===xe&&W===Se&&ae===Oe||(t.stencilFunc(xe,Se,Oe),H=xe,W=Se,ae=Oe)},setOp:function(xe,Se,Oe){he===xe&&ge===Se&&ye===Oe||(t.stencilOp(xe,Se,Oe),he=xe,ge=Se,ye=Oe)},setLocked:function(xe){E=xe},setClear:function(xe){Re!==xe&&(t.clearStencil(xe),Re=xe)},reset:function(){E=!1,te=null,H=null,W=null,ae=null,he=null,ge=null,ye=null,Re=null}}},o=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,h=[],f=null,v=!1,x=null,g=null,y=null,p=null,m=null,_=null,T=null,w=new Pe(0,0,0),b=0,C=!1,L=null,D=null,Z=null,P=null,j=null,Y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,me=0,ie=t.getParameter(t.VERSION);ie.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(ie)[1]),le=me>=1):ie.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),le=me>=2);let $=null,re={},V=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),de=new Et().fromArray(V),M=new Et().fromArray(K);function S(E,te,H,W){let ae=new Uint8Array(4),he=t.createTexture();t.bindTexture(E,he),t.texParameteri(E,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(E,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ge=0;ge<H;ge++)!i||E!==t.TEXTURE_3D&&E!==t.TEXTURE_2D_ARRAY?t.texImage2D(te+ge,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ae):t.texImage3D(te,0,t.RGBA,1,1,W,0,t.RGBA,t.UNSIGNED_BYTE,ae);return he}let I={};function B(E){c[E]!==!0&&(t.enable(E),c[E]=!0)}function N(E){c[E]!==!1&&(t.disable(E),c[E]=!1)}I[t.TEXTURE_2D]=S(t.TEXTURE_2D,t.TEXTURE_2D,1),I[t.TEXTURE_CUBE_MAP]=S(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(I[t.TEXTURE_2D_ARRAY]=S(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),I[t.TEXTURE_3D]=S(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),B(t.DEPTH_TEST),s.setFunc(3),O(!1),G(1),B(t.CULL_FACE),z(0);let q={[fs]:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};if(i)q[103]=t.MIN,q[104]=t.MAX;else{let E=e.get("EXT_blend_minmax");E!==null&&(q[103]=E.MIN_EXT,q[104]=E.MAX_EXT)}let k={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,[Af]:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,[Rf]:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function z(E,te,H,W,ae,he,ge,ye,Re,xe){if(E!==0){if(v===!1&&(B(t.BLEND),v=!0),E===5)ae=ae||te,he=he||H,ge=ge||W,te===g&&ae===m||(t.blendEquationSeparate(q[te],q[ae]),g=te,m=ae),H===y&&W===p&&he===_&&ge===T||(t.blendFuncSeparate(k[H],k[W],k[he],k[ge]),y=H,p=W,_=he,T=ge),ye.equals(w)!==!1&&Re===b||(t.blendColor(ye.r,ye.g,ye.b,Re),w.copy(ye),b=Re),x=E,C=!1;else if(E!==x||xe!==C){if(g===fs&&m===fs||(t.blendEquation(t.FUNC_ADD),g=fs,m=fs),xe)switch(E){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}y=null,p=null,_=null,T=null,w.set(0,0,0),b=0,x=E,C=xe}}else v===!0&&(N(t.BLEND),v=!1)}function O(E){L!==E&&(E?t.frontFace(t.CW):t.frontFace(t.CCW),L=E)}function G(E){E!==0?(B(t.CULL_FACE),E!==D&&(E===1?t.cullFace(t.BACK):E===2?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):N(t.CULL_FACE),D=E}function J(E,te,H){E?(B(t.POLYGON_OFFSET_FILL),P===te&&j===H||(t.polygonOffset(te,H),P=te,j=H)):N(t.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:a},enable:B,disable:N,bindFramebuffer:function(E,te){return u[E]!==te&&(t.bindFramebuffer(E,te),u[E]=te,i&&(E===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=te),E===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=te)),!0)},drawBuffers:function(E,te){let H=h,W=!1;if(E)if(H=d.get(te),H===void 0&&(H=[],d.set(te,H)),E.isWebGLMultipleRenderTargets){let ae=E.texture;if(H.length!==ae.length||H[0]!==t.COLOR_ATTACHMENT0){for(let he=0,ge=ae.length;he<ge;he++)H[he]=t.COLOR_ATTACHMENT0+he;H.length=ae.length,W=!0}}else H[0]!==t.COLOR_ATTACHMENT0&&(H[0]=t.COLOR_ATTACHMENT0,W=!0);else H[0]!==t.BACK&&(H[0]=t.BACK,W=!0);W&&(n.isWebGL2?t.drawBuffers(H):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(H))},useProgram:function(E){return f!==E&&(t.useProgram(E),f=E,!0)},setBlending:z,setMaterial:function(E,te){E.side===2?N(t.CULL_FACE):B(t.CULL_FACE);let H=E.side===bn;te&&(H=!H),O(H),E.blending===1&&E.transparent===!1?z(0):z(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),s.setFunc(E.depthFunc),s.setTest(E.depthTest),s.setMask(E.depthWrite),r.setMask(E.colorWrite);let W=E.stencilWrite;a.setTest(W),W&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),J(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?B(t.SAMPLE_ALPHA_TO_COVERAGE):N(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:O,setCullFace:G,setLineWidth:function(E){E!==Z&&(le&&t.lineWidth(E),Z=E)},setPolygonOffset:J,setScissorTest:function(E){E?B(t.SCISSOR_TEST):N(t.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=t.TEXTURE0+Y-1),$!==E&&(t.activeTexture(E),$=E)},bindTexture:function(E,te,H){H===void 0&&(H=$===null?t.TEXTURE0+Y-1:$);let W=re[H];W===void 0&&(W={type:void 0,texture:void 0},re[H]=W),W.type===E&&W.texture===te||($!==H&&(t.activeTexture(H),$=H),t.bindTexture(E,te||I[E]),W.type=E,W.texture=te)},unbindTexture:function(){let E=re[$];E!==void 0&&E.type!==void 0&&(t.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{t.compressedTexImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,te){let H=l.get(te);H===void 0&&(H=new WeakMap,l.set(te,H));let W=H.get(E);W===void 0&&(W=t.getUniformBlockIndex(te,E.name),H.set(E,W))},uniformBlockBinding:function(E,te){let H=l.get(te).get(E);o.get(te)!==H&&(t.uniformBlockBinding(te,H,E.__bindingPointIndex),o.set(te,H))},texStorage2D:function(){try{t.texStorage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{t.texStorage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{t.texSubImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{t.texSubImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){de.equals(E)===!1&&(t.scissor(E.x,E.y,E.z,E.w),de.copy(E))},viewport:function(E){M.equals(E)===!1&&(t.viewport(E.x,E.y,E.z,E.w),M.copy(E))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),c={},$=null,re={},u={},d=new WeakMap,h=[],f=null,v=!1,x=null,g=null,y=null,p=null,m=null,_=null,T=null,w=new Pe(0,0,0),b=0,C=!1,L=null,D=null,Z=null,P=null,j=null,de.set(0,0,t.canvas.width,t.canvas.height),M.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),a.reset()}}}function Qb(t,e,n,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(M,S){return f?new OffscreenCanvas(M,S):Hu("canvas")}function x(M,S,I,B){let N=1;if((M.width>B||M.height>B)&&(N=B/Math.max(M.width,M.height)),N<1||S===!0){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap){let q=S?Nf:Math.floor,k=q(N*M.width),z=q(N*M.height);d===void 0&&(d=v(k,z));let O=I?v(k,z):d;return O.width=k,O.height=z,O.getContext("2d").drawImage(M,0,0,k,z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+k+"x"+z+")."),O}return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),M}return M}function g(M){return ix(M.width)&&ix(M.height)}function y(M,S){return M.generateMipmaps&&S&&M.minFilter!==pn&&M.minFilter!==fi}function p(M){t.generateMipmap(M)}function m(M,S,I,B,N=!1){if(o===!1)return S;if(M!==null){if(t[M]!==void 0)return t[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let q=S;if(S===t.RED&&(I===t.FLOAT&&(q=t.R32F),I===t.HALF_FLOAT&&(q=t.R16F),I===t.UNSIGNED_BYTE&&(q=t.R8)),S===t.RED_INTEGER&&(I===t.UNSIGNED_BYTE&&(q=t.R8UI),I===t.UNSIGNED_SHORT&&(q=t.R16UI),I===t.UNSIGNED_INT&&(q=t.R32UI),I===t.BYTE&&(q=t.R8I),I===t.SHORT&&(q=t.R16I),I===t.INT&&(q=t.R32I)),S===t.RG&&(I===t.FLOAT&&(q=t.RG32F),I===t.HALF_FLOAT&&(q=t.RG16F),I===t.UNSIGNED_BYTE&&(q=t.RG8)),S===t.RGBA){let k=N?Ou:et.getTransfer(B);I===t.FLOAT&&(q=t.RGBA32F),I===t.HALF_FLOAT&&(q=t.RGBA16F),I===t.UNSIGNED_BYTE&&(q=k===lt?t.SRGB8_ALPHA8:t.RGBA8),I===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),I===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return q!==t.R16F&&q!==t.R32F&&q!==t.RG16F&&q!==t.RG32F&&q!==t.RGBA16F&&q!==t.RGBA32F||e.get("EXT_color_buffer_float"),q}function _(M,S,I){return y(M,I)===!0||M.isFramebufferTexture&&M.minFilter!==pn&&M.minFilter!==fi?Math.log2(Math.max(S.width,S.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?S.mipmaps.length:1}function T(M){return M===pn||M===Ty||M===Wp?t.NEAREST:t.LINEAR}function w(M){let S=M.target;S.removeEventListener("dispose",w),(function(I){let B=i.get(I);if(B.__webglInit===void 0)return;let N=I.source,q=h.get(N);if(q){let k=q[B.__cacheKey];k.usedTimes--,k.usedTimes===0&&C(I),Object.keys(q).length===0&&h.delete(N)}i.remove(I)})(S),S.isVideoTexture&&u.delete(S)}function b(M){let S=M.target;S.removeEventListener("dispose",b),(function(I){let B=I.texture,N=i.get(I),q=i.get(B);if(q.__webglTexture!==void 0&&(t.deleteTexture(q.__webglTexture),a.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(N.__webglFramebuffer[k]))for(let z=0;z<N.__webglFramebuffer[k].length;z++)t.deleteFramebuffer(N.__webglFramebuffer[k][z]);else t.deleteFramebuffer(N.__webglFramebuffer[k]);N.__webglDepthbuffer&&t.deleteRenderbuffer(N.__webglDepthbuffer[k])}else{if(Array.isArray(N.__webglFramebuffer))for(let k=0;k<N.__webglFramebuffer.length;k++)t.deleteFramebuffer(N.__webglFramebuffer[k]);else t.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&t.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&t.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let k=0;k<N.__webglColorRenderbuffer.length;k++)N.__webglColorRenderbuffer[k]&&t.deleteRenderbuffer(N.__webglColorRenderbuffer[k]);N.__webglDepthRenderbuffer&&t.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let k=0,z=B.length;k<z;k++){let O=i.get(B[k]);O.__webglTexture&&(t.deleteTexture(O.__webglTexture),a.memory.textures--),i.remove(B[k])}i.remove(B),i.remove(I)})(S)}function C(M){let S=i.get(M);t.deleteTexture(S.__webglTexture);let I=M.source;delete h.get(I)[S.__cacheKey],a.memory.textures--}let L=0;function D(M,S){let I=i.get(M);if(M.isVideoTexture&&(function(B){let N=a.render.frame;u.get(B)!==N&&(u.set(B,N),B.update())})(M),M.isRenderTargetTexture===!1&&M.version>0&&I.__version!==M.version){let B=M.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void me(I,M,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(t.TEXTURE_2D,I.__webglTexture,t.TEXTURE0+S)}let Z={[Ca]:t.REPEAT,[Ki]:t.CLAMP_TO_EDGE,[Pf]:t.MIRRORED_REPEAT},P={[pn]:t.NEAREST,[Ty]:t.NEAREST_MIPMAP_NEAREST,[Wp]:t.NEAREST_MIPMAP_LINEAR,[fi]:t.LINEAR,[uS]:t.LINEAR_MIPMAP_NEAREST,[Iu]:t.LINEAR_MIPMAP_LINEAR},j={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function Y(M,S,I){if(I?(t.texParameteri(M,t.TEXTURE_WRAP_S,Z[S.wrapS]),t.texParameteri(M,t.TEXTURE_WRAP_T,Z[S.wrapT]),M!==t.TEXTURE_3D&&M!==t.TEXTURE_2D_ARRAY||t.texParameteri(M,t.TEXTURE_WRAP_R,Z[S.wrapR]),t.texParameteri(M,t.TEXTURE_MAG_FILTER,P[S.magFilter]),t.texParameteri(M,t.TEXTURE_MIN_FILTER,P[S.minFilter])):(t.texParameteri(M,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(M,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),M!==t.TEXTURE_3D&&M!==t.TEXTURE_2D_ARRAY||t.texParameteri(M,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),S.wrapS===Ki&&S.wrapT===Ki||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(M,t.TEXTURE_MAG_FILTER,T(S.magFilter)),t.texParameteri(M,t.TEXTURE_MIN_FILTER,T(S.minFilter)),S.minFilter!==pn&&S.minFilter!==fi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(t.texParameteri(M,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(M,t.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===pn||S.minFilter!==Wp&&S.minFilter!==Iu||S.type===Dr&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===al&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(t.texParameterf(M,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function le(M,S){let I=!1;M.__webglInit===void 0&&(M.__webglInit=!0,S.addEventListener("dispose",w));let B=S.source,N=h.get(B);N===void 0&&(N={},h.set(B,N));let q=(function(k){let z=[];return z.push(k.wrapS),z.push(k.wrapT),z.push(k.wrapR||0),z.push(k.magFilter),z.push(k.minFilter),z.push(k.anisotropy),z.push(k.internalFormat),z.push(k.format),z.push(k.type),z.push(k.generateMipmaps),z.push(k.premultiplyAlpha),z.push(k.flipY),z.push(k.unpackAlignment),z.push(k.colorSpace),z.join()})(S);if(q!==M.__cacheKey){N[q]===void 0&&(N[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,I=!0),N[q].usedTimes++;let k=N[M.__cacheKey];k!==void 0&&(N[M.__cacheKey].usedTimes--,k.usedTimes===0&&C(S)),M.__cacheKey=q,M.__webglTexture=N[q].texture}return I}function me(M,S,I){let B=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(B=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(B=t.TEXTURE_3D);let N=le(M,S),q=S.source;n.bindTexture(B,M.__webglTexture,t.TEXTURE0+I);let k=i.get(q);if(q.version!==k.__version||N===!0){n.activeTexture(t.TEXTURE0+I);let z=et.getPrimaries(et.workingColorSpace),O=S.colorSpace===Ri?null:et.getPrimaries(S.colorSpace),G=S.colorSpace===Ri||z===O?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let J=(function(Se){return!o&&(Se.wrapS!==Ki||Se.wrapT!==Ki||Se.minFilter!==pn&&Se.minFilter!==fi)})(S)&&g(S.image)===!1,E=x(S.image,J,!1,r.maxTextureSize);E=de(S,E);let te=g(E)||o,H=s.convert(S.format,S.colorSpace),W,ae=s.convert(S.type),he=m(S.internalFormat,H,ae,S.colorSpace,S.isVideoTexture);Y(B,S,te);let ge=S.mipmaps,ye=o&&S.isVideoTexture!==!0&&he!==s_,Re=k.__version===void 0||N===!0,xe=_(S,E,te);if(S.isDepthTexture)he=t.DEPTH_COMPONENT,o?he=S.type===Dr?t.DEPTH_COMPONENT32F:S.type===Ir?t.DEPTH_COMPONENT24:S.type===xs?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT16:S.type===Dr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===_s&&he===t.DEPTH_COMPONENT&&S.type!==Cm&&S.type!==Ir&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ir,ae=s.convert(S.type)),S.format===Pa&&he===t.DEPTH_COMPONENT&&(he=t.DEPTH_STENCIL,S.type!==xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=xs,ae=s.convert(S.type))),Re&&(ye?n.texStorage2D(t.TEXTURE_2D,1,he,E.width,E.height):n.texImage2D(t.TEXTURE_2D,0,he,E.width,E.height,0,H,ae,null));else if(S.isDataTexture)if(ge.length>0&&te){ye&&Re&&n.texStorage2D(t.TEXTURE_2D,xe,he,ge[0].width,ge[0].height);for(let Se=0,Oe=ge.length;Se<Oe;Se++)W=ge[Se],ye?n.texSubImage2D(t.TEXTURE_2D,Se,0,0,W.width,W.height,H,ae,W.data):n.texImage2D(t.TEXTURE_2D,Se,he,W.width,W.height,0,H,ae,W.data);S.generateMipmaps=!1}else ye?(Re&&n.texStorage2D(t.TEXTURE_2D,xe,he,E.width,E.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,H,ae,E.data)):n.texImage2D(t.TEXTURE_2D,0,he,E.width,E.height,0,H,ae,E.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&Re&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xe,he,ge[0].width,ge[0].height,E.depth);for(let Se=0,Oe=ge.length;Se<Oe;Se++)W=ge[Se],S.format!==Zn?H!==null?ye?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,0,W.width,W.height,E.depth,H,W.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Se,he,W.width,W.height,E.depth,0,W.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?n.texSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,0,W.width,W.height,E.depth,H,ae,W.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Se,he,W.width,W.height,E.depth,0,H,ae,W.data)}else{ye&&Re&&n.texStorage2D(t.TEXTURE_2D,xe,he,ge[0].width,ge[0].height);for(let Se=0,Oe=ge.length;Se<Oe;Se++)W=ge[Se],S.format!==Zn?H!==null?ye?n.compressedTexSubImage2D(t.TEXTURE_2D,Se,0,0,W.width,W.height,H,W.data):n.compressedTexImage2D(t.TEXTURE_2D,Se,he,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?n.texSubImage2D(t.TEXTURE_2D,Se,0,0,W.width,W.height,H,ae,W.data):n.texImage2D(t.TEXTURE_2D,Se,he,W.width,W.height,0,H,ae,W.data)}else if(S.isDataArrayTexture)ye?(Re&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xe,he,E.width,E.height,E.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,E.width,E.height,E.depth,H,ae,E.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,he,E.width,E.height,E.depth,0,H,ae,E.data);else if(S.isData3DTexture)ye?(Re&&n.texStorage3D(t.TEXTURE_3D,xe,he,E.width,E.height,E.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,E.width,E.height,E.depth,H,ae,E.data)):n.texImage3D(t.TEXTURE_3D,0,he,E.width,E.height,E.depth,0,H,ae,E.data);else if(S.isFramebufferTexture){if(Re)if(ye)n.texStorage2D(t.TEXTURE_2D,xe,he,E.width,E.height);else{let Se=E.width,Oe=E.height;for(let dt=0;dt<xe;dt++)n.texImage2D(t.TEXTURE_2D,dt,he,Se,Oe,0,H,ae,null),Se>>=1,Oe>>=1}}else if(ge.length>0&&te){ye&&Re&&n.texStorage2D(t.TEXTURE_2D,xe,he,ge[0].width,ge[0].height);for(let Se=0,Oe=ge.length;Se<Oe;Se++)W=ge[Se],ye?n.texSubImage2D(t.TEXTURE_2D,Se,0,0,H,ae,W):n.texImage2D(t.TEXTURE_2D,Se,he,H,ae,W);S.generateMipmaps=!1}else ye?(Re&&n.texStorage2D(t.TEXTURE_2D,xe,he,E.width,E.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,H,ae,E)):n.texImage2D(t.TEXTURE_2D,0,he,H,ae,E);y(S,te)&&p(B),k.__version=q.version,S.onUpdate&&S.onUpdate(S)}M.__version=S.version}function ie(M,S,I,B,N,q){let k=s.convert(I.format,I.colorSpace),z=s.convert(I.type),O=m(I.internalFormat,k,z,I.colorSpace);if(!i.get(S).__hasExternalTextures){let G=Math.max(1,S.width>>q),J=Math.max(1,S.height>>q);N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?n.texImage3D(N,q,O,G,J,S.depth,0,k,z,null):n.texImage2D(N,q,O,G,J,0,k,z,null)}n.bindFramebuffer(t.FRAMEBUFFER,M),K(S)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,B,N,i.get(I).__webglTexture,0,V(S)):(N===t.TEXTURE_2D||N>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,B,N,i.get(I).__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $(M,S,I){if(t.bindRenderbuffer(t.RENDERBUFFER,M),S.depthBuffer&&!S.stencilBuffer){let B=o===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(I||K(S)){let N=S.depthTexture;N&&N.isDepthTexture&&(N.type===Dr?B=t.DEPTH_COMPONENT32F:N.type===Ir&&(B=t.DEPTH_COMPONENT24));let q=V(S);K(S)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,q,B,S.width,S.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,q,B,S.width,S.height)}else t.renderbufferStorage(t.RENDERBUFFER,B,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,M)}else if(S.depthBuffer&&S.stencilBuffer){let B=V(S);I&&K(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,B,t.DEPTH24_STENCIL8,S.width,S.height):K(S)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,B,t.DEPTH24_STENCIL8,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,M)}else{let B=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let N=0;N<B.length;N++){let q=B[N],k=s.convert(q.format,q.colorSpace),z=s.convert(q.type),O=m(q.internalFormat,k,z,q.colorSpace),G=V(S);I&&K(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,G,O,S.width,S.height):K(S)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,G,O,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,O,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function re(M){let S=i.get(M),I=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!S.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");(function(B,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,B),!N.depthTexture||!N.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(N.depthTexture).__webglTexture&&N.depthTexture.image.width===N.width&&N.depthTexture.image.height===N.height||(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),D(N.depthTexture,0);let q=i.get(N.depthTexture).__webglTexture,k=V(N);if(N.depthTexture.format===_s)K(N)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,q,0,k):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,q,0);else{if(N.depthTexture.format!==Pa)throw new Error("Unknown depthTexture format");K(N)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,q,0,k):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,q,0)}})(S.__webglFramebuffer,M)}else if(I){S.__webglDepthbuffer=[];for(let B=0;B<6;B++)n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[B]),S.__webglDepthbuffer[B]=t.createRenderbuffer(),$(S.__webglDepthbuffer[B],M,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=t.createRenderbuffer(),$(S.__webglDepthbuffer,M,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function V(M){return Math.min(r.maxSamples,M.samples)}function K(M){let S=i.get(M);return o&&M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function de(M,S){let I=M.colorSpace,B=M.format,N=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===Lf||I!==$i&&I!==Ri&&(et.getTransfer(I)===lt?o===!1?e.has("EXT_sRGB")===!0&&B===Zn?(M.format=Lf,M.minFilter=fi,M.generateMipmaps=!1):S=Gu.sRGBToLinear(S):B===Zn&&N===ys||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),S}this.allocateTextureUnit=function(){let M=L;return M>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+r.maxTextures),L+=1,M},this.resetTextureUnits=function(){L=0},this.setTexture2D=D,this.setTexture2DArray=function(M,S){let I=i.get(M);M.version>0&&I.__version!==M.version?me(I,M,S):n.bindTexture(t.TEXTURE_2D_ARRAY,I.__webglTexture,t.TEXTURE0+S)},this.setTexture3D=function(M,S){let I=i.get(M);M.version>0&&I.__version!==M.version?me(I,M,S):n.bindTexture(t.TEXTURE_3D,I.__webglTexture,t.TEXTURE0+S)},this.setTextureCube=function(M,S){let I=i.get(M);M.version>0&&I.__version!==M.version?(function(B,N,q){if(N.image.length!==6)return;let k=le(B,N),z=N.source;n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+q);let O=i.get(z);if(z.version!==O.__version||k===!0){n.activeTexture(t.TEXTURE0+q);let G=et.getPrimaries(et.workingColorSpace),J=N.colorSpace===Ri?null:et.getPrimaries(N.colorSpace),E=N.colorSpace===Ri||G===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let te=N.isCompressedTexture||N.image[0].isCompressedTexture,H=N.image[0]&&N.image[0].isDataTexture,W=[];for(let Te=0;Te<6;Te++)W[Te]=te||H?H?N.image[Te].image:N.image[Te]:x(N.image[Te],!1,!0,r.maxCubemapSize),W[Te]=de(N,W[Te]);let ae=W[0],he=g(ae)||o,ge=s.convert(N.format,N.colorSpace),ye=s.convert(N.type),Re=m(N.internalFormat,ge,ye,N.colorSpace),xe=o&&N.isVideoTexture!==!0,Se=O.__version===void 0||k===!0,Oe,dt=_(N,ae,he);if(Y(t.TEXTURE_CUBE_MAP,N,he),te){xe&&Se&&n.texStorage2D(t.TEXTURE_CUBE_MAP,dt,Re,ae.width,ae.height);for(let Te=0;Te<6;Te++){Oe=W[Te].mipmaps;for(let je=0;je<Oe.length;je++){let Be=Oe[je];N.format!==Zn?ge!==null?xe?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Be.width,Be.height,ge,Be.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,Re,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Be.width,Be.height,ge,ye,Be.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,Re,Be.width,Be.height,0,ge,ye,Be.data)}}}else{Oe=N.mipmaps,xe&&Se&&(Oe.length>0&&dt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,dt,Re,W[0].width,W[0].height));for(let Te=0;Te<6;Te++)if(H){xe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,W[Te].width,W[Te].height,ge,ye,W[Te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,W[Te].width,W[Te].height,0,ge,ye,W[Te].data);for(let je=0;je<Oe.length;je++){let Be=Oe[je].image[Te].image;xe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,Be.width,Be.height,ge,ye,Be.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,Re,Be.width,Be.height,0,ge,ye,Be.data)}}else{xe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ge,ye,W[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,ge,ye,W[Te]);for(let je=0;je<Oe.length;je++){let Be=Oe[je];xe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,ge,ye,Be.image[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,Re,ge,ye,Be.image[Te])}}}y(N,he)&&p(t.TEXTURE_CUBE_MAP),O.__version=z.version,N.onUpdate&&N.onUpdate(N)}B.__version=N.version})(I,M,S):n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+S)},this.rebindTextures=function(M,S,I){let B=i.get(M);S!==void 0&&ie(B.__webglFramebuffer,M,M.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),I!==void 0&&re(M)},this.setupRenderTarget=function(M){let S=M.texture,I=i.get(M),B=i.get(S);M.addEventListener("dispose",b),M.isWebGLMultipleRenderTargets!==!0&&(B.__webglTexture===void 0&&(B.__webglTexture=t.createTexture()),B.__version=S.version,a.memory.textures++);let N=M.isWebGLCubeRenderTarget===!0,q=M.isWebGLMultipleRenderTargets===!0,k=g(M)||o;if(N){I.__webglFramebuffer=[];for(let z=0;z<6;z++)if(o&&S.mipmaps&&S.mipmaps.length>0){I.__webglFramebuffer[z]=[];for(let O=0;O<S.mipmaps.length;O++)I.__webglFramebuffer[z][O]=t.createFramebuffer()}else I.__webglFramebuffer[z]=t.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){I.__webglFramebuffer=[];for(let z=0;z<S.mipmaps.length;z++)I.__webglFramebuffer[z]=t.createFramebuffer()}else I.__webglFramebuffer=t.createFramebuffer();if(q)if(r.drawBuffers){let z=M.texture;for(let O=0,G=z.length;O<G;O++){let J=i.get(z[O]);J.__webglTexture===void 0&&(J.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&M.samples>0&&K(M)===!1){let z=q?S:[S];I.__webglMultisampledFramebuffer=t.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let O=0;O<z.length;O++){let G=z[O];I.__webglColorRenderbuffer[O]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,I.__webglColorRenderbuffer[O]);let J=s.convert(G.format,G.colorSpace),E=s.convert(G.type),te=m(G.internalFormat,J,E,G.colorSpace,M.isXRRenderTarget===!0),H=V(M);t.renderbufferStorageMultisample(t.RENDERBUFFER,H,te,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+O,t.RENDERBUFFER,I.__webglColorRenderbuffer[O])}t.bindRenderbuffer(t.RENDERBUFFER,null),M.depthBuffer&&(I.__webglDepthRenderbuffer=t.createRenderbuffer(),$(I.__webglDepthRenderbuffer,M,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(N){n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture),Y(t.TEXTURE_CUBE_MAP,S,k);for(let z=0;z<6;z++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let O=0;O<S.mipmaps.length;O++)ie(I.__webglFramebuffer[z][O],M,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+z,O);else ie(I.__webglFramebuffer[z],M,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);y(S,k)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(q){let z=M.texture;for(let O=0,G=z.length;O<G;O++){let J=z[O],E=i.get(J);n.bindTexture(t.TEXTURE_2D,E.__webglTexture),Y(t.TEXTURE_2D,J,k),ie(I.__webglFramebuffer,M,J,t.COLOR_ATTACHMENT0+O,t.TEXTURE_2D,0),y(J,k)&&p(t.TEXTURE_2D)}n.unbindTexture()}else{let z=t.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(o?z=M.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(z,B.__webglTexture),Y(z,S,k),o&&S.mipmaps&&S.mipmaps.length>0)for(let O=0;O<S.mipmaps.length;O++)ie(I.__webglFramebuffer[O],M,S,t.COLOR_ATTACHMENT0,z,O);else ie(I.__webglFramebuffer,M,S,t.COLOR_ATTACHMENT0,z,0);y(S,k)&&p(z),n.unbindTexture()}M.depthBuffer&&re(M)},this.updateRenderTargetMipmap=function(M){let S=g(M)||o,I=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let B=0,N=I.length;B<N;B++){let q=I[B];if(y(q,S)){let k=M.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,z=i.get(q).__webglTexture;n.bindTexture(k,z),p(k),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(M){if(o&&M.samples>0&&K(M)===!1){let S=M.isWebGLMultipleRenderTargets?M.texture:[M.texture],I=M.width,B=M.height,N=t.COLOR_BUFFER_BIT,q=[],k=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,z=i.get(M),O=M.isWebGLMultipleRenderTargets===!0;if(O)for(let G=0;G<S.length;G++)n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+G,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,z.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+G,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let G=0;G<S.length;G++){q.push(t.COLOR_ATTACHMENT0+G),M.depthBuffer&&q.push(k);let J=z.__ignoreDepthValues!==void 0&&z.__ignoreDepthValues;if(J===!1&&(M.depthBuffer&&(N|=t.DEPTH_BUFFER_BIT),M.stencilBuffer&&(N|=t.STENCIL_BUFFER_BIT)),O&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,z.__webglColorRenderbuffer[G]),J===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[k]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[k])),O){let E=i.get(S[G]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,E,0)}t.blitFramebuffer(0,0,I,B,0,0,I,B,N,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,q)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),O)for(let G=0;G<S.length;G++){n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+G,t.RENDERBUFFER,z.__webglColorRenderbuffer[G]);let J=i.get(S[G]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,z.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+G,t.TEXTURE_2D,J,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=K}function ew(t,e,n){let i=n.isWebGL2;return{convert:function(r,s=""){let a,o=et.getTransfer(s);if(r===ys)return t.UNSIGNED_BYTE;if(r===e_)return t.UNSIGNED_SHORT_4_4_4_4;if(r===t_)return t.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return t.BYTE;if(r===1011)return t.SHORT;if(r===Cm)return t.UNSIGNED_SHORT;if(r===Qx)return t.INT;if(r===Ir)return t.UNSIGNED_INT;if(r===Dr)return t.FLOAT;if(r===al)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return t.ALPHA;if(r===Zn)return t.RGBA;if(r===1024)return t.LUMINANCE;if(r===1025)return t.LUMINANCE_ALPHA;if(r===_s)return t.DEPTH_COMPONENT;if(r===Pa)return t.DEPTH_STENCIL;if(r===Lf)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return t.RED;if(r===n_)return t.RED_INTEGER;if(r===1030)return t.RG;if(r===i_)return t.RG_INTEGER;if(r===r_)return t.RGBA_INTEGER;if(r===jp||r===Xp||r===qp||r===Yp)if(o===lt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(r===jp)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xp)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qp)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Yp)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(r===jp)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xp)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qp)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Yp)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Ay||r===Ry||r===Cy||r===Py){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(r===Ay)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ry)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cy)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Py)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===s_)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ly||r===Ny){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(r===Ly)return o===lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ny)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(r===Iy||r===Dy||r===Uy||r===Oy||r===ky||r===zy||r===Fy||r===By||r===Hy||r===Gy||r===Vy||r===Wy||r===jy||r===Xy){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(r===Iy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Uy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Oy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ky)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Fy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===By)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Hy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Gy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xy)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Zp||r===qy||r===Yy){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(r===Zp)return o===lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qy)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yy)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Zy||r===Jy||r===Ky){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(r===Zp)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Zy)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jy)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ky)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===xs?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[r]!==void 0?t[r]:null}}}var jf=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Wt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tw={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),y=this._getHandJoint(c,x);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,v=.005;c.inputState.pinching&&h>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Xf=class extends zr{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,v=null,x=n.getContextAttributes(),g=null,y=null,p=[],m=[],_=new ue,T=null,w=new rn;w.layers.enable(1),w.viewport=new Et;let b=new rn;b.layers.enable(2),b.viewport=new Et;let C=[w,b],L=new jf;L.layers.enable(1),L.layers.enable(2);let D=null,Z=null;function P(V){let K=m.indexOf(V.inputSource);if(K===-1)return;let de=p[K];de!==void 0&&(de.update(V.inputSource,V.frame,c||a),de.dispatchEvent({type:V.type,data:V.inputSource}))}function j(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",Y);for(let V=0;V<p.length;V++){let K=m[V];K!==null&&(m[V]=null,p[V].disconnect(K))}D=null,Z=null,e.setRenderTarget(g),f=null,h=null,d=null,r=null,y=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}function Y(V){for(let K=0;K<V.removed.length;K++){let de=V.removed[K],M=m.indexOf(de);M>=0&&(m[M]=null,p[M].disconnect(de))}for(let K=0;K<V.added.length;K++){let de=V.added[K],M=m.indexOf(de);if(M===-1){for(let I=0;I<p.length;I++){if(I>=m.length){m.push(de),M=I;break}if(m[I]===null){m[I]=de,M=I;break}}if(M===-1)break}let S=p[M];S&&S.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let K=p[V];return K===void 0&&(K=new tl,p[V]=K),K.getTargetRaySpace()},this.getControllerGrip=function(V){let K=p[V];return K===void 0&&(K=new tl,p[V]=K),K.getGripSpace()},this.getHand=function(V){let K=p[V];return K===void 0&&(K=new tl,p[V]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",j),r.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:r.renderState.layers!==void 0||x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,K),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qi(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:ys,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,de=null,M=null;x.depth&&(M=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=x.stencil?Pa:_s,de=x.stencil?xs:Ir);let S={colorFormat:n.RGBA8,depthFormat:M,scaleFactor:s};d=new XRWebGLBinding(r,n),h=d.createProjectionLayer(S),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Qi(h.textureWidth,h.textureHeight,{format:Zn,type:ys,depthTexture:new Ju(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=h.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let le=new R,me=new R;function ie(V,K){K===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(K.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;L.near=b.near=w.near=V.near,L.far=b.far=w.far=V.far,D===L.near&&Z===L.far||(r.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,Z=L.far);let K=V.parent,de=L.cameras;ie(L,K);for(let M=0;M<de.length;M++)ie(de[M],K);de.length===2?(function(M,S,I){le.setFromMatrixPosition(S.matrixWorld),me.setFromMatrixPosition(I.matrixWorld);let B=le.distanceTo(me),N=S.projectionMatrix.elements,q=I.projectionMatrix.elements,k=N[14]/(N[10]-1),z=N[14]/(N[10]+1),O=(N[9]+1)/N[5],G=(N[9]-1)/N[5],J=(N[8]-1)/N[0],E=(q[8]+1)/q[0],te=k*J,H=k*E,W=B/(-J+E),ae=W*-J;S.matrixWorld.decompose(M.position,M.quaternion,M.scale),M.translateX(ae),M.translateZ(W),M.matrixWorld.compose(M.position,M.quaternion,M.scale),M.matrixWorldInverse.copy(M.matrixWorld).invert();let he=k+W,ge=z+W,ye=te-ae,Re=H+(B-ae),xe=O*z/ge*he,Se=G*z/ge*he;M.projectionMatrix.makePerspective(ye,Re,xe,Se,he,ge),M.projectionMatrixInverse.copy(M.projectionMatrix).invert()})(L,w,b):L.projectionMatrix.copy(w.projectionMatrix),(function(M,S,I){I===null?M.matrix.copy(S.matrixWorld):(M.matrix.copy(I.matrixWorld),M.matrix.invert(),M.matrix.multiply(S.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=2*Bu*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)})(V,L,K)},this.getCamera=function(){return L},this.getFoveation=function(){if(h!==null||f!==null)return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let $=null,re=new u_;re.setAnimationLoop((function(V,K){if(u=K.getViewerPose(c||a),v=K,u!==null){let de=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let M=!1;de.length!==L.cameras.length&&(L.cameras.length=0,M=!0);for(let S=0;S<de.length;S++){let I=de[S],B=null;if(f!==null)B=f.getViewport(I);else{let q=d.getViewSubImage(h,I);B=q.viewport,S===0&&(e.setRenderTargetTextures(y,q.colorTexture,h.ignoreDepthValues?void 0:q.depthStencilTexture),e.setRenderTarget(y))}let N=C[S];N===void 0&&(N=new rn,N.layers.enable(S),N.viewport=new Et,C[S]=N),N.matrix.fromArray(I.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(I.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(B.x,B.y,B.width,B.height),S===0&&(L.matrix.copy(N.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),M===!0&&L.cameras.push(N)}}for(let de=0;de<p.length;de++){let M=m[de],S=p[de];M!==null&&S!==void 0&&S.update(M,K,c||a)}$&&$(V,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null})),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}};function nw(t,e){function n(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,n(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,n(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,n(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===bn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,n(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===bn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,n(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,n(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,n(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap){r.lightMap.value=s.lightMap;let o=t._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=s.lightMapIntensity*o,n(s.lightMap,r.lightMapTransform)}s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,n(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,c_(t)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,c.roughnessMapTransform)),e.get(u).envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,u,d){c.ior.value=u.ior,u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===bn&&c.clearcoatNormalScale.value.negate())),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,u){let d=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,s)):s.isPointsMaterial?(function(c,u,d,h){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*d,c.scale.value=.5*h,u.map&&(c.map.value=u.map,n(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function iw(t,e,n,i){let r={},s={},a=[],o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,h,f,v){let x=d.value,g=h+"_"+f;if(v[g]===void 0)return v[g]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let y=v[g];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return v[g]=x,!0}else if(y.equals(x)===!1)return y.copy(x),!0}return!1}function c(d){let h={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(h.boundary=4,h.storage=4):d.isVector2?(h.boundary=8,h.storage=8):d.isVector3||d.isColor?(h.boundary=16,h.storage=12):d.isVector4?(h.boundary=16,h.storage=16):d.isMatrix3?(h.boundary=48,h.storage=48):d.isMatrix4?(h.boundary=64,h.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),h}function u(d){let h=d.target;h.removeEventListener("dispose",u);let f=a.indexOf(h.__bindingPointIndex);a.splice(f,1),t.deleteBuffer(r[h.id]),delete r[h.id],delete s[h.id]}return{bind:function(d,h){let f=h.program;i.uniformBlockBinding(d,f)},update:function(d,h){let f=r[d.id];f===void 0&&((function(g){let y=g.uniforms,p=0,m=16;for(let T=0,w=y.length;T<w;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let C=0,L=b.length;C<L;C++){let D=b[C],Z=Array.isArray(D.value)?D.value:[D.value];for(let P=0,j=Z.length;P<j;P++){let Y=c(Z[P]),le=p%m;le!==0&&m-le<Y.boundary&&(p+=m-le),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=p,p+=Y.storage}}}let _=p%m;_>0&&(p+=m-_),g.__size=p,g.__cache={}})(d),f=(function(g){let y=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=y;let p=t.createBuffer(),m=g.__size,_=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,p),t.bufferData(t.UNIFORM_BUFFER,m,_),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,p),p})(d),r[d.id]=f,d.addEventListener("dispose",u));let v=h.program;i.updateUBOMapping(d,v);let x=e.render.frame;s[d.id]!==x&&((function(g){let y=r[g.id],p=g.uniforms,m=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let _=0,T=p.length;_<T;_++){let w=Array.isArray(p[_])?p[_]:[p[_]];for(let b=0,C=w.length;b<C;b++){let L=w[b];if(l(L,_,b,m)===!0){let D=L.__offset,Z=Array.isArray(L.value)?L.value:[L.value],P=0;for(let j=0;j<Z.length;j++){let Y=Z[j],le=c(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,D+P,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,P),P+=le.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)})(d),s[d.id]=x)},dispose:function(){for(let d in r)t.deleteBuffer(r[d]);a=[],r={},s={}}}}var ll=class{constructor(e={}){let{canvas:n=dS(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e,h;this.isWebGLRenderer=!0,h=i!==null?i.getContextAttributes().alpha:a;let f=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,y=[],p=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this._useLegacyLights=!1,this.toneMapping=Ur,this.toneMappingExposure=1;let m=this,_=!1,T=0,w=0,b=null,C=-1,L=null,D=new Et,Z=new Et,P=null,j=new Pe(0),Y=0,le=n.width,me=n.height,ie=1,$=null,re=null,V=new Et(0,0,le,me),K=new Et(0,0,le,me),de=!1,M=new Da,S=!1,I=!1,B=null,N=new De,q=new ue,k=new R,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function O(){return b===null?ie:1}let G,J,E,te,H,W,ae,he,ge,ye,Re,xe,Se,Oe,dt,Te,je,Be,Br,nr,Ts,fn,sn,Pi,Q=i;function wn(A,X){for(let ee=0;ee<A.length;ee++){let oe=A[ee],ne=n.getContext(oe,X);if(ne!==null)return ne}return null}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",As,!1),n.addEventListener("webglcontextrestored",ir,!1),n.addEventListener("webglcontextcreationerror",Hr,!1),Q===null){let X=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&X.shift(),Q=wn(X,A),Q===null)throw wn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function En(){G=new zS(Q),J=new DS(Q,G,e),G.init(J),fn=new ew(Q,G,J),E=new $b(Q,G,J),te=new HS(Q),H=new Vb,W=new Qb(Q,G,E,H,J,fn,te),ae=new OS(m),he=new kS(m),ge=new PS(Q,J),sn=new NS(Q,G,ge,J),ye=new FS(Q,ge,te,sn),Re=new jS(Q,ye,ge,te),Br=new WS(Q,J,W),Te=new US(H),xe=new Gb(m,ae,he,G,J,sn,Te),Se=new nw(m,H),Oe=new jb,dt=new Jb(G,J),Be=new LS(m,ae,he,E,Re,h,l),je=new Kb(m,Re,J),Pi=new iw(Q,te,J,E),nr=new IS(Q,G,te,J),Ts=new BS(Q,G,te,J),te.programs=xe.programs,m.capabilities=J,m.extensions=G,m.properties=H,m.renderLists=Oe,m.shadowMap=je,m.state=E,m.info=te}En();let _t=new Xf(m,Q);function As(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function ir(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=te.autoReset,X=je.enabled,ee=je.autoUpdate,oe=je.needsUpdate,ne=je.type;En(),te.autoReset=A,je.enabled=X,je.autoUpdate=ee,je.needsUpdate=oe,je.type=ne}function Hr(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Sl(A){let X=A.target;X.removeEventListener("dispose",Sl),(function(ee){(function(oe){let ne=H.get(oe).programs;ne!==void 0&&(ne.forEach((function(fe){xe.releaseProgram(fe)})),oe.isShaderMaterial&&xe.releaseShaderCache(oe))})(ee),H.remove(ee)})(X)}function Ga(A,X,ee){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,Je(A,X,ee),A.side=kr,A.needsUpdate=!0,Je(A,X,ee),A.side=2):Je(A,X,ee)}this.xr=_t,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let A=G.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=G.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(le,me,!1))},this.getSize=function(A){return A.set(le,me)},this.setSize=function(A,X,ee=!0){_t.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(le=A,me=X,n.width=Math.floor(A*ie),n.height=Math.floor(X*ie),ee===!0&&(n.style.width=A+"px",n.style.height=X+"px"),this.setViewport(0,0,A,X))},this.getDrawingBufferSize=function(A){return A.set(le*ie,me*ie).floor()},this.setDrawingBufferSize=function(A,X,ee){le=A,me=X,ie=ee,n.width=Math.floor(A*ee),n.height=Math.floor(X*ee),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(V)},this.setViewport=function(A,X,ee,oe){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,X,ee,oe),E.viewport(D.copy(V).multiplyScalar(ie).floor())},this.getScissor=function(A){return A.copy(K)},this.setScissor=function(A,X,ee,oe){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,X,ee,oe),E.scissor(Z.copy(K).multiplyScalar(ie).floor())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){E.setScissorTest(de=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(A=!0,X=!0,ee=!0){let oe=0;if(A){let ne=!1;if(b!==null){let fe=b.texture.format;ne=fe===r_||fe===i_||fe===n_}if(ne){let fe=b.texture.type,Ae=fe===ys||fe===Ir||fe===Cm||fe===xs||fe===e_||fe===t_,be=Be.getClearColor(),ke=Be.getClearAlpha(),Ne=be.r,Ce=be.g,Ue=be.b;Ae?(f[0]=Ne,f[1]=Ce,f[2]=Ue,f[3]=ke,Q.clearBufferuiv(Q.COLOR,0,f)):(v[0]=Ne,v[1]=Ce,v[2]=Ue,v[3]=ke,Q.clearBufferiv(Q.COLOR,0,v))}else oe|=Q.COLOR_BUFFER_BIT}X&&(oe|=Q.DEPTH_BUFFER_BIT),ee&&(oe|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",As,!1),n.removeEventListener("webglcontextrestored",ir,!1),n.removeEventListener("webglcontextcreationerror",Hr,!1),Oe.dispose(),dt.dispose(),H.dispose(),ae.dispose(),he.dispose(),Re.dispose(),sn.dispose(),Pi.dispose(),xe.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Va),_t.removeEventListener("sessionend",Wa),B&&(B.dispose(),B=null),Qn.stop()},this.renderBufferDirect=function(A,X,ee,oe,ne,fe){X===null&&(X=z);let Ae=ne.isMesh&&ne.matrixWorld.determinant()<0,be=(function(vt,Xt,At,ze,He){Xt.isScene!==!0&&(Xt=z),W.resetTextureUnits();let _i=Xt.fog,qt=ze.isMeshStandardMaterial?Xt.environment:null,An=b===null?m.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:$i,Li=(ze.isMeshStandardMaterial?he:ae).get(ze.envMap||qt),ja=ze.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,Vr=!!At.attributes.tangent&&(!!ze.normalMap||ze.anisotropy>0),Xa=!!At.morphAttributes.position,qa=!!At.morphAttributes.normal,ni=!!At.morphAttributes.color,Wr=Ur;ze.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Wr=m.toneMapping));let sr=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,xh=sr!==void 0?sr.length:0,Xe=H.get(ze),wl=g.state.lights;if(S===!0&&(I===!0||vt!==L)){let gn=vt===L&&ze.id===C;Te.setState(ze,vt,gn)}let Yt=!1;ze.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==wl.state.version||Xe.outputColorSpace!==An||He.isBatchedMesh&&Xe.batching===!1?Yt=!0:He.isBatchedMesh||Xe.batching!==!0?He.isInstancedMesh&&Xe.instancing===!1?Yt=!0:He.isInstancedMesh||Xe.instancing!==!0?He.isSkinnedMesh&&Xe.skinning===!1?Yt=!0:He.isSkinnedMesh||Xe.skinning!==!0?He.isInstancedMesh&&Xe.instancingColor===!0&&He.instanceColor===null||He.isInstancedMesh&&Xe.instancingColor===!1&&He.instanceColor!==null||Xe.envMap!==Li||ze.fog===!0&&Xe.fog!==_i?Yt=!0:Xe.numClippingPlanes===void 0||Xe.numClippingPlanes===Te.numPlanes&&Xe.numIntersection===Te.numIntersection?(Xe.vertexAlphas!==ja||Xe.vertexTangents!==Vr||Xe.morphTargets!==Xa||Xe.morphNormals!==qa||Xe.morphColors!==ni||Xe.toneMapping!==Wr||J.isWebGL2===!0&&Xe.morphTargetsCount!==xh)&&(Yt=!0):Yt=!0:Yt=!0:Yt=!0:Yt=!0:(Yt=!0,Xe.__version=ze.version);let zn=Xe.currentProgram;Yt===!0&&(zn=Je(ze,Xt,He));let Ya=!1,jr=!1,Za=!1,Rt=zn.getUniforms(),Ni=Xe.uniforms;if(E.useProgram(zn.program)&&(Ya=!0,jr=!0,Za=!0),ze.id!==C&&(C=ze.id,jr=!0),Ya||L!==vt){Rt.setValue(Q,"projectionMatrix",vt.projectionMatrix),Rt.setValue(Q,"viewMatrix",vt.matrixWorldInverse);let gn=Rt.map.cameraPosition;gn!==void 0&&gn.setValue(Q,k.setFromMatrixPosition(vt.matrixWorld)),J.logarithmicDepthBuffer&&Rt.setValue(Q,"logDepthBufFC",2/(Math.log(vt.far+1)/Math.LN2)),(ze.isMeshPhongMaterial||ze.isMeshToonMaterial||ze.isMeshLambertMaterial||ze.isMeshBasicMaterial||ze.isMeshStandardMaterial||ze.isShaderMaterial)&&Rt.setValue(Q,"isOrthographic",vt.isOrthographicCamera===!0),L!==vt&&(L=vt,jr=!0,Za=!0)}if(He.isSkinnedMesh){Rt.setOptional(Q,He,"bindMatrix"),Rt.setOptional(Q,He,"bindMatrixInverse");let gn=He.skeleton;gn&&(J.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Rt.setValue(Q,"boneTexture",gn.boneTexture,W)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}He.isBatchedMesh&&(Rt.setOptional(Q,He,"batchingTexture"),Rt.setValue(Q,"batchingTexture",He._matricesTexture,W));let Cs=At.morphAttributes;(Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0&&J.isWebGL2===!0)&&Br.update(He,At,zn),(jr||Xe.receiveShadow!==He.receiveShadow)&&(Xe.receiveShadow=He.receiveShadow,Rt.setValue(Q,"receiveShadow",He.receiveShadow)),ze.isMeshGouraudMaterial&&ze.envMap!==null&&(Ni.envMap.value=Li,Ni.flipEnvMap.value=Li.isCubeTexture&&Li.isRenderTargetTexture===!1?-1:1),jr&&(Rt.setValue(Q,"toneMappingExposure",m.toneMappingExposure),Xe.needsLights&&(Zt=Za,(Fn=Ni).ambientLightColor.needsUpdate=Zt,Fn.lightProbe.needsUpdate=Zt,Fn.directionalLights.needsUpdate=Zt,Fn.directionalLightShadows.needsUpdate=Zt,Fn.pointLights.needsUpdate=Zt,Fn.pointLightShadows.needsUpdate=Zt,Fn.spotLights.needsUpdate=Zt,Fn.spotLightShadows.needsUpdate=Zt,Fn.rectAreaLights.needsUpdate=Zt,Fn.hemisphereLights.needsUpdate=Zt),_i&&ze.fog===!0&&Se.refreshFogUniforms(Ni,_i),Se.refreshMaterialUniforms(Ni,ze,ie,me,B),Ta.upload(Q,rr(Xe),Ni,W));var Fn,Zt;if(ze.isShaderMaterial&&ze.uniformsNeedUpdate===!0&&(Ta.upload(Q,rr(Xe),Ni,W),ze.uniformsNeedUpdate=!1),ze.isSpriteMaterial&&Rt.setValue(Q,"center",He.center),Rt.setValue(Q,"modelViewMatrix",He.modelViewMatrix),Rt.setValue(Q,"normalMatrix",He.normalMatrix),Rt.setValue(Q,"modelMatrix",He.matrixWorld),ze.isShaderMaterial||ze.isRawShaderMaterial){let gn=ze.uniformsGroups;for(let Ja=0,El=gn.length;Ja<El;Ja++)if(J.isWebGL2){let Xr=gn[Ja];Pi.update(Xr,zn),Pi.bind(Xr,zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zn})(A,X,ee,oe,ne);E.setMaterial(oe,Ae);let ke=ee.index,Ne=1;if(oe.wireframe===!0){if(ke=ye.getWireframeAttribute(ee),ke===void 0)return;Ne=2}let Ce=ee.drawRange,Ue=ee.attributes.position,Qe=Ce.start*Ne,tt=(Ce.start+Ce.count)*Ne;fe!==null&&(Qe=Math.max(Qe,fe.start*Ne),tt=Math.min(tt,(fe.start+fe.count)*Ne)),ke!==null?(Qe=Math.max(Qe,0),tt=Math.min(tt,ke.count)):Ue!=null&&(Qe=Math.max(Qe,0),tt=Math.min(tt,Ue.count));let Tn=tt-Qe;if(Tn<0||Tn===1/0)return;let ti;sn.setup(ne,oe,be,ee,ke);let nt=nr;if(ke!==null&&(ti=ge.get(ke),nt=Ts,nt.setIndex(ti)),ne.isMesh)oe.wireframe===!0?(E.setLineWidth(oe.wireframeLinewidth*O()),nt.setMode(Q.LINES)):nt.setMode(Q.TRIANGLES);else if(ne.isLine){let vt=oe.linewidth;vt===void 0&&(vt=1),E.setLineWidth(vt*O()),ne.isLineSegments?nt.setMode(Q.LINES):ne.isLineLoop?nt.setMode(Q.LINE_LOOP):nt.setMode(Q.LINE_STRIP)}else ne.isPoints?nt.setMode(Q.POINTS):ne.isSprite&&nt.setMode(Q.TRIANGLES);if(ne.isBatchedMesh)nt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)nt.renderInstances(Qe,Tn,ne.count);else if(ee.isInstancedBufferGeometry){let vt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Xt=Math.min(ee.instanceCount,vt);nt.renderInstances(Qe,Tn,Xt)}else nt.render(Qe,Tn)},this.compile=function(A,X,ee=null){ee===null&&(ee=A),g=dt.get(ee),g.init(),p.push(g),ee.traverseVisible((function(ne){ne.isLight&&ne.layers.test(X.layers)&&(g.pushLight(ne),ne.castShadow&&g.pushShadow(ne))})),A!==ee&&A.traverseVisible((function(ne){ne.isLight&&ne.layers.test(X.layers)&&(g.pushLight(ne),ne.castShadow&&g.pushShadow(ne))})),g.setupLights(m._useLegacyLights);let oe=new Set;return A.traverse((function(ne){let fe=ne.material;if(fe)if(Array.isArray(fe))for(let Ae=0;Ae<fe.length;Ae++){let be=fe[Ae];Ga(be,ee,ne),oe.add(be)}else Ga(fe,ee,ne),oe.add(fe)})),p.pop(),g=null,oe},this.compileAsync=function(A,X,ee=null){let oe=this.compile(A,X,ee);return new Promise((ne=>{function fe(){oe.forEach((function(Ae){H.get(Ae).currentProgram.isReady()&&oe.delete(Ae)})),oe.size!==0?setTimeout(fe,10):ne(A)}G.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let Rs=null;function Va(){Qn.stop()}function Wa(){Qn.start()}let Qn=new u_;function bl(A,X,ee,oe){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||M.intersectsSprite(A)){oe&&k.setFromMatrixPosition(A.matrixWorld).applyMatrix4(N);let fe=Re.update(A),Ae=A.material;Ae.visible&&x.push(A,fe,Ae,ee,k.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||M.intersectsObject(A))){let fe=Re.update(A),Ae=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),k.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),k.copy(fe.boundingSphere.center)),k.applyMatrix4(A.matrixWorld).applyMatrix4(N)),Array.isArray(Ae)){let be=fe.groups;for(let ke=0,Ne=be.length;ke<Ne;ke++){let Ce=be[ke],Ue=Ae[Ce.materialIndex];Ue&&Ue.visible&&x.push(A,fe,Ue,ee,k.z,Ce)}}else Ae.visible&&x.push(A,fe,Ae,ee,k.z,null)}}let ne=A.children;for(let fe=0,Ae=ne.length;fe<Ae;fe++)bl(ne[fe],X,ee,oe)}function mn(A,X,ee,oe){let ne=A.opaque,fe=A.transmissive,Ae=A.transparent;g.setupLightsView(ee),S===!0&&Te.setGlobalState(m.clippingPlanes,ee),fe.length>0&&(function(be,ke,Ne,Ce){if((Ne.isScene===!0?Ne.overrideMaterial:null)!==null)return;let Qe=J.isWebGL2;B===null&&(B=new Qi(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")?al:ys,minFilter:Iu,samples:Qe?4:0})),m.getDrawingBufferSize(q),Qe?B.setSize(q.x,q.y):B.setSize(Nf(q.x),Nf(q.y));let tt=m.getRenderTarget();m.setRenderTarget(B),m.getClearColor(j),Y=m.getClearAlpha(),Y<1&&m.setClearColor(16777215,.5),m.clear();let Tn=m.toneMapping;m.toneMapping=Ur,ei(be,Ne,Ce),W.updateMultisampleRenderTarget(B),W.updateRenderTargetMipmap(B);let ti=!1;for(let nt=0,vt=ke.length;nt<vt;nt++){let Xt=ke[nt],At=Xt.object,ze=Xt.geometry,He=Xt.material,_i=Xt.group;if(He.side===2&&At.layers.test(Ce.layers)){let qt=He.side;He.side=bn,He.needsUpdate=!0,an(At,Ne,Ce,ze,He,_i),He.side=qt,He.needsUpdate=!0,ti=!0}}ti===!0&&(W.updateMultisampleRenderTarget(B),W.updateRenderTargetMipmap(B)),m.setRenderTarget(tt),m.setClearColor(j,Y),m.toneMapping=Tn})(ne,fe,X,ee),oe&&E.viewport(D.copy(oe)),ne.length>0&&ei(ne,X,ee),fe.length>0&&ei(fe,X,ee),Ae.length>0&&ei(Ae,X,ee),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ei(A,X,ee){let oe=X.isScene===!0?X.overrideMaterial:null;for(let ne=0,fe=A.length;ne<fe;ne++){let Ae=A[ne],be=Ae.object,ke=Ae.geometry,Ne=oe===null?Ae.material:oe,Ce=Ae.group;be.layers.test(ee.layers)&&an(be,X,ee,ke,Ne,Ce)}}function an(A,X,ee,oe,ne,fe){A.onBeforeRender(m,X,ee,oe,ne,fe),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(m,X,ee,oe,A,fe),ne.transparent===!0&&ne.side===2&&ne.forceSinglePass===!1?(ne.side=bn,ne.needsUpdate=!0,m.renderBufferDirect(ee,X,oe,ne,A,fe),ne.side=kr,ne.needsUpdate=!0,m.renderBufferDirect(ee,X,oe,ne,A,fe),ne.side=2):m.renderBufferDirect(ee,X,oe,ne,A,fe),A.onAfterRender(m,X,ee,oe,ne,fe)}function Je(A,X,ee){X.isScene!==!0&&(X=z);let oe=H.get(A),ne=g.state.lights,fe=g.state.shadowsArray,Ae=ne.state.version,be=xe.getParameters(A,ne.state,fe,X,ee),ke=xe.getProgramCacheKey(be),Ne=oe.programs;oe.environment=A.isMeshStandardMaterial?X.environment:null,oe.fog=X.fog,oe.envMap=(A.isMeshStandardMaterial?he:ae).get(A.envMap||oe.environment),Ne===void 0&&(A.addEventListener("dispose",Sl),Ne=new Map,oe.programs=Ne);let Ce=Ne.get(ke);if(Ce!==void 0){if(oe.currentProgram===Ce&&oe.lightsStateVersion===Ae)return Gr(A,be),Ce}else be.uniforms=xe.getUniforms(A),A.onBuild(ee,be,m),A.onBeforeCompile(be,m),Ce=xe.acquireProgram(be,ke),Ne.set(ke,Ce),oe.uniforms=be.uniforms;let Ue=oe.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ue.clippingPlanes=Te.uniform),Gr(A,be),oe.needsLights=(function(Qe){return Qe.isMeshLambertMaterial||Qe.isMeshToonMaterial||Qe.isMeshPhongMaterial||Qe.isMeshStandardMaterial||Qe.isShadowMaterial||Qe.isShaderMaterial&&Qe.lights===!0})(A),oe.lightsStateVersion=Ae,oe.needsLights&&(Ue.ambientLightColor.value=ne.state.ambient,Ue.lightProbe.value=ne.state.probe,Ue.directionalLights.value=ne.state.directional,Ue.directionalLightShadows.value=ne.state.directionalShadow,Ue.spotLights.value=ne.state.spot,Ue.spotLightShadows.value=ne.state.spotShadow,Ue.rectAreaLights.value=ne.state.rectArea,Ue.ltc_1.value=ne.state.rectAreaLTC1,Ue.ltc_2.value=ne.state.rectAreaLTC2,Ue.pointLights.value=ne.state.point,Ue.pointLightShadows.value=ne.state.pointShadow,Ue.hemisphereLights.value=ne.state.hemi,Ue.directionalShadowMap.value=ne.state.directionalShadowMap,Ue.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ue.spotShadowMap.value=ne.state.spotShadowMap,Ue.spotLightMatrix.value=ne.state.spotLightMatrix,Ue.spotLightMap.value=ne.state.spotLightMap,Ue.pointShadowMap.value=ne.state.pointShadowMap,Ue.pointShadowMatrix.value=ne.state.pointShadowMatrix),oe.currentProgram=Ce,oe.uniformsList=null,Ce}function rr(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Ta.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Gr(A,X){let ee=H.get(A);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}Qn.setAnimationLoop((function(A){Rs&&Rs(A)})),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(A){Rs=A,_t.setAnimationLoop(A),A===null?Qn.stop():Qn.start()},_t.addEventListener("sessionstart",Va),_t.addEventListener("sessionend",Wa),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(_===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(X),X=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(m,A,X,b),g=dt.get(A,p.length),g.init(),p.push(g),N.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),M.setFromProjectionMatrix(N),I=this.localClippingEnabled,S=Te.init(this.clippingPlanes,I),x=Oe.get(A,y.length),x.init(),y.push(x),bl(A,X,0,m.sortObjects),x.finish(),m.sortObjects===!0&&x.sort($,re),this.info.render.frame++,S===!0&&Te.beginShadows();let ee=g.state.shadowsArray;if(je.render(ee,A,X),S===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),Be.render(x,A),g.setupLights(m._useLegacyLights),X.isArrayCamera){let oe=X.cameras;for(let ne=0,fe=oe.length;ne<fe;ne++){let Ae=oe[ne];mn(x,A,Ae,Ae.viewport)}}else mn(x,A,X);b!==null&&(W.updateMultisampleRenderTarget(b),W.updateRenderTargetMipmap(b)),A.isScene===!0&&A.onAfterRender(m,A,X),sn.resetDefaultState(),C=-1,L=null,p.pop(),g=p.length>0?p[p.length-1]:null,y.pop(),x=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(A,X,ee){H.get(A.texture).__webglTexture=X,H.get(A.depthTexture).__webglTexture=ee;let oe=H.get(A);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=ee===void 0,oe.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,X){let ee=H.get(A);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ee=0){b=A,T=X,w=ee;let oe=!0,ne=null,fe=!1,Ae=!1;if(A){let be=H.get(A);be.__useDefaultFramebuffer!==void 0?(E.bindFramebuffer(Q.FRAMEBUFFER,null),oe=!1):be.__webglFramebuffer===void 0?W.setupRenderTarget(A):be.__hasExternalTextures&&W.rebindTextures(A,H.get(A.texture).__webglTexture,H.get(A.depthTexture).__webglTexture);let ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ae=!0);let Ne=H.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ne=Array.isArray(Ne[X])?Ne[X][ee]:Ne[X],fe=!0):ne=J.isWebGL2&&A.samples>0&&W.useMultisampledRTT(A)===!1?H.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[ee]:Ne,D.copy(A.viewport),Z.copy(A.scissor),P=A.scissorTest}else D.copy(V).multiplyScalar(ie).floor(),Z.copy(K).multiplyScalar(ie).floor(),P=de;if(E.bindFramebuffer(Q.FRAMEBUFFER,ne)&&J.drawBuffers&&oe&&E.drawBuffers(A,ne),E.viewport(D),E.scissor(Z),E.setScissorTest(P),fe){let be=H.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+X,be.__webglTexture,ee)}else if(Ae){let be=H.get(A.texture),ke=X||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,be.__webglTexture,ee||0,ke)}C=-1},this.readRenderTargetPixels=function(A,X,ee,oe,ne,fe,Ae){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=H.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),be){E.bindFramebuffer(Q.FRAMEBUFFER,be);try{let ke=A.texture,Ne=ke.format,Ce=ke.type;if(Ne!==Zn&&fn.convert(Ne)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ue=Ce===al&&(G.has("EXT_color_buffer_half_float")||J.isWebGL2&&G.has("EXT_color_buffer_float"));if(!(Ce===ys||fn.convert(Ce)===Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)||Ce===Dr&&(J.isWebGL2||G.has("OES_texture_float")||G.has("WEBGL_color_buffer_float"))||Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=A.width-oe&&ee>=0&&ee<=A.height-ne&&Q.readPixels(X,ee,oe,ne,fn.convert(Ne),fn.convert(Ce),fe)}finally{let ke=b!==null?H.get(b).__webglFramebuffer:null;E.bindFramebuffer(Q.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(A,X,ee=0){let oe=Math.pow(2,-ee),ne=Math.floor(X.image.width*oe),fe=Math.floor(X.image.height*oe);W.setTexture2D(X,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ee,0,0,A.x,A.y,ne,fe),E.unbindTexture()},this.copyTextureToTexture=function(A,X,ee,oe=0){let ne=X.image.width,fe=X.image.height,Ae=fn.convert(ee.format),be=fn.convert(ee.type);W.setTexture2D(ee,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ee.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,ee.unpackAlignment),X.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,oe,A.x,A.y,ne,fe,Ae,be,X.image.data):X.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,oe,A.x,A.y,X.mipmaps[0].width,X.mipmaps[0].height,Ae,X.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,oe,A.x,A.y,Ae,be,X.image),oe===0&&ee.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),E.unbindTexture()},this.copyTextureToTexture3D=function(A,X,ee,oe,ne=0){if(m.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let fe=A.max.x-A.min.x+1,Ae=A.max.y-A.min.y+1,be=A.max.z-A.min.z+1,ke=fn.convert(oe.format),Ne=fn.convert(oe.type),Ce;if(oe.isData3DTexture)W.setTexture3D(oe,0),Ce=Q.TEXTURE_3D;else{if(!oe.isDataArrayTexture&&!oe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");W.setTexture2DArray(oe,0),Ce=Q.TEXTURE_2D_ARRAY}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,oe.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,oe.unpackAlignment);let Ue=Q.getParameter(Q.UNPACK_ROW_LENGTH),Qe=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),tt=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Tn=Q.getParameter(Q.UNPACK_SKIP_ROWS),ti=Q.getParameter(Q.UNPACK_SKIP_IMAGES),nt=ee.isCompressedTexture?ee.mipmaps[ne]:ee.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,nt.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,nt.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,A.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,A.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,A.min.z),ee.isDataTexture||ee.isData3DTexture?Q.texSubImage3D(Ce,ne,X.x,X.y,X.z,fe,Ae,be,ke,Ne,nt.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(Ce,ne,X.x,X.y,X.z,fe,Ae,be,ke,nt.data)):Q.texSubImage3D(Ce,ne,X.x,X.y,X.z,fe,Ae,be,ke,Ne,nt),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Ue),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Qe),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,tt),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Tn),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,ti),ne===0&&oe.generateMipmaps&&Q.generateMipmap(Ce),E.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?W.setTextureCube(A,0):A.isData3DTexture?W.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?W.setTexture2DArray(A,0):W.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){T=0,w=0,b=null,E.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return La}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===Pm?"display-p3":"srgb",n.unpackColorSpace=et.workingColorSpace===dh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Lt?Ms:a_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ms?Lt:$i}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},qf=class extends ll{};qf.prototype.isWebGL1Renderer=!0;var cl=class t{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=n,this.far=i}clone(){return new t(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ku=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}};var $w=new R;var Qw=new R,eE=new R,tE=new R,nE=new ue,iE=new ue,rE=new De,sE=new R,aE=new R,oE=new R,lE=new ue,cE=new ue,uE=new ue;var hE=new R,dE=new R;var pE=new R,fE=new Et,mE=new Et,gE=new R,vE=new De,yE=new R,xE=new vi,_E=new De,ME=new Na;var $u=class extends On{constructor(e=null,n=1,i=1,r,s,a,o,l,c=1003,u=1003,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},SE=new De,bE=new De;var Qu=class extends Ft{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new De,Hx=new De,wu=[],Gx=new gi,rw=new De,$o=new Me,Qo=new vi,eh=class extends Me{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Qu(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,rw)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ba),Gx.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(Gx)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ba),Qo.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(Qo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,16*e)}raycast(e,n){let i=this.matrixWorld,r=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),e.ray.intersectsSphere(Qo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ba),Hx.multiplyMatrices(i,ba),$o.matrixWorld=Hx,$o.raycast(e,wu);for(let a=0,o=wu.length;a<o;a++){let l=wu[a];l.instanceId=s,l.object=this,n.push(l)}wu.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Qu(new Float32Array(3*this.instanceMatrix.count),3)),n.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,n){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];r.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=n}reset(){this.list.length=0,this.index=0}};var wE=new De,EE=new De,TE=new De,AE=new De,RE=new Da,CE=new gi,PE=new vi,LE=new R,NE=new Yf,IE=new Me;var DE=new R,UE=new R,OE=new De,kE=new Na,zE=new vi;var FE=new R,BE=new R;var HE=new De,GE=new Na,VE=new vi,WE=new R;var Oa=class extends On{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),r=0,s=i.length,a;a=n||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let u=i[r];return(r+(a-u)/(i[r+1]-u))/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new ue:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new R,r=[],s=[],a=[],o=new R,l=new De;for(let f=0;f<=e;f++){let v=f/e;r[f]=this.getTangentAt(v,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(zt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(zt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],f*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ul=class extends $n{constructor(e=0,n=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n){let i=n||new ue,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zf=class extends ul{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nm(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,r(a,o,h,f)},calc:function(s){let a=s*s;return t+e*s+n*a+i*(a*s)}}}var Eu=new R,Mf=new Nm,Sf=new Nm,bf=new Nm,Jf=class extends $n{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new R){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),u=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1),this.closed||c>0?o=r[(c-1)%s]:(Eu.subVectors(r[0],r[1]).add(r[0]),o=Eu);let d=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Eu.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(l),f);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),Mf.initNonuniformCatmullRom(o.x,d.x,h.x,l.x,v,x,g),Sf.initNonuniformCatmullRom(o.y,d.y,h.y,l.y,v,x,g),bf.initNonuniformCatmullRom(o.z,d.z,h.z,l.z,v,x,g)}else this.curveType==="catmullrom"&&(Mf.initCatmullRom(o.x,d.x,h.x,l.x,this.tension),Sf.initCatmullRom(o.y,d.y,h.y,l.y,this.tension),bf.initCatmullRom(o.z,d.z,h.z,l.z,this.tension));return i.set(Mf.calc(u),Sf.calc(u),bf.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vx(t,e,n,i,r){let s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function nl(t,e,n,i){return(function(r,s){let a=1-r;return a*a*s})(t,e)+(function(r,s){return 2*(1-r)*r*s})(t,n)+(function(r,s){return r*r*s})(t,i)}function il(t,e,n,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(t,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(t,n)+(function(s,a){return 3*(1-s)*s*s*a})(t,i)+(function(s,a){return s*s*s*a})(t,r)}var th=class extends $n{constructor(e=new ue,n=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new ue){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(il(e,r.x,s.x,a.x,o.x),il(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kf=class extends $n{constructor(e=new R,n=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new R){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(il(e,r.x,s.x,a.x,o.x),il(e,r.y,s.y,a.y,o.y),il(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nh=class extends $n{constructor(e=new ue,n=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ue){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ue){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$f=class extends $n{constructor(e=new R,n=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new R){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new R){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ih=class extends $n{constructor(e=new ue,n=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ue){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(nl(e,r.x,s.x,a.x),nl(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rh=class extends $n{constructor(e=new R,n=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new R){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(nl(e,r.x,s.x,a.x),nl(e,r.y,s.y,a.y),nl(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ue){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Vx(o,l.x,c.x,u.x,d.x),Vx(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new ue().fromArray(r))}return this}},ah=Object.freeze({__proto__:null,ArcCurve:Zf,CatmullRomCurve3:Jf,CubicBezierCurve:th,CubicBezierCurve3:Kf,EllipseCurve:ul,LineCurve:nh,LineCurve3:$f,QuadraticBezierCurve:ih,QuadraticBezierCurve3:rh,SplineCurve:sh}),Qf=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new ah[r.type]().fromJSON(r))}return this}},hl=class extends Qf{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new nh(this.currentPoint.clone(),new ue(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new ih(this.currentPoint.clone(),new ue(e,n),new ue(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new th(this.currentPoint.clone(),new ue(e,n),new ue(i,r),new ue(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new sh(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new ul(e,n,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oh=class t extends xt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],n=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=zt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],u=1/n,d=new R,h=new ue,f=new R,v=new R,x=new R,g=0,y=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:g=e[p+1].x-e[p].x,y=e[p+1].y-e[p].y,f.x=1*y,f.y=-g,f.z=0*y,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[p+1].x-e[p].x,y=e[p+1].y-e[p].y,f.x=1*y,f.y=-g,f.z=0*y,v.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(v)}for(let p=0;p<=n;p++){let m=i+p*u*r,_=Math.sin(m),T=Math.cos(m);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*_,d.y=e[w].y,d.z=e[w].x*T,a.push(d.x,d.y,d.z),h.x=p/n,h.y=w/(e.length-1),o.push(h.x,h.y);let b=l[3*w+0]*_,C=l[3*w+1],L=l[3*w+0]*T;c.push(b,C,L)}}for(let p=0;p<n;p++)for(let m=0;m<e.length-1;m++){let _=m+p*e.length,T=_,w=_+e.length,b=_+e.length+1,C=_+1;s.push(T,w,C),s.push(b,C,w)}this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}},em=class t extends oh{constructor(e=1,n=1,i=4,r=8){let s=new hl;s.absarc(0,-n/2,e,1.5*Math.PI,0),s.absarc(0,n/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:n,capSegments:i,radialSegments:r}}static fromJSON(e){return new t(e.radius,e.length,e.capSegments,e.radialSegments)}},tm=class t extends xt{constructor(e=1,n=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],l=[],c=new R,u=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){let f=i+d/n*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bt=class t extends xt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],v=0,x=[],g=i/2,y=0;function p(m){let _=v,T=new ue,w=new R,b=0,C=m===!0?e:n,L=m===!0?1:-1;for(let Z=1;Z<=r;Z++)d.push(0,g*L,0),h.push(0,L,0),f.push(.5,.5),v++;let D=v;for(let Z=0;Z<=r;Z++){let P=Z/r*l+o,j=Math.cos(P),Y=Math.sin(P);w.x=C*Y,w.y=g*L,w.z=C*j,d.push(w.x,w.y,w.z),h.push(0,L,0),T.x=.5*j+.5,T.y=.5*Y*L+.5,f.push(T.x,T.y),v++}for(let Z=0;Z<r;Z++){let P=_+Z,j=D+Z;m===!0?u.push(j,j+1,P):u.push(j+1,j,P),b+=3}c.addGroup(y,b,m===!0?1:2),y+=b}(function(){let m=new R,_=new R,T=0,w=(n-e)/i;for(let b=0;b<=s;b++){let C=[],L=b/s,D=L*(n-e)+e;for(let Z=0;Z<=r;Z++){let P=Z/r,j=P*l+o,Y=Math.sin(j),le=Math.cos(j);_.x=D*Y,_.y=-L*i+g,_.z=D*le,d.push(_.x,_.y,_.z),m.set(Y,w,le).normalize(),h.push(m.x,m.y,m.z),f.push(P,1-L),C.push(v++)}x.push(C)}for(let b=0;b<r;b++)for(let C=0;C<s;C++){let L=x[C][b],D=x[C+1][b],Z=x[C+1][b+1],P=x[C][b+1];u.push(L,D,P),u.push(D,Z,P),T+=6}c.addGroup(y,T,0),y+=T})(),a===!1&&(e>0&&p(!0),n>0&&p(!1)),this.setIndex(u),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bs=class t extends Bt{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class t extends xt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];function o(h,f,v,x){let g=x+1,y=[];for(let p=0;p<=g;p++){y[p]=[];let m=h.clone().lerp(v,p/g),_=f.clone().lerp(v,p/g),T=g-p;for(let w=0;w<=T;w++)y[p][w]=w===0&&p===g?m:m.clone().lerp(_,w/T)}for(let p=0;p<g;p++)for(let m=0;m<2*(g-p)-1;m++){let _=Math.floor(m/2);m%2==0?(l(y[p][_+1]),l(y[p+1][_]),l(y[p][_])):(l(y[p][_+1]),l(y[p+1][_+1]),l(y[p+1][_]))}}function l(h){s.push(h.x,h.y,h.z)}function c(h,f){let v=3*h;f.x=e[v+0],f.y=e[v+1],f.z=e[v+2]}function u(h,f,v,x){x<0&&h.x===1&&(a[f]=h.x-1),v.x===0&&v.z===0&&(a[f]=x/2/Math.PI+.5)}function d(h){return Math.atan2(h.z,-h.x)}(function(h){let f=new R,v=new R,x=new R;for(let g=0;g<n.length;g+=3)c(n[g+0],f),c(n[g+1],v),c(n[g+2],x),o(f,v,x,h)})(r),(function(h){let f=new R;for(let v=0;v<s.length;v+=3)f.x=s[v+0],f.y=s[v+1],f.z=s[v+2],f.normalize().multiplyScalar(h),s[v+0]=f.x,s[v+1]=f.y,s[v+2]=f.z})(i),(function(){let h=new R;for(let v=0;v<s.length;v+=3){h.x=s[v+0],h.y=s[v+1],h.z=s[v+2];let x=d(h)/2/Math.PI+.5,g=(f=h,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(x,1-g)}var f;(function(){let v=new R,x=new R,g=new R,y=new R,p=new ue,m=new ue,_=new ue;for(let T=0,w=0;T<s.length;T+=9,w+=6){v.set(s[T+0],s[T+1],s[T+2]),x.set(s[T+3],s[T+4],s[T+5]),g.set(s[T+6],s[T+7],s[T+8]),p.set(a[w+0],a[w+1]),m.set(a[w+2],a[w+3]),_.set(a[w+4],a[w+5]),y.copy(v).add(x).add(g).divideScalar(3);let b=d(y);u(p,w+0,v,b),u(m,w+2,x,b),u(_,w+4,g,b)}})(),(function(){for(let v=0;v<a.length;v+=6){let x=a[v+0],g=a[v+2],y=a[v+4],p=Math.max(x,g,y),m=Math.min(x,g,y);p>.9&&m<.1&&(x<.2&&(a[v+0]+=1),g<.2&&(a[v+2]+=1),y<.2&&(a[v+4]+=1))}})()})(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},nm=class t extends ws{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Tu=new R,Au=new R,wf=new R,Ru=new vs,im=class extends xt{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),s=Math.cos(Nu*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let v=0;v<l;v+=3){a?(c[0]=a.getX(v),c[1]=a.getX(v+1),c[2]=a.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:x,b:g,c:y}=Ru;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),Ru.getNormal(wf),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let p=0;p<3;p++){let m=(p+1)%3,_=d[p],T=d[m],w=Ru[u[p]],b=Ru[u[m]],C=`${_}_${T}`,L=`${T}_${_}`;L in h&&h[L]?(wf.dot(h[L].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(b.x,b.y,b.z)),h[L]=null):C in h||(h[C]={index0:c[p],index1:c[m],normal:wf.clone()})}}for(let v in h)if(h[v]){let{index0:x,index1:g}=h[v];Tu.fromBufferAttribute(o,x),Au.fromBufferAttribute(o,g),f.push(Tu.x,Tu.y,Tu.z),f.push(Au.x,Au.y,Au.z)}this.setAttribute("position",new Ie(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ka=class extends hl{constructor(e){super(e),this.uuid=Ba(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new hl().fromJSON(r))}return this}},sw=function(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=Wx(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,d,h,f;if(i&&(s=(function(v,x,g,y){let p=[],m,_,T,w,b;for(m=0,_=x.length;m<_;m++)T=x[m]*y,w=m<_-1?x[m+1]*y:v.length,b=Wx(v,T,w,y,!1),b===b.next&&(b.steiner=!0),p.push(pw(b));for(p.sort(uw),m=0;m<p.length;m++)g=hw(p[m],g);return g})(t,e,s,n)),t.length>80*n){o=c=t[0],l=u=t[1];for(let v=n;v<r;v+=n)d=t[v],h=t[v+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return dl(s,a,n,o,l,f,0),a};function Wx(t,e,n,i,r){let s,a;if(r===(function(o,l,c,u){let d=0;for(let h=l,f=c-u;h<c;h+=u)d+=(o[f]-o[h])*(o[h+1]+o[f+1]),f=h;return d})(t,e,n,i)>0)for(s=e;s<n;s+=i)a=jx(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=jx(s,t[s],t[s+1],a);return a&&fh(a,a.next)&&(fl(a),a=a.next),a}function Es(t,e){if(!t)return t;e||(e=t);let n,i=t;do if(n=!1,i.steiner||!fh(i,i.next)&&gt(i.prev,i,i.next)!==0)i=i.next;else{if(fl(i),i=e=i.prev,i===i.next)break;n=!0}while(n||i!==e);return e}function dl(t,e,n,i,r,s,a){if(!t)return;!a&&s&&(function(u,d,h,f){let v=u;do v.z===0&&(v.z=rm(v.x,v.y,d,h,f)),v.prevZ=v.prev,v.nextZ=v.next,v=v.next;while(v!==u);v.prevZ.nextZ=null,v.prevZ=null,(function(x){let g,y,p,m,_,T,w,b,C=1;do{for(y=x,x=null,_=null,T=0;y;){for(T++,p=y,w=0,g=0;g<C&&(w++,p=p.nextZ,p);g++);for(b=C;w>0||b>0&&p;)w!==0&&(b===0||!p||y.z<=p.z)?(m=y,y=y.nextZ,w--):(m=p,p=p.nextZ,b--),_?_.nextZ=m:x=m,m.prevZ=_,_=m;y=p}_.nextZ=null,C*=2}while(T>1)})(v)})(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?ow(t,i,r,s):aw(t))e.push(o.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),fl(t),t=l.next,c=l.next;else if((t=l)===c){a?a===1?dl(t=lw(Es(t),e,n),e,n,i,r,s,2):a===2&&cw(t,e,n,i,r,s):dl(Es(t),e,n,i,r,s,1);break}}function aw(t){let e=t.prev,n=t,i=t.next;if(gt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,h=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=d&&v.y<=f&&wa(r,o,s,l,a,c,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ow(t,e,n,i){let r=t.prev,s=t,a=t.next;if(gt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,f=o<l?o<c?o:c:l<c?l:c,v=u<d?u<h?u:h:d<h?d:h,x=o>l?o>c?o:c:l>c?l:c,g=u>d?u>h?u:h:d>h?d:h,y=rm(f,v,e,n,i),p=rm(x,g,e,n,i),m=t.prevZ,_=t.nextZ;for(;m&&m.z>=y&&_&&_.z<=p;){if(m.x>=f&&m.x<=x&&m.y>=v&&m.y<=g&&m!==r&&m!==a&&wa(o,u,l,d,c,h,m.x,m.y)&&gt(m.prev,m,m.next)>=0||(m=m.prevZ,_.x>=f&&_.x<=x&&_.y>=v&&_.y<=g&&_!==r&&_!==a&&wa(o,u,l,d,c,h,_.x,_.y)&&gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;m&&m.z>=y;){if(m.x>=f&&m.x<=x&&m.y>=v&&m.y<=g&&m!==r&&m!==a&&wa(o,u,l,d,c,h,m.x,m.y)&&gt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;_&&_.z<=p;){if(_.x>=f&&_.x<=x&&_.y>=v&&_.y<=g&&_!==r&&_!==a&&wa(o,u,l,d,c,h,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function lw(t,e,n){let i=t;do{let r=i.prev,s=i.next.next;!fh(r,s)&&g_(r,i,i.next,s)&&pl(r,s)&&pl(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),fl(i),fl(i.next),i=t=s),i=i.next}while(i!==t);return Es(i)}function cw(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fw(a,o)){let l=v_(a,o);return a=Es(a,a.next),l=Es(l,l.next),dl(a,e,n,i,r,s,0),void dl(l,e,n,i,r,s,0)}o=o.next}a=a.next}while(a!==t)}function uw(t,e){return t.x-e.x}function hw(t,e){let n=(function(r,s){let a,o=s,l=-1/0,c=r.x,u=r.y;do{if(u<=o.y&&u>=o.next.y&&o.next.y!==o.y){let g=o.x+(u-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(g<=c&&g>l&&(l=g,a=o.x<o.next.x?o:o.next,g===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,h=a.x,f=a.y,v,x=1/0;o=a;do c>=o.x&&o.x>=h&&c!==o.x&&wa(u<f?c:l,u,h,f,u<f?l:c,u,o.x,o.y)&&(v=Math.abs(u-o.y)/(c-o.x),pl(o,r)&&(v<x||v===x&&(o.x>a.x||o.x===a.x&&dw(a,o)))&&(a=o,x=v)),o=o.next;while(o!==d);return a})(t,e);if(!n)return e;let i=v_(n,t);return Es(i,i.next),Es(n,n.next)}function dw(t,e){return gt(t.prev,t,e.prev)<0&&gt(e.next,t,t.next)<0}function rm(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function pw(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function wa(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function fw(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!(function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&g_(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1})(t,e)&&(pl(t,e)&&pl(e,t)&&(function(n,i){let r=n,s=!1,a=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==n);return s})(t,e)&&(gt(t.prev,t,e.prev)||gt(t,e.prev,e))||fh(t,e)&&gt(t.prev,t,t.next)>0&&gt(e.prev,e,e.next)>0)}function gt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function fh(t,e){return t.x===e.x&&t.y===e.y}function g_(t,e,n,i){let r=Pu(gt(t,e,n)),s=Pu(gt(t,e,i)),a=Pu(gt(n,i,t)),o=Pu(gt(n,i,e));return r!==s&&a!==o||!(r!==0||!Cu(t,n,e))||!(s!==0||!Cu(t,i,e))||!(a!==0||!Cu(n,t,i))||!(o!==0||!Cu(n,e,i))}function Cu(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Pu(t){return t>0?1:t<0?-1:0}function pl(t,e){return gt(t.prev,t,t.next)<0?gt(t,e,t.next)>=0&&gt(t,t.prev,e)>=0:gt(t,e,t.prev)<0||gt(t,t.next,e)<0}function v_(t,e){let n=new sm(t.i,t.x,t.y),i=new sm(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function jx(t,e,n,i){let r=new sm(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function fl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function sm(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Or=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];Xx(e),qx(i,e);let a=e.length;n.forEach(Xx);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,qx(i,n[l]);let o=sw(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Xx(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function qx(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var ml=class t extends xt{constructor(e=new ka([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,h=n.bevelEnabled===void 0||n.bevelEnabled,f=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:f-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,y=n.extrudePath,p=n.UVGenerator!==void 0?n.UVGenerator:mw,m,_,T,w,b,C=!1;y&&(m=y.getSpacedPoints(u),C=!0,h=!1,_=y.computeFrenetFrames(u,!1),T=new R,w=new R,b=new R),h||(g=0,f=0,v=0,x=0);let L=o.extractPoints(c),D=L.shape,Z=L.holes;if(!Or.isClockWise(D)){D=D.reverse();for(let k=0,z=Z.length;k<z;k++){let O=Z[k];Or.isClockWise(O)&&(Z[k]=O.reverse())}}let P=Or.triangulateShape(D,Z),j=D;for(let k=0,z=Z.length;k<z;k++){let O=Z[k];D=D.concat(O)}function Y(k,z,O){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(z,O)}let le=D.length,me=P.length;function ie(k,z,O){let G,J,E,te=k.x-z.x,H=k.y-z.y,W=O.x-k.x,ae=O.y-k.y,he=te*te+H*H,ge=te*ae-H*W;if(Math.abs(ge)>Number.EPSILON){let ye=Math.sqrt(he),Re=Math.sqrt(W*W+ae*ae),xe=z.x-H/ye,Se=z.y+te/ye,Oe=((O.x-ae/Re-xe)*ae-(O.y+W/Re-Se)*W)/(te*ae-H*W);G=xe+te*Oe-k.x,J=Se+H*Oe-k.y;let dt=G*G+J*J;if(dt<=2)return new ue(G,J);E=Math.sqrt(dt/2)}else{let ye=!1;te>Number.EPSILON?W>Number.EPSILON&&(ye=!0):te<-Number.EPSILON?W<-Number.EPSILON&&(ye=!0):Math.sign(H)===Math.sign(ae)&&(ye=!0),ye?(G=-H,J=te,E=Math.sqrt(he)):(G=te,J=H,E=Math.sqrt(he/2))}return new ue(G/E,J/E)}let $=[];for(let k=0,z=j.length,O=z-1,G=k+1;k<z;k++,O++,G++)O===z&&(O=0),G===z&&(G=0),$[k]=ie(j[k],j[O],j[G]);let re=[],V,K=$.concat();for(let k=0,z=Z.length;k<z;k++){let O=Z[k];V=[];for(let G=0,J=O.length,E=J-1,te=G+1;G<J;G++,E++,te++)E===J&&(E=0),te===J&&(te=0),V[G]=ie(O[G],O[E],O[te]);re.push(V),K=K.concat(V)}for(let k=0;k<g;k++){let z=k/g,O=f*Math.cos(z*Math.PI/2),G=v*Math.sin(z*Math.PI/2)+x;for(let J=0,E=j.length;J<E;J++){let te=Y(j[J],$[J],G);S(te.x,te.y,-O)}for(let J=0,E=Z.length;J<E;J++){let te=Z[J];V=re[J];for(let H=0,W=te.length;H<W;H++){let ae=Y(te[H],V[H],G);S(ae.x,ae.y,-O)}}}let de=v+x;for(let k=0;k<le;k++){let z=h?Y(D[k],K[k],de):D[k];C?(w.copy(_.normals[0]).multiplyScalar(z.x),T.copy(_.binormals[0]).multiplyScalar(z.y),b.copy(m[0]).add(w).add(T),S(b.x,b.y,b.z)):S(z.x,z.y,0)}for(let k=1;k<=u;k++)for(let z=0;z<le;z++){let O=h?Y(D[z],K[z],de):D[z];C?(w.copy(_.normals[k]).multiplyScalar(O.x),T.copy(_.binormals[k]).multiplyScalar(O.y),b.copy(m[k]).add(w).add(T),S(b.x,b.y,b.z)):S(O.x,O.y,d/u*k)}for(let k=g-1;k>=0;k--){let z=k/g,O=f*Math.cos(z*Math.PI/2),G=v*Math.sin(z*Math.PI/2)+x;for(let J=0,E=j.length;J<E;J++){let te=Y(j[J],$[J],G);S(te.x,te.y,d+O)}for(let J=0,E=Z.length;J<E;J++){let te=Z[J];V=re[J];for(let H=0,W=te.length;H<W;H++){let ae=Y(te[H],V[H],G);C?S(ae.x,ae.y+m[u-1].y,m[u-1].x+O):S(ae.x,ae.y,d+O)}}}function M(k,z){let O=k.length;for(;--O>=0;){let G=O,J=O-1;J<0&&(J=k.length-1);for(let E=0,te=u+2*g;E<te;E++){let H=le*E,W=le*(E+1);B(z+G+H,z+J+H,z+J+W,z+G+W)}}}function S(k,z,O){l.push(k),l.push(z),l.push(O)}function I(k,z,O){N(k),N(z),N(O);let G=r.length/3,J=p.generateTopUV(i,r,G-3,G-2,G-1);q(J[0]),q(J[1]),q(J[2])}function B(k,z,O,G){N(k),N(z),N(G),N(z),N(O),N(G);let J=r.length/3,E=p.generateSideWallUV(i,r,J-6,J-3,J-2,J-1);q(E[0]),q(E[1]),q(E[3]),q(E[1]),q(E[2]),q(E[3])}function N(k){r.push(l[3*k+0]),r.push(l[3*k+1]),r.push(l[3*k+2])}function q(k){s.push(k.x),s.push(k.y)}(function(){let k=r.length/3;if(h){let z=0,O=le*z;for(let G=0;G<me;G++){let J=P[G];I(J[2]+O,J[1]+O,J[0]+O)}z=u+2*g,O=le*z;for(let G=0;G<me;G++){let J=P[G];I(J[0]+O,J[1]+O,J[2]+O)}}else{for(let z=0;z<me;z++){let O=P[z];I(O[2],O[1],O[0])}for(let z=0;z<me;z++){let O=P[z];I(O[0]+le*u,O[1]+le*u,O[2]+le*u)}}i.addGroup(k,r.length/3-k,0)})(),(function(){let k=r.length/3,z=0;M(j,z),z+=j.length;for(let O=0,G=Z.length;O<G;O++){let J=Z[O];M(J,z),z+=J.length}i.addGroup(k,r.length/3-k,1)})()}this.setAttribute("position",new Ie(r,3)),this.setAttribute("uv",new Ie(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i,r){if(r.shapes=[],Array.isArray(n))for(let s=0,a=n.length;s<a;s++){let o=n[s];r.shapes.push(o.uuid)}else r.shapes.push(n.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ah[r.type]().fromJSON(r)),new t(i,e.options)}},mw={generateTopUV:function(t,e,n,i,r){let s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],u=e[3*r+1];return[new ue(s,a),new ue(o,l),new ue(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],u=e[3*i+1],d=e[3*i+2],h=e[3*r],f=e[3*r+1],v=e[3*r+2],x=e[3*s],g=e[3*s+1],y=e[3*s+2];return Math.abs(o-u)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-d),new ue(h,1-v),new ue(x,1-y)]:[new ue(o,1-l),new ue(u,1-d),new ue(f,1-v),new ue(g,1-y)]}},za=class t extends ws{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},am=class t extends ws{constructor(e=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},om=class t extends xt{constructor(e=.5,n=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],u=[],d=e,h=(n-e)/(r=Math.max(1,r)),f=new R,v=new ue;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let y=s+g/i*a;f.x=d*Math.cos(y),f.y=d*Math.sin(y),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/n+1)/2,v.y=(f.y/n+1)/2,u.push(v.x,v.y)}d+=h}for(let x=0;x<r;x++){let g=x*(i+1);for(let y=0;y<i;y++){let p=y+g,m=p,_=p+i+1,T=p+i+2,w=p+1;o.push(m,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lm=class t extends xt{constructor(e=new ka([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let d=r.length/3,h=u.extractPoints(n),f=h.shape,v=h.holes;Or.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,y=v.length;g<y;g++){let p=v[g];Or.isClockWise(p)===!0&&(v[g]=p.reverse())}let x=Or.triangulateShape(f,v);for(let g=0,y=v.length;g<y;g++){let p=v[g];f=f.concat(p)}for(let g=0,y=f.length;g<y;g++){let p=f[g];r.push(p.x,p.y,0),s.push(0,0,1),a.push(p.x,p.y)}for(let g=0,y=x.length;g<y;g++){let p=x[g],m=p[0]+d,_=p[1]+d,T=p[2]+d;i.push(m,_,T),l+=3}}this.setIndex(i),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(s,3)),this.setAttribute("uv",new Ie(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i){if(i.shapes=[],Array.isArray(n))for(let r=0,s=n.length;r<s;r++){let a=n[r];i.shapes.push(a.uuid)}else i.shapes.push(n.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,n){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=n[e.shapes[r]];i.push(a)}return new t(i,e.curveSegments)}},cm=class t extends xt{constructor(e=1,n=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new R,h=new R,f=[],v=[],x=[],g=[];for(let y=0;y<=i;y++){let p=[],m=y/i,_=0;y===0&&a===0?_=.5/n:y===i&&l===Math.PI&&(_=-.5/n);for(let T=0;T<=n;T++){let w=T/n;d.x=-e*Math.cos(r+w*s)*Math.sin(a+m*o),d.y=e*Math.cos(a+m*o),d.z=e*Math.sin(r+w*s)*Math.sin(a+m*o),v.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(w+_,1-m),p.push(c++)}u.push(p)}for(let y=0;y<i;y++)for(let p=0;p<n;p++){let m=u[y][p+1],_=u[y][p],T=u[y+1][p],w=u[y+1][p+1];(y!==0||a>0)&&f.push(m,_,w),(y!==i-1||l<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},um=class t extends ws{constructor(e=1,n=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},hm=class t extends xt{constructor(e=1,n=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new R,d=new R,h=new R;for(let f=0;f<=i;f++)for(let v=0;v<=r;v++){let x=v/r*s,g=f/i*Math.PI*2;d.x=(e+n*Math.cos(g))*Math.cos(x),d.y=(e+n*Math.cos(g))*Math.sin(x),d.z=n*Math.sin(g),o.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(v/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=r;v++){let x=(r+1)*f+v-1,g=(r+1)*(f-1)+v-1,y=(r+1)*(f-1)+v,p=(r+1)*f+v;a.push(x,g,p),a.push(g,y,p)}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},dm=class t extends xt{constructor(e=1,n=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=new R,h=new R,f=new R,v=new R,x=new R,g=new R,y=new R;for(let m=0;m<=i;++m){let _=m/i*s*Math.PI*2;p(_,s,a,e,f),p(_+.01,s,a,e,v),g.subVectors(v,f),y.addVectors(v,f),x.crossVectors(g,y),y.crossVectors(x,g),x.normalize(),y.normalize();for(let T=0;T<=r;++T){let w=T/r*Math.PI*2,b=-n*Math.cos(w),C=n*Math.sin(w);d.x=f.x+(b*y.x+C*x.x),d.y=f.y+(b*y.y+C*x.y),d.z=f.z+(b*y.z+C*x.z),l.push(d.x,d.y,d.z),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(m/i),u.push(T/r)}}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){let T=(r+1)*(m-1)+(_-1),w=(r+1)*m+(_-1),b=(r+1)*m+_,C=(r+1)*(m-1)+_;o.push(T,w,C),o.push(w,b,C)}function p(m,_,T,w,b){let C=Math.cos(m),L=Math.sin(m),D=T/_*m,Z=Math.cos(D);b.x=w*(2+Z)*.5*C,b.y=w*(2+Z)*L*.5,b.z=w*Math.sin(D)*.5}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},pm=class t extends xt{constructor(e=new rh(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new ue,u=new R,d=[],h=[],f=[],v=[];function x(g){u=e.getPointAt(g/n,u);let y=a.normals[g],p=a.binormals[g];for(let m=0;m<=r;m++){let _=m/r*Math.PI*2,T=Math.sin(_),w=-Math.cos(_);l.x=w*y.x+T*p.x,l.y=w*y.y+T*p.y,l.z=w*y.z+T*p.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<n;g++)x(g);x(s===!1?n:0),(function(){for(let g=0;g<=n;g++)for(let y=0;y<=r;y++)c.x=g/n,c.y=y/r,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=n;g++)for(let y=1;y<=r;y++){let p=(r+1)*(g-1)+(y-1),m=(r+1)*g+(y-1),_=(r+1)*g+y,T=(r+1)*(g-1)+y;v.push(p,m,T),v.push(m,_,T)}})()})(),this.setIndex(v),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new ah[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},fm=class extends xt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let n=[],i=new Set,r=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start;for(let f=h,v=h+d.count;f<v;f+=3)for(let x=0;x<3;x++){let g=o.getX(f+x),y=o.getX(f+(x+1)%3);r.fromBufferAttribute(a,g),s.fromBufferAttribute(a,y),Yx(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,d),Yx(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ie(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Yx(t,e,n){let i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}var jE=Object.freeze({__proto__:null,BoxGeometry:$e,CapsuleGeometry:em,CircleGeometry:tm,ConeGeometry:bs,CylinderGeometry:Bt,DodecahedronGeometry:nm,EdgesGeometry:im,ExtrudeGeometry:ml,IcosahedronGeometry:za,LatheGeometry:oh,OctahedronGeometry:am,PlaneGeometry:Kn,PolyhedronGeometry:ws,RingGeometry:om,ShapeGeometry:lm,SphereGeometry:cm,TetrahedronGeometry:um,TorusGeometry:hm,TorusKnotGeometry:dm,TubeGeometry:pm,WireframeGeometry:fm});var jt=class extends Fr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lh=class extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Dt=class extends Fr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Lu(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function gw(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Fa=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(e>=s)break e;{let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mm=class extends Fa{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$y,endingEnd:$y}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qy:s=e,o=2*n-i;break;case ex:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qy:a=e,l=2*i-n;break;case ex:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=.5*(i-n),u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,v=(i-n)/(r-n),x=v*v,g=x*v,y=-h*g+2*h*x-h*v,p=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*v+1,m=(-1-f)*g+(1.5+f)*x+.5*v,_=f*g-f*x;for(let T=0;T!==o;++T)s[T]=y*a[u+T]+p*a[c+T]+m*a[l+T]+_*a[d+T];return s}},gm=class extends Fa{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(r-n),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},vm=class extends Fa{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lu(n,this.TimeBufferType),this.values=Lu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Lu(e.times,Array),values:Lu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Du:n=this.InterpolantFactoryMethodDiscrete;break;case Uu:n=this.InterpolantFactoryMethodLinear;break;case Jp:n=this.InterpolantFactoryMethodSmooth}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Du;case this.InterpolantFactoryMethodLinear:return Uu;case this.InterpolantFactoryMethodSmooth:return Jp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&gw(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jp,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,h=u+i;for(let f=0;f!==i;++f){let v=n[u+f];if(v!==n[d+f]||v!==n[h+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let h=0;h!==i;++h)n[d+h]=n[u+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=new this.constructor(this.name,e,n);return i.createInterpolant=this.createInterpolant,i}};mi.prototype.TimeBufferType=Float32Array,mi.prototype.ValueBufferType=Float32Array,mi.prototype.DefaultInterpolation=Uu;var ms=class extends mi{};ms.prototype.ValueTypeName="bool",ms.prototype.ValueBufferType=Array,ms.prototype.DefaultInterpolation=Du,ms.prototype.InterpolantFactoryMethodLinear=void 0,ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ym=class extends mi{};ym.prototype.ValueTypeName="color";var xm=class extends mi{};xm.prototype.ValueTypeName="number";var _m=class extends Fa{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let u=c+o;c!==u;c+=4)kn.slerpFlat(s,0,a,c-o,a,c,l);return s}},rl=class extends mi{InterpolantFactoryMethodLinear(e){return new _m(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion",rl.prototype.DefaultInterpolation=Uu,rl.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends mi{};gs.prototype.ValueTypeName="string",gs.prototype.ValueBufferType=Array,gs.prototype.DefaultInterpolation=Du,gs.prototype.InterpolantFactoryMethodLinear=void 0,gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mm=class extends mi{};Mm.prototype.ValueTypeName="vector";var Sm=class{constructor(e,n,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(u){l++,a===!1&&r.onStart!==void 0&&r.onStart(u,o,l),a=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return s?s(u):u},this.setURLModifier=function(u){return s=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],v=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return v}return null}}},vw=new Sm,bm=class{constructor(e){this.manager=e!==void 0?e:vw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise((function(r,s){i.load(e,r,n,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bm.DEFAULT_MATERIAL_NAME="__DEFAULT";var gl=class extends Tt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},ch=class extends gl{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Ef=new De,Zx=new R,Jx=new R,uh=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;Zx.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zx),Jx.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Jx),n.updateMatrixWorld(),Ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wm=class extends uh{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let n=this.camera,i=2*Bu*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||n.far;i===n.fov&&r===n.aspect&&s===n.far||(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vl=class extends gl{constructor(e,n,i=0,r=Math.PI/3,s=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new wm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},XE=new De,qE=new R,YE=new R;var Em=class extends uh{constructor(){super(new Zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yl=class extends gl{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Em}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ZE=new De,JE=new De,KE=new De;var $E=new R,QE=new kn,eT=new R,tT=new R;var nT=new R,iT=new kn,rT=new R,sT=new R;var Im="\\[\\]\\.:\\/",yw=new RegExp("["+Im+"]","g"),Tf="[^"+Im+"]",xw="[^"+Im.replace("\\.","")+"]",_w=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Tf)+/(WCOD+)?/.source.replace("WCOD",xw)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tf)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tf)+"$"),Mw=["material","materials","bones","map"],ut=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yw,"")}static parseTrackName(e){let n=_w.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Mw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=class{constructor(t,e,n){let i=n||ut.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aT=new Float32Array(1);var oT=new ue;var lT=new R,cT=new R;var uT=new R;var hT=new R,dT=new De,pT=new De;var fT=new R,mT=new Pe,gT=new Pe;var vT=new R,yT=new R,xT=new R;var _T=new R,MT=new ol;var ST=new gi;var bT=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var mh=12,Ci=mh/2,xi=420,xl=-360,Dm=1.05,yi=(t,e,n)=>Math.min(n,Math.max(e,t)),ht=(t,e)=>t+Math.random()*(e-t);function bw(){let t=document.createElement("canvas");t.width=256,t.height=512;let e=t.getContext("2d");if(e){e.fillStyle="#403c3a",e.fillRect(0,0,256,512);for(let i=0;i<2600;i+=1){let r=Math.random()*256,s=Math.random()*512,a=Math.random();e.fillStyle=a>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.12)",e.fillRect(r,s,1+Math.random()*2,1+Math.random()*2)}e.fillStyle="rgba(244,239,236,0.85)",e.fillRect(6,0,4,512),e.fillRect(246,0,4,512),e.fillStyle="rgba(240,195,74,0.8)",e.fillRect(122,0,5,512),e.fillStyle="rgba(244,239,236,0.8)",e.fillRect(72,40,4,150),e.fillRect(178,40,4,150),e.fillRect(72,296,4,150),e.fillRect(178,296,4,150)}let n=new Oa(t);return n.wrapS=Ca,n.wrapT=Ca,n.repeat.set(1,xi/12),n.anisotropy=1,n}function ww(){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");if(e){let n=e.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new Oa(t)}function Ew(t){let e=document.createElement("canvas");e.width=256,e.height=128;let n=e.getContext("2d");return n&&(n.fillStyle="#1f6f4a",n.fillRect(0,0,256,128),n.strokeStyle="rgba(255,255,255,0.9)",n.lineWidth=6,n.strokeRect(8,8,240,112),n.fillStyle="#f4efec",n.font="bold 44px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,128,66)),new Oa(e)}function Tw(t,e,n){let i=new ka,r=-t/2,s=-e/2,a=Math.min(n,t/2,e/2);return i.moveTo(r+a,s),i.lineTo(r+t-a,s),i.quadraticCurveTo(r+t,s,r+t,s+a),i.lineTo(r+t,s+e-a),i.quadraticCurveTo(r+t,s+e,r+t-a,s+e),i.lineTo(r+a,s+e),i.quadraticCurveTo(r,s+e,r,s+e-a),i.lineTo(r,s+a),i.quadraticCurveTo(r,s,r+a,s),i}function tr(t,e,n,i=.1){let r=new ml(Tw(t,e,i),{depth:n,bevelEnabled:!0,bevelThickness:.055,bevelSize:.055,bevelSegments:3,curveSegments:6,steps:1});return r.translate(0,0,-n/2),r.rotateY(Math.PI/2),r.computeVertexNormals(),r}function Aw(){let n=new Uint8Array(1152);for(let r=0;r<12;r+=1){let s=r/11,a,o,l;if(s<.52){let c=s/.52;a=.34+.46*c,o=.52+.38*c,l=.82+.16*c}else{let c=(s-.52)/.48;a=.62-.34*c,o=.56-.32*c,l=.46-.28*c}for(let c=0;c<24;c+=1){let u=(r*24+c)*4;n[u]=Math.round(a*255),n[u+1]=Math.round(o*255),n[u+2]=Math.round(l*255),n[u+3]=255}}let i=new $u(n,24,12,Zn);return i.mapping=sl,i.needsUpdate=!0,i}function y_(t,e){let n=new ll({canvas:t,antialias:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),n.toneMapping=Rm,n.toneMappingExposure=1.04,"outputColorSpace"in n&&(n.outputColorSpace=Lt);let i=new Ku,r=new Ua(n),s=Aw(),a=r.fromEquirectangular(s).texture;s.dispose(),r.dispose(),i.environment=a;let o=new rn(64,1,.2,420),l={left:!1,right:!1,gas:!1,brake:!1,nitro:!1,steer:0},c={maxSpeed:430,accel:165,steer:300,brake:540,nitroCap:60,color:"#73a89a",wheel:"#e8e2da",spoiler:0,sound:!0,camera:"behind",bestDistance:0},u=new ch(12572392,7037266,1.8);i.add(u);let d=new yl(16773848,2.9);d.position.set(-30,40,-20),i.add(d);let h=new yl(16767400,.75);h.position.set(20,18,30),i.add(h);let f=new Tt;f.position.set(0,0,-26),i.add(f);let v=new vl(16774096,0,60,.62,.6,1.2);v.position.set(-.7,.75,.1),v.target=f;let x=new vl(16774096,0,60,.62,.6,1.2);x.position.set(.7,.75,.1),x.target=f,i.add(v,x,f);let g=bw(),y=new Dt({map:g}),p=new Me(new Kn(mh,xi),y);p.rotation.x=-Math.PI/2,p.position.set(0,0,-xi/2+24),i.add(p);let m=new Dt({color:10127986}),_=new Me(new Kn(400,xi),m);_.rotation.x=-Math.PI/2,_.position.set(0,-.08,-xi/2+24),i.add(_);let T=new Dt({color:14999250}),w=new Dt({color:12597547});for(let F of[-1,1]){let se=new Me(new $e(.6,.26,xi),T);se.position.set(F*(Ci+.3),.13,-xi/2+24),i.add(se);for(let Ze=0;Ze<40;Ze+=1){let Ge=new Me(new $e(.62,.27,2.4),w);Ge.position.set(F*(Ci+.3),.135,-Ze*10+20),i.add(Ge)}let we=new Dt({color:12830665}),Ee=new Me(new $e(.2,.5,xi),we);Ee.position.set(F*(Ci+1.5),1.05,-xi/2+24),i.add(Ee);let qe=new Dt({color:9277586}),it=new Me(new $e(.3,1.05,xi),qe);it.position.set(F*(Ci+1.5),.52,-xi/2+24),i.add(it)}let b=new Wt,C=new Wt;b.add(C);let L=new lh({color:c.color,metalness:.5,roughness:.3,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.45}),D=new jt({color:1319211,metalness:.25,roughness:.06,envMapIntensity:1.9,transparent:!0,opacity:.72}),Z=new jt({color:1316890,metalness:.2,roughness:.75}),P=new jt({color:1382426,metalness:.05,roughness:.92}),j=new jt({color:13620182,metalness:.95,roughness:.22,envMapIntensity:1.6}),Y=new jt({color:10133668,metalness:.85,roughness:.35}),le=new Me(tr(3.9,.34,1.62,.16),L);le.position.y=.78,C.add(le);let me=new Me(tr(3.6,.32,1.54,.14),L);me.position.y=.5,C.add(me);let ie=new Me(tr(.3,.2,1.6,.08),Z);ie.position.set(0,.55,1.92),C.add(ie);let $=new Me(tr(1.15,.16,1.46,.12),L);$.position.set(0,1.02,-1.2),C.add($);let re=new Me(tr(.85,.15,1.46,.12),L);re.position.set(0,1.02,1.42),C.add(re);let V=new Bt(.9,1.12,.38,4,1),K=new Me(V,D);K.rotation.y=Math.PI/4,K.scale.set(.82,1,1.34),K.position.set(0,1.14,-.05),C.add(K);let de=new Bt(.86,.9,.07,4,1),M=new Me(de,L);M.rotation.y=Math.PI/4,M.scale.set(.84,1,1.36),M.position.set(0,1.36,-.05),C.add(M);let S=new Me(new $e(1.26,.38,.07),D);S.position.set(0,1.08,.72),S.rotation.x=-.28,C.add(S);let I=new jt({color:16774872,emissive:16773316,emissiveIntensity:2.2,metalness:.1,roughness:.3}),B=new jt({color:9050642,emissive:16722450,emissiveIntensity:.9,metalness:.2,roughness:.4}),N=[];for(let F of[-.62,.62]){let se=new Me(tr(.4,.17,.12,.06),I);se.position.set(F,.74,-1.96),C.add(se),N.push(se);let we=new Me(tr(.4,.15,.1,.05),B);we.position.set(F,.78,1.96),C.add(we),N.push(we);let Ee=new Me(tr(.16,.1,.26,.04),Z);Ee.position.set(F*1.28,1,-.72),C.add(Ee)}let q=[],k=new Bt(.34,.34,.24,14),z=new Bt(.17,.17,.26,8);for(let[F,se]of[[-.84,-1.28],[.84,-1.28],[-.84,1.32],[.84,1.32]]){let we=new Wt;we.position.set(F,.36,se);let Ee=new Me(k,P);Ee.rotation.z=Math.PI/2;let qe=new Me(z,j);qe.rotation.z=Math.PI/2,Ee.add(qe);let it=new Me(new Bt(.07,.07,.28,6),Y);it.rotation.z=Math.PI/2,Ee.add(it),we.add(Ee),b.add(we),q.push({steer:we,spin:Ee})}let O=null,G=ww(),J=new Me(new Kn(2.6,5),new Jn({map:G,color:0,transparent:!0,opacity:.42,depthWrite:!1}));J.rotation.x=-Math.PI/2,J.position.y=.02,b.add(J);let E=new jt({color:666426,emissive:8377599,emissiveIntensity:3.2,roughness:.4,metalness:0,transparent:!0,opacity:.9,blending:Tm,depthWrite:!1}),te=new Me(new bs(.26,1.4,8),E);te.rotation.x=-Math.PI/2,te.position.set(0,.55,2.4),te.visible=!1,b.add(te);let H=new Me(new $e(2.2,.5,.9),Z);H.position.set(0,.95,-.75),H.visible=!1,b.add(H),b.position.set(0,0,0),i.add(b);let W=[],ae=new Wt;i.add(ae);let he=[],ge=new Wt;i.add(ge);let ye=[],Re=new Wt;i.add(Re);let xe=[],Se=new Wt;i.add(Se);let Oe=new Jn({map:G,color:14341840,transparent:!0,opacity:0,depthWrite:!1});for(let F=0;F<14;F+=1){let se=new Me(new Kn(1,1),Oe.clone());se.visible=!1,Se.add(se),xe.push(se)}let dt=[],Te=new Wt;i.add(Te);let je=new Jn({color:1709849,transparent:!0,opacity:.5,depthWrite:!1});for(let F=0;F<26;F+=1){let se=new Me(new Kn(.26,1.1),je);se.rotation.x=-Math.PI/2,se.visible=!1,Te.add(se),dt.push(se)}let Be=[];for(let F=0;F<8;F+=1){let se=new Me(new Kn(.05,5),new Jn({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));se.position.set(ht(-7,7),ht(.4,3.2),ht(-40,-6)),i.add(se),Be.push(se)}let Br=[];for(let F=0;F<2;F+=1){let se=new Me(tr(3.9,.34,1.62,.16),new Jn({color:11066623,transparent:!0,opacity:0,depthWrite:!1,blending:Tm}));se.visible=!1,i.add(se),Br.push({mesh:se,k:F+1})}let nr=new Bt(.55,.55,.12,12),Ts=new jt({color:15778634,metalness:.9,roughness:.24,emissive:7032071,emissiveIntensity:.7}),fn=new $e(.7,1.1,.7),sn=new jt({color:7579802,metalness:.3,roughness:.35,emissive:3129256,emissiveIntensity:.9}),Pi=[15544638,5078696,14254884,5788244,9413531,15262426],Q=F=>{let se=new Wt,we=Pi[Math.floor(Math.random()*Pi.length)],Ee=new jt({color:we,metalness:.45,roughness:.42,envMapIntensity:1.1}),qe=new jt({color:1055266,metalness:.3,roughness:.08,envMapIntensity:1.6});if(F==="truck"){let Ze=new Me(new $e(2.3,2.4,5.2),Ee);Ze.position.y=1.5,se.add(Ze);let Ge=new Me(new $e(2.2,1.5,1.8),qe);Ge.position.set(0,1.1,3.1),se.add(Ge)}else if(F==="bus"){let Ze=new Me(new $e(2.4,2.6,9),Ee);Ze.position.y=1.6,se.add(Ze);let Ge=new Me(new $e(2.42,.7,8.2),qe);Ge.position.y=2.1,se.add(Ge)}else{let Ze=new Me(new $e(1.85,.6,4),Ee);Ze.position.y=.62,se.add(Ze);let Ge=new Me(new $e(1.6,.55,1.9),qe);Ge.position.set(0,1.02,-.1),se.add(Ge)}let it=new Me(new $e(F==="car"?1.4:1.9,.16,.1),new jt({color:5901576,emissive:16722450,emissiveIntensity:1.5,roughness:.5}));return it.position.set(0,F==="car"?.7:.9,F==="bus"?4.55:F==="truck"?2.65:2.02),se.add(it),se},wn=(F,se,we)=>{let Ee=F.clone();Ee.applyMatrix4(se);let qe=Ee.index?Ee.toNonIndexed():Ee,it=qe.attributes.position.count,Ze=new Float32Array(it*3),Ge=new Pe(we);for(let on=0;on<it;on+=1)Ze[on*3]=Ge.r,Ze[on*3+1]=Ge.g,Ze[on*3+2]=Ge.b;return qe.setAttribute("color",new Ft(Ze,3)),qe},En=(F,se,we,Ee=0,qe=0)=>new De().compose(new R(F,se,we),new kn().setFromEuler(new Ss(0,qe,Ee)),new R(1,1,1)),_t=F=>{let se=0;F.forEach(Ge=>{se+=Ge.attributes.position.count});let we=new Float32Array(se*3),Ee=new Float32Array(se*3),qe=new Float32Array(se*3),it=0;F.forEach(Ge=>{we.set(Ge.attributes.position.array,it*3);let on=Ge.attributes.normal;on&&Ee.set(on.array,it*3),qe.set(Ge.attributes.color.array,it*3),it+=Ge.attributes.position.count});let Ze=new xt;return Ze.setAttribute("position",new Ft(we,3)),Ze.setAttribute("normal",new Ft(Ee,3)),Ze.setAttribute("color",new Ft(qe,3)),Ze.computeBoundingSphere(),Ze},As=44,ir={},Hr={},Sl=new Dt({vertexColors:!0}),Ga=[wn(new Bt(.13,.2,4.4,5),En(0,2.2,0),7034687)];for(let F=0;F<5;F+=1){let se=F/5*Math.PI*2;Ga.push(wn(new bs(.3,1.8,4),new De().compose(new R(Math.cos(se)*.5,4.4,Math.sin(se)*.5),new kn().setFromEuler(new Ss(0,se,1.1)),new R(1,1,1)),4156218))}let Rs={lamp:_t([wn(new Bt(.12,.14,7,6),En(0,3.5,0),10133668),wn(new $e(1.8,.14,.14),En(-.9,6.9,0),10133668),wn(new $e(.6,.16,.3),En(-1.7,6.8,0),16771504)]),tree:_t([wn(new Bt(.16,.22,2.2,5),En(0,1.1,0),5916210),wn(new za(1.35,0),En(0,2.9,0),4156218)]),palm:_t(Ga),building:_t([wn(new $e(1,1,1),En(0,.5,0),9077624)])},Va=new De().makeScale(0,0,0);Object.keys(Rs).forEach(F=>{let se=new eh(Rs[F],Sl,As);se.frustumCulled=!1;for(let we=0;we<As;we+=1)se.setMatrixAt(we,Va);se.instanceMatrix.needsUpdate=!0,ge.add(se),ir[F]=se,Hr[F]=[];for(let we=As-1;we>=0;we-=1)Hr[F].push(we)});let Wa=()=>{he.forEach(F=>{if(F.extra===void 0)return;let se=ir[F.kind];se&&(F.obj.position.z=F.z,F.obj.updateMatrix(),se.setMatrixAt(F.extra,F.obj.matrix),se.instanceMatrix.needsUpdate=!0)})},Qn=F=>{if(F.extra!==void 0&&ir[F.kind]){let se=ir[F.kind];se.setMatrixAt(F.extra,Va),se.instanceMatrix.needsUpdate=!0,Hr[F.kind].push(F.extra)}else ge.remove(F.obj)},bl=F=>{let se=new Wt;if(F==="lamp"){let we=new Me(new Bt(.12,.14,7,6),new Dt({color:10133668}));we.position.y=3.5,se.add(we);let Ee=new Me(new $e(1.8,.14,.14),new Dt({color:10133668}));Ee.position.set(-.9,6.9,0),se.add(Ee);let qe=new Me(new $e(.6,.16,.3),new Jn({color:16771504}));qe.position.set(-1.7,6.8,0),se.add(qe)}else if(F==="tree"){let we=new Me(new Bt(.16,.22,2.2,5),new Dt({color:5916210}));we.position.y=1.1,se.add(we);let Ee=new Me(new za(1.35,0),new Dt({color:4156218}));Ee.position.y=2.9,se.add(Ee)}else if(F==="palm"){let we=new Me(new Bt(.13,.2,4.4,5),new Dt({color:7034687}));we.position.y=2.2,se.add(we);for(let Ee=0;Ee<5;Ee+=1){let qe=new Me(new bs(.3,1.8,4),new Dt({color:4156218}));qe.position.y=4.4,qe.rotation.z=1.1,qe.rotation.y=Ee/5*Math.PI*2,qe.position.x=Math.cos(Ee/5*Math.PI*2)*.5,qe.position.z=Math.sin(Ee/5*Math.PI*2)*.5,se.add(qe)}}else if(F==="sign"){let we=new Me(new Bt(.09,.09,3,5),new Dt({color:9277586}));we.position.y=1.5,se.add(we);let Ee=new Me(new Kn(2.6,1.3),new Jn({map:Ew("\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629"),transparent:!0}));Ee.position.set(0,3.4,0),Ee.rotation.y=Math.PI,se.add(Ee)}else{let we=ht(8,26),Ee=new Me(new $e(ht(6,12),we,ht(6,12)),new Dt({color:9077624}));Ee.position.y=we/2,se.add(Ee)}return se},mn="countdown",ei=2.2,an=0,Je=12,rr=0,Gr=0,A=0,X=0,ee=0,oe=0,ne=1,fe=0,Ae=0,be=0,ke=0,Ne=0,Ce=0,Ue=0,Qe=!1,tt=0,Tn=0,ti=0,nt=!1,vt=0,Xt="",At=1.2,ze=1.6,He=0,_i=11,qt=null,An=null,Li=0,ja=0,Vr=0,Xa=0,qa=0,ni="behind",Wr=0,sr=()=>oe>=10?5:oe>=6?3:oe>=3?2:1,xh=()=>Math.round(Je*3.6),Xe=F=>{if(L.color.set(F.color),j.color.set(F.wheel),O&&(b.remove(O),O=null),F.spoiler>0){let se=F.spoiler>1?.34:.18;O=new Me(new $e(1.9,se,.36),L),O.position.set(0,1.05,2.1),b.add(O)}b.visible=ni==="behind",H.visible=ni==="inside"},wl=F=>{let we=o.aspect||.5625;if(we>=.5625)return F;let Ee=Math.tan(F*Math.PI/360)*(.5625/we);return Math.min(88,2*Math.atan(Ee)*180/Math.PI)},Yt=()=>{let F=t.clientWidth||360,se=t.clientHeight||480;!F||!se||(n.setSize(F,se,!1),o.aspect=F/se,o.updateProjectionMatrix())},zn=(F,se=!1)=>{!se&&F-vt<100||(vt=F,e.onHud({score:Math.floor(rr),speed:xh(),nitro:A,nitroCap:c.nitroCap,coins:Gr,combo:sr(),distance:Math.floor(X),bestDistance:Math.floor(c.bestDistance),night:tt>.5,junctionSoon:!!qt||an>_i-2.5,crossedBest:Qe}))},Ya=()=>{W.forEach(F=>ae.remove(F.obj)),W.length=0,ye.forEach(F=>Re.remove(F.obj)),ye.length=0,he.forEach(F=>Qn(F)),he.length=0,An&&(i.remove(An),An=null),qt=null,dt.forEach(F=>{F.visible=!1}),xe.forEach(F=>{F.visible=!1})},jr=F=>{c=F,ni=F.camera,Xe(F),Ya(),mn="idle",an=0,tt=0,b.rotation.set(0,0,0),b.position.set(0,0,0);for(let se=0;se<18;se+=1)Zt(ht(-20,-260));e.onPhase("idle"),e.sound.setRunning(!1)},Za=F=>{c=F,ni=F.camera,Xe(F),Ya(),mn="countdown",ei=2.2,Xt="",an=0,Je=12,rr=0,Gr=0,A=F.nitroCap*.5,X=0,ee=0,oe=0,ne=1,fe=0,Ae=0,be=0,ke=0,Ne=0,Ce=0,Ue=0,Qe=!1,tt=0,At=1.2,ze=1.6,He=0,_i=12;for(let se=0;se<16;se+=1)Zt(ht(-30,-260));for(let se=0;se<3;se+=1)Cs(ht(-60,-200));b.position.set(0,0,0),e.onPhase("countdown"),zn(performance.now(),!0),e.sound.setSpeed(Je),e.sound.setRunning(!0)},Rt=()=>{if(mn!=="over"){mn="over",Ce=1,Vr=-1.6,e.sound.setRunning(!1),e.sound.setDrift(!1),e.sound.setBrake(!1),e.sound.crash();try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate([110,60,220])}catch{}e.onPhase("over"),e.onCrash({score:Math.floor(rr),coins:Gr,distance:Math.floor(X),nearMisses:ee,topSpeed:Math.round(fe*3.6),nitroUsed:Math.round(Ae),comboMax:ne}),zn(performance.now(),!0)}},Ni=()=>{mn==="over"&&(mn="run",Ne=2.6,Je=12,oe=0,Ce=0,W=W.filter(F=>F.z>-70?(ae.remove(F.obj),!1):!0),e.sound.setRunning(!0),e.onPhase("run"),zn(performance.now(),!0))},Cs=F=>{let se=["car","car","car","truck","bus"],we=se[Math.floor(Math.random()*se.length)],Ee=Q(we),it=(Math.floor(Math.random()*3)-1)*(mh/3),Ze=F===void 0?xl-20:F;Ee.position.set(it,0,Ze),ae.add(Ee),W.push({obj:Ee,kind:we,x:it,z:Ze,speed:ht(7,13),passed:!1})},Fn=()=>{let F=Math.random()<.78,se=F?new Me(nr,Ts):new Me(fn,sn);se.position.set((Math.floor(Math.random()*3)-1)*(mh/3),F?.9:.7,xl-10),Re.add(se),ye.push({obj:se,kind:F?"coin":"nitro",x:se.position.x,z:xl-10,speed:0,passed:!1})},Zt=F=>{let se=Math.random(),we=se<.34?"lamp":se<.62?"palm":se<.76?"tree":se<.86?"sign":"building",Ee=Math.random()<.5?-1:1,qe=F===void 0?-280:F;if(we==="sign"){let Bn=bl(we);Bn.position.set(Ee*ht(Ci+3.2,Ci+9),0,qe),ge.add(Bn),he.push({obj:Bn,kind:we,x:Bn.position.x,z:qe,speed:0,passed:!1});return}let it=Hr[we];if(!it||it.length===0)return;let Ze=it.pop(),Ge=new Tt;we==="building"?(Ge.position.set(Ee*ht(26,70),0,qe),Ge.scale.set(ht(6,12),ht(8,26),ht(6,12)),Ge.rotation.y=ht(0,Math.PI)):Ge.position.set(Ee*ht(Ci+3.2,Ci+9),0,qe),Ge.updateMatrix();let on=ir[we];on.setMatrixAt(Ze,Ge.matrix),on.instanceMatrix.needsUpdate=!0,he.push({obj:Ge,kind:we,x:Ge.position.x,z:qe,speed:0,passed:!1,extra:Ze})},gn=()=>{if(An)return;let F=new $e(1.5,.35,16),se=new Dt({color:14209734});An=new Me(F,se),An.position.set(0,.18,xl),i.add(An),qt={z:xl,hit:!1}},Ja=F=>{if(mn==="idle"){an+=F,Wr>0?(Wr=Math.max(0,Wr-F),te.visible=!0,te.scale.setScalar(.9+Math.random()*.6),E.opacity=.55+Math.random()*.4,b.position.y=Math.sin(an*40)*.012):(te.visible=!1,b.position.y=0),b.rotation.y+=F*.55,b.position.set(0,0,0),b.rotation.z=0,g.offset.y-=F*.08,he.forEach(Al=>{Al.z+=F*7}),Wa(),he=he.filter(Al=>Al.z>40?(Qn(Al),!1):!0),he.length<18&&Zt();let ve=an*.32;o.position.set(Math.sin(ve)*11.2,4.2,Math.cos(ve)*11.2),o.lookAt(0,-1.9,0),o.fov=wl(46),o.updateProjectionMatrix();let Mt=yi((tt-.35)/.5,0,1);u.intensity=.7+(1-tt)*1.2,d.intensity=.25+(1-tt)*2,v.intensity=0,x.intensity=0;let Ps=new Pe(9418454).lerp(new Pe(659488),tt);i.background=Ps,i.fog=new cl(Ps.getHex(),70,300);return}if(mn==="countdown"){ei-=F;let ve=ei>1.5?"\u0663":ei>.8?"\u0662":ei>.1?"\u0661":"\u064A\u0644\u0627!";ve!==Xt&&(Xt=ve,e.onCountdown(ve)),ei<=0&&(mn="run",e.onPhase("run"),e.onCountdown(""));return}if(mn!=="run"){Ce>0&&(Ce=Math.max(0,Ce-F));return}an+=F,Ne>0&&(Ne=Math.max(0,Ne-F)),Ce>0&&(Ce=Math.max(0,Ce-F)),Ue>0&&(Ue=Math.max(0,Ue-F)),Li>0&&(Li=Math.max(0,Li-F)),tt=c.night?1:.5-.5*Math.cos(an/40*Math.PI*2);let se=l.nitro&&A>.5;se?(A=Math.max(0,A-42*F),Ae+=F):A=Math.min(c.nitroCap,A+(5.5+(Ue>0?11:0))*F);let we=c.maxSpeed/12*(1+Math.min(.38,an*.007)),Ee=se?we*1.3:we,qe=se?Ee:l.gas?we:l.brake?5:12,it=se?c.accel/12*2:l.brake?c.brake/12:l.gas?c.accel/12:3;Je+=yi(qe-Je,-it*F,it*F),Je=yi(Je,4,c.maxSpeed/12*1.7),Je>fe&&(fe=Je);let Ze=tt>.5?2:1;if(rr+=Je*F*4*sr()*Ze*c.boost,X+=Je*F,!Qe&&c.bestDistance>20&&X>c.bestDistance){Qe=!0,Ce=.3;try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(45)}catch{}}let Ge=yi((l.left?-1:0)+(l.right?1:0)+l.steer,-1,1);be+=Ge*(6.2+c.steer/90)*F*(.55+Je/26),be=yi(be,-Ci+Dm,Ci-Dm),ke=be;let on=Math.abs(Ge)>.5&&Je>22;e.sound.setBrake(l.brake&&Je>6),e.sound.setDrift(on),on&&(Li=.25);let Bn=Je*F;if(g.offset.y-=Bn/12,At-=F,At<=0&&W.length<9&&(Cs(),At=Math.max(.4,(1.25-an*.012)/c.density)),W.forEach(ve=>{ve.z+=(Je-ve.speed)*F,ve.obj.position.z=ve.z,!ve.passed&&ve.z>1.5&&(ve.passed=!0,Math.abs(ve.x-be)<2.9&&(ee+=1,oe+=1,Ue=2,sr()>ne&&(ne=sr()))),Ne<=0&&Math.abs(ve.z)<2.3&&Math.abs(ve.x-be)<Dm+.95&&Rt()}),W=W.filter(ve=>ve.z>22?(ae.remove(ve.obj),!1):!0),ze-=F,ze<=0&&(Fn(),ze=ht(1.1,2.2)),ye.forEach(ve=>{ve.z+=Bn,ve.obj.position.z=ve.z,ve.obj.rotation.y+=F*3,Math.abs(ve.z)<2&&Math.abs(ve.x-be)<1.7&&(ve.kind==="coin"?(Gr+=1,rr+=25*sr()*c.boost,e.sound.coin()):(A=Math.min(c.nitroCap,A+45),e.sound.nitro()),ve.z=999)}),ye=ye.filter(ve=>ve.z>16?(Re.remove(ve.obj),!1):!0),He-=F,He<=0&&he.length<34&&(Zt(),He=.18),he.forEach(ve=>{ve.z+=Bn}),Wa(),he=he.filter(ve=>ve.z>40?(Qn(ve),!1):!0),!qt&&an>_i&&gn(),qt&&An&&(qt.z+=Bn,An.position.z=qt.z,!qt.hit&&Math.abs(qt.z)<9&&Math.abs(be)<1.5&&(qt.hit=!0,Rt()),qt.z>26&&(i.remove(An),An=null,qt=null,_i=an+ht(11,17))),on){if(qa-=F,qa<=0){qa=.06;let Mt=dt.find(Ps=>!Ps.visible);Mt&&(Mt.visible=!0,Mt.position.set(be+(Math.random()<.5?-.9:.9),.03,1.4))}let ve=xe.find(Mt=>!Mt.visible);ve&&(ve.visible=!0,ve.position.set(be+ht(-1,1),ht(.2,.6),1.6),ve.scale.setScalar(.8),ve.material.opacity=.5)}dt.forEach(ve=>{ve.visible&&(ve.position.z+=Bn,ve.position.z>8&&(ve.visible=!1))}),xe.forEach(ve=>{if(!ve.visible)return;ve.position.z+=Bn*.9,ve.scale.multiplyScalar(1+F*1.6);let Mt=ve.material;Mt.opacity=Math.max(0,Mt.opacity-F*1.5),(Mt.opacity<=.02||ve.position.z>10)&&(ve.visible=!1)}),b.position.x=be;let Om=yi((Je-46)/60,0,1)*(mn==="run"?1:0);Br.forEach(({mesh:ve,k:Mt})=>{let Ps=ve.material;Ps.opacity=Om*(.2/Mt),ve.visible=Om>.02,ve.visible&&(ve.position.set(be-Ge*.08*Mt,.74+C.position.y,1.85+Mt*.85),ve.rotation.y=-Ge*.03,ve.scale.set(1,1,1+Mt*.55))}),Vr+=(Math.random()-.5)*1.4*(Je/42)*F*6,Vr+=(-ja*74-Vr*8.5)*F,ja+=Vr*F,C.position.y=yi(ja*.42,-.12,.14);let C_=l.brake?.05:l.gas?-.028:0;Xa+=(C_-Xa)*Math.min(1,F*7),C.rotation.x=Xa,C.rotation.z=-Ge*.055,b.rotation.y=-Ge*.03,q.forEach((ve,Mt)=>{ve.spin.rotation.x+=Je*F*1.6,Mt<2&&(ve.steer.rotation.y=-Ge*.4)}),te.visible=se,se&&(te.scale.setScalar(.85+Math.random()*.4),E.opacity=.65+Math.random()*.3,E.emissiveIntensity=2.6+Math.random()*1.6);let Tl=yi((tt-.35)/.5,0,1);u.intensity=.28+(1-tt)*1.15,d.intensity=.1+(1-tt)*2,h.intensity=.1+(1-tt)*.65,v.intensity=Tl*2.4,x.intensity=Tl*2.4,B.color.setHex(Tl>.4?16726570:9050642),B.emissiveIntensity=l.brake?3.4:Tl>.4?1.4:.9;let km=new Pe(9418454).lerp(new Pe(659488),tt);i.background=km,i.fog=new cl(km.getHex(),70,300),Be.forEach(ve=>{let Mt=ve.material;Mt.opacity=yi((Je-18)/40,0,.35),ve.position.z+=Bn*2.2,ve.position.z>4&&ve.position.set(ht(-7,7),ht(.4,3.2),ht(-45,-25)),ve.lookAt(o.position)});let P_=ni==="inside"?1.34:3.35+Je*.012,L_=ni==="inside"?.05:9.8,zm=Ce*.5+yi((Je-22)/60,0,.06);o.position.set(be*(ni==="inside"?1:.85)+(Math.random()-.5)*zm,P_+(Math.random()-.5)*zm*.6,L_),o.lookAt(be*.7,ni==="inside"?1.1:.85,-28),o.fov=wl(62+yi((Je-15)/40,0,1)*12),o.updateProjectionMatrix(),e.sound.setSpeed(Je*12),zn(performance.now())},El=F=>{if(nt)return;let se=Math.min(.05,Math.max(0,(F-ti)/1e3));ti=F,Ja(se),n.render(i,o),Tn=requestAnimationFrame(El)};Yt();let Xr=typeof ResizeObserver<"u"?new ResizeObserver(Yt):null;return Xr&&Xr.observe(t),window.addEventListener("resize",Yt),ti=performance.now(),Tn=requestAnimationFrame(El),{input:l,start:Za,showroom:jr,rev(){Wr=.9},applyConfig(F){c=F,Xe(F)},revive:Ni,setCamera(F){ni=F,c={...c,camera:F},b.visible=F==="behind",H.visible=F==="inside"},dispose(){nt=!0,cancelAnimationFrame(Tn),window.removeEventListener("resize",Yt),Xr&&Xr.disconnect(),e.sound.setRunning(!1),e.sound.setDrift(!1),e.sound.setBrake(!1),n.dispose()}}}var Um=null;function x_(){if(typeof window>"u")return null;let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;if(!Um)try{Um=new t}catch{return null}return Um}function gh(){let t=x_();t&&t.state==="suspended"&&t.resume().catch(()=>{})}function Rw(t){try{let e=Math.floor(t.sampleRate*2),n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0),r=0;for(let s=0;s<e;s+=1){let a=Math.random()*2-1;r=.72*r+.28*a,i[s]=r}return n}catch{return null}}function __(t){let e=x_(),n=t,i=!1,r=null,s=null,a=null,o=null,l=null,c=null,u=null,d=null,h=null,f=!1,v=0,x=!1,g=!1,y=()=>{if(!(!e||i))try{r=e.createGain(),r.gain.value=0,o=e.createBiquadFilter(),o.type="lowpass",o.frequency.value=420,o.Q.value=.6,s=e.createOscillator(),s.type="sawtooth",s.frequency.value=60,a=e.createOscillator(),a.type="square",a.frequency.value=91;let _=e.createGain();_.gain.value=.35,s.connect(o),a.connect(_),_.connect(o),o.connect(r),r.connect(e.destination),s.start(),a.start();let T=Rw(e);T&&(l=e.createBufferSource(),l.buffer=T,l.loop=!0,u=e.createBiquadFilter(),u.type="bandpass",u.frequency.value=1650,u.Q.value=7,c=e.createGain(),c.gain.value=0,l.connect(u),u.connect(c),c.connect(e.destination),h=e.createBiquadFilter(),h.type="lowpass",h.frequency.value=900,d=e.createGain(),d.gain.value=0,l.connect(h),h.connect(d),d.connect(e.destination),l.start()),i=!0}catch{i=!1}},p=()=>{if(!e)return;let _=e.currentTime;if(i&&r&&s&&a&&o){let T=f&&n?.055:0,w=52+Math.min(220,v*.12);try{r.gain.setTargetAtTime(T,_,.08),s.frequency.setTargetAtTime(w,_,.12),a.frequency.setTargetAtTime(w*1.51,_,.12),o.frequency.setTargetAtTime(360+Math.min(700,v*.6),_,.15)}catch{}}if(i&&c&&d&&u)try{let T=f&&n&&g?.05:0;c.gain.setTargetAtTime(T,_,.06),u.frequency.setTargetAtTime(1400+Math.min(900,v*.9),_,.1),d.gain.setTargetAtTime(f&&n&&x?.045:0,_,.05)}catch{}},m=(_,T,w,b,C)=>{if(!(!e||!n))try{let L=e.createOscillator(),D=e.createGain();L.type=w,L.frequency.setValueAtTime(_,e.currentTime),L.frequency.exponentialRampToValueAtTime(Math.max(30,T),e.currentTime+C),D.gain.setValueAtTime(b,e.currentTime),D.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+C),L.connect(D),D.connect(e.destination),L.start(),L.stop(e.currentTime+C+.02)}catch{}};return{setRunning(_){f=_,_&&y(),e&&e.state==="suspended"&&e.resume().catch(()=>{}),p()},setSpeed(_){v=_,p()},setBrake(_){x=_,p()},setDrift(_){g=_,p()},coin(){m(880,1400,"sine",.08,.12)},nitro(){m(320,720,"triangle",.07,.2)},crash(){m(180,40,"sawtooth",.16,.42)},setEnabled(_){n=_,p()},dispose(){f=!1,x=!1,g=!1,p()}}}var U=qr(_l()),w_="koko-race-progress.v1";function Uw(){try{let t=window.localStorage.getItem(w_);if(!t)return null;let e=JSON.parse(t);return!e||typeof e!="object"||typeof e.v!="number"?null:e}catch{return null}}function Ow(t){try{window.localStorage.setItem(w_,JSON.stringify(t))}catch{}}function kw(t){if(!t||typeof t!="object")return Ar;let e=t,n={...Ar.up};if(e.up){typeof e.up.engine=="number"&&(n.engine=Math.max(0,Math.min(5,Math.round(e.up.engine)))),typeof e.up.nitro=="number"&&(n.nitro=Math.max(0,Math.min(5,Math.round(e.up.nitro))));let r=typeof e.up.brake=="number"?e.up.brake:e.up.tires;typeof r=="number"&&(n.brake=Math.max(0,Math.min(5,Math.round(r))))}let i=(r,s=0)=>typeof r=="number"&&isFinite(r)?Math.max(0,Math.round(r)):s;return{...Ar,...e,up:n,paint:{...e.paint||{}},wheels:{...e.wheels||{}},spoiler:{...e.spoiler||{}},cars:Array.isArray(e.cars)&&e.cars.length?e.cars:Ar.cars,missions:e.missions&&typeof e.missions=="object"?{date:e.missions.date||"",done:e.missions.done||{}}:Ar.missions,coins:i(e.coins,Ar.coins),best:i(e.best),bestDistance:i(e.bestDistance),dailyStreak:Math.min(7,i(e.dailyStreak)),control:e.control==="tilt"||e.control==="wheel"?e.control:"buttons",camera:e.camera==="inside"?"inside":"behind",runs:i(e.runs),totalDistance:i(e.totalDistance),lastDaily:typeof e.lastDaily=="string"?e.lastDaily:"",seenIntro:!!e.seenIntro}}function zw(){let t=()=>{let r=document.documentElement.clientWidth||window.innerWidth||390,s=typeof window<"u"?window.screen:void 0,a=s&&s.width||r,o=s&&s.height||844,l=Math.min(a,o),c=Math.max(a,o),u=r>=620,d=Math.round(u?Math.min(r*.6,Math.max(300,l*.92),420):Math.min(700,Math.max(460,o-250)));return{wide:u,stageHeight:d,longSide:c}},[e,n]=(0,Le.useState)(t);return(0,Le.useEffect)(()=>{let i=()=>n(t());window.addEventListener("resize",i),window.addEventListener("orientationchange",i);let r=window.setInterval(i,1500);return()=>{window.removeEventListener("resize",i),window.removeEventListener("orientationchange",i),window.clearInterval(r)}},[]),e}function yh({items:t,value:e,onPick:n}){return(0,U.jsx)("div",{className:"race-chips",children:t.map(i=>(0,U.jsx)("button",{type:"button",className:`race-chip-btn${e===i.id?" is-on":""}`,onClick:()=>n(i.id),children:i.label},i.id))})}function Fw(t){let{config:e,playing:n,control:i,camera:r,soundOn:s,best:a,bestDistance:o,bestRun:l,tutorial:c}=t,u=(0,Le.useRef)(null),d=(0,Le.useRef)(null),h=(0,Le.useRef)(null),f=(0,Le.useRef)(null),v=(0,Le.useRef)(null),x=(0,Le.useRef)(null),g=(0,Le.useRef)(null),y=(0,Le.useRef)(null),p=(0,Le.useRef)(null),m=(0,Le.useRef)(null),_=(0,Le.useRef)(null),T=(0,Le.useRef)(null),w=(0,Le.useRef)(null),b=(0,Le.useRef)(0),[C,L]=(0,Le.useState)("idle"),[D,Z]=(0,Le.useState)("\u0663"),[P,j]=(0,Le.useState)(null),[Y,le]=(0,Le.useState)(!1),[me,ie]=(0,Le.useState)(r),[$,re]=(0,Le.useState)(c?"\u062F\u0648\u0633 \u0628\u0646\u0632\u064A\u0646 \u0628\u0625\u064A\u062F\u0643 \u0627\u0644\u064A\u0645\u064A\u0646":""),V=(0,Le.useRef)(0),K=(0,Le.useRef)(e);K.current=e;let de=zw(),M=(O,G)=>{c&&(V.current>=O||(V.current=O,re(G)))};(0,Le.useEffect)(()=>{let O=u.current;if(!O)return;gh();let G=__(K.current.sound);f.current=G;let J=y_(O,{onPhase:L,onCountdown:Z,onCrash:E=>{let te=t.onCrash(E,b.current);j({run:E,reward:te})},onHud:E=>{if(v.current&&(v.current.textContent=String(E.score)),x.current&&(x.current.textContent=String(E.speed)),g.current&&(g.current.textContent=String(E.coins)),y.current&&(y.current.textContent=String(E.distance)),p.current&&(p.current.style.width=`${Math.round(E.nitro/Math.max(1,E.nitroCap)*100)}%`),m.current&&(m.current.textContent=E.combo>1?`\xD7${E.combo}`:""),_.current&&(_.current.textContent=E.crossedBest?"\u0643\u0633\u0631\u062A \u0631\u0642\u0645\u0643!":E.bestDistance>20?`${E.bestDistance} \u0645`:"",_.current.className=`race-chip${E.crossedBest?" is-gold":""}`),T.current&&(T.current.textContent=E.night?"\u0644\u064A\u0644 \xD72":""),w.current){let te=-120+Math.min(1,E.speed/190)*240;w.current.setAttribute("transform",`rotate(${te} 50 50)`)}E.junctionSoon?M(2,"\u062A\u0642\u0627\u0637\u0639 \u0642\u062F\u0627\u0645\u0643: \u062E\u062F \u0634\u0627\u0631\u0639 \u064A\u0645\u064A\u0646 \u0648\u0644\u0627 \u0634\u0645\u0627\u0644"):M(1,"\u0644\u0641 \u064A\u0645\u064A\u0646 \u0648\u0634\u0645\u0627\u0644 \u0628\u0627\u0644\u0623\u0633\u0647\u0645")},sound:{setRunning:G.setRunning,setSpeed:G.setSpeed,setBrake:G.setBrake,setDrift:G.setDrift,coin:G.coin,nitro:G.nitro,crash:G.crash}});return h.current=J,J.showroom(K.current),()=>{J.dispose(),G.dispose(),h.current=null,f.current=null}},[]),(0,Le.useEffect)(()=>{let O=h.current;O&&(n?(b.current=0,le(!1),j(null),O.start(K.current)):(j(null),O.showroom(K.current)))},[n,t.runKey]),(0,Le.useEffect)(()=>{n||h.current?.applyConfig(e)},[e,n]),(0,Le.useEffect)(()=>{!n&&t.revSignal>0&&h.current?.rev()},[t.revSignal]),(0,Le.useEffect)(()=>{f.current?.setEnabled(s)},[s]),(0,Le.useEffect)(()=>{if(i!=="tilt"){h.current&&(h.current.input.steer=0);return}let O=G=>{let J=typeof G.gamma=="number"?G.gamma:0,E=h.current;E&&(E.input.steer=Math.max(-1,Math.min(1,J/20)))};return window.addEventListener("deviceorientation",O),()=>window.removeEventListener("deviceorientation",O)},[i]);let S=()=>{b.current=0,le(!1),j(null),L("countdown"),Z("\u0663"),h.current?.start(K.current)},I=()=>{P&&(b.current=P.run.score,le(!0),j(null),h.current?.revive())},B=(O,G)=>{let J=h.current;J&&(J.input[O]=G)},N=O=>({onPointerDown:G=>{G.preventDefault();try{G.currentTarget.setPointerCapture(G.pointerId)}catch{}B(O,!0),O==="gas"&&M(1,"\u0644\u0641 \u064A\u0645\u064A\u0646 \u0648\u0634\u0645\u0627\u0644 \u0628\u0627\u0644\u0623\u0633\u0647\u0645"),(O==="left"||O==="right")&&M(2,"\u0627\u062C\u0645\u0639 \u0627\u0644\u0639\u0645\u0644\u0627\u062A\u060C \u0648\u062E\u0644\u064A \u0628\u0627\u0644\u0643 \u0645\u0646 \u0627\u0644\u062A\u0642\u0627\u0637\u0639")},onPointerUp:()=>B(O,!1),onPointerCancel:()=>B(O,!1),onPointerLeave:()=>B(O,!1),onContextMenu:G=>G.preventDefault()}),q=O=>{O.preventDefault();let G=O.clientX,J=O.currentTarget;try{J.setPointerCapture(O.pointerId)}catch{}let E=H=>{let W=(H.clientX-G)/46,ae=h.current;ae&&(ae.input.steer=Math.max(-1,Math.min(1,W)))},te=()=>{let H=h.current;H&&(H.input.steer=0),J.removeEventListener("pointermove",E),J.removeEventListener("pointerup",te),J.removeEventListener("pointercancel",te)};J.addEventListener("pointermove",E),J.addEventListener("pointerup",te),J.addEventListener("pointercancel",te)},k=()=>{let O=me==="behind"?"inside":"behind";ie(O),h.current?.setCamera(O),t.onCamera(O)},z=()=>{let O=d.current;if(!O)return;let G=O;try{G.requestFullscreen?G.requestFullscreen().catch(()=>{}):G.webkitRequestFullscreen&&G.webkitRequestFullscreen()}catch{}};return(0,U.jsxs)("div",{className:`race-stage${de.wide?" is-wide":""}`,ref:d,style:{height:`${de.stageHeight}px`},children:[(0,U.jsx)("canvas",{ref:u,className:"race-canvas","aria-label":"\u0637\u0631\u064A\u0642 \u0627\u0644\u0633\u0628\u0627\u0642"}),(0,U.jsx)("div",{className:"race-vignette","aria-hidden":"true"}),n&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)("div",{className:"race-hud",children:[(0,U.jsxs)("div",{className:"race-hud-chip is-speed",children:[(0,U.jsx)("span",{className:"race-hud-label",children:"\u0627\u0644\u0633\u0631\u0639\u0629"}),(0,U.jsxs)("span",{className:"race-hud-value",children:[(0,U.jsx)("b",{ref:x,children:"0"})," \u0643\u0645/\u0633"]})]}),(0,U.jsxs)("div",{className:"race-hud-chip is-score",children:[(0,U.jsx)("span",{className:"race-hud-label",children:"\u0627\u0644\u0646\u0642\u0627\u0637"}),(0,U.jsx)("span",{className:"race-hud-value",children:(0,U.jsx)("b",{ref:v,children:"0"})})]}),(0,U.jsxs)("div",{className:"race-hud-row",children:[(0,U.jsxs)("span",{className:"race-chip",children:["\u0639\u0645\u0644\u0627\u062A ",(0,U.jsx)("b",{ref:g,children:"0"})]}),(0,U.jsxs)("span",{className:"race-chip",children:[(0,U.jsx)("b",{ref:y,children:"0"})," \u0645"]}),(0,U.jsx)("span",{className:"race-chip",ref:_}),(0,U.jsx)("span",{className:"race-chip is-night",ref:T})]})]}),(0,U.jsxs)("div",{className:"race-topbar",children:[(0,U.jsx)("button",{type:"button",className:"race-mini",onClick:t.onExit,children:"\u0631\u062C\u0648\u0639"}),(0,U.jsx)("button",{type:"button",className:"race-mini",onClick:k,children:me==="behind"?"\u0643\u0627\u0645\u064A\u0631\u0627: \u0645\u0646 \u0628\u0631\u0651\u0647":"\u0643\u0627\u0645\u064A\u0631\u0627: \u0645\u0646 \u062C\u0648\u0647"}),(0,U.jsx)("button",{type:"button",className:"race-mini",onClick:z,children:"\u062A\u0643\u0628\u064A\u0631"}),(0,U.jsx)("button",{type:"button",className:"race-mini",onClick:t.onToggleSound,children:s?"\u0627\u0644\u0635\u0648\u062A \u0634\u063A\u0627\u0644":"\u0627\u0644\u0635\u0648\u062A \u0645\u0642\u0641\u0648\u0644"})]}),C==="countdown"&&D&&(0,U.jsx)("div",{className:"race-count",children:D}),C==="run"&&$&&(0,U.jsx)("div",{className:"race-coach",children:$}),C==="over"&&P&&(0,U.jsxs)("div",{className:"race-over",children:[(0,U.jsx)("p",{className:"race-over-title",children:"\u062E\u0628\u0637\u0629!"}),(0,U.jsxs)("p",{className:"race-over-text",children:["\u0639\u0645\u0644\u062A ",(0,U.jsx)("b",{children:P.run.score})," \u0646\u0642\u0637\u0629\u060C \u0648\u0645\u0634\u064A\u062A ",(0,U.jsx)("b",{children:P.run.distance})," \u0645\u062A\u0631\u060C \u0648\u062C\u0645\u0639\u062A ",(0,U.jsx)("b",{children:P.run.coins})," \u0639\u0645\u0644\u0629."]}),P.reward.reward>0&&(0,U.jsxs)("p",{className:"race-over-reward",children:["\u0645\u0647\u0645\u0629 \u062E\u0644\u0635\u062A\u0647\u0627: ",(0,U.jsxs)("b",{children:["+",P.reward.reward]})," \u0646\u0642\u0637\u0629"]}),a>P.run.score&&(0,U.jsxs)("p",{className:"race-over-text",children:["\u0623\u062D\u0633\u0646 \u0646\u062A\u064A\u062C\u0629: ",(0,U.jsx)("b",{children:a})]}),l&&(0,U.jsxs)("p",{className:"race-over-text",children:["\u0623\u062D\u0633\u0646 \u0644\u0641\u0629: ",(0,U.jsx)("b",{children:l.score})," \u0646\u0642\u0637\u0629 \u0648",(0,U.jsx)("b",{children:l.distance})," \u0645\u062A\u0631."]}),o>0&&(0,U.jsxs)("p",{className:"race-over-text",children:["\u0623\u062D\u0633\u0646 \u0645\u0633\u0627\u0641\u0629: ",(0,U.jsx)("b",{children:o})," \u0645\u062A\u0631."]}),(0,U.jsxs)("div",{className:"race-over-actions",children:[!Y&&(0,U.jsx)("button",{type:"button",className:"race-cta is-gold",onClick:I,children:"\u0643\u0645\u0644 \u0627\u0644\u0644\u0641\u0629"}),(0,U.jsx)("button",{type:"button",className:"race-cta is-primary",onClick:S,children:"\u062A\u0627\u0646\u064A"}),(0,U.jsx)("button",{type:"button",className:"race-cta is-secondary",onClick:t.onShop,children:"\u0627\u0644\u0645\u062A\u062C\u0631"}),(0,U.jsx)("button",{type:"button",className:"race-cta is-ghost",onClick:t.onExit,children:"\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"})]})]}),(0,U.jsxs)("div",{className:"race-overlay-controls",dir:"ltr",children:[(0,U.jsxs)("div",{className:"race-pad-steer",children:[i==="buttons"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("button",{type:"button",className:"race-btn race-steer","aria-label":"\u0634\u0645\u0627\u0644",...N("left"),children:"\u25C0"}),(0,U.jsx)("button",{type:"button",className:"race-btn race-steer","aria-label":"\u064A\u0645\u064A\u0646",...N("right"),children:"\u25B6"})]}),i==="tilt"&&(0,U.jsx)("div",{className:"race-tilt",children:"\u0645\u064A\u0651\u0644 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644"}),i==="wheel"&&(0,U.jsx)("div",{className:"race-wheel",onPointerDown:q,"aria-label":"\u062F\u0631\u0643\u0633\u064A\u0648\u0646",children:(0,U.jsx)("span",{className:"race-wheel-hub"})})]}),(0,U.jsxs)("div",{className:"race-pad-right",children:[(0,U.jsxs)("div",{className:"race-nitro",children:[(0,U.jsx)("span",{className:"race-nitro-fill",ref:p}),(0,U.jsx)("span",{className:"race-nitro-label",children:"\u0646\u0627\u064A\u062A\u0631\u0648"})]}),(0,U.jsx)("button",{type:"button",className:"race-btn race-nitro-btn","aria-label":"\u0646\u0627\u064A\u062A\u0631\u0648",...N("nitro"),children:"\u0646\u0627\u064A\u062A\u0631\u0648"}),(0,U.jsxs)("div",{className:"race-pedal-row",children:[(0,U.jsx)("button",{type:"button",className:"race-btn race-brake","aria-label":"\u0641\u0631\u0627\u0645\u0644",...N("brake"),children:"\u0641\u0631\u0627\u0645\u0644"}),(0,U.jsx)("button",{type:"button",className:"race-btn race-gas","aria-label":"\u0628\u0646\u0632\u064A\u0646",...N("gas"),children:"\u0628\u0646\u0632\u064A\u0646"})]})]}),(0,U.jsx)("div",{className:"race-dial","aria-hidden":"true",children:(0,U.jsxs)("svg",{viewBox:"0 0 100 100",children:[(0,U.jsx)("circle",{cx:"50",cy:"50",r:"44",fill:"rgba(18,15,17,0.42)",stroke:"rgba(244,239,236,0.35)",strokeWidth:"2"}),(0,U.jsx)("path",{d:"M 16 74 A 40 40 0 1 1 84 74",fill:"none",stroke:"rgba(244,239,236,0.25)",strokeWidth:"6",strokeLinecap:"round"}),(0,U.jsx)("line",{ref:w,x1:"50",y1:"50",x2:"50",y2:"20",stroke:"#f0c34a",strokeWidth:"4",strokeLinecap:"round",transform:"rotate(-120 50 50)"}),(0,U.jsx)("circle",{cx:"50",cy:"50",r:"4",fill:"#f4efec"})]})})]})]}),t.children]})}function Ml({title:t,onClose:e,children:n,full:i,variant:r}){return(0,U.jsxs)("div",{className:`race-sheet${i?" is-full":""}${r?` is-${r}`:""}`,children:[(0,U.jsxs)("div",{className:"race-sheet-head",children:[(0,U.jsx)("span",{className:"race-sheet-title",children:t}),(0,U.jsx)("button",{type:"button",className:"race-sheet-close",onClick:e,"aria-label":"\u0642\u0641\u0644",children:"\u2715"})]}),(0,U.jsx)("div",{className:"race-sheet-body",children:n})]})}function E_(){let[t,e,n]=My("race-progress.v1",Ar),[i]=(0,Le.useState)(()=>Uw()),[r,s]=(0,Le.useState)(null),[a,o]=(0,Le.useState)("menu"),[l,c]=(0,Le.useState)(0),[u,d]=(0,Le.useState)(0),[h,f]=(0,Le.useState)(null),[v,x]=(0,Le.useState)("up"),g=kw(r||i||t),y=!!(n&&n.ready),p=(0,Le.useRef)(y);p.current=y;let m=(0,Le.useRef)(g);m.current=g;let _=(0,Le.useRef)(!1),T=M=>{Ow(M),s(M),p.current&&e(M)};(0,Le.useEffect)(()=>{let M=()=>gh();return document.addEventListener("pointerdown",M,{once:!0}),()=>document.removeEventListener("pointerdown",M)},[]),(0,Le.useEffect)(()=>{if(!y||_.current)return;_.current=!0;let M=tu(),S=m.current,I=S.missions.date!==M;if(S.lastDaily!==M){let B=S.lastDaily===Ey()?S.dailyStreak>=7?1:S.dailyStreak+1:1,N=Hp[Math.min(Hp.length,B)-1];f({amount:N,streak:B}),T({...S,coins:S.coins+N,lastDaily:M,dailyStreak:B,missions:{date:M,done:I?{}:S.missions.done}})}else I&&T({...S,missions:{date:M,done:{}}})},[y]);let w=()=>d(M=>M+1),b=()=>{gh(),c(M=>M+1),o("play")},C=(M,S)=>{let I=m.current,B=tu(),N=I.missions.date===B?{...I.missions.done}:{},q=[],k=0;$c.forEach(G=>{N[G.id]||M[G.metric]>=G.target&&(N[G.id]=!0,q.push(G.title),k+=G.reward)});let z=Math.max(0,Math.round(M.score)-Math.max(0,Math.round(S))),O=!I.bestRun||M.score>I.bestRun.score?{score:M.score,coins:M.coins,distance:M.distance,at:B}:I.bestRun;return T({...I,coins:I.coins+z+k,best:Math.max(I.best,Math.round(M.score)),modeBest:{...I.modeBest,[I.mode]:Math.max(I.modeBest[I.mode]||0,Math.round(M.score))},bestDistance:Math.max(I.bestDistance,Math.round(M.distance)),bestRun:O,runs:I.runs+1,totalDistance:I.totalDistance+M.distance,missions:{date:B,done:N}}),{earned:z,reward:k,missions:q}},L=M=>{let S=m.current,I=S.up[M.key],B=eu(M,I);B===null||S.coins<B||T({...S,coins:S.coins-B,up:{...S.up,[M.key]:I+1}})},D=M=>{let S=m.current,I=jo(M);S.cars.includes(M)||S.coins<I.price||T({...S,coins:S.coins-I.price,cars:[...S.cars,M],car:M})},Z=M=>{let S=m.current;S.cars.includes(M)&&T({...S,car:M})},P=(M,S)=>{let I=m.current,B=I.car;T(M==="paint"?{...I,paint:{...I.paint,[B]:String(S)}}:M==="wheels"?{...I,wheels:{...I.wheels,[B]:String(S)}}:{...I,spoiler:{...I.spoiler,[B]:Number(S)}})},j=()=>{let M=m.current;T({...M,sound:!M.sound})},Y=M=>{if(M==="tilt"&&typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"){let S=DeviceOrientationEvent.requestPermission;S().catch(()=>{})}T({...m.current,control:M})},le=()=>{T({...m.current,seenIntro:!0}),o("menu")},me=jo(g.car),ie=tu(),$=g.missions.date===ie?g.missions.done:{},re=$c.filter(M=>$[M.id]).length,V=a==="play",K=g.lastDaily===ie?g.dailyStreak:0,de=null;if((a==="menu"||a==="play")&&(de=!V&&(0,U.jsxs)("div",{className:"race-menu-layer",children:[(0,U.jsxs)("div",{className:"race-tabbar",children:[(0,U.jsxs)("div",{className:"race-tabs",children:[(0,U.jsx)("button",{type:"button",className:"race-tab is-on",children:"\u0627\u0644\u0644\u0639\u0628"}),(0,U.jsx)("button",{type:"button",className:"race-tab",onClick:()=>o("garage"),children:"\u0627\u0644\u062C\u0631\u0627\u062C"}),(0,U.jsx)("button",{type:"button",className:"race-tab",onClick:()=>o("shop"),children:"\u0627\u0644\u0645\u062A\u062C\u0631"}),(0,U.jsx)("button",{type:"button",className:"race-tab",onClick:()=>o("missions"),children:"\u0627\u0644\u0645\u0647\u0627\u0645"}),(0,U.jsx)("button",{type:"button",className:"race-tab",onClick:()=>o("settings"),"aria-label":"\u0625\u0639\u062F\u0627\u062F\u0627\u062A",children:"\u2699"})]}),(0,U.jsxs)("span",{className:"race-coins",children:[(0,U.jsx)("span",{className:"race-coin-dot"}),g.coins]})]}),h&&(0,U.jsxs)("div",{className:"race-daily-toast",children:[(0,U.jsxs)("b",{children:["\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u064A\u0648\u0645 ",h.streak," \u0645\u0646 7"]}),(0,U.jsxs)("span",{children:["+",h.amount," \u0646\u0642\u0637\u0629 \u0646\u0632\u0644\u062A\u0644\u0643"]})]}),(0,U.jsx)("div",{className:"race-modes",children:Kc.map(M=>{let S=g.mode===M.id,I=g.modeBest[M.id]||0;return(0,U.jsxs)("button",{type:"button",className:`race-mode${S?" is-on":""}${M.night?" is-night":""}`,onClick:()=>{T({...m.current,mode:M.id})},children:[(0,U.jsx)("span",{className:"race-mode-art"}),(0,U.jsx)("span",{className:"race-mode-name",children:M.name}),(0,U.jsx)("span",{className:"race-mode-desc",children:M.desc}),(0,U.jsxs)("span",{className:"race-mode-best",children:["\u0623\u062D\u0633\u0646 ",I]})]},M.id)})}),(0,U.jsxs)("div",{className:"race-menu-bottom",children:[(0,U.jsxs)("p",{className:"race-car-name",children:[me.name," \u2014 ",K>0?`\u0633\u062A\u0631\u064A\u0643 ${K}/7`:"\u0643\u0644 \u064A\u0648\u0645 \u0645\u0643\u0627\u0641\u0623\u0629"]}),(0,U.jsxs)("button",{type:"button",className:"race-start",onClick:b,children:[(0,U.jsx)("span",{className:"race-start-label",children:"\u0627\u0628\u062F\u0623"}),(0,U.jsxs)("span",{className:"race-start-sub",children:["\u0623\u062D\u0633\u0646 \u0646\u062A\u064A\u062C\u0629 ",g.best]})]}),(0,U.jsxs)("div",{className:"race-menu-sub",children:[(0,U.jsx)("button",{type:"button",className:"race-pill",onClick:()=>o("intro"),children:"\u0625\u0632\u0627\u064A \u062A\u0644\u0639\u0628"}),(0,U.jsxs)("span",{className:"race-chip",children:["\u0623\u062D\u0633\u0646 \u0645\u0633\u0627\u0641\u0629 ",(0,U.jsx)("b",{children:g.bestDistance})," \u0645"]})]})]})]})),a==="shop"&&(de=(0,U.jsxs)(Ml,{title:"\u0627\u0644\u0645\u062A\u062C\u0631",onClose:()=>o("menu"),children:[(0,U.jsxs)("p",{className:"race-sheet-note",children:["\u0645\u0639\u0627\u0643 ",(0,U.jsx)("b",{children:g.coins})," \u0646\u0642\u0637\u0629. \u0627\u0644\u062A\u0637\u0648\u064A\u0631 \u0628\u064A\u0641\u0636\u0644 \u0645\u0639\u0627\u0643 \u0639\u0644\u0649 \u0637\u0648\u0644\u060C \u0648\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0644\u064A \u0642\u062F\u0627\u0645\u0643 \u0647\u064A \u0627\u0644\u0644\u064A \u0628\u062A\u062A\u0637\u0648\u0651\u0631."]}),Bp.map(M=>{let S=g.up[M.key],I=eu(M,S);return(0,U.jsxs)("div",{className:"race-row",children:[(0,U.jsxs)("div",{className:"race-row-main",children:[(0,U.jsxs)("div",{className:"race-row-title",children:[(0,U.jsx)("span",{children:M.name}),(0,U.jsxs)("span",{className:"race-level",children:["\u0645\u0633\u062A\u0648\u0649 ",S," \u0645\u0646 ",M.max]})]}),(0,U.jsx)("p",{className:"race-card-tag",children:M.desc}),(0,U.jsx)("div",{className:"race-pips",children:Array.from({length:M.max}).map((B,N)=>(0,U.jsx)("span",{className:`race-pip${N<S?" is-on":""}`},N))})]}),I===null?(0,U.jsx)("p",{className:"race-state",children:"\u0622\u062E\u0631 \u0645\u0633\u062A\u0648\u0649"}):(0,U.jsx)("button",{type:"button",className:`race-buy ${g.coins>=I?"is-on":"is-off"}`,disabled:g.coins<I,onClick:()=>{L(M),w()},children:g.coins>=I?`${I}`:`${I-g.coins}+`})]},M.key)})]})),a==="garage"){let M=[{key:"engine",label:"\u0633\u0631\u0639\u0629",level:g.up.engine},{key:"brake",label:"\u062A\u062D\u0643\u0645",level:g.up.brake},{key:"nitro",label:"\u0646\u0627\u064A\u062A\u0631\u0648",level:g.up.nitro}];de=(0,U.jsxs)(Ml,{title:"\u0627\u0644\u062C\u0631\u0627\u062C",onClose:()=>o("menu"),variant:"garage",children:[(0,U.jsxs)("div",{className:"race-garage-head",children:[(0,U.jsxs)("span",{className:"race-coins",children:[(0,U.jsx)("span",{className:"race-coin-dot"}),g.coins]}),(0,U.jsx)("button",{type:"button",className:"race-pill is-strong",onClick:()=>o("shop"),children:"\u0627\u0644\u0645\u062A\u062C\u0631"})]}),(0,U.jsx)("div",{className:"race-garage-stats",children:M.map(S=>(0,U.jsxs)("div",{className:"race-stat-row",children:[(0,U.jsx)("span",{className:"race-stat-name",children:S.label}),(0,U.jsx)("span",{className:"race-bar-track",children:(0,U.jsx)("span",{className:"race-bar-fill",style:{width:`${18+S.level*16.4}%`}})}),(0,U.jsxs)("b",{className:"race-stat-num",children:[S.level,"/5"]})]},S.key))}),(0,U.jsxs)("div",{className:"race-seg",children:[(0,U.jsx)("button",{type:"button",className:`race-seg-btn${v==="up"?" is-on":""}`,onClick:()=>x("up"),children:"\u062A\u0637\u0648\u064A\u0631"}),(0,U.jsx)("button",{type:"button",className:`race-seg-btn${v==="look"?" is-on":""}`,onClick:()=>x("look"),children:"\u062A\u062E\u0635\u064A\u0635"})]}),v==="up"&&Bp.map(S=>{let I=g.up[S.key],B=eu(S,I);return(0,U.jsxs)("div",{className:"race-row",children:[(0,U.jsxs)("div",{className:"race-row-main",children:[(0,U.jsxs)("div",{className:"race-row-title",children:[(0,U.jsx)("span",{children:S.name}),(0,U.jsxs)("span",{className:"race-level",children:["\u0645\u0633\u062A\u0648\u0649 ",I," \u0645\u0646 ",S.max]})]}),(0,U.jsx)("div",{className:"race-pips",children:Array.from({length:S.max}).map((N,q)=>(0,U.jsx)("span",{className:`race-pip${q<I?" is-on":""}`},q))})]}),B===null?(0,U.jsx)("p",{className:"race-state",children:"\u0622\u062E\u0631 \u0645\u0633\u062A\u0648\u0649"}):(0,U.jsx)("button",{type:"button",className:`race-buy ${g.coins>=B?"is-on":"is-off"}`,disabled:g.coins<B,onClick:()=>{L(S),w()},children:g.coins>=B?`${B}`:`${B-g.coins}+`})]},S.key)}),v==="look"&&(0,U.jsxs)("div",{className:"race-custom",children:[(0,U.jsxs)("div",{className:"race-paints",children:[(0,U.jsx)("span",{className:"race-paints-label",children:"\u0627\u0644\u0644\u0648\u0646"}),Sy.map(S=>(0,U.jsx)("button",{type:"button",className:`race-paint${Qc(g,g.car)===S?" is-on":""}`,style:{background:S},"aria-label":`\u0644\u0648\u0646 ${S}`,onClick:()=>P("paint",S)},S))]}),(0,U.jsxs)("div",{className:"race-paints",children:[(0,U.jsx)("span",{className:"race-paints-label",children:"\u0627\u0644\u062C\u0646\u0648\u0637"}),Fp.map(S=>(0,U.jsx)("button",{type:"button",className:`race-paint${Gp(g,g.car)===S?" is-on":""}`,style:{background:S},"aria-label":`\u062C\u0646\u0648\u0637 ${S}`,onClick:()=>P("wheels",S)},S))]}),(0,U.jsxs)("div",{className:"race-paints",children:[(0,U.jsx)("span",{className:"race-paints-label",children:"\u0633\u0628\u0648\u064A\u0644\u0631"}),(0,U.jsx)(yh,{items:by.map((S,I)=>({id:String(I),label:S})),value:String(Vp(g,g.car)),onPick:S=>P("spoiler",Number(S))})]})]}),(0,U.jsx)("div",{className:"race-car-strip",children:Jc.map(S=>{let I=g.cars.includes(S.id),B=g.car===S.id;return(0,U.jsxs)("button",{type:"button",className:`race-car-chip${B?" is-on":""}${I?"":" is-locked"}`,onClick:()=>{if(!I){D(S.id),w();return}Z(S.id)},children:[(0,U.jsx)("span",{className:"race-dot",style:{background:Qc(g,S.id)}}),(0,U.jsx)("span",{className:"race-car-chip-name",children:S.name}),(0,U.jsx)("span",{className:"race-car-chip-price",children:I?B?"\u0634\u063A\u0627\u0644\u0629":"\u0627\u062E\u062A\u0627\u0631\u0647\u0627":`\u{1F512} ${S.price}`})]},S.id)})}),(0,U.jsx)("div",{className:"race-garage-foot",children:(0,U.jsxs)("button",{type:"button",className:"race-start",onClick:b,children:[(0,U.jsx)("span",{className:"race-start-label",children:"\u0627\u0628\u062F\u0623"}),(0,U.jsx)("span",{className:"race-start-sub",children:me.name})]})})]})}return a==="missions"&&(de=(0,U.jsxs)(Ml,{title:"\u0645\u0647\u0627\u0645 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629",onClose:()=>o("menu"),children:[(0,U.jsx)("ul",{className:"race-mission-list",children:$c.map(M=>(0,U.jsxs)("li",{className:$[M.id]?"is-done":"",children:[(0,U.jsx)("span",{className:"race-mission-title",children:M.title}),(0,U.jsx)("span",{className:"race-mission-reward",children:$[M.id]?"\u062E\u0644\u0635\u062A":`+${M.reward}`})]},M.id))}),(0,U.jsx)("p",{className:"race-sheet-note",children:"\u0645\u0647\u0627\u0645\u0643 \u0628\u062A\u062A\u063A\u064A\u0651\u0631 \u0643\u0644 \u064A\u0648\u0645\u060C \u0648\u0627\u0644\u0633\u062A\u0631\u064A\u0643 \u0628\u064A\u0643\u0628\u0631 \u0644\u062D\u062F \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0633\u0627\u0628\u0639."})]})),a==="settings"&&(de=(0,U.jsxs)(Ml,{title:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",onClose:()=>o("menu"),children:[(0,U.jsxs)("div",{className:"race-setting",children:[(0,U.jsx)("span",{className:"race-paints-label",children:"\u0627\u0644\u062A\u062D\u0643\u0645"}),(0,U.jsx)(yh,{items:[{id:"buttons",label:"\u0623\u0632\u0631\u0627\u0631"},{id:"tilt",label:"\u0625\u0645\u0627\u0644\u0629"},{id:"wheel",label:"\u062F\u0631\u0643\u0633\u064A\u0648\u0646"}],value:g.control,onPick:M=>Y(M)})]}),(0,U.jsxs)("div",{className:"race-setting",children:[(0,U.jsx)("span",{className:"race-paints-label",children:"\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627"}),(0,U.jsx)(yh,{items:[{id:"behind",label:"\u0645\u0646 \u0628\u0631\u0651\u0647"},{id:"inside",label:"\u0645\u0646 \u062C\u0648\u0647"}],value:g.camera,onPick:M=>T({...m.current,camera:M})})]}),(0,U.jsxs)("div",{className:"race-setting",children:[(0,U.jsx)("span",{className:"race-paints-label",children:"\u0627\u0644\u0635\u0648\u062A"}),(0,U.jsx)(yh,{items:[{id:"on",label:"\u0634\u063A\u0627\u0644"},{id:"off",label:"\u0645\u0642\u0641\u0648\u0644"}],value:g.sound?"on":"off",onPick:M=>T({...m.current,sound:M==="on"})})]}),(0,U.jsxs)("p",{className:"race-sheet-note",children:["\u0644\u0639\u0628\u062A ",g.runs," \u0644\u0641\u0629 \u0648\u0645\u0634\u064A\u062A ",Math.round(g.totalDistance)," \u0645\u062A\u0631 \u0641\u064A\u0647\u0645 \u0643\u0644\u0647\u0645."]})]})),a==="intro"&&(de=(0,U.jsxs)(Ml,{title:"\u0625\u0632\u0627\u064A \u062A\u0644\u0639\u0628",onClose:le,full:!0,children:[(0,U.jsxs)("ol",{className:"race-intro-list",children:[(0,U.jsxs)("li",{children:[(0,U.jsx)("b",{children:"\u0628\u0646\u0632\u064A\u0646"})," \u0628\u0625\u064A\u062F\u0643 \u0627\u0644\u064A\u0645\u064A\u0646\u060C \u0648",(0,U.jsx)("b",{children:"\u064A\u0645\u064A\u0646 \u0648\u0634\u0645\u0627\u0644"})," \u0628\u0625\u064A\u062F\u0643 \u0627\u0644\u0634\u0645\u0627\u0644\u060C \u0648",(0,U.jsx)("b",{children:"\u0646\u0627\u064A\u062A\u0631\u0648"})," \u0644\u0645\u0627 \u062A\u062D\u062A\u0627\u062C\u0647."]}),(0,U.jsxs)("li",{children:["\u0641\u064A ",(0,U.jsx)("b",{children:"\u0627\u0644\u062A\u0642\u0627\u0637\u0639"})," \u0627\u062E\u062A\u0627\u0631 \u0634\u0627\u0631\u0639 \u064A\u0645\u064A\u0646 \u0648\u0644\u0627 \u0634\u0645\u0627\u0644\u060C \u0648\u0627\u0644\u0637\u0631\u064A\u0642 \u0628\u064A\u0636\u064A\u0642 \u0643\u0644 \u0645\u0627 \u062A\u062C\u0631\u064A \u0623\u0643\u062A\u0631."]}),(0,U.jsxs)("li",{children:["\u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0628\u062A\u0632\u064A\u062F \u0646\u0642\u0637\u0643\u060C \u0648\u0627\u0644\u0642\u0631\u0628 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0627\u062A \u0628\u064A\u0639\u0645\u0644 ",(0,U.jsx)("b",{children:"\u0643\u0648\u0645\u0628\u0648 \xD72 \xD73 \xD75"}),"\u060C \u0648\u0627\u0644\u0644\u064A\u0644 \u0646\u0642\u0637\u062A\u0647 \u0645\u0636\u0627\u0639\u0641\u0629."]}),(0,U.jsx)("li",{children:"\u0627\u0644\u0646\u0642\u0637 \u0628\u062A\u062A\u062D\u0648\u0644 \u0644\u0639\u0645\u0644\u0627\u062A: \u062A\u0637\u0648\u0651\u0631 \u0639\u0631\u0628\u064A\u062A\u0643 \u0648\u062A\u0634\u062A\u0631\u064A \u063A\u064A\u0631\u0647\u0627 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u062A\u0633\u064A\u0628 \u0627\u0644\u0644\u0639\u0628\u0629."})]}),(0,U.jsx)("button",{type:"button",className:"race-cta is-primary is-big",onClick:le,children:"\u0641\u0647\u0645\u062A\u060C \u064A\u0644\u0627"})]})),(0,U.jsx)(Fw,{config:wy(g),playing:V,runKey:l,revSignal:u,control:g.control,camera:g.camera,soundOn:g.sound,best:g.best,bestDistance:g.bestDistance,bestRun:g.bestRun,tutorial:g.runs<3,onCrash:C,onExit:()=>o("menu"),onShop:()=>o("shop"),onToggleSound:j,onCamera:M=>T({...m.current,camera:M}),children:de})}var R_=qr(_l()),T_=document.getElementById("root");T_&&(0,A_.createRoot)(T_).render((0,R_.jsx)(E_,{}));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
