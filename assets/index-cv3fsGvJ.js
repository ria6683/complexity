(function(){const D=document.createElement("link").relList;if(D&&D.supports&&D.supports("modulepreload"))return;for(const M of document.querySelectorAll('link[rel="modulepreload"]'))I(M);new MutationObserver(M=>{for(const O of M)if(O.type==="childList")for(const V of O.addedNodes)V.tagName==="LINK"&&V.rel==="modulepreload"&&I(V)}).observe(document,{childList:!0,subtree:!0});function p(M){const O={};return M.integrity&&(O.integrity=M.integrity),M.referrerPolicy&&(O.referrerPolicy=M.referrerPolicy),M.crossOrigin==="use-credentials"?O.credentials="include":M.crossOrigin==="anonymous"?O.credentials="omit":O.credentials="same-origin",O}function I(M){if(M.ep)return;M.ep=!0;const O=p(M);fetch(M.href,O)}})();var jo={exports:{}},gr={},Eo={exports:{}},A={};var ju;function Tf(){if(ju)return A;ju=1;var h=Symbol.for("react.element"),D=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),O=Symbol.for("react.provider"),V=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),se=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),Z=Symbol.iterator;function q(f){return f===null||typeof f!="object"?null:(f=Z&&f[Z]||f["@@iterator"],typeof f=="function"?f:null)}var he={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},pe=Object.assign,J={};function K(f,g,U){this.props=f,this.context=g,this.refs=J,this.updater=U||he}K.prototype.isReactComponent={},K.prototype.setState=function(f,g){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,g,"setState")},K.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function Je(){}Je.prototype=K.prototype;function ut(f,g,U){this.props=f,this.context=g,this.refs=J,this.updater=U||he}var be=ut.prototype=new Je;be.constructor=ut,pe(be,K.prototype),be.isPureReactComponent=!0;var Ne=Array.isArray,et=Object.prototype.hasOwnProperty,ze={current:null},Te={key:!0,ref:!0,__self:!0,__source:!0};function We(f,g,U){var B,$={},Q=null,b=null;if(g!=null)for(B in g.ref!==void 0&&(b=g.ref),g.key!==void 0&&(Q=""+g.key),g)et.call(g,B)&&!Te.hasOwnProperty(B)&&($[B]=g[B]);var X=arguments.length-2;if(X===1)$.children=U;else if(1<X){for(var re=Array(X),Be=0;Be<X;Be++)re[Be]=arguments[Be+2];$.children=re}if(f&&f.defaultProps)for(B in X=f.defaultProps,X)$[B]===void 0&&($[B]=X[B]);return{$$typeof:h,type:f,key:Q,ref:b,props:$,_owner:ze.current}}function Ct(f,g){return{$$typeof:h,type:f.type,key:g,ref:f.ref,props:f.props,_owner:f._owner}}function yt(f){return typeof f=="object"&&f!==null&&f.$$typeof===h}function Yt(f){var g={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(U){return g[U]})}var ct=/\/+/g;function Ae(f,g){return typeof f=="object"&&f!==null&&f.key!=null?Yt(""+f.key):g.toString(36)}function tt(f,g,U,B,$){var Q=typeof f;(Q==="undefined"||Q==="boolean")&&(f=null);var b=!1;if(f===null)b=!0;else switch(Q){case"string":case"number":b=!0;break;case"object":switch(f.$$typeof){case h:case D:b=!0}}if(b)return b=f,$=$(b),f=B===""?"."+Ae(b,0):B,Ne($)?(U="",f!=null&&(U=f.replace(ct,"$&/")+"/"),tt($,g,U,"",function(Be){return Be})):$!=null&&(yt($)&&($=Ct($,U+(!$.key||b&&b.key===$.key?"":(""+$.key).replace(ct,"$&/")+"/")+f)),g.push($)),1;if(b=0,B=B===""?".":B+":",Ne(f))for(var X=0;X<f.length;X++){Q=f[X];var re=B+Ae(Q,X);b+=tt(Q,g,U,re,$)}else if(re=q(f),typeof re=="function")for(f=re.call(f),X=0;!(Q=f.next()).done;)Q=Q.value,re=B+Ae(Q,X++),b+=tt(Q,g,U,re,$);else if(Q==="object")throw g=String(f),Error("Objects are not valid as a React child (found: "+(g==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":g)+"). If you meant to render a collection of children, use an array instead.");return b}function ft(f,g,U){if(f==null)return f;var B=[],$=0;return tt(f,B,"","",function(Q){return g.call(U,Q,$++)}),B}function Le(f){if(f._status===-1){var g=f._result;g=g(),g.then(function(U){(f._status===0||f._status===-1)&&(f._status=1,f._result=U)},function(U){(f._status===0||f._status===-1)&&(f._status=2,f._result=U)}),f._status===-1&&(f._status=0,f._result=g)}if(f._status===1)return f._result.default;throw f._result}var ae={current:null},S={transition:null},L={ReactCurrentDispatcher:ae,ReactCurrentBatchConfig:S,ReactCurrentOwner:ze};function E(){throw Error("act(...) is not supported in production builds of React.")}return A.Children={map:ft,forEach:function(f,g,U){ft(f,function(){g.apply(this,arguments)},U)},count:function(f){var g=0;return ft(f,function(){g++}),g},toArray:function(f){return ft(f,function(g){return g})||[]},only:function(f){if(!yt(f))throw Error("React.Children.only expected to receive a single React element child.");return f}},A.Component=K,A.Fragment=p,A.Profiler=M,A.PureComponent=ut,A.StrictMode=I,A.Suspense=F,A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L,A.act=E,A.cloneElement=function(f,g,U){if(f==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+f+".");var B=pe({},f.props),$=f.key,Q=f.ref,b=f._owner;if(g!=null){if(g.ref!==void 0&&(Q=g.ref,b=ze.current),g.key!==void 0&&($=""+g.key),f.type&&f.type.defaultProps)var X=f.type.defaultProps;for(re in g)et.call(g,re)&&!Te.hasOwnProperty(re)&&(B[re]=g[re]===void 0&&X!==void 0?X[re]:g[re])}var re=arguments.length-2;if(re===1)B.children=U;else if(1<re){X=Array(re);for(var Be=0;Be<re;Be++)X[Be]=arguments[Be+2];B.children=X}return{$$typeof:h,type:f.type,key:$,ref:Q,props:B,_owner:b}},A.createContext=function(f){return f={$$typeof:V,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},f.Provider={$$typeof:O,_context:f},f.Consumer=f},A.createElement=We,A.createFactory=function(f){var g=We.bind(null,f);return g.type=f,g},A.createRef=function(){return{current:null}},A.forwardRef=function(f){return{$$typeof:Y,render:f}},A.isValidElement=yt,A.lazy=function(f){return{$$typeof:ce,_payload:{_status:-1,_result:f},_init:Le}},A.memo=function(f,g){return{$$typeof:se,type:f,compare:g===void 0?null:g}},A.startTransition=function(f){var g=S.transition;S.transition={};try{f()}finally{S.transition=g}},A.unstable_act=E,A.useCallback=function(f,g){return ae.current.useCallback(f,g)},A.useContext=function(f){return ae.current.useContext(f)},A.useDebugValue=function(){},A.useDeferredValue=function(f){return ae.current.useDeferredValue(f)},A.useEffect=function(f,g){return ae.current.useEffect(f,g)},A.useId=function(){return ae.current.useId()},A.useImperativeHandle=function(f,g,U){return ae.current.useImperativeHandle(f,g,U)},A.useInsertionEffect=function(f,g){return ae.current.useInsertionEffect(f,g)},A.useLayoutEffect=function(f,g){return ae.current.useLayoutEffect(f,g)},A.useMemo=function(f,g){return ae.current.useMemo(f,g)},A.useReducer=function(f,g,U){return ae.current.useReducer(f,g,U)},A.useRef=function(f){return ae.current.useRef(f)},A.useState=function(f){return ae.current.useState(f)},A.useSyncExternalStore=function(f,g,U){return ae.current.useSyncExternalStore(f,g,U)},A.useTransition=function(){return ae.current.useTransition()},A.version="18.3.1",A}var Eu;function Mo(){return Eu||(Eu=1,Eo.exports=Tf()),Eo.exports}var _u;function Lf(){if(_u)return gr;_u=1;var h=Mo(),D=Symbol.for("react.element"),p=Symbol.for("react.fragment"),I=Object.prototype.hasOwnProperty,M=h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,O={key:!0,ref:!0,__self:!0,__source:!0};function V(Y,F,se){var ce,Z={},q=null,he=null;se!==void 0&&(q=""+se),F.key!==void 0&&(q=""+F.key),F.ref!==void 0&&(he=F.ref);for(ce in F)I.call(F,ce)&&!O.hasOwnProperty(ce)&&(Z[ce]=F[ce]);if(Y&&Y.defaultProps)for(ce in F=Y.defaultProps,F)Z[ce]===void 0&&(Z[ce]=F[ce]);return{$$typeof:D,type:Y,key:q,ref:he,props:Z,_owner:M.current}}return gr.Fragment=p,gr.jsx=V,gr.jsxs=V,gr}var Cu;function Rf(){return Cu||(Cu=1,jo.exports=Lf()),jo.exports}var a=Rf(),_t=Mo(),Ml={},_o={exports:{}},Ue={},Co={exports:{}},zo={};var zu;function If(){return zu||(zu=1,(function(h){function D(S,L){var E=S.length;S.push(L);e:for(;0<E;){var f=E-1>>>1,g=S[f];if(0<M(g,L))S[f]=L,S[E]=g,E=f;else break e}}function p(S){return S.length===0?null:S[0]}function I(S){if(S.length===0)return null;var L=S[0],E=S.pop();if(E!==L){S[0]=E;e:for(var f=0,g=S.length,U=g>>>1;f<U;){var B=2*(f+1)-1,$=S[B],Q=B+1,b=S[Q];if(0>M($,E))Q<g&&0>M(b,$)?(S[f]=b,S[Q]=E,f=Q):(S[f]=$,S[B]=E,f=B);else if(Q<g&&0>M(b,E))S[f]=b,S[Q]=E,f=Q;else break e}}return L}function M(S,L){var E=S.sortIndex-L.sortIndex;return E!==0?E:S.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var O=performance;h.unstable_now=function(){return O.now()}}else{var V=Date,Y=V.now();h.unstable_now=function(){return V.now()-Y}}var F=[],se=[],ce=1,Z=null,q=3,he=!1,pe=!1,J=!1,K=typeof setTimeout=="function"?setTimeout:null,Je=typeof clearTimeout=="function"?clearTimeout:null,ut=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function be(S){for(var L=p(se);L!==null;){if(L.callback===null)I(se);else if(L.startTime<=S)I(se),L.sortIndex=L.expirationTime,D(F,L);else break;L=p(se)}}function Ne(S){if(J=!1,be(S),!pe)if(p(F)!==null)pe=!0,Le(et);else{var L=p(se);L!==null&&ae(Ne,L.startTime-S)}}function et(S,L){pe=!1,J&&(J=!1,Je(We),We=-1),he=!0;var E=q;try{for(be(L),Z=p(F);Z!==null&&(!(Z.expirationTime>L)||S&&!Yt());){var f=Z.callback;if(typeof f=="function"){Z.callback=null,q=Z.priorityLevel;var g=f(Z.expirationTime<=L);L=h.unstable_now(),typeof g=="function"?Z.callback=g:Z===p(F)&&I(F),be(L)}else I(F);Z=p(F)}if(Z!==null)var U=!0;else{var B=p(se);B!==null&&ae(Ne,B.startTime-L),U=!1}return U}finally{Z=null,q=E,he=!1}}var ze=!1,Te=null,We=-1,Ct=5,yt=-1;function Yt(){return!(h.unstable_now()-yt<Ct)}function ct(){if(Te!==null){var S=h.unstable_now();yt=S;var L=!0;try{L=Te(!0,S)}finally{L?Ae():(ze=!1,Te=null)}}else ze=!1}var Ae;if(typeof ut=="function")Ae=function(){ut(ct)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,ft=tt.port2;tt.port1.onmessage=ct,Ae=function(){ft.postMessage(null)}}else Ae=function(){K(ct,0)};function Le(S){Te=S,ze||(ze=!0,Ae())}function ae(S,L){We=K(function(){S(h.unstable_now())},L)}h.unstable_IdlePriority=5,h.unstable_ImmediatePriority=1,h.unstable_LowPriority=4,h.unstable_NormalPriority=3,h.unstable_Profiling=null,h.unstable_UserBlockingPriority=2,h.unstable_cancelCallback=function(S){S.callback=null},h.unstable_continueExecution=function(){pe||he||(pe=!0,Le(et))},h.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ct=0<S?Math.floor(1e3/S):5},h.unstable_getCurrentPriorityLevel=function(){return q},h.unstable_getFirstCallbackNode=function(){return p(F)},h.unstable_next=function(S){switch(q){case 1:case 2:case 3:var L=3;break;default:L=q}var E=q;q=L;try{return S()}finally{q=E}},h.unstable_pauseExecution=function(){},h.unstable_requestPaint=function(){},h.unstable_runWithPriority=function(S,L){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var E=q;q=S;try{return L()}finally{q=E}},h.unstable_scheduleCallback=function(S,L,E){var f=h.unstable_now();switch(typeof E=="object"&&E!==null?(E=E.delay,E=typeof E=="number"&&0<E?f+E:f):E=f,S){case 1:var g=-1;break;case 2:g=250;break;case 5:g=1073741823;break;case 4:g=1e4;break;default:g=5e3}return g=E+g,S={id:ce++,callback:L,priorityLevel:S,startTime:E,expirationTime:g,sortIndex:-1},E>f?(S.sortIndex=E,D(se,S),p(F)===null&&S===p(se)&&(J?(Je(We),We=-1):J=!0,ae(Ne,E-f))):(S.sortIndex=g,D(F,S),pe||he||(pe=!0,Le(et))),S},h.unstable_shouldYield=Yt,h.unstable_wrapCallback=function(S){var L=q;return function(){var E=q;q=L;try{return S.apply(this,arguments)}finally{q=E}}}})(zo)),zo}var Mu;function Df(){return Mu||(Mu=1,Co.exports=If()),Co.exports}var Pu;function Of(){if(Pu)return Ue;Pu=1;var h=Mo(),D=Df();function p(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var I=new Set,M={};function O(e,t){V(e,t),V(e+"Capture",t)}function V(e,t){for(M[e]=t,e=0;e<t.length;e++)I.add(t[e])}var Y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),F=Object.prototype.hasOwnProperty,se=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ce={},Z={};function q(e){return F.call(Z,e)?!0:F.call(ce,e)?!1:se.test(e)?Z[e]=!0:(ce[e]=!0,!1)}function he(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function pe(e,t,n,r){if(t===null||typeof t>"u"||he(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function J(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var K={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){K[e]=new J(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];K[t]=new J(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){K[e]=new J(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){K[e]=new J(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){K[e]=new J(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){K[e]=new J(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){K[e]=new J(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){K[e]=new J(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){K[e]=new J(e,5,!1,e.toLowerCase(),null,!1,!1)});var Je=/[\-:]([a-z])/g;function ut(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Je,ut);K[t]=new J(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Je,ut);K[t]=new J(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Je,ut);K[t]=new J(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){K[e]=new J(e,1,!1,e.toLowerCase(),null,!1,!1)}),K.xlinkHref=new J("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){K[e]=new J(e,1,!1,e.toLowerCase(),null,!0,!0)});function be(e,t,n,r){var l=K.hasOwnProperty(t)?K[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(pe(t,n,l,r)&&(n=null),r||l===null?q(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Ne=h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,et=Symbol.for("react.element"),ze=Symbol.for("react.portal"),Te=Symbol.for("react.fragment"),We=Symbol.for("react.strict_mode"),Ct=Symbol.for("react.profiler"),yt=Symbol.for("react.provider"),Yt=Symbol.for("react.context"),ct=Symbol.for("react.forward_ref"),Ae=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),ft=Symbol.for("react.memo"),Le=Symbol.for("react.lazy"),ae=Symbol.for("react.offscreen"),S=Symbol.iterator;function L(e){return e===null||typeof e!="object"?null:(e=S&&e[S]||e["@@iterator"],typeof e=="function"?e:null)}var E=Object.assign,f;function g(e){if(f===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);f=t&&t[1]||""}return`
`+f+e}var U=!1;function B(e,t){if(!e||U)return"";U=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(v){var r=v}Reflect.construct(e,[],t)}else{try{t.call()}catch(v){r=v}e.call(t.prototype)}else{try{throw Error()}catch(v){r=v}e()}}catch(v){if(v&&r&&typeof v.stack=="string"){for(var l=v.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,s=i.length-1;1<=o&&0<=s&&l[o]!==i[s];)s--;for(;1<=o&&0<=s;o--,s--)if(l[o]!==i[s]){if(o!==1||s!==1)do if(o--,s--,0>s||l[o]!==i[s]){var u=`
`+l[o].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=o&&0<=s);break}}}finally{U=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?g(e):""}function $(e){switch(e.tag){case 5:return g(e.type);case 16:return g("Lazy");case 13:return g("Suspense");case 19:return g("SuspenseList");case 0:case 2:case 15:return e=B(e.type,!1),e;case 11:return e=B(e.type.render,!1),e;case 1:return e=B(e.type,!0),e;default:return""}}function Q(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Te:return"Fragment";case ze:return"Portal";case Ct:return"Profiler";case We:return"StrictMode";case Ae:return"Suspense";case tt:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Yt:return(e.displayName||"Context")+".Consumer";case yt:return(e._context.displayName||"Context")+".Provider";case ct:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ft:return t=e.displayName||null,t!==null?t:Q(e.type)||"Memo";case Le:t=e._payload,e=e._init;try{return Q(e(t))}catch{}}return null}function b(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Q(t);case 8:return t===We?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function X(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function re(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Be(e){var t=re(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function xr(e){e._valueTracker||(e._valueTracker=Be(e))}function Po(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=re(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function wr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Pl(e,t){var n=t.checked;return E({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function To(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=X(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Lo(e,t){t=t.checked,t!=null&&be(e,"checked",t,!1)}function Tl(e,t){Lo(e,t);var n=X(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ll(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ll(e,t.type,X(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ro(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ll(e,t,n){(t!=="number"||wr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Rn=Array.isArray;function an(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+X(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Rl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(p(91));return E({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Io(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(p(92));if(Rn(n)){if(1<n.length)throw Error(p(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:X(n)}}function Do(e,t){var n=X(t.value),r=X(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Oo(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Fo(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Il(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Fo(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var kr,Uo=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(kr=kr||document.createElement("div"),kr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=kr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function In(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Dn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Iu=["Webkit","ms","Moz","O"];Object.keys(Dn).forEach(function(e){Iu.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Dn[t]=Dn[e]})});function Ao(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Dn.hasOwnProperty(e)&&Dn[e]?(""+t).trim():t+"px"}function Bo(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Ao(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Du=E({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dl(e,t){if(t){if(Du[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(p(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(p(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(p(61))}if(t.style!=null&&typeof t.style!="object")throw Error(p(62))}}function Ol(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fl=null;function Ul(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Al=null,un=null,cn=null;function Vo(e){if(e=rr(e)){if(typeof Al!="function")throw Error(p(280));var t=e.stateNode;t&&(t=Qr(t),Al(e.stateNode,e.type,t))}}function Ho(e){un?cn?cn.push(e):cn=[e]:un=e}function $o(){if(un){var e=un,t=cn;if(cn=un=null,Vo(e),t)for(e=0;e<t.length;e++)Vo(t[e])}}function Qo(e,t){return e(t)}function Wo(){}var Bl=!1;function Ko(e,t,n){if(Bl)return e(t,n);Bl=!0;try{return Qo(e,t,n)}finally{Bl=!1,(un!==null||cn!==null)&&(Wo(),$o())}}function On(e,t){var n=e.stateNode;if(n===null)return null;var r=Qr(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(p(231,t,typeof n));return n}var Vl=!1;if(Y)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Vl=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{Vl=!1}function Ou(e,t,n,r,l,i,o,s,u){var v=Array.prototype.slice.call(arguments,3);try{t.apply(n,v)}catch(x){this.onError(x)}}var Un=!1,Sr=null,Nr=!1,Hl=null,Fu={onError:function(e){Un=!0,Sr=e}};function Uu(e,t,n,r,l,i,o,s,u){Un=!1,Sr=null,Ou.apply(Fu,arguments)}function Au(e,t,n,r,l,i,o,s,u){if(Uu.apply(this,arguments),Un){if(Un){var v=Sr;Un=!1,Sr=null}else throw Error(p(198));Nr||(Nr=!0,Hl=v)}}function Xt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Yo(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Xo(e){if(Xt(e)!==e)throw Error(p(188))}function Bu(e){var t=e.alternate;if(!t){if(t=Xt(e),t===null)throw Error(p(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Xo(l),e;if(i===r)return Xo(l),t;i=i.sibling}throw Error(p(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,s=l.child;s;){if(s===n){o=!0,n=l,r=i;break}if(s===r){o=!0,r=l,n=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===n){o=!0,n=i,r=l;break}if(s===r){o=!0,r=i,n=l;break}s=s.sibling}if(!o)throw Error(p(189))}}if(n.alternate!==r)throw Error(p(190))}if(n.tag!==3)throw Error(p(188));return n.stateNode.current===n?e:t}function Go(e){return e=Bu(e),e!==null?Zo(e):null}function Zo(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Zo(e);if(t!==null)return t;e=e.sibling}return null}var qo=D.unstable_scheduleCallback,Jo=D.unstable_cancelCallback,Vu=D.unstable_shouldYield,Hu=D.unstable_requestPaint,fe=D.unstable_now,$u=D.unstable_getCurrentPriorityLevel,$l=D.unstable_ImmediatePriority,bo=D.unstable_UserBlockingPriority,jr=D.unstable_NormalPriority,Qu=D.unstable_LowPriority,es=D.unstable_IdlePriority,Er=null,dt=null;function Wu(e){if(dt&&typeof dt.onCommitFiberRoot=="function")try{dt.onCommitFiberRoot(Er,e,void 0,(e.current.flags&128)===128)}catch{}}var nt=Math.clz32?Math.clz32:Xu,Ku=Math.log,Yu=Math.LN2;function Xu(e){return e>>>=0,e===0?32:31-(Ku(e)/Yu|0)|0}var _r=64,Cr=4194304;function An(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function zr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~l;s!==0?r=An(s):(i&=o,i!==0&&(r=An(i)))}else o=n&~l,o!==0?r=An(o):i!==0&&(r=An(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-nt(t),l=1<<n,r|=e[n],t&=~l;return r}function Gu(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zu(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-nt(i),s=1<<o,u=l[o];u===-1?((s&n)===0||(s&r)!==0)&&(l[o]=Gu(s,t)):u<=t&&(e.expiredLanes|=s),i&=~s}}function Ql(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ts(){var e=_r;return _r<<=1,(_r&4194240)===0&&(_r=64),e}function Wl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Bn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-nt(t),e[t]=n}function qu(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-nt(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function Kl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-nt(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var G=0;function ns(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var rs,Yl,ls,is,os,Xl=!1,Mr=[],zt=null,Mt=null,Pt=null,Vn=new Map,Hn=new Map,Tt=[],Ju="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ss(e,t){switch(e){case"focusin":case"focusout":zt=null;break;case"dragenter":case"dragleave":Mt=null;break;case"mouseover":case"mouseout":Pt=null;break;case"pointerover":case"pointerout":Vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hn.delete(t.pointerId)}}function $n(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=rr(t),t!==null&&Yl(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function bu(e,t,n,r,l){switch(t){case"focusin":return zt=$n(zt,e,t,n,r,l),!0;case"dragenter":return Mt=$n(Mt,e,t,n,r,l),!0;case"mouseover":return Pt=$n(Pt,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return Vn.set(i,$n(Vn.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,Hn.set(i,$n(Hn.get(i)||null,e,t,n,r,l)),!0}return!1}function as(e){var t=Gt(e.target);if(t!==null){var n=Xt(t);if(n!==null){if(t=n.tag,t===13){if(t=Yo(n),t!==null){e.blockedOn=t,os(e.priority,function(){ls(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Zl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Fl=r,n.target.dispatchEvent(r),Fl=null}else return t=rr(n),t!==null&&Yl(t),e.blockedOn=n,!1;t.shift()}return!0}function us(e,t,n){Pr(e)&&n.delete(t)}function ec(){Xl=!1,zt!==null&&Pr(zt)&&(zt=null),Mt!==null&&Pr(Mt)&&(Mt=null),Pt!==null&&Pr(Pt)&&(Pt=null),Vn.forEach(us),Hn.forEach(us)}function Qn(e,t){e.blockedOn===t&&(e.blockedOn=null,Xl||(Xl=!0,D.unstable_scheduleCallback(D.unstable_NormalPriority,ec)))}function Wn(e){function t(l){return Qn(l,e)}if(0<Mr.length){Qn(Mr[0],e);for(var n=1;n<Mr.length;n++){var r=Mr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(zt!==null&&Qn(zt,e),Mt!==null&&Qn(Mt,e),Pt!==null&&Qn(Pt,e),Vn.forEach(t),Hn.forEach(t),n=0;n<Tt.length;n++)r=Tt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Tt.length&&(n=Tt[0],n.blockedOn===null);)as(n),n.blockedOn===null&&Tt.shift()}var fn=Ne.ReactCurrentBatchConfig,Tr=!0;function tc(e,t,n,r){var l=G,i=fn.transition;fn.transition=null;try{G=1,Gl(e,t,n,r)}finally{G=l,fn.transition=i}}function nc(e,t,n,r){var l=G,i=fn.transition;fn.transition=null;try{G=4,Gl(e,t,n,r)}finally{G=l,fn.transition=i}}function Gl(e,t,n,r){if(Tr){var l=Zl(e,t,n,r);if(l===null)pi(e,t,r,Lr,n),ss(e,r);else if(bu(l,e,t,n,r))r.stopPropagation();else if(ss(e,r),t&4&&-1<Ju.indexOf(e)){for(;l!==null;){var i=rr(l);if(i!==null&&rs(i),i=Zl(e,t,n,r),i===null&&pi(e,t,r,Lr,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else pi(e,t,r,null,n)}}var Lr=null;function Zl(e,t,n,r){if(Lr=null,e=Ul(r),e=Gt(e),e!==null)if(t=Xt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Yo(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Lr=e,null}function cs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($u()){case $l:return 1;case bo:return 4;case jr:case Qu:return 16;case es:return 536870912;default:return 16}default:return 16}}var Lt=null,ql=null,Rr=null;function fs(){if(Rr)return Rr;var e,t=ql,n=t.length,r,l="value"in Lt?Lt.value:Lt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return Rr=l.slice(e,1<r?1-r:void 0)}function Ir(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dr(){return!0}function ds(){return!1}function Ve(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Dr:ds,this.isPropagationStopped=ds,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Dr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Dr)},persist:function(){},isPersistent:Dr}),t}var dn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jl=Ve(dn),Kn=E({},dn,{view:0,detail:0}),rc=Ve(Kn),bl,ei,Yn,Or=E({},Kn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ni,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Yn&&(Yn&&e.type==="mousemove"?(bl=e.screenX-Yn.screenX,ei=e.screenY-Yn.screenY):ei=bl=0,Yn=e),bl)},movementY:function(e){return"movementY"in e?e.movementY:ei}}),ps=Ve(Or),lc=E({},Or,{dataTransfer:0}),ic=Ve(lc),oc=E({},Kn,{relatedTarget:0}),ti=Ve(oc),sc=E({},dn,{animationName:0,elapsedTime:0,pseudoElement:0}),ac=Ve(sc),uc=E({},dn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cc=Ve(uc),fc=E({},dn,{data:0}),ms=Ve(fc),dc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mc[e])?!!t[e]:!1}function ni(){return hc}var vc=E({},Kn,{key:function(e){if(e.key){var t=dc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ir(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ni,charCode:function(e){return e.type==="keypress"?Ir(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ir(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yc=Ve(vc),gc=E({},Or,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hs=Ve(gc),xc=E({},Kn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ni}),wc=Ve(xc),kc=E({},dn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Sc=Ve(kc),Nc=E({},Or,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jc=Ve(Nc),Ec=[9,13,27,32],ri=Y&&"CompositionEvent"in window,Xn=null;Y&&"documentMode"in document&&(Xn=document.documentMode);var _c=Y&&"TextEvent"in window&&!Xn,vs=Y&&(!ri||Xn&&8<Xn&&11>=Xn),ys=" ",gs=!1;function xs(e,t){switch(e){case"keyup":return Ec.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ws(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var pn=!1;function Cc(e,t){switch(e){case"compositionend":return ws(t);case"keypress":return t.which!==32?null:(gs=!0,ys);case"textInput":return e=t.data,e===ys&&gs?null:e;default:return null}}function zc(e,t){if(pn)return e==="compositionend"||!ri&&xs(e,t)?(e=fs(),Rr=ql=Lt=null,pn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return vs&&t.locale!=="ko"?null:t.data;default:return null}}var Mc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ks(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Mc[e.type]:t==="textarea"}function Ss(e,t,n,r){Ho(r),t=Vr(t,"onChange"),0<t.length&&(n=new Jl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Gn=null,Zn=null;function Pc(e){Bs(e,0)}function Fr(e){var t=gn(e);if(Po(t))return e}function Tc(e,t){if(e==="change")return t}var Ns=!1;if(Y){var li;if(Y){var ii="oninput"in document;if(!ii){var js=document.createElement("div");js.setAttribute("oninput","return;"),ii=typeof js.oninput=="function"}li=ii}else li=!1;Ns=li&&(!document.documentMode||9<document.documentMode)}function Es(){Gn&&(Gn.detachEvent("onpropertychange",_s),Zn=Gn=null)}function _s(e){if(e.propertyName==="value"&&Fr(Zn)){var t=[];Ss(t,Zn,e,Ul(e)),Ko(Pc,t)}}function Lc(e,t,n){e==="focusin"?(Es(),Gn=t,Zn=n,Gn.attachEvent("onpropertychange",_s)):e==="focusout"&&Es()}function Rc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fr(Zn)}function Ic(e,t){if(e==="click")return Fr(t)}function Dc(e,t){if(e==="input"||e==="change")return Fr(t)}function Oc(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var rt=typeof Object.is=="function"?Object.is:Oc;function qn(e,t){if(rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!F.call(t,l)||!rt(e[l],t[l]))return!1}return!0}function Cs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zs(e,t){var n=Cs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cs(n)}}function Ms(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ms(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ps(){for(var e=window,t=wr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=wr(e.document)}return t}function oi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Fc(e){var t=Ps(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ms(n.ownerDocument.documentElement,n)){if(r!==null&&oi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=zs(n,i);var o=zs(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Uc=Y&&"documentMode"in document&&11>=document.documentMode,mn=null,si=null,Jn=null,ai=!1;function Ts(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ai||mn==null||mn!==wr(r)||(r=mn,"selectionStart"in r&&oi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Jn&&qn(Jn,r)||(Jn=r,r=Vr(si,"onSelect"),0<r.length&&(t=new Jl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=mn)))}function Ur(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var hn={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionend:Ur("Transition","TransitionEnd")},ui={},Ls={};Y&&(Ls=document.createElement("div").style,"AnimationEvent"in window||(delete hn.animationend.animation,delete hn.animationiteration.animation,delete hn.animationstart.animation),"TransitionEvent"in window||delete hn.transitionend.transition);function Ar(e){if(ui[e])return ui[e];if(!hn[e])return e;var t=hn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ls)return ui[e]=t[n];return e}var Rs=Ar("animationend"),Is=Ar("animationiteration"),Ds=Ar("animationstart"),Os=Ar("transitionend"),Fs=new Map,Us="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Rt(e,t){Fs.set(e,t),O(t,[e])}for(var ci=0;ci<Us.length;ci++){var fi=Us[ci],Ac=fi.toLowerCase(),Bc=fi[0].toUpperCase()+fi.slice(1);Rt(Ac,"on"+Bc)}Rt(Rs,"onAnimationEnd"),Rt(Is,"onAnimationIteration"),Rt(Ds,"onAnimationStart"),Rt("dblclick","onDoubleClick"),Rt("focusin","onFocus"),Rt("focusout","onBlur"),Rt(Os,"onTransitionEnd"),V("onMouseEnter",["mouseout","mouseover"]),V("onMouseLeave",["mouseout","mouseover"]),V("onPointerEnter",["pointerout","pointerover"]),V("onPointerLeave",["pointerout","pointerover"]),O("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),O("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),O("onBeforeInput",["compositionend","keypress","textInput","paste"]),O("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),O("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),O("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vc=new Set("cancel close invalid load scroll toggle".split(" ").concat(bn));function As(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Au(r,t,void 0,e),e.currentTarget=null}function Bs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],u=s.instance,v=s.currentTarget;if(s=s.listener,u!==i&&l.isPropagationStopped())break e;As(l,s,v),i=u}else for(o=0;o<r.length;o++){if(s=r[o],u=s.instance,v=s.currentTarget,s=s.listener,u!==i&&l.isPropagationStopped())break e;As(l,s,v),i=u}}}if(Nr)throw e=Hl,Nr=!1,Hl=null,e}function te(e,t){var n=t[xi];n===void 0&&(n=t[xi]=new Set);var r=e+"__bubble";n.has(r)||(Vs(t,e,2,!1),n.add(r))}function di(e,t,n){var r=0;t&&(r|=4),Vs(n,e,r,t)}var Br="_reactListening"+Math.random().toString(36).slice(2);function er(e){if(!e[Br]){e[Br]=!0,I.forEach(function(n){n!=="selectionchange"&&(Vc.has(n)||di(n,!1,e),di(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Br]||(t[Br]=!0,di("selectionchange",!1,t))}}function Vs(e,t,n,r){switch(cs(t)){case 1:var l=tc;break;case 4:l=nc;break;default:l=Gl}n=l.bind(null,t,n,e),l=void 0,!Vl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function pi(e,t,n,r,l){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===l||u.nodeType===8&&u.parentNode===l))return;o=o.return}for(;s!==null;){if(o=Gt(s),o===null)return;if(u=o.tag,u===5||u===6){r=i=o;continue e}s=s.parentNode}}r=r.return}Ko(function(){var v=i,x=Ul(n),w=[];e:{var y=Fs.get(e);if(y!==void 0){var N=Jl,_=e;switch(e){case"keypress":if(Ir(n)===0)break e;case"keydown":case"keyup":N=yc;break;case"focusin":_="focus",N=ti;break;case"focusout":_="blur",N=ti;break;case"beforeblur":case"afterblur":N=ti;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=ps;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=ic;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=wc;break;case Rs:case Is:case Ds:N=ac;break;case Os:N=Sc;break;case"scroll":N=rc;break;case"wheel":N=jc;break;case"copy":case"cut":case"paste":N=cc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=hs}var C=(t&4)!==0,de=!C&&e==="scroll",d=C?y!==null?y+"Capture":null:y;C=[];for(var c=v,m;c!==null;){m=c;var k=m.stateNode;if(m.tag===5&&k!==null&&(m=k,d!==null&&(k=On(c,d),k!=null&&C.push(tr(c,k,m)))),de)break;c=c.return}0<C.length&&(y=new N(y,_,null,n,x),w.push({event:y,listeners:C}))}}if((t&7)===0){e:{if(y=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",y&&n!==Fl&&(_=n.relatedTarget||n.fromElement)&&(Gt(_)||_[gt]))break e;if((N||y)&&(y=x.window===x?x:(y=x.ownerDocument)?y.defaultView||y.parentWindow:window,N?(_=n.relatedTarget||n.toElement,N=v,_=_?Gt(_):null,_!==null&&(de=Xt(_),_!==de||_.tag!==5&&_.tag!==6)&&(_=null)):(N=null,_=v),N!==_)){if(C=ps,k="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(C=hs,k="onPointerLeave",d="onPointerEnter",c="pointer"),de=N==null?y:gn(N),m=_==null?y:gn(_),y=new C(k,c+"leave",N,n,x),y.target=de,y.relatedTarget=m,k=null,Gt(x)===v&&(C=new C(d,c+"enter",_,n,x),C.target=m,C.relatedTarget=de,k=C),de=k,N&&_)t:{for(C=N,d=_,c=0,m=C;m;m=vn(m))c++;for(m=0,k=d;k;k=vn(k))m++;for(;0<c-m;)C=vn(C),c--;for(;0<m-c;)d=vn(d),m--;for(;c--;){if(C===d||d!==null&&C===d.alternate)break t;C=vn(C),d=vn(d)}C=null}else C=null;N!==null&&Hs(w,y,N,C,!1),_!==null&&de!==null&&Hs(w,de,_,C,!0)}}e:{if(y=v?gn(v):window,N=y.nodeName&&y.nodeName.toLowerCase(),N==="select"||N==="input"&&y.type==="file")var z=Tc;else if(ks(y))if(Ns)z=Dc;else{z=Rc;var P=Lc}else(N=y.nodeName)&&N.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(z=Ic);if(z&&(z=z(e,v))){Ss(w,z,n,x);break e}P&&P(e,y,v),e==="focusout"&&(P=y._wrapperState)&&P.controlled&&y.type==="number"&&Ll(y,"number",y.value)}switch(P=v?gn(v):window,e){case"focusin":(ks(P)||P.contentEditable==="true")&&(mn=P,si=v,Jn=null);break;case"focusout":Jn=si=mn=null;break;case"mousedown":ai=!0;break;case"contextmenu":case"mouseup":case"dragend":ai=!1,Ts(w,n,x);break;case"selectionchange":if(Uc)break;case"keydown":case"keyup":Ts(w,n,x)}var T;if(ri)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else pn?xs(e,n)&&(R="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(vs&&n.locale!=="ko"&&(pn||R!=="onCompositionStart"?R==="onCompositionEnd"&&pn&&(T=fs()):(Lt=x,ql="value"in Lt?Lt.value:Lt.textContent,pn=!0)),P=Vr(v,R),0<P.length&&(R=new ms(R,e,null,n,x),w.push({event:R,listeners:P}),T?R.data=T:(T=ws(n),T!==null&&(R.data=T)))),(T=_c?Cc(e,n):zc(e,n))&&(v=Vr(v,"onBeforeInput"),0<v.length&&(x=new ms("onBeforeInput","beforeinput",null,n,x),w.push({event:x,listeners:v}),x.data=T))}Bs(w,t)})}function tr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Vr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=On(e,n),i!=null&&r.unshift(tr(e,i,l)),i=On(e,t),i!=null&&r.push(tr(e,i,l))),e=e.return}return r}function vn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Hs(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var s=n,u=s.alternate,v=s.stateNode;if(u!==null&&u===r)break;s.tag===5&&v!==null&&(s=v,l?(u=On(n,i),u!=null&&o.unshift(tr(n,u,s))):l||(u=On(n,i),u!=null&&o.push(tr(n,u,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Hc=/\r\n?/g,$c=/\u0000|\uFFFD/g;function $s(e){return(typeof e=="string"?e:""+e).replace(Hc,`
`).replace($c,"")}function Hr(e,t,n){if(t=$s(t),$s(e)!==t&&n)throw Error(p(425))}function $r(){}var mi=null,hi=null;function vi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var yi=typeof setTimeout=="function"?setTimeout:void 0,Qc=typeof clearTimeout=="function"?clearTimeout:void 0,Qs=typeof Promise=="function"?Promise:void 0,Wc=typeof queueMicrotask=="function"?queueMicrotask:typeof Qs<"u"?function(e){return Qs.resolve(null).then(e).catch(Kc)}:yi;function Kc(e){setTimeout(function(){throw e})}function gi(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Wn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Wn(t)}function It(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ws(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var yn=Math.random().toString(36).slice(2),pt="__reactFiber$"+yn,nr="__reactProps$"+yn,gt="__reactContainer$"+yn,xi="__reactEvents$"+yn,Yc="__reactListeners$"+yn,Xc="__reactHandles$"+yn;function Gt(e){var t=e[pt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gt]||n[pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ws(e);e!==null;){if(n=e[pt])return n;e=Ws(e)}return t}e=n,n=e.parentNode}return null}function rr(e){return e=e[pt]||e[gt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function gn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(p(33))}function Qr(e){return e[nr]||null}var wi=[],xn=-1;function Dt(e){return{current:e}}function ne(e){0>xn||(e.current=wi[xn],wi[xn]=null,xn--)}function ee(e,t){xn++,wi[xn]=e.current,e.current=t}var Ot={},je=Dt(Ot),Re=Dt(!1),Zt=Ot;function wn(e,t){var n=e.type.contextTypes;if(!n)return Ot;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Ie(e){return e=e.childContextTypes,e!=null}function Wr(){ne(Re),ne(je)}function Ks(e,t,n){if(je.current!==Ot)throw Error(p(168));ee(je,t),ee(Re,n)}function Ys(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(p(108,b(e)||"Unknown",l));return E({},n,r)}function Kr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ot,Zt=je.current,ee(je,e),ee(Re,Re.current),!0}function Xs(e,t,n){var r=e.stateNode;if(!r)throw Error(p(169));n?(e=Ys(e,t,Zt),r.__reactInternalMemoizedMergedChildContext=e,ne(Re),ne(je),ee(je,e)):ne(Re),ee(Re,n)}var xt=null,Yr=!1,ki=!1;function Gs(e){xt===null?xt=[e]:xt.push(e)}function Gc(e){Yr=!0,Gs(e)}function Ft(){if(!ki&&xt!==null){ki=!0;var e=0,t=G;try{var n=xt;for(G=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}xt=null,Yr=!1}catch(l){throw xt!==null&&(xt=xt.slice(e+1)),qo($l,Ft),l}finally{G=t,ki=!1}}return null}var kn=[],Sn=0,Xr=null,Gr=0,Ke=[],Ye=0,qt=null,wt=1,kt="";function Jt(e,t){kn[Sn++]=Gr,kn[Sn++]=Xr,Xr=e,Gr=t}function Zs(e,t,n){Ke[Ye++]=wt,Ke[Ye++]=kt,Ke[Ye++]=qt,qt=e;var r=wt;e=kt;var l=32-nt(r)-1;r&=~(1<<l),n+=1;var i=32-nt(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,wt=1<<32-nt(t)+l|n<<l|r,kt=i+e}else wt=1<<i|n<<l|r,kt=e}function Si(e){e.return!==null&&(Jt(e,1),Zs(e,1,0))}function Ni(e){for(;e===Xr;)Xr=kn[--Sn],kn[Sn]=null,Gr=kn[--Sn],kn[Sn]=null;for(;e===qt;)qt=Ke[--Ye],Ke[Ye]=null,kt=Ke[--Ye],Ke[Ye]=null,wt=Ke[--Ye],Ke[Ye]=null}var He=null,$e=null,le=!1,lt=null;function qs(e,t){var n=qe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Js(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,He=e,$e=It(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,He=e,$e=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=qt!==null?{id:wt,overflow:kt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=qe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,He=e,$e=null,!0):!1;default:return!1}}function ji(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ei(e){if(le){var t=$e;if(t){var n=t;if(!Js(e,t)){if(ji(e))throw Error(p(418));t=It(n.nextSibling);var r=He;t&&Js(e,t)?qs(r,n):(e.flags=e.flags&-4097|2,le=!1,He=e)}}else{if(ji(e))throw Error(p(418));e.flags=e.flags&-4097|2,le=!1,He=e}}}function bs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;He=e}function Zr(e){if(e!==He)return!1;if(!le)return bs(e),le=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!vi(e.type,e.memoizedProps)),t&&(t=$e)){if(ji(e))throw ea(),Error(p(418));for(;t;)qs(e,t),t=It(t.nextSibling)}if(bs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(p(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){$e=It(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}$e=null}}else $e=He?It(e.stateNode.nextSibling):null;return!0}function ea(){for(var e=$e;e;)e=It(e.nextSibling)}function Nn(){$e=He=null,le=!1}function _i(e){lt===null?lt=[e]:lt.push(e)}var Zc=Ne.ReactCurrentBatchConfig;function lr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(p(309));var r=n.stateNode}if(!r)throw Error(p(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var s=l.refs;o===null?delete s[i]:s[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(p(284));if(!n._owner)throw Error(p(290,e))}return e}function qr(e,t){throw e=Object.prototype.toString.call(t),Error(p(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ta(e){var t=e._init;return t(e._payload)}function na(e){function t(d,c){if(e){var m=d.deletions;m===null?(d.deletions=[c],d.flags|=16):m.push(c)}}function n(d,c){if(!e)return null;for(;c!==null;)t(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function l(d,c){return d=Wt(d,c),d.index=0,d.sibling=null,d}function i(d,c,m){return d.index=m,e?(m=d.alternate,m!==null?(m=m.index,m<c?(d.flags|=2,c):m):(d.flags|=2,c)):(d.flags|=1048576,c)}function o(d){return e&&d.alternate===null&&(d.flags|=2),d}function s(d,c,m,k){return c===null||c.tag!==6?(c=go(m,d.mode,k),c.return=d,c):(c=l(c,m),c.return=d,c)}function u(d,c,m,k){var z=m.type;return z===Te?x(d,c,m.props.children,k,m.key):c!==null&&(c.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===Le&&ta(z)===c.type)?(k=l(c,m.props),k.ref=lr(d,c,m),k.return=d,k):(k=kl(m.type,m.key,m.props,null,d.mode,k),k.ref=lr(d,c,m),k.return=d,k)}function v(d,c,m,k){return c===null||c.tag!==4||c.stateNode.containerInfo!==m.containerInfo||c.stateNode.implementation!==m.implementation?(c=xo(m,d.mode,k),c.return=d,c):(c=l(c,m.children||[]),c.return=d,c)}function x(d,c,m,k,z){return c===null||c.tag!==7?(c=sn(m,d.mode,k,z),c.return=d,c):(c=l(c,m),c.return=d,c)}function w(d,c,m){if(typeof c=="string"&&c!==""||typeof c=="number")return c=go(""+c,d.mode,m),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case et:return m=kl(c.type,c.key,c.props,null,d.mode,m),m.ref=lr(d,null,c),m.return=d,m;case ze:return c=xo(c,d.mode,m),c.return=d,c;case Le:var k=c._init;return w(d,k(c._payload),m)}if(Rn(c)||L(c))return c=sn(c,d.mode,m,null),c.return=d,c;qr(d,c)}return null}function y(d,c,m,k){var z=c!==null?c.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return z!==null?null:s(d,c,""+m,k);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case et:return m.key===z?u(d,c,m,k):null;case ze:return m.key===z?v(d,c,m,k):null;case Le:return z=m._init,y(d,c,z(m._payload),k)}if(Rn(m)||L(m))return z!==null?null:x(d,c,m,k,null);qr(d,m)}return null}function N(d,c,m,k,z){if(typeof k=="string"&&k!==""||typeof k=="number")return d=d.get(m)||null,s(c,d,""+k,z);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case et:return d=d.get(k.key===null?m:k.key)||null,u(c,d,k,z);case ze:return d=d.get(k.key===null?m:k.key)||null,v(c,d,k,z);case Le:var P=k._init;return N(d,c,m,P(k._payload),z)}if(Rn(k)||L(k))return d=d.get(m)||null,x(c,d,k,z,null);qr(c,k)}return null}function _(d,c,m,k){for(var z=null,P=null,T=c,R=c=0,we=null;T!==null&&R<m.length;R++){T.index>R?(we=T,T=null):we=T.sibling;var W=y(d,T,m[R],k);if(W===null){T===null&&(T=we);break}e&&T&&W.alternate===null&&t(d,T),c=i(W,c,R),P===null?z=W:P.sibling=W,P=W,T=we}if(R===m.length)return n(d,T),le&&Jt(d,R),z;if(T===null){for(;R<m.length;R++)T=w(d,m[R],k),T!==null&&(c=i(T,c,R),P===null?z=T:P.sibling=T,P=T);return le&&Jt(d,R),z}for(T=r(d,T);R<m.length;R++)we=N(T,d,R,m[R],k),we!==null&&(e&&we.alternate!==null&&T.delete(we.key===null?R:we.key),c=i(we,c,R),P===null?z=we:P.sibling=we,P=we);return e&&T.forEach(function(Kt){return t(d,Kt)}),le&&Jt(d,R),z}function C(d,c,m,k){var z=L(m);if(typeof z!="function")throw Error(p(150));if(m=z.call(m),m==null)throw Error(p(151));for(var P=z=null,T=c,R=c=0,we=null,W=m.next();T!==null&&!W.done;R++,W=m.next()){T.index>R?(we=T,T=null):we=T.sibling;var Kt=y(d,T,W.value,k);if(Kt===null){T===null&&(T=we);break}e&&T&&Kt.alternate===null&&t(d,T),c=i(Kt,c,R),P===null?z=Kt:P.sibling=Kt,P=Kt,T=we}if(W.done)return n(d,T),le&&Jt(d,R),z;if(T===null){for(;!W.done;R++,W=m.next())W=w(d,W.value,k),W!==null&&(c=i(W,c,R),P===null?z=W:P.sibling=W,P=W);return le&&Jt(d,R),z}for(T=r(d,T);!W.done;R++,W=m.next())W=N(T,d,R,W.value,k),W!==null&&(e&&W.alternate!==null&&T.delete(W.key===null?R:W.key),c=i(W,c,R),P===null?z=W:P.sibling=W,P=W);return e&&T.forEach(function(Pf){return t(d,Pf)}),le&&Jt(d,R),z}function de(d,c,m,k){if(typeof m=="object"&&m!==null&&m.type===Te&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case et:e:{for(var z=m.key,P=c;P!==null;){if(P.key===z){if(z=m.type,z===Te){if(P.tag===7){n(d,P.sibling),c=l(P,m.props.children),c.return=d,d=c;break e}}else if(P.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===Le&&ta(z)===P.type){n(d,P.sibling),c=l(P,m.props),c.ref=lr(d,P,m),c.return=d,d=c;break e}n(d,P);break}else t(d,P);P=P.sibling}m.type===Te?(c=sn(m.props.children,d.mode,k,m.key),c.return=d,d=c):(k=kl(m.type,m.key,m.props,null,d.mode,k),k.ref=lr(d,c,m),k.return=d,d=k)}return o(d);case ze:e:{for(P=m.key;c!==null;){if(c.key===P)if(c.tag===4&&c.stateNode.containerInfo===m.containerInfo&&c.stateNode.implementation===m.implementation){n(d,c.sibling),c=l(c,m.children||[]),c.return=d,d=c;break e}else{n(d,c);break}else t(d,c);c=c.sibling}c=xo(m,d.mode,k),c.return=d,d=c}return o(d);case Le:return P=m._init,de(d,c,P(m._payload),k)}if(Rn(m))return _(d,c,m,k);if(L(m))return C(d,c,m,k);qr(d,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,c!==null&&c.tag===6?(n(d,c.sibling),c=l(c,m),c.return=d,d=c):(n(d,c),c=go(m,d.mode,k),c.return=d,d=c),o(d)):n(d,c)}return de}var jn=na(!0),ra=na(!1),Jr=Dt(null),br=null,En=null,Ci=null;function zi(){Ci=En=br=null}function Mi(e){var t=Jr.current;ne(Jr),e._currentValue=t}function Pi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function _n(e,t){br=e,Ci=En=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(De=!0),e.firstContext=null)}function Xe(e){var t=e._currentValue;if(Ci!==e)if(e={context:e,memoizedValue:t,next:null},En===null){if(br===null)throw Error(p(308));En=e,br.dependencies={lanes:0,firstContext:e}}else En=En.next=e;return t}var bt=null;function Ti(e){bt===null?bt=[e]:bt.push(e)}function la(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Ti(t)):(n.next=l.next,l.next=n),t.interleaved=n,St(e,r)}function St(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ut=!1;function Li(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ia(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Nt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function At(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(H&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,St(e,n)}return l=r.interleaved,l===null?(t.next=t,Ti(r)):(t.next=l.next,l.next=t),r.interleaved=t,St(e,n)}function el(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Kl(e,n)}}function oa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function tl(e,t,n,r){var l=e.updateQueue;Ut=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var u=s,v=u.next;u.next=null,o===null?i=v:o.next=v,o=u;var x=e.alternate;x!==null&&(x=x.updateQueue,s=x.lastBaseUpdate,s!==o&&(s===null?x.firstBaseUpdate=v:s.next=v,x.lastBaseUpdate=u))}if(i!==null){var w=l.baseState;o=0,x=v=u=null,s=i;do{var y=s.lane,N=s.eventTime;if((r&y)===y){x!==null&&(x=x.next={eventTime:N,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var _=e,C=s;switch(y=t,N=n,C.tag){case 1:if(_=C.payload,typeof _=="function"){w=_.call(N,w,y);break e}w=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=C.payload,y=typeof _=="function"?_.call(N,w,y):_,y==null)break e;w=E({},w,y);break e;case 2:Ut=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,y=l.effects,y===null?l.effects=[s]:y.push(s))}else N={eventTime:N,lane:y,tag:s.tag,payload:s.payload,callback:s.callback,next:null},x===null?(v=x=N,u=w):x=x.next=N,o|=y;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;y=s,s=y.next,y.next=null,l.lastBaseUpdate=y,l.shared.pending=null}}while(!0);if(x===null&&(u=w),l.baseState=u,l.firstBaseUpdate=v,l.lastBaseUpdate=x,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);nn|=o,e.lanes=o,e.memoizedState=w}}function sa(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(p(191,l));l.call(r)}}}var ir={},mt=Dt(ir),or=Dt(ir),sr=Dt(ir);function en(e){if(e===ir)throw Error(p(174));return e}function Ri(e,t){switch(ee(sr,t),ee(or,e),ee(mt,ir),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Il(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Il(t,e)}ne(mt),ee(mt,t)}function Cn(){ne(mt),ne(or),ne(sr)}function aa(e){en(sr.current);var t=en(mt.current),n=Il(t,e.type);t!==n&&(ee(or,e),ee(mt,n))}function Ii(e){or.current===e&&(ne(mt),ne(or))}var ie=Dt(0);function nl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Di=[];function Oi(){for(var e=0;e<Di.length;e++)Di[e]._workInProgressVersionPrimary=null;Di.length=0}var rl=Ne.ReactCurrentDispatcher,Fi=Ne.ReactCurrentBatchConfig,tn=0,oe=null,ve=null,ge=null,ll=!1,ar=!1,ur=0,qc=0;function Ee(){throw Error(p(321))}function Ui(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!rt(e[n],t[n]))return!1;return!0}function Ai(e,t,n,r,l,i){if(tn=i,oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,rl.current=e===null||e.memoizedState===null?tf:nf,e=n(r,l),ar){i=0;do{if(ar=!1,ur=0,25<=i)throw Error(p(301));i+=1,ge=ve=null,t.updateQueue=null,rl.current=rf,e=n(r,l)}while(ar)}if(rl.current=sl,t=ve!==null&&ve.next!==null,tn=0,ge=ve=oe=null,ll=!1,t)throw Error(p(300));return e}function Bi(){var e=ur!==0;return ur=0,e}function ht(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ge===null?oe.memoizedState=ge=e:ge=ge.next=e,ge}function Ge(){if(ve===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=ve.next;var t=ge===null?oe.memoizedState:ge.next;if(t!==null)ge=t,ve=e;else{if(e===null)throw Error(p(310));ve=e,e={memoizedState:ve.memoizedState,baseState:ve.baseState,baseQueue:ve.baseQueue,queue:ve.queue,next:null},ge===null?oe.memoizedState=ge=e:ge=ge.next=e}return ge}function cr(e,t){return typeof t=="function"?t(e):t}function Vi(e){var t=Ge(),n=t.queue;if(n===null)throw Error(p(311));n.lastRenderedReducer=e;var r=ve,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var s=o=null,u=null,v=i;do{var x=v.lane;if((tn&x)===x)u!==null&&(u=u.next={lane:0,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),r=v.hasEagerState?v.eagerState:e(r,v.action);else{var w={lane:x,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null};u===null?(s=u=w,o=r):u=u.next=w,oe.lanes|=x,nn|=x}v=v.next}while(v!==null&&v!==i);u===null?o=r:u.next=s,rt(r,t.memoizedState)||(De=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,oe.lanes|=i,nn|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Hi(e){var t=Ge(),n=t.queue;if(n===null)throw Error(p(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);rt(i,t.memoizedState)||(De=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function ua(){}function ca(e,t){var n=oe,r=Ge(),l=t(),i=!rt(r.memoizedState,l);if(i&&(r.memoizedState=l,De=!0),r=r.queue,$i(pa.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||ge!==null&&ge.memoizedState.tag&1){if(n.flags|=2048,fr(9,da.bind(null,n,r,l,t),void 0,null),xe===null)throw Error(p(349));(tn&30)!==0||fa(n,t,l)}return l}function fa(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=oe.updateQueue,t===null?(t={lastEffect:null,stores:null},oe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function da(e,t,n,r){t.value=n,t.getSnapshot=r,ma(t)&&ha(e)}function pa(e,t,n){return n(function(){ma(t)&&ha(e)})}function ma(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!rt(e,n)}catch{return!0}}function ha(e){var t=St(e,1);t!==null&&at(t,e,1,-1)}function va(e){var t=ht();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:cr,lastRenderedState:e},t.queue=e,e=e.dispatch=ef.bind(null,oe,e),[t.memoizedState,e]}function fr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=oe.updateQueue,t===null?(t={lastEffect:null,stores:null},oe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ya(){return Ge().memoizedState}function il(e,t,n,r){var l=ht();oe.flags|=e,l.memoizedState=fr(1|t,n,void 0,r===void 0?null:r)}function ol(e,t,n,r){var l=Ge();r=r===void 0?null:r;var i=void 0;if(ve!==null){var o=ve.memoizedState;if(i=o.destroy,r!==null&&Ui(r,o.deps)){l.memoizedState=fr(t,n,i,r);return}}oe.flags|=e,l.memoizedState=fr(1|t,n,i,r)}function ga(e,t){return il(8390656,8,e,t)}function $i(e,t){return ol(2048,8,e,t)}function xa(e,t){return ol(4,2,e,t)}function wa(e,t){return ol(4,4,e,t)}function ka(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Sa(e,t,n){return n=n!=null?n.concat([e]):null,ol(4,4,ka.bind(null,t,e),n)}function Qi(){}function Na(e,t){var n=Ge();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ui(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ja(e,t){var n=Ge();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ui(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Ea(e,t,n){return(tn&21)===0?(e.baseState&&(e.baseState=!1,De=!0),e.memoizedState=n):(rt(n,t)||(n=ts(),oe.lanes|=n,nn|=n,e.baseState=!0),t)}function Jc(e,t){var n=G;G=n!==0&&4>n?n:4,e(!0);var r=Fi.transition;Fi.transition={};try{e(!1),t()}finally{G=n,Fi.transition=r}}function _a(){return Ge().memoizedState}function bc(e,t,n){var r=$t(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ca(e))za(t,n);else if(n=la(e,t,n,r),n!==null){var l=Pe();at(n,e,r,l),Ma(n,t,r)}}function ef(e,t,n){var r=$t(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ca(e))za(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,s=i(o,n);if(l.hasEagerState=!0,l.eagerState=s,rt(s,o)){var u=t.interleaved;u===null?(l.next=l,Ti(t)):(l.next=u.next,u.next=l),t.interleaved=l;return}}catch{}n=la(e,t,l,r),n!==null&&(l=Pe(),at(n,e,r,l),Ma(n,t,r))}}function Ca(e){var t=e.alternate;return e===oe||t!==null&&t===oe}function za(e,t){ar=ll=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ma(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Kl(e,n)}}var sl={readContext:Xe,useCallback:Ee,useContext:Ee,useEffect:Ee,useImperativeHandle:Ee,useInsertionEffect:Ee,useLayoutEffect:Ee,useMemo:Ee,useReducer:Ee,useRef:Ee,useState:Ee,useDebugValue:Ee,useDeferredValue:Ee,useTransition:Ee,useMutableSource:Ee,useSyncExternalStore:Ee,useId:Ee,unstable_isNewReconciler:!1},tf={readContext:Xe,useCallback:function(e,t){return ht().memoizedState=[e,t===void 0?null:t],e},useContext:Xe,useEffect:ga,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,il(4194308,4,ka.bind(null,t,e),n)},useLayoutEffect:function(e,t){return il(4194308,4,e,t)},useInsertionEffect:function(e,t){return il(4,2,e,t)},useMemo:function(e,t){var n=ht();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=ht();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=bc.bind(null,oe,e),[r.memoizedState,e]},useRef:function(e){var t=ht();return e={current:e},t.memoizedState=e},useState:va,useDebugValue:Qi,useDeferredValue:function(e){return ht().memoizedState=e},useTransition:function(){var e=va(!1),t=e[0];return e=Jc.bind(null,e[1]),ht().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=oe,l=ht();if(le){if(n===void 0)throw Error(p(407));n=n()}else{if(n=t(),xe===null)throw Error(p(349));(tn&30)!==0||fa(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,ga(pa.bind(null,r,i,e),[e]),r.flags|=2048,fr(9,da.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=ht(),t=xe.identifierPrefix;if(le){var n=kt,r=wt;n=(r&~(1<<32-nt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=ur++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=qc++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},nf={readContext:Xe,useCallback:Na,useContext:Xe,useEffect:$i,useImperativeHandle:Sa,useInsertionEffect:xa,useLayoutEffect:wa,useMemo:ja,useReducer:Vi,useRef:ya,useState:function(){return Vi(cr)},useDebugValue:Qi,useDeferredValue:function(e){var t=Ge();return Ea(t,ve.memoizedState,e)},useTransition:function(){var e=Vi(cr)[0],t=Ge().memoizedState;return[e,t]},useMutableSource:ua,useSyncExternalStore:ca,useId:_a,unstable_isNewReconciler:!1},rf={readContext:Xe,useCallback:Na,useContext:Xe,useEffect:$i,useImperativeHandle:Sa,useInsertionEffect:xa,useLayoutEffect:wa,useMemo:ja,useReducer:Hi,useRef:ya,useState:function(){return Hi(cr)},useDebugValue:Qi,useDeferredValue:function(e){var t=Ge();return ve===null?t.memoizedState=e:Ea(t,ve.memoizedState,e)},useTransition:function(){var e=Hi(cr)[0],t=Ge().memoizedState;return[e,t]},useMutableSource:ua,useSyncExternalStore:ca,useId:_a,unstable_isNewReconciler:!1};function it(e,t){if(e&&e.defaultProps){t=E({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Wi(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var al={isMounted:function(e){return(e=e._reactInternals)?Xt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Pe(),l=$t(e),i=Nt(r,l);i.payload=t,n!=null&&(i.callback=n),t=At(e,i,l),t!==null&&(at(t,e,l,r),el(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Pe(),l=$t(e),i=Nt(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=At(e,i,l),t!==null&&(at(t,e,l,r),el(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Pe(),r=$t(e),l=Nt(n,r);l.tag=2,t!=null&&(l.callback=t),t=At(e,l,r),t!==null&&(at(t,e,r,n),el(t,e,r))}};function Pa(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!qn(n,r)||!qn(l,i):!0}function Ta(e,t,n){var r=!1,l=Ot,i=t.contextType;return typeof i=="object"&&i!==null?i=Xe(i):(l=Ie(t)?Zt:je.current,r=t.contextTypes,i=(r=r!=null)?wn(e,l):Ot),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=al,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function La(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&al.enqueueReplaceState(t,t.state,null)}function Ki(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Li(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=Xe(i):(i=Ie(t)?Zt:je.current,l.context=wn(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Wi(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&al.enqueueReplaceState(l,l.state,null),tl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function zn(e,t){try{var n="",r=t;do n+=$(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function Yi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Xi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var lf=typeof WeakMap=="function"?WeakMap:Map;function Ra(e,t,n){n=Nt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){hl||(hl=!0,uo=r),Xi(e,t)},n}function Ia(e,t,n){n=Nt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Xi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Xi(e,t),typeof r!="function"&&(Vt===null?Vt=new Set([this]):Vt.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Da(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new lf;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=xf.bind(null,e,t,n),t.then(e,e))}function Oa(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Fa(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Nt(-1,1),t.tag=2,At(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var of=Ne.ReactCurrentOwner,De=!1;function Me(e,t,n,r){t.child=e===null?ra(t,null,n,r):jn(t,e.child,n,r)}function Ua(e,t,n,r,l){n=n.render;var i=t.ref;return _n(t,l),r=Ai(e,t,n,r,i,l),n=Bi(),e!==null&&!De?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,jt(e,t,l)):(le&&n&&Si(t),t.flags|=1,Me(e,t,r,l),t.child)}function Aa(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!yo(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Ba(e,t,i,r,l)):(e=kl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&l)===0){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:qn,n(o,r)&&e.ref===t.ref)return jt(e,t,l)}return t.flags|=1,e=Wt(i,r),e.ref=t.ref,e.return=t,t.child=e}function Ba(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(qn(i,r)&&e.ref===t.ref)if(De=!1,t.pendingProps=r=i,(e.lanes&l)!==0)(e.flags&131072)!==0&&(De=!0);else return t.lanes=e.lanes,jt(e,t,l)}return Gi(e,t,n,r,l)}function Va(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ee(Pn,Qe),Qe|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ee(Pn,Qe),Qe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,ee(Pn,Qe),Qe|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,ee(Pn,Qe),Qe|=r;return Me(e,t,l,n),t.child}function Ha(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Gi(e,t,n,r,l){var i=Ie(n)?Zt:je.current;return i=wn(t,i),_n(t,l),n=Ai(e,t,n,r,i,l),r=Bi(),e!==null&&!De?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,jt(e,t,l)):(le&&r&&Si(t),t.flags|=1,Me(e,t,n,l),t.child)}function $a(e,t,n,r,l){if(Ie(n)){var i=!0;Kr(t)}else i=!1;if(_n(t,l),t.stateNode===null)cl(e,t),Ta(t,n,r),Ki(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var u=o.context,v=n.contextType;typeof v=="object"&&v!==null?v=Xe(v):(v=Ie(n)?Zt:je.current,v=wn(t,v));var x=n.getDerivedStateFromProps,w=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function";w||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||u!==v)&&La(t,o,r,v),Ut=!1;var y=t.memoizedState;o.state=y,tl(t,r,o,l),u=t.memoizedState,s!==r||y!==u||Re.current||Ut?(typeof x=="function"&&(Wi(t,n,x,r),u=t.memoizedState),(s=Ut||Pa(t,n,s,r,y,u,v))?(w||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=v,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,ia(e,t),s=t.memoizedProps,v=t.type===t.elementType?s:it(t.type,s),o.props=v,w=t.pendingProps,y=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=Xe(u):(u=Ie(n)?Zt:je.current,u=wn(t,u));var N=n.getDerivedStateFromProps;(x=typeof N=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==w||y!==u)&&La(t,o,r,u),Ut=!1,y=t.memoizedState,o.state=y,tl(t,r,o,l);var _=t.memoizedState;s!==w||y!==_||Re.current||Ut?(typeof N=="function"&&(Wi(t,n,N,r),_=t.memoizedState),(v=Ut||Pa(t,n,v,r,y,_,u)||!1)?(x||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,_,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,_,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=_),o.props=r,o.state=_,o.context=u,r=v):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),r=!1)}return Zi(e,t,n,r,i,l)}function Zi(e,t,n,r,l,i){Ha(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&Xs(t,n,!1),jt(e,t,i);r=t.stateNode,of.current=t;var s=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=jn(t,e.child,null,i),t.child=jn(t,null,s,i)):Me(e,t,s,i),t.memoizedState=r.state,l&&Xs(t,n,!0),t.child}function Qa(e){var t=e.stateNode;t.pendingContext?Ks(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ks(e,t.context,!1),Ri(e,t.containerInfo)}function Wa(e,t,n,r,l){return Nn(),_i(l),t.flags|=256,Me(e,t,n,r),t.child}var qi={dehydrated:null,treeContext:null,retryLane:0};function Ji(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ka(e,t,n){var r=t.pendingProps,l=ie.current,i=!1,o=(t.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(l&2)!==0),s?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),ee(ie,l&1),e===null)return Ei(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Sl(o,r,0,null),e=sn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Ji(n),t.memoizedState=qi,e):bi(t,o));if(l=e.memoizedState,l!==null&&(s=l.dehydrated,s!==null))return sf(e,t,o,r,s,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,s=l.sibling;var u={mode:"hidden",children:r.children};return(o&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=Wt(l,u),r.subtreeFlags=l.subtreeFlags&14680064),s!==null?i=Wt(s,i):(i=sn(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?Ji(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=qi,r}return i=e.child,e=i.sibling,r=Wt(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function bi(e,t){return t=Sl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ul(e,t,n,r){return r!==null&&_i(r),jn(t,e.child,null,n),e=bi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sf(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=Yi(Error(p(422))),ul(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=Sl({mode:"visible",children:r.children},l,0,null),i=sn(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&jn(t,e.child,null,o),t.child.memoizedState=Ji(o),t.memoizedState=qi,i);if((t.mode&1)===0)return ul(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var s=r.dgst;return r=s,i=Error(p(419)),r=Yi(i,r,void 0),ul(e,t,o,r)}if(s=(o&e.childLanes)!==0,De||s){if(r=xe,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|o))!==0?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,St(e,l),at(r,e,l,-1))}return vo(),r=Yi(Error(p(421))),ul(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=wf.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,$e=It(l.nextSibling),He=t,le=!0,lt=null,e!==null&&(Ke[Ye++]=wt,Ke[Ye++]=kt,Ke[Ye++]=qt,wt=e.id,kt=e.overflow,qt=t),t=bi(t,r.children),t.flags|=4096,t)}function Ya(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Pi(e.return,t,n)}function eo(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function Xa(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(Me(e,t,r.children,n),r=ie.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ya(e,n,t);else if(e.tag===19)Ya(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ee(ie,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&nl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),eo(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&nl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}eo(t,!0,n,null,i);break;case"together":eo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function cl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function jt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),nn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(p(153));if(t.child!==null){for(e=t.child,n=Wt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Wt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function af(e,t,n){switch(t.tag){case 3:Qa(t),Nn();break;case 5:aa(t);break;case 1:Ie(t.type)&&Kr(t);break;case 4:Ri(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;ee(Jr,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ee(ie,ie.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Ka(e,t,n):(ee(ie,ie.current&1),e=jt(e,t,n),e!==null?e.sibling:null);ee(ie,ie.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Xa(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ee(ie,ie.current),r)break;return null;case 22:case 23:return t.lanes=0,Va(e,t,n)}return jt(e,t,n)}var Ga,to,Za,qa;Ga=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},to=function(){},Za=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,en(mt.current);var i=null;switch(n){case"input":l=Pl(e,l),r=Pl(e,r),i=[];break;case"select":l=E({},l,{value:void 0}),r=E({},r,{value:void 0}),i=[];break;case"textarea":l=Rl(e,l),r=Rl(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=$r)}Dl(n,r);var o;n=null;for(v in l)if(!r.hasOwnProperty(v)&&l.hasOwnProperty(v)&&l[v]!=null)if(v==="style"){var s=l[v];for(o in s)s.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else v!=="dangerouslySetInnerHTML"&&v!=="children"&&v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(M.hasOwnProperty(v)?i||(i=[]):(i=i||[]).push(v,null));for(v in r){var u=r[v];if(s=l?.[v],r.hasOwnProperty(v)&&u!==s&&(u!=null||s!=null))if(v==="style")if(s){for(o in s)!s.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&s[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(i||(i=[]),i.push(v,n)),n=u;else v==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,s=s?s.__html:void 0,u!=null&&s!==u&&(i=i||[]).push(v,u)):v==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(v,""+u):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&(M.hasOwnProperty(v)?(u!=null&&v==="onScroll"&&te("scroll",e),i||s===u||(i=[])):(i=i||[]).push(v,u))}n&&(i=i||[]).push("style",n);var v=i;(t.updateQueue=v)&&(t.flags|=4)}},qa=function(e,t,n,r){n!==r&&(t.flags|=4)};function dr(e,t){if(!le)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function uf(e,t,n){var r=t.pendingProps;switch(Ni(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return Ie(t.type)&&Wr(),_e(t),null;case 3:return r=t.stateNode,Cn(),ne(Re),ne(je),Oi(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Zr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,lt!==null&&(po(lt),lt=null))),to(e,t),_e(t),null;case 5:Ii(t);var l=en(sr.current);if(n=t.type,e!==null&&t.stateNode!=null)Za(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(p(166));return _e(t),null}if(e=en(mt.current),Zr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[pt]=t,r[nr]=i,e=(t.mode&1)!==0,n){case"dialog":te("cancel",r),te("close",r);break;case"iframe":case"object":case"embed":te("load",r);break;case"video":case"audio":for(l=0;l<bn.length;l++)te(bn[l],r);break;case"source":te("error",r);break;case"img":case"image":case"link":te("error",r),te("load",r);break;case"details":te("toggle",r);break;case"input":To(r,i),te("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},te("invalid",r);break;case"textarea":Io(r,i),te("invalid",r)}Dl(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var s=i[o];o==="children"?typeof s=="string"?r.textContent!==s&&(i.suppressHydrationWarning!==!0&&Hr(r.textContent,s,e),l=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(i.suppressHydrationWarning!==!0&&Hr(r.textContent,s,e),l=["children",""+s]):M.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&te("scroll",r)}switch(n){case"input":xr(r),Ro(r,i,!0);break;case"textarea":xr(r),Oo(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=$r)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Fo(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[pt]=t,e[nr]=r,Ga(e,t,!1,!1),t.stateNode=e;e:{switch(o=Ol(n,r),n){case"dialog":te("cancel",e),te("close",e),l=r;break;case"iframe":case"object":case"embed":te("load",e),l=r;break;case"video":case"audio":for(l=0;l<bn.length;l++)te(bn[l],e);l=r;break;case"source":te("error",e),l=r;break;case"img":case"image":case"link":te("error",e),te("load",e),l=r;break;case"details":te("toggle",e),l=r;break;case"input":To(e,r),l=Pl(e,r),te("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=E({},r,{value:void 0}),te("invalid",e);break;case"textarea":Io(e,r),l=Rl(e,r),te("invalid",e);break;default:l=r}Dl(n,l),s=l;for(i in s)if(s.hasOwnProperty(i)){var u=s[i];i==="style"?Bo(e,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Uo(e,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&In(e,u):typeof u=="number"&&In(e,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(M.hasOwnProperty(i)?u!=null&&i==="onScroll"&&te("scroll",e):u!=null&&be(e,i,u,o))}switch(n){case"input":xr(e),Ro(e,r,!1);break;case"textarea":xr(e),Oo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+X(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?an(e,!!r.multiple,i,!1):r.defaultValue!=null&&an(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=$r)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return _e(t),null;case 6:if(e&&t.stateNode!=null)qa(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(p(166));if(n=en(sr.current),en(mt.current),Zr(t)){if(r=t.stateNode,n=t.memoizedProps,r[pt]=t,(i=r.nodeValue!==n)&&(e=He,e!==null))switch(e.tag){case 3:Hr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Hr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[pt]=t,t.stateNode=r}return _e(t),null;case 13:if(ne(ie),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(le&&$e!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ea(),Nn(),t.flags|=98560,i=!1;else if(i=Zr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(p(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(p(317));i[pt]=t}else Nn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),i=!1}else lt!==null&&(po(lt),lt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ie.current&1)!==0?ye===0&&(ye=3):vo())),t.updateQueue!==null&&(t.flags|=4),_e(t),null);case 4:return Cn(),to(e,t),e===null&&er(t.stateNode.containerInfo),_e(t),null;case 10:return Mi(t.type._context),_e(t),null;case 17:return Ie(t.type)&&Wr(),_e(t),null;case 19:if(ne(ie),i=t.memoizedState,i===null)return _e(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)dr(i,!1);else{if(ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=nl(e),o!==null){for(t.flags|=128,dr(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ee(ie,ie.current&1|2),t.child}e=e.sibling}i.tail!==null&&fe()>Tn&&(t.flags|=128,r=!0,dr(i,!1),t.lanes=4194304)}else{if(!r)if(e=nl(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),dr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!le)return _e(t),null}else 2*fe()-i.renderingStartTime>Tn&&n!==1073741824&&(t.flags|=128,r=!0,dr(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=fe(),t.sibling=null,n=ie.current,ee(ie,r?n&1|2:n&1),t):(_e(t),null);case 22:case 23:return ho(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Qe&1073741824)!==0&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),null;case 24:return null;case 25:return null}throw Error(p(156,t.tag))}function cf(e,t){switch(Ni(t),t.tag){case 1:return Ie(t.type)&&Wr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Cn(),ne(Re),ne(je),Oi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ii(t),null;case 13:if(ne(ie),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(p(340));Nn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ne(ie),null;case 4:return Cn(),null;case 10:return Mi(t.type._context),null;case 22:case 23:return ho(),null;case 24:return null;default:return null}}var fl=!1,Ce=!1,ff=typeof WeakSet=="function"?WeakSet:Set,j=null;function Mn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ue(e,t,r)}else n.current=null}function no(e,t,n){try{n()}catch(r){ue(e,t,r)}}var Ja=!1;function df(e,t){if(mi=Tr,e=Ps(),oi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,s=-1,u=-1,v=0,x=0,w=e,y=null;t:for(;;){for(var N;w!==n||l!==0&&w.nodeType!==3||(s=o+l),w!==i||r!==0&&w.nodeType!==3||(u=o+r),w.nodeType===3&&(o+=w.nodeValue.length),(N=w.firstChild)!==null;)y=w,w=N;for(;;){if(w===e)break t;if(y===n&&++v===l&&(s=o),y===i&&++x===r&&(u=o),(N=w.nextSibling)!==null)break;w=y,y=w.parentNode}w=N}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(hi={focusedElem:e,selectionRange:n},Tr=!1,j=t;j!==null;)if(t=j,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,j=e;else for(;j!==null;){t=j;try{var _=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var C=_.memoizedProps,de=_.memoizedState,d=t.stateNode,c=d.getSnapshotBeforeUpdate(t.elementType===t.type?C:it(t.type,C),de);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(p(163))}}catch(k){ue(t,t.return,k)}if(e=t.sibling,e!==null){e.return=t.return,j=e;break}j=t.return}return _=Ja,Ja=!1,_}function pr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&no(t,n,i)}l=l.next}while(l!==r)}}function dl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ro(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function ba(e){var t=e.alternate;t!==null&&(e.alternate=null,ba(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[pt],delete t[nr],delete t[xi],delete t[Yc],delete t[Xc])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function eu(e){return e.tag===5||e.tag===3||e.tag===4}function tu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||eu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function lo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=$r));else if(r!==4&&(e=e.child,e!==null))for(lo(e,t,n),e=e.sibling;e!==null;)lo(e,t,n),e=e.sibling}function io(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(io(e,t,n),e=e.sibling;e!==null;)io(e,t,n),e=e.sibling}var ke=null,ot=!1;function Bt(e,t,n){for(n=n.child;n!==null;)nu(e,t,n),n=n.sibling}function nu(e,t,n){if(dt&&typeof dt.onCommitFiberUnmount=="function")try{dt.onCommitFiberUnmount(Er,n)}catch{}switch(n.tag){case 5:Ce||Mn(n,t);case 6:var r=ke,l=ot;ke=null,Bt(e,t,n),ke=r,ot=l,ke!==null&&(ot?(e=ke,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ke.removeChild(n.stateNode));break;case 18:ke!==null&&(ot?(e=ke,n=n.stateNode,e.nodeType===8?gi(e.parentNode,n):e.nodeType===1&&gi(e,n),Wn(e)):gi(ke,n.stateNode));break;case 4:r=ke,l=ot,ke=n.stateNode.containerInfo,ot=!0,Bt(e,t,n),ke=r,ot=l;break;case 0:case 11:case 14:case 15:if(!Ce&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&((i&2)!==0||(i&4)!==0)&&no(n,t,o),l=l.next}while(l!==r)}Bt(e,t,n);break;case 1:if(!Ce&&(Mn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){ue(n,t,s)}Bt(e,t,n);break;case 21:Bt(e,t,n);break;case 22:n.mode&1?(Ce=(r=Ce)||n.memoizedState!==null,Bt(e,t,n),Ce=r):Bt(e,t,n);break;default:Bt(e,t,n)}}function ru(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new ff),t.forEach(function(r){var l=kf.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function st(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 5:ke=s.stateNode,ot=!1;break e;case 3:ke=s.stateNode.containerInfo,ot=!0;break e;case 4:ke=s.stateNode.containerInfo,ot=!0;break e}s=s.return}if(ke===null)throw Error(p(160));nu(i,o,l),ke=null,ot=!1;var u=l.alternate;u!==null&&(u.return=null),l.return=null}catch(v){ue(l,t,v)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)lu(t,e),t=t.sibling}function lu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(st(t,e),vt(e),r&4){try{pr(3,e,e.return),dl(3,e)}catch(C){ue(e,e.return,C)}try{pr(5,e,e.return)}catch(C){ue(e,e.return,C)}}break;case 1:st(t,e),vt(e),r&512&&n!==null&&Mn(n,n.return);break;case 5:if(st(t,e),vt(e),r&512&&n!==null&&Mn(n,n.return),e.flags&32){var l=e.stateNode;try{In(l,"")}catch(C){ue(e,e.return,C)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,s=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{s==="input"&&i.type==="radio"&&i.name!=null&&Lo(l,i),Ol(s,o);var v=Ol(s,i);for(o=0;o<u.length;o+=2){var x=u[o],w=u[o+1];x==="style"?Bo(l,w):x==="dangerouslySetInnerHTML"?Uo(l,w):x==="children"?In(l,w):be(l,x,w,v)}switch(s){case"input":Tl(l,i);break;case"textarea":Do(l,i);break;case"select":var y=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var N=i.value;N!=null?an(l,!!i.multiple,N,!1):y!==!!i.multiple&&(i.defaultValue!=null?an(l,!!i.multiple,i.defaultValue,!0):an(l,!!i.multiple,i.multiple?[]:"",!1))}l[nr]=i}catch(C){ue(e,e.return,C)}}break;case 6:if(st(t,e),vt(e),r&4){if(e.stateNode===null)throw Error(p(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(C){ue(e,e.return,C)}}break;case 3:if(st(t,e),vt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Wn(t.containerInfo)}catch(C){ue(e,e.return,C)}break;case 4:st(t,e),vt(e);break;case 13:st(t,e),vt(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(ao=fe())),r&4&&ru(e);break;case 22:if(x=n!==null&&n.memoizedState!==null,e.mode&1?(Ce=(v=Ce)||x,st(t,e),Ce=v):st(t,e),vt(e),r&8192){if(v=e.memoizedState!==null,(e.stateNode.isHidden=v)&&!x&&(e.mode&1)!==0)for(j=e,x=e.child;x!==null;){for(w=j=x;j!==null;){switch(y=j,N=y.child,y.tag){case 0:case 11:case 14:case 15:pr(4,y,y.return);break;case 1:Mn(y,y.return);var _=y.stateNode;if(typeof _.componentWillUnmount=="function"){r=y,n=y.return;try{t=r,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch(C){ue(r,n,C)}}break;case 5:Mn(y,y.return);break;case 22:if(y.memoizedState!==null){su(w);continue}}N!==null?(N.return=y,j=N):su(w)}x=x.sibling}e:for(x=null,w=e;;){if(w.tag===5){if(x===null){x=w;try{l=w.stateNode,v?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(s=w.stateNode,u=w.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,s.style.display=Ao("display",o))}catch(C){ue(e,e.return,C)}}}else if(w.tag===6){if(x===null)try{w.stateNode.nodeValue=v?"":w.memoizedProps}catch(C){ue(e,e.return,C)}}else if((w.tag!==22&&w.tag!==23||w.memoizedState===null||w===e)&&w.child!==null){w.child.return=w,w=w.child;continue}if(w===e)break e;for(;w.sibling===null;){if(w.return===null||w.return===e)break e;x===w&&(x=null),w=w.return}x===w&&(x=null),w.sibling.return=w.return,w=w.sibling}}break;case 19:st(t,e),vt(e),r&4&&ru(e);break;case 21:break;default:st(t,e),vt(e)}}function vt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(eu(n)){var r=n;break e}n=n.return}throw Error(p(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(In(l,""),r.flags&=-33);var i=tu(e);io(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,s=tu(e);lo(e,s,o);break;default:throw Error(p(161))}}catch(u){ue(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function pf(e,t,n){j=e,iu(e)}function iu(e,t,n){for(var r=(e.mode&1)!==0;j!==null;){var l=j,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||fl;if(!o){var s=l.alternate,u=s!==null&&s.memoizedState!==null||Ce;s=fl;var v=Ce;if(fl=o,(Ce=u)&&!v)for(j=l;j!==null;)o=j,u=o.child,o.tag===22&&o.memoizedState!==null?au(l):u!==null?(u.return=o,j=u):au(l);for(;i!==null;)j=i,iu(i),i=i.sibling;j=l,fl=s,Ce=v}ou(e)}else(l.subtreeFlags&8772)!==0&&i!==null?(i.return=l,j=i):ou(e)}}function ou(e){for(;j!==null;){var t=j;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ce||dl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ce)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:it(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&sa(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}sa(t,o,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var v=t.alternate;if(v!==null){var x=v.memoizedState;if(x!==null){var w=x.dehydrated;w!==null&&Wn(w)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(p(163))}Ce||t.flags&512&&ro(t)}catch(y){ue(t,t.return,y)}}if(t===e){j=null;break}if(n=t.sibling,n!==null){n.return=t.return,j=n;break}j=t.return}}function su(e){for(;j!==null;){var t=j;if(t===e){j=null;break}var n=t.sibling;if(n!==null){n.return=t.return,j=n;break}j=t.return}}function au(e){for(;j!==null;){var t=j;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{dl(4,t)}catch(u){ue(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(u){ue(t,l,u)}}var i=t.return;try{ro(t)}catch(u){ue(t,i,u)}break;case 5:var o=t.return;try{ro(t)}catch(u){ue(t,o,u)}}}catch(u){ue(t,t.return,u)}if(t===e){j=null;break}var s=t.sibling;if(s!==null){s.return=t.return,j=s;break}j=t.return}}var mf=Math.ceil,pl=Ne.ReactCurrentDispatcher,oo=Ne.ReactCurrentOwner,Ze=Ne.ReactCurrentBatchConfig,H=0,xe=null,me=null,Se=0,Qe=0,Pn=Dt(0),ye=0,mr=null,nn=0,ml=0,so=0,hr=null,Oe=null,ao=0,Tn=1/0,Et=null,hl=!1,uo=null,Vt=null,vl=!1,Ht=null,yl=0,vr=0,co=null,gl=-1,xl=0;function Pe(){return(H&6)!==0?fe():gl!==-1?gl:gl=fe()}function $t(e){return(e.mode&1)===0?1:(H&2)!==0&&Se!==0?Se&-Se:Zc.transition!==null?(xl===0&&(xl=ts()),xl):(e=G,e!==0||(e=window.event,e=e===void 0?16:cs(e.type)),e)}function at(e,t,n,r){if(50<vr)throw vr=0,co=null,Error(p(185));Bn(e,n,r),((H&2)===0||e!==xe)&&(e===xe&&((H&2)===0&&(ml|=n),ye===4&&Qt(e,Se)),Fe(e,r),n===1&&H===0&&(t.mode&1)===0&&(Tn=fe()+500,Yr&&Ft()))}function Fe(e,t){var n=e.callbackNode;Zu(e,t);var r=zr(e,e===xe?Se:0);if(r===0)n!==null&&Jo(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Jo(n),t===1)e.tag===0?Gc(cu.bind(null,e)):Gs(cu.bind(null,e)),Wc(function(){(H&6)===0&&Ft()}),n=null;else{switch(ns(r)){case 1:n=$l;break;case 4:n=bo;break;case 16:n=jr;break;case 536870912:n=es;break;default:n=jr}n=gu(n,uu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function uu(e,t){if(gl=-1,xl=0,(H&6)!==0)throw Error(p(327));var n=e.callbackNode;if(Ln()&&e.callbackNode!==n)return null;var r=zr(e,e===xe?Se:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=wl(e,r);else{t=r;var l=H;H|=2;var i=du();(xe!==e||Se!==t)&&(Et=null,Tn=fe()+500,ln(e,t));do try{yf();break}catch(s){fu(e,s)}while(!0);zi(),pl.current=i,H=l,me!==null?t=0:(xe=null,Se=0,t=ye)}if(t!==0){if(t===2&&(l=Ql(e),l!==0&&(r=l,t=fo(e,l))),t===1)throw n=mr,ln(e,0),Qt(e,r),Fe(e,fe()),n;if(t===6)Qt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!hf(l)&&(t=wl(e,r),t===2&&(i=Ql(e),i!==0&&(r=i,t=fo(e,i))),t===1))throw n=mr,ln(e,0),Qt(e,r),Fe(e,fe()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(p(345));case 2:on(e,Oe,Et);break;case 3:if(Qt(e,r),(r&130023424)===r&&(t=ao+500-fe(),10<t)){if(zr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Pe(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=yi(on.bind(null,e,Oe,Et),t);break}on(e,Oe,Et);break;case 4:if(Qt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-nt(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=fe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*mf(r/1960))-r,10<r){e.timeoutHandle=yi(on.bind(null,e,Oe,Et),r);break}on(e,Oe,Et);break;case 5:on(e,Oe,Et);break;default:throw Error(p(329))}}}return Fe(e,fe()),e.callbackNode===n?uu.bind(null,e):null}function fo(e,t){var n=hr;return e.current.memoizedState.isDehydrated&&(ln(e,t).flags|=256),e=wl(e,t),e!==2&&(t=Oe,Oe=n,t!==null&&po(t)),e}function po(e){Oe===null?Oe=e:Oe.push.apply(Oe,e)}function hf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!rt(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Qt(e,t){for(t&=~so,t&=~ml,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-nt(t),r=1<<n;e[n]=-1,t&=~r}}function cu(e){if((H&6)!==0)throw Error(p(327));Ln();var t=zr(e,0);if((t&1)===0)return Fe(e,fe()),null;var n=wl(e,t);if(e.tag!==0&&n===2){var r=Ql(e);r!==0&&(t=r,n=fo(e,r))}if(n===1)throw n=mr,ln(e,0),Qt(e,t),Fe(e,fe()),n;if(n===6)throw Error(p(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,on(e,Oe,Et),Fe(e,fe()),null}function mo(e,t){var n=H;H|=1;try{return e(t)}finally{H=n,H===0&&(Tn=fe()+500,Yr&&Ft())}}function rn(e){Ht!==null&&Ht.tag===0&&(H&6)===0&&Ln();var t=H;H|=1;var n=Ze.transition,r=G;try{if(Ze.transition=null,G=1,e)return e()}finally{G=r,Ze.transition=n,H=t,(H&6)===0&&Ft()}}function ho(){Qe=Pn.current,ne(Pn)}function ln(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Qc(n)),me!==null)for(n=me.return;n!==null;){var r=n;switch(Ni(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Wr();break;case 3:Cn(),ne(Re),ne(je),Oi();break;case 5:Ii(r);break;case 4:Cn();break;case 13:ne(ie);break;case 19:ne(ie);break;case 10:Mi(r.type._context);break;case 22:case 23:ho()}n=n.return}if(xe=e,me=e=Wt(e.current,null),Se=Qe=t,ye=0,mr=null,so=ml=nn=0,Oe=hr=null,bt!==null){for(t=0;t<bt.length;t++)if(n=bt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}bt=null}return e}function fu(e,t){do{var n=me;try{if(zi(),rl.current=sl,ll){for(var r=oe.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}ll=!1}if(tn=0,ge=ve=oe=null,ar=!1,ur=0,oo.current=null,n===null||n.return===null){ye=1,mr=t,me=null;break}e:{var i=e,o=n.return,s=n,u=t;if(t=Se,s.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var v=u,x=s,w=x.tag;if((x.mode&1)===0&&(w===0||w===11||w===15)){var y=x.alternate;y?(x.updateQueue=y.updateQueue,x.memoizedState=y.memoizedState,x.lanes=y.lanes):(x.updateQueue=null,x.memoizedState=null)}var N=Oa(o);if(N!==null){N.flags&=-257,Fa(N,o,s,i,t),N.mode&1&&Da(i,v,t),t=N,u=v;var _=t.updateQueue;if(_===null){var C=new Set;C.add(u),t.updateQueue=C}else _.add(u);break e}else{if((t&1)===0){Da(i,v,t),vo();break e}u=Error(p(426))}}else if(le&&s.mode&1){var de=Oa(o);if(de!==null){(de.flags&65536)===0&&(de.flags|=256),Fa(de,o,s,i,t),_i(zn(u,s));break e}}i=u=zn(u,s),ye!==4&&(ye=2),hr===null?hr=[i]:hr.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var d=Ra(i,u,t);oa(i,d);break e;case 1:s=u;var c=i.type,m=i.stateNode;if((i.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Vt===null||!Vt.has(m)))){i.flags|=65536,t&=-t,i.lanes|=t;var k=Ia(i,s,t);oa(i,k);break e}}i=i.return}while(i!==null)}mu(n)}catch(z){t=z,me===n&&n!==null&&(me=n=n.return);continue}break}while(!0)}function du(){var e=pl.current;return pl.current=sl,e===null?sl:e}function vo(){(ye===0||ye===3||ye===2)&&(ye=4),xe===null||(nn&268435455)===0&&(ml&268435455)===0||Qt(xe,Se)}function wl(e,t){var n=H;H|=2;var r=du();(xe!==e||Se!==t)&&(Et=null,ln(e,t));do try{vf();break}catch(l){fu(e,l)}while(!0);if(zi(),H=n,pl.current=r,me!==null)throw Error(p(261));return xe=null,Se=0,ye}function vf(){for(;me!==null;)pu(me)}function yf(){for(;me!==null&&!Vu();)pu(me)}function pu(e){var t=yu(e.alternate,e,Qe);e.memoizedProps=e.pendingProps,t===null?mu(e):me=t,oo.current=null}function mu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=uf(n,t,Qe),n!==null){me=n;return}}else{if(n=cf(n,t),n!==null){n.flags&=32767,me=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ye=6,me=null;return}}if(t=t.sibling,t!==null){me=t;return}me=t=e}while(t!==null);ye===0&&(ye=5)}function on(e,t,n){var r=G,l=Ze.transition;try{Ze.transition=null,G=1,gf(e,t,n,r)}finally{Ze.transition=l,G=r}return null}function gf(e,t,n,r){do Ln();while(Ht!==null);if((H&6)!==0)throw Error(p(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(p(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(qu(e,i),e===xe&&(me=xe=null,Se=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||vl||(vl=!0,gu(jr,function(){return Ln(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=Ze.transition,Ze.transition=null;var o=G;G=1;var s=H;H|=4,oo.current=null,df(e,n),lu(n,e),Fc(hi),Tr=!!mi,hi=mi=null,e.current=n,pf(n),Hu(),H=s,G=o,Ze.transition=i}else e.current=n;if(vl&&(vl=!1,Ht=e,yl=l),i=e.pendingLanes,i===0&&(Vt=null),Wu(n.stateNode),Fe(e,fe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(hl)throw hl=!1,e=uo,uo=null,e;return(yl&1)!==0&&e.tag!==0&&Ln(),i=e.pendingLanes,(i&1)!==0?e===co?vr++:(vr=0,co=e):vr=0,Ft(),null}function Ln(){if(Ht!==null){var e=ns(yl),t=Ze.transition,n=G;try{if(Ze.transition=null,G=16>e?16:e,Ht===null)var r=!1;else{if(e=Ht,Ht=null,yl=0,(H&6)!==0)throw Error(p(331));var l=H;for(H|=4,j=e.current;j!==null;){var i=j,o=i.child;if((j.flags&16)!==0){var s=i.deletions;if(s!==null){for(var u=0;u<s.length;u++){var v=s[u];for(j=v;j!==null;){var x=j;switch(x.tag){case 0:case 11:case 15:pr(8,x,i)}var w=x.child;if(w!==null)w.return=x,j=w;else for(;j!==null;){x=j;var y=x.sibling,N=x.return;if(ba(x),x===v){j=null;break}if(y!==null){y.return=N,j=y;break}j=N}}}var _=i.alternate;if(_!==null){var C=_.child;if(C!==null){_.child=null;do{var de=C.sibling;C.sibling=null,C=de}while(C!==null)}}j=i}}if((i.subtreeFlags&2064)!==0&&o!==null)o.return=i,j=o;else e:for(;j!==null;){if(i=j,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:pr(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,j=d;break e}j=i.return}}var c=e.current;for(j=c;j!==null;){o=j;var m=o.child;if((o.subtreeFlags&2064)!==0&&m!==null)m.return=o,j=m;else e:for(o=c;j!==null;){if(s=j,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:dl(9,s)}}catch(z){ue(s,s.return,z)}if(s===o){j=null;break e}var k=s.sibling;if(k!==null){k.return=s.return,j=k;break e}j=s.return}}if(H=l,Ft(),dt&&typeof dt.onPostCommitFiberRoot=="function")try{dt.onPostCommitFiberRoot(Er,e)}catch{}r=!0}return r}finally{G=n,Ze.transition=t}}return!1}function hu(e,t,n){t=zn(n,t),t=Ra(e,t,1),e=At(e,t,1),t=Pe(),e!==null&&(Bn(e,1,t),Fe(e,t))}function ue(e,t,n){if(e.tag===3)hu(e,e,n);else for(;t!==null;){if(t.tag===3){hu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Vt===null||!Vt.has(r))){e=zn(n,e),e=Ia(t,e,1),t=At(t,e,1),e=Pe(),t!==null&&(Bn(t,1,e),Fe(t,e));break}}t=t.return}}function xf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Pe(),e.pingedLanes|=e.suspendedLanes&n,xe===e&&(Se&n)===n&&(ye===4||ye===3&&(Se&130023424)===Se&&500>fe()-ao?ln(e,0):so|=n),Fe(e,t)}function vu(e,t){t===0&&((e.mode&1)===0?t=1:(t=Cr,Cr<<=1,(Cr&130023424)===0&&(Cr=4194304)));var n=Pe();e=St(e,t),e!==null&&(Bn(e,t,n),Fe(e,n))}function wf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),vu(e,n)}function kf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(p(314))}r!==null&&r.delete(t),vu(e,n)}var yu;yu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Re.current)De=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return De=!1,af(e,t,n);De=(e.flags&131072)!==0}else De=!1,le&&(t.flags&1048576)!==0&&Zs(t,Gr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;cl(e,t),e=t.pendingProps;var l=wn(t,je.current);_n(t,n),l=Ai(null,t,r,e,l,n);var i=Bi();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ie(r)?(i=!0,Kr(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Li(t),l.updater=al,t.stateNode=l,l._reactInternals=t,Ki(t,r,e,n),t=Zi(null,t,r,!0,i,n)):(t.tag=0,le&&i&&Si(t),Me(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(cl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Nf(r),e=it(r,e),l){case 0:t=Gi(null,t,r,e,n);break e;case 1:t=$a(null,t,r,e,n);break e;case 11:t=Ua(null,t,r,e,n);break e;case 14:t=Aa(null,t,r,it(r.type,e),n);break e}throw Error(p(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:it(r,l),Gi(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:it(r,l),$a(e,t,r,l,n);case 3:e:{if(Qa(t),e===null)throw Error(p(387));r=t.pendingProps,i=t.memoizedState,l=i.element,ia(e,t),tl(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=zn(Error(p(423)),t),t=Wa(e,t,r,n,l);break e}else if(r!==l){l=zn(Error(p(424)),t),t=Wa(e,t,r,n,l);break e}else for($e=It(t.stateNode.containerInfo.firstChild),He=t,le=!0,lt=null,n=ra(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Nn(),r===l){t=jt(e,t,n);break e}Me(e,t,r,n)}t=t.child}return t;case 5:return aa(t),e===null&&Ei(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,vi(r,l)?o=null:i!==null&&vi(r,i)&&(t.flags|=32),Ha(e,t),Me(e,t,o,n),t.child;case 6:return e===null&&Ei(t),null;case 13:return Ka(e,t,n);case 4:return Ri(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=jn(t,null,r,n):Me(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:it(r,l),Ua(e,t,r,l,n);case 7:return Me(e,t,t.pendingProps,n),t.child;case 8:return Me(e,t,t.pendingProps.children,n),t.child;case 12:return Me(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,ee(Jr,r._currentValue),r._currentValue=o,i!==null)if(rt(i.value,o)){if(i.children===l.children&&!Re.current){t=jt(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){o=i.child;for(var u=s.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=Nt(-1,n&-n),u.tag=2;var v=i.updateQueue;if(v!==null){v=v.shared;var x=v.pending;x===null?u.next=u:(u.next=x.next,x.next=u),v.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Pi(i.return,n,t),s.lanes|=n;break}u=u.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(p(341));o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),Pi(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}Me(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,_n(t,n),l=Xe(l),r=r(l),t.flags|=1,Me(e,t,r,n),t.child;case 14:return r=t.type,l=it(r,t.pendingProps),l=it(r.type,l),Aa(e,t,r,l,n);case 15:return Ba(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:it(r,l),cl(e,t),t.tag=1,Ie(r)?(e=!0,Kr(t)):e=!1,_n(t,n),Ta(t,r,l),Ki(t,r,l,n),Zi(null,t,r,!0,e,n);case 19:return Xa(e,t,n);case 22:return Va(e,t,n)}throw Error(p(156,t.tag))};function gu(e,t){return qo(e,t)}function Sf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qe(e,t,n,r){return new Sf(e,t,n,r)}function yo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Nf(e){if(typeof e=="function")return yo(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ct)return 11;if(e===ft)return 14}return 2}function Wt(e,t){var n=e.alternate;return n===null?(n=qe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function kl(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")yo(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Te:return sn(n.children,l,i,t);case We:o=8,l|=8;break;case Ct:return e=qe(12,n,t,l|2),e.elementType=Ct,e.lanes=i,e;case Ae:return e=qe(13,n,t,l),e.elementType=Ae,e.lanes=i,e;case tt:return e=qe(19,n,t,l),e.elementType=tt,e.lanes=i,e;case ae:return Sl(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case yt:o=10;break e;case Yt:o=9;break e;case ct:o=11;break e;case ft:o=14;break e;case Le:o=16,r=null;break e}throw Error(p(130,e==null?e:typeof e,""))}return t=qe(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function sn(e,t,n,r){return e=qe(7,e,r,t),e.lanes=n,e}function Sl(e,t,n,r){return e=qe(22,e,r,t),e.elementType=ae,e.lanes=n,e.stateNode={isHidden:!1},e}function go(e,t,n){return e=qe(6,e,null,t),e.lanes=n,e}function xo(e,t,n){return t=qe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function jf(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wl(0),this.expirationTimes=Wl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wl(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function wo(e,t,n,r,l,i,o,s,u){return e=new jf(e,t,n,s,u),t===1?(t=1,i===!0&&(t|=8)):t=0,i=qe(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Li(i),e}function Ef(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ze,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function xu(e){if(!e)return Ot;e=e._reactInternals;e:{if(Xt(e)!==e||e.tag!==1)throw Error(p(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ie(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(p(171))}if(e.tag===1){var n=e.type;if(Ie(n))return Ys(e,n,t)}return t}function wu(e,t,n,r,l,i,o,s,u){return e=wo(n,r,!0,e,l,i,o,s,u),e.context=xu(null),n=e.current,r=Pe(),l=$t(n),i=Nt(r,l),i.callback=t??null,At(n,i,l),e.current.lanes=l,Bn(e,l,r),Fe(e,r),e}function Nl(e,t,n,r){var l=t.current,i=Pe(),o=$t(l);return n=xu(n),t.context===null?t.context=n:t.pendingContext=n,t=Nt(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=At(l,t,o),e!==null&&(at(e,l,o,i),el(e,l,o)),o}function jl(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function ku(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ko(e,t){ku(e,t),(e=e.alternate)&&ku(e,t)}function _f(){return null}var Su=typeof reportError=="function"?reportError:function(e){console.error(e)};function So(e){this._internalRoot=e}El.prototype.render=So.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(p(409));Nl(e,t,null,null)},El.prototype.unmount=So.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;rn(function(){Nl(null,e,null,null)}),t[gt]=null}};function El(e){this._internalRoot=e}El.prototype.unstable_scheduleHydration=function(e){if(e){var t=is();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Tt.length&&t!==0&&t<Tt[n].priority;n++);Tt.splice(n,0,e),n===0&&as(e)}};function No(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Nu(){}function Cf(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var v=jl(o);i.call(v)}}var o=wu(t,r,e,0,null,!1,!1,"",Nu);return e._reactRootContainer=o,e[gt]=o.current,er(e.nodeType===8?e.parentNode:e),rn(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var s=r;r=function(){var v=jl(u);s.call(v)}}var u=wo(e,0,!1,null,null,!1,!1,"",Nu);return e._reactRootContainer=u,e[gt]=u.current,er(e.nodeType===8?e.parentNode:e),rn(function(){Nl(t,u,n,r)}),u}function Cl(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var s=l;l=function(){var u=jl(o);s.call(u)}}Nl(t,o,e,l)}else o=Cf(n,t,e,l,r);return jl(o)}rs=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=An(t.pendingLanes);n!==0&&(Kl(t,n|1),Fe(t,fe()),(H&6)===0&&(Tn=fe()+500,Ft()))}break;case 13:rn(function(){var r=St(e,1);if(r!==null){var l=Pe();at(r,e,1,l)}}),ko(e,1)}},Yl=function(e){if(e.tag===13){var t=St(e,134217728);if(t!==null){var n=Pe();at(t,e,134217728,n)}ko(e,134217728)}},ls=function(e){if(e.tag===13){var t=$t(e),n=St(e,t);if(n!==null){var r=Pe();at(n,e,t,r)}ko(e,t)}},is=function(){return G},os=function(e,t){var n=G;try{return G=e,t()}finally{G=n}},Al=function(e,t,n){switch(t){case"input":if(Tl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=Qr(r);if(!l)throw Error(p(90));Po(r),Tl(r,l)}}}break;case"textarea":Do(e,n);break;case"select":t=n.value,t!=null&&an(e,!!n.multiple,t,!1)}},Qo=mo,Wo=rn;var zf={usingClientEntryPoint:!1,Events:[rr,gn,Qr,Ho,$o,mo]},yr={findFiberByHostInstance:Gt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Mf={bundleType:yr.bundleType,version:yr.version,rendererPackageName:yr.rendererPackageName,rendererConfig:yr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Go(e),e===null?null:e.stateNode},findFiberByHostInstance:yr.findFiberByHostInstance||_f,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zl.isDisabled&&zl.supportsFiber)try{Er=zl.inject(Mf),dt=zl}catch{}}return Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zf,Ue.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!No(t))throw Error(p(200));return Ef(e,t,null,n)},Ue.createRoot=function(e,t){if(!No(e))throw Error(p(299));var n=!1,r="",l=Su;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=wo(e,1,!1,null,null,n,!1,r,l),e[gt]=t.current,er(e.nodeType===8?e.parentNode:e),new So(t)},Ue.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(p(188)):(e=Object.keys(e).join(","),Error(p(268,e)));return e=Go(t),e=e===null?null:e.stateNode,e},Ue.flushSync=function(e){return rn(e)},Ue.hydrate=function(e,t,n){if(!_l(t))throw Error(p(200));return Cl(null,e,t,!0,n)},Ue.hydrateRoot=function(e,t,n){if(!No(e))throw Error(p(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=Su;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=wu(t,null,e,1,n??null,l,!1,i,o),e[gt]=t.current,er(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new El(t)},Ue.render=function(e,t,n){if(!_l(t))throw Error(p(200));return Cl(null,e,t,!1,n)},Ue.unmountComponentAtNode=function(e){if(!_l(e))throw Error(p(40));return e._reactRootContainer?(rn(function(){Cl(null,null,e,!1,function(){e._reactRootContainer=null,e[gt]=null})}),!0):!1},Ue.unstable_batchedUpdates=mo,Ue.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!_l(n))throw Error(p(200));if(e==null||e._reactInternals===void 0)throw Error(p(38));return Cl(e,t,n,!1,r)},Ue.version="18.3.1-next-f1338f8080-20240426",Ue}var Tu;function Ff(){if(Tu)return _o.exports;Tu=1;function h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)}catch(D){console.error(D)}}return h(),_o.exports=Of(),_o.exports}var Lu;function Uf(){if(Lu)return Ml;Lu=1;var h=Ff();return Ml.createRoot=h.createRoot,Ml.hydrateRoot=h.hydrateRoot,Ml}var Af=Uf();const Bf=(h,D)=>{let p=1;for(let I=0;I<D;I++)p=p*(h-I)/(I+1);return Math.round(p)},Vf=(h,D)=>{const p=[],I=(M,O,V)=>{if(V===0){p.push(M.slice());return}for(let Y=O;Y<=h-V;Y++)M.push(Y),I(M,Y+1,V-1),M.pop()};return I([],0,D),p},Hf=(h,D)=>{const p=Array(D).fill(0);return h.forEach(I=>p[I]=1),p.join("")},Ru=({progress:h})=>{const p=[0,2,4];return a.jsxs("div",{className:"scene-container",children:[a.jsx("h2",{className:"scene-title",style:{opacity:Math.min(1,h*2)},children:"Scene 1: The Fermionic System"}),a.jsxs("div",{className:"lattice-container",style:{opacity:Math.min(1,h*3),transform:`translateY(${(1-Math.min(1,h*2))*30}px)`},children:[a.jsx("div",{className:"lattice-label",children:"1D Fermionic Lattice"}),a.jsx("div",{className:"lattice",children:[...Array(6)].map((I,M)=>a.jsxs("div",{className:"site-wrapper",children:[a.jsx("div",{className:`site ${p.includes(M)?"occupied":"empty"}`,style:{animationDelay:`${M*.1}s`,transform:`scale(${Math.min(1,h*4-M*.3)})`},children:p.includes(M)?"●":"○"}),a.jsxs("div",{className:"site-index",children:["m=",M+1]})]},M))}),a.jsx("div",{className:"lattice-connections",children:[...Array(5)].map((I,M)=>a.jsx("div",{className:"connection",style:{opacity:Math.min(1,h*4-.5),width:h>.3?"40px":"0px"}},M))})]}),a.jsx("div",{className:"info-box",style:{opacity:Math.min(1,(h-.3)*3),transform:`translateX(${(1-Math.min(1,(h-.3)*3))*-50}px)`},children:a.jsxs("div",{className:"constraint",children:[a.jsx("span",{className:"pauli-icon",children:"⚛"}),"Pauli exclusion: ",a.jsx("span",{className:"highlight",children:"max one fermion per mode"})]})}),a.jsxs("div",{className:"example-text",style:{opacity:Math.min(1,(h-.5)*3)},children:["Example: ",a.jsx("span",{className:"math",children:"N = 3"})," fermions in ",a.jsx("span",{className:"math",children:"M = 6"})," modes"]}),a.jsxs("div",{className:"state-notation",style:{opacity:Math.min(1,(h-.7)*4)},children:["Current state: ",a.jsx("span",{className:"ket",children:"|101010⟩"})]})]})},$f=({progress:h})=>{const I=Vf(6,3),M=Bf(6,3),O=Math.pow(2,6),V=Math.floor(h*I.length*1.5);return a.jsxs("div",{className:"scene-container",children:[a.jsx("h2",{className:"scene-title",style:{opacity:Math.min(1,h*2)},children:"Scene 2: Hilbert Space Explosion"}),a.jsxs("div",{className:"hilbert-section",style:{opacity:Math.min(1,h*3)},children:[a.jsx("div",{className:"section-label",children:"Fixed-N Fock States (N=3)"}),a.jsx("div",{className:"fock-grid",children:I.slice(0,Math.min(V,I.length)).map((Y,F)=>a.jsxs("div",{className:"fock-state",style:{animationDelay:`${F*.05}s`,opacity:Math.min(1,(h*1.5-F/I.length)*3)},children:["|",Hf(Y,6),"⟩"]},F))})]}),a.jsx("div",{className:"dimension-box",style:{opacity:Math.min(1,(h-.3)*3),transform:`scale(${Math.min(1,(h-.3)*3)})`},children:a.jsxs("div",{className:"dim-formula",children:["dim(ℋ",a.jsx("sub",{children:"N=3"}),") = ",a.jsxs("span",{className:"binomial",children:["(",a.jsx("sup",{children:"6"}),a.jsx("sub",{children:"3"}),")"]})," = ",a.jsx("span",{className:"result",children:M})]})}),h>.6&&a.jsxs("div",{className:"full-space",style:{opacity:Math.min(1,(h-.6)*4)},children:[a.jsx("div",{className:"section-label highlight-red",children:"Full Fermionic Fock Space"}),a.jsx("div",{className:"full-dim-box",children:a.jsxs("div",{className:"dim-formula large",children:["dim(ℋ",a.jsx("sub",{children:"full"}),") = 2",a.jsx("sup",{children:"6"})," = ",a.jsx("span",{className:"result exploding",children:O})]})}),a.jsx("div",{className:"exponential-warning",children:"⚠ Exponential growth in M"})]}),h>.8&&a.jsxs("div",{className:"narration",style:{opacity:(h-.8)*5},children:['"Quantum evolution requires solving ',a.jsx("span",{className:"highlight",children:"one equation per Hilbert-space amplitude"}),'."']})]})},Qf=({progress:h})=>{const[D,p]=_t.useState("2");return _t.useEffect(()=>{if(h>.3){const I=Math.floor((h-.3)*5e5/.7);p(`2^{${Math.min(I,5e5).toLocaleString()}}`)}},[h]),a.jsxs("div",{className:"scene-container disaster-scene",children:[a.jsx("h2",{className:"scene-title",style:{opacity:Math.min(1,h*2)},children:"Scene 3: The Scaling Disaster"}),a.jsxs("div",{className:"scale-transition",style:{opacity:Math.min(1,h*3)},children:[a.jsx("div",{className:"scale-from",children:a.jsx("span",{className:"crossed",children:"6 modes"})}),a.jsx("div",{className:"scale-arrow",children:"→"}),a.jsx("div",{className:"scale-to",children:a.jsx("span",{className:"huge-number",children:"500,000 modes"})})]}),a.jsx("div",{className:"chaos-cloud",style:{opacity:Math.min(1,(h-.2)*2),transform:`scale(${.5+h*.8})`},children:a.jsx("div",{className:"cloud-particles",children:[...Array(50)].map((I,M)=>a.jsx("div",{className:"particle",style:{left:`${10+Math.random()*80}%`,top:`${10+Math.random()*80}%`,animationDelay:`${Math.random()*2}s`,opacity:h>.3?.6:0},children:"|...⟩"},M))})}),a.jsxs("div",{className:"disaster-number",style:{opacity:Math.min(1,(h-.4)*3),transform:`scale(${Math.min(1.5,.8+(h-.4)*2)})`},children:[a.jsx("div",{className:"number-label",children:"Hilbert Space Dimension:"}),a.jsxs("div",{className:"huge-exp",children:["2",a.jsx("sup",{children:"500,000"})," ≈ 10",a.jsx("sup",{children:"150,000"})]})]}),h>.6&&a.jsxs("div",{className:"comparison",style:{opacity:(h-.6)*3},children:[a.jsxs("div",{className:"comp-item universe",children:[a.jsx("div",{className:"comp-icon",children:"🌌"}),a.jsxs("div",{className:"comp-text",children:["Atoms in universe: ~10",a.jsx("sup",{children:"80"})]})]}),a.jsx("div",{className:"comp-vs",children:"≪"}),a.jsxs("div",{className:"comp-item equations",children:[a.jsx("div",{className:"comp-icon",children:"∞"}),a.jsxs("div",{className:"comp-text",children:["Equations needed: 10",a.jsx("sup",{children:"150,000"})]})]})]}),h>.8&&a.jsx("div",{className:"dramatic-text",style:{opacity:(h-.8)*5},children:'"More equations than atoms in the observable universe."'})]})},Wf=({progress:h})=>a.jsxs("div",{className:"scene-container phase-space-intro",children:[a.jsx("div",{className:"hard-cut",style:{opacity:h<.1?1-h*10:0,background:"#000"}}),a.jsx("h2",{className:"scene-title",style:{opacity:Math.min(1,(h-.1)*3)},children:"Scene 4: Phase Space Representation"}),a.jsx("div",{className:"conceptual-shift",style:{opacity:Math.min(1,(h-.2)*3)},children:a.jsx("div",{className:"shift-label",children:"Conceptual Shift"})}),a.jsx("div",{className:"majorana-intro",style:{opacity:Math.min(1,(h-.3)*3),transform:`translateY(${(1-Math.min(1,(h-.3)*3))*30}px)`},children:a.jsxs("div",{className:"mode-split",children:[a.jsxs("div",{className:"fermionic-mode",children:[a.jsx("div",{className:"mode-label",children:"Fermionic Mode"}),a.jsxs("div",{className:"mode-symbol",children:["ĉ",a.jsx("sub",{children:"j"})]})]}),a.jsx("div",{className:"split-arrow",children:"⟶"}),a.jsxs("div",{className:"majorana-pair",children:[a.jsx("div",{className:"majorana-op",children:a.jsxs("div",{className:"maj-symbol",children:["γ",a.jsx("sub",{children:"2j-1"})]})}),a.jsx("div",{className:"majorana-op",children:a.jsxs("div",{className:"maj-symbol",children:["γ",a.jsx("sub",{children:"2j"})]})}),a.jsx("div",{className:"pair-label",children:"Majorana Pair"})]})]})}),a.jsxs("div",{className:"majorana-network",style:{opacity:Math.min(1,(h-.5)*3)},children:[a.jsx("div",{className:"network-label",children:"2M = 12 Majorana Operators"}),a.jsx("div",{className:"network-nodes",children:[...Array(12)].map((D,p)=>a.jsxs("div",{className:"majorana-node",style:{animationDelay:`${p*.08}s`,opacity:Math.min(1,(h-.5)*4-p*.05)},children:["γ",a.jsx("sub",{children:p+1})]},p))})]}),h>.7&&a.jsxs("div",{className:"representation-label",style:{opacity:(h-.7)*4},children:['"Switch representation: ',a.jsx("span",{className:"highlight",children:"Fermionic Gaussian / Majorana Phase Space"}),'"']})]}),Kf=({progress:h})=>{const M=[];for(let O=0;O<12;O++)for(let V=0;V<12;V++)M.push({i:O,j:V});return a.jsxs("div",{className:"scene-container covariance-scene",children:[a.jsx("h2",{className:"scene-title",style:{opacity:Math.min(1,h*2)},children:"Scene 5: The Covariance Matrix"}),a.jsxs("div",{className:"matrix-section",style:{opacity:Math.min(1,h*3),transform:`scale(${Math.min(1,.8+h*.3)})`},children:[a.jsx("div",{className:"matrix-label",children:"2M × 2M Antisymmetric Covariance Matrix (M=6)"}),a.jsx("div",{className:"matrix-grid",children:M.map(({i:O,j:V},Y)=>{const F=V>O,se=O===V,ce=V<O,Z=h*2-Y*.005;return a.jsx("div",{className:`matrix-cell ${se?"diagonal":""} ${F?"upper":""} ${ce?"lower":""}`,style:{opacity:Math.min(1,Z),background:se?"rgba(100, 100, 100, 0.3)":F?`rgba(220, 50, 50, ${.3+(h>.5?.4:0)})`:"rgba(50, 50, 80, 0.3)"},children:se?"0":F?"x":"-x"},Y)})}),a.jsxs("div",{className:"matrix-dims",children:[12," × ",12]})]}),a.jsxs("div",{className:"antisymmetry-note",style:{opacity:Math.min(1,(h-.3)*3)},children:[a.jsxs("div",{className:"property",children:["Antisymmetry: ",a.jsxs("span",{className:"math",children:["x",a.jsx("sub",{children:"ij"})," = -x",a.jsx("sub",{children:"ji"})]})]}),a.jsxs("div",{className:"property",children:["Diagonal: ",a.jsxs("span",{className:"math",children:["x",a.jsx("sub",{children:"ii"})," = 0"]})]})]}),h>.5&&a.jsx("div",{className:"highlight-upper",style:{opacity:(h-.5)*3},children:a.jsx("div",{className:"highlight-label",children:"Only upper triangular matters!"})}),a.jsxs("div",{className:"formula-box",style:{opacity:Math.min(1,(h-.6)*3)},children:[a.jsxs("div",{className:"formula",children:["Independent variables = ",a.jsxs("span",{className:"frac",children:[a.jsx("span",{className:"num",children:"(2M)(2M-1)"}),a.jsx("span",{className:"den",children:"2"})]})]}),a.jsxs("div",{className:"substitution",children:["= ",a.jsxs("span",{className:"frac",children:[a.jsx("span",{className:"num",children:"12 × 11"}),a.jsx("span",{className:"den",children:"2"})]})," = ",a.jsx("span",{className:"result",children:66})]})]}),h>.8&&a.jsxs("div",{className:"key-insight",style:{opacity:(h-.8)*5},children:['"These ',a.jsxs("span",{className:"highlight",children:[66," numbers"]}),' are the dynamical variables."']})]})},Yf=({progress:h})=>a.jsxs("div",{className:"scene-container split-scene",children:[a.jsx("h2",{className:"scene-title",style:{opacity:Math.min(1,h*2)},children:"Scene 6: Equations to Solve"}),a.jsxs("div",{className:"split-container",children:[a.jsxs("div",{className:"split-left",style:{opacity:Math.min(1,h*3),transform:`translateX(${(1-Math.min(1,h*2))*-50}px)`},children:[a.jsx("div",{className:"split-header hilbert-header",children:"Hilbert Space"}),a.jsxs("div",{className:"amplitude-stack",children:[a.jsx("div",{className:"amplitude-label",children:"Quantum Amplitudes:"}),a.jsxs("div",{className:"amplitudes",children:[[...Array(5)].map((D,p)=>a.jsxs("div",{className:"amplitude",style:{opacity:Math.min(1,(h-.1)*3-p*.1)},children:["ψ",a.jsx("sub",{children:p+1})]},p)),a.jsx("div",{className:"amplitude dots",children:"⋮"}),a.jsx("div",{className:"amplitude count",children:"20 states"})]})]}),a.jsxs("div",{className:"equation-type",style:{opacity:(h-.3)*3},children:[a.jsx("div",{className:"eq-label",children:"Each satisfies:"}),a.jsx("div",{className:"schrodinger",children:"iℏ ∂ψ/∂t = Ĥψ"})]}),h>.5&&a.jsxs("div",{className:"density-explosion",style:{opacity:(h-.5)*3},children:[a.jsx("div",{className:"density-label",children:"Density matrix:"}),a.jsx("div",{className:"density-size",children:"20 × 20 = 400 elements"}),a.jsx("div",{className:"explosion-icon",children:"💥"})]})]}),a.jsx("div",{className:"split-divider",style:{opacity:Math.min(1,h*2)}}),a.jsxs("div",{className:"split-right",style:{opacity:Math.min(1,h*3),transform:`translateX(${(1-Math.min(1,h*2))*50}px)`},children:[a.jsx("div",{className:"split-header phase-header",children:"Phase Space"}),a.jsxs("div",{className:"variable-stack",children:[a.jsx("div",{className:"variable-label",children:"Covariance Variables:"}),a.jsxs("div",{className:"variables",children:[[...Array(5)].map((D,p)=>a.jsxs("div",{className:"variable",style:{opacity:Math.min(1,(h-.1)*3-p*.1)},children:["x",a.jsx("sub",{children:p+1})]},p)),a.jsx("div",{className:"variable dots",children:"⋮"}),a.jsx("div",{className:"variable count",children:"66 variables"})]})]}),a.jsxs("div",{className:"sde-box",style:{opacity:(h-.3)*3},children:[a.jsx("div",{className:"eq-label",children:"Each satisfies SDE:"}),a.jsxs("div",{className:"sde",children:[a.jsxs("span",{className:"deriv",children:["dx",a.jsx("sub",{children:"ij"}),"/dt"]})," = A",a.jsx("sub",{children:"ij"}),"(x) + Σ",a.jsx("sub",{children:"k"})," B",a.jsx("sub",{children:"ij,k"}),"(x) η",a.jsx("sub",{children:"k"}),"(t)"]})]}),h>.5&&a.jsxs("div",{className:"stochastic-note",style:{opacity:(h-.5)*3},children:[a.jsx("div",{className:"note-label",children:"Stochastic dynamics"}),a.jsx("div",{className:"check-icon",children:"✓ Tractable"})]})]})]}),h>.8&&a.jsx("div",{className:"comparison-note",style:{opacity:(h-.8)*5},children:'"One equation per independent phase-space variable"'})]}),Xf=({progress:h})=>{const D=[{method:"Hilbert space",scaling:"2^M",color:"#dc3545"},{method:"Fixed-N sector",scaling:"(M choose N)",color:"#fd7e14"},{method:"Majorana phase space",scaling:"~2M²",color:"#28a745"}];return a.jsxs("div",{className:"scene-container scaling-scene",children:[a.jsx("h2",{className:"scene-title",style:{opacity:Math.min(1,h*2)},children:"Scene 7: Scaling Comparison"}),a.jsxs("div",{className:"scaling-table",style:{opacity:Math.min(1,h*3),transform:`translateY(${(1-Math.min(1,h*2))*30}px)`},children:[a.jsxs("div",{className:"table-header",children:[a.jsx("div",{className:"th",children:"Representation"}),a.jsx("div",{className:"th",children:"Scaling"}),a.jsx("div",{className:"th",children:"M = 500,000"})]}),D.map((p,I)=>a.jsxs("div",{className:"table-row",style:{opacity:Math.min(1,(h-.1)*4-I*.2),borderLeft:`4px solid ${p.color}`},children:[a.jsx("div",{className:"td method",children:p.method}),a.jsx("div",{className:"td scaling",children:p.scaling}),a.jsxs("div",{className:"td result",children:[I===0&&a.jsx("span",{className:"exploding-bar",style:{width:`${Math.min(100,(h-.3)*300)}%`},children:"→∞"}),I===1&&a.jsx("span",{className:"large-bar",style:{width:`${Math.min(80,(h-.3)*200)}%`},children:"huge"}),I===2&&a.jsx("span",{className:"manageable-bar",style:{width:`${Math.min(30,(h-.3)*100)}%`},children:"5×10¹¹"})]})]},I))]}),a.jsxs("div",{className:"visual-bars",style:{opacity:Math.min(1,(h-.4)*3)},children:[a.jsx("div",{className:"bar-container",children:a.jsxs("div",{className:"bar hilbert-bar",style:{width:h>.5?"100%":"0%",background:"linear-gradient(90deg, #dc3545, #ff6b6b)"},children:[a.jsx("span",{className:"bar-label",children:"Hilbert: 2^500,000 → ∞"}),a.jsx("span",{className:"overflow",children:"→→→"})]})}),a.jsx("div",{className:"bar-container",children:a.jsx("div",{className:"bar phase-bar",style:{width:h>.6?"15%":"0%",background:"linear-gradient(90deg, #28a745, #5cb85c)"},children:a.jsx("span",{className:"bar-label",children:"Phase: ~5×10¹¹"})})})]}),h>.7&&a.jsxs("div",{className:"key-message",style:{opacity:(h-.7)*4},children:[a.jsx("span",{className:"exponential",children:"Exponential quantum complexity"}),a.jsx("span",{className:"arrow",children:"→"}),a.jsx("span",{className:"polynomial",children:"Polynomial stochastic dynamics"})]})]})},Gf=({progress:h})=>a.jsx("div",{className:"scene-container final-scene",children:a.jsx("div",{className:"final-fade",style:{opacity:Math.min(1,h*2)},children:a.jsxs("div",{className:"final-box",children:[a.jsx("h2",{className:"final-title",children:"Key Takeaway"}),a.jsxs("div",{className:"main-message",style:{opacity:Math.min(1,(h-.2)*3),transform:`translateY(${(1-Math.min(1,(h-.2)*3))*20}px)`},children:["Fermionic phase-space methods do ",a.jsx("span",{className:"emphasis",children:"NOT"})," solve the Schrödinger equation."]}),a.jsxs("div",{className:"secondary-message",style:{opacity:Math.min(1,(h-.4)*3)},children:["They solve ",a.jsx("span",{className:"highlight",children:"stochastic equations"})," for covariance variables whose statistics reproduce quantum physics."]}),a.jsx("div",{className:"divider",style:{width:h>.5?"80%":"0%"}}),a.jsxs("div",{className:"subtext",style:{opacity:Math.min(1,(h-.6)*3)},children:['"Quantum complexity is moved from ',a.jsx("span",{className:"from",children:"state storage"})," to ",a.jsx("span",{className:"to",children:"statistical sampling"}),'."']}),a.jsxs("div",{className:"transformation-visual",style:{opacity:Math.min(1,(h-.7)*4)},children:[a.jsxs("div",{className:"trans-from",children:[a.jsx("div",{className:"trans-icon",children:"🌊"}),a.jsx("div",{className:"trans-label",children:"Wavefunction"}),a.jsx("div",{className:"trans-scale",children:"2^M amplitudes"})]}),a.jsx("div",{className:"trans-arrow",children:"⟹"}),a.jsxs("div",{className:"trans-to",children:[a.jsx("div",{className:"trans-icon",children:"📊"}),a.jsx("div",{className:"trans-label",children:"Statistics"}),a.jsx("div",{className:"trans-scale",children:"~M² samples"})]})]})]})})});function Zf(){const[h,D]=_t.useState(1),[p,I]=_t.useState(0),[M,O]=_t.useState(!1),[V,Y]=_t.useState(!1),F=_t.useRef(null),se=8,ce=8e3;_t.useEffect(()=>{if(M){const he=Date.now()-p*ce,pe=()=>{const J=Date.now()-he,K=Math.min(1,J/ce);I(K),K>=1&&V&&h<se?(D(Je=>Je+1),I(0)):K<1?F.current=requestAnimationFrame(pe):O(!1)};return F.current=requestAnimationFrame(pe),()=>{F.current&&cancelAnimationFrame(F.current)}}},[M,h,V]);const Z=he=>{D(he),I(0),O(!1)},q=()=>{switch(h){case 1:return a.jsx(Ru,{progress:p});case 2:return a.jsx($f,{progress:p});case 3:return a.jsx(Qf,{progress:p});case 4:return a.jsx(Wf,{progress:p});case 5:return a.jsx(Kf,{progress:p});case 6:return a.jsx(Yf,{progress:p});case 7:return a.jsx(Xf,{progress:p});case 8:return a.jsx(Gf,{progress:p});default:return a.jsx(Ru,{progress:p})}};return a.jsxs("div",{className:"animation-container",children:[a.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        .animation-container {
          width: 100%;
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0a12 0%, #12121f 50%, #0a0a12 100%);
          color: #e8e8f0;
          font-family: 'IBM Plex Sans', sans-serif;
          overflow: hidden;
        }
        
        .scene-container {
          width: 100%;
          min-height: calc(100vh - 140px);
          padding: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          position: relative;
        }
        
        .scene-title {
          font-size: 28px;
          font-weight: 600;
          color: #fff;
          margin-bottom: 40px;
          text-align: center;
          letter-spacing: 0.5px;
        }
        
        /* Controls */
        .controls {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(10, 10, 18, 0.95);
          backdrop-filter: blur(10px);
          padding: 20px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 100;
        }
        
        .scene-nav {
          display: flex;
          gap: 8px;
        }
        
        .scene-btn {
          width: 36px;
          height: 36px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          color: #888;
          border-radius: 6px;
          cursor: pointer;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          transition: all 0.2s ease;
        }
        
        .scene-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }
        
        .scene-btn.active {
          background: rgba(220, 50, 50, 0.3);
          border-color: #dc3545;
          color: #fff;
        }
        
        .play-controls {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .play-btn {
          padding: 10px 24px;
          background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
          border: none;
          color: #fff;
          border-radius: 6px;
          cursor: pointer;
          font-family: 'IBM Plex Sans', sans-serif;
          font-weight: 500;
          font-size: 14px;
          transition: all 0.2s ease;
        }
        
        .play-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(220, 50, 50, 0.3);
        }
        
        .auto-play-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #888;
          font-size: 13px;
        }
        
        .auto-play-toggle input {
          accent-color: #dc3545;
        }
        
        .progress-bar {
          flex: 1;
          max-width: 300px;
          height: 4px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
          margin: 0 20px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #dc3545, #ff6b6b);
          border-radius: 2px;
          transition: width 0.1s linear;
        }
        
        /* Scene 1 - Fermionic System */
        .lattice-container {
          margin-bottom: 40px;
        }
        
        .lattice-label {
          text-align: center;
          font-size: 14px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        .lattice {
          display: flex;
          gap: 30px;
          justify-content: center;
          position: relative;
        }
        
        .site-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        
        .site {
          width: 50px;
          height: 50px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          transition: all 0.3s ease;
        }
        
        .site.occupied {
          background: rgba(220, 50, 50, 0.3);
          border-color: #dc3545;
          color: #ff6b6b;
          box-shadow: 0 0 20px rgba(220, 50, 50, 0.3);
        }
        
        .site.empty {
          color: #555;
        }
        
        .site-index {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #666;
        }
        
        .lattice-connections {
          position: absolute;
          top: 25px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 30px;
          padding-left: 50px;
        }
        
        .connection {
          height: 2px;
          background: rgba(255, 255, 255, 0.2);
          transition: width 0.5s ease;
        }
        
        .info-box {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 20px 30px;
          margin: 20px 0;
        }
        
        .constraint {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 16px;
        }
        
        .pauli-icon {
          font-size: 24px;
          color: #dc3545;
        }
        
        .highlight {
          color: #ff6b6b;
          font-weight: 500;
        }
        
        .example-text {
          font-size: 20px;
          margin-top: 30px;
        }
        
        .math {
          font-family: 'IBM Plex Mono', monospace;
          color: #ff6b6b;
          font-weight: 500;
        }
        
        .state-notation {
          margin-top: 30px;
          font-size: 18px;
        }
        
        .ket {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 24px;
          color: #ff6b6b;
          background: rgba(220, 50, 50, 0.1);
          padding: 8px 16px;
          border-radius: 4px;
        }
        
        /* Scene 2 - Hilbert Space */
        .hilbert-section {
          width: 100%;
          max-width: 800px;
          margin-bottom: 30px;
        }
        
        .section-label {
          font-size: 16px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .fock-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;
        }
        
        .fock-state {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 10px;
          border-radius: 4px;
          text-align: center;
          animation: fadeInUp 0.3s ease forwards;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .dimension-box {
          background: linear-gradient(135deg, rgba(220, 50, 50, 0.1) 0%, rgba(220, 50, 50, 0.05) 100%);
          border: 1px solid rgba(220, 50, 50, 0.3);
          border-radius: 8px;
          padding: 20px 40px;
          margin: 30px 0;
        }
        
        .dim-formula {
          font-size: 20px;
          font-family: 'IBM Plex Mono', monospace;
        }
        
        .binomial {
          display: inline-block;
          text-align: center;
          vertical-align: middle;
          margin: 0 5px;
        }
        
        .binomial sup, .binomial sub {
          display: block;
          font-size: 14px;
          line-height: 1.2;
        }
        
        .result {
          color: #ff6b6b;
          font-weight: 600;
          font-size: 28px;
        }
        
        .full-space {
          margin-top: 40px;
          text-align: center;
        }
        
        .highlight-red {
          color: #dc3545;
        }
        
        .full-dim-box {
          margin: 20px 0;
        }
        
        .dim-formula.large {
          font-size: 28px;
        }
        
        .result.exploding {
          animation: pulse 0.5s ease infinite;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        .exponential-warning {
          color: #fd7e14;
          font-size: 14px;
          margin-top: 10px;
        }
        
        .narration {
          margin-top: 40px;
          font-size: 18px;
          font-style: italic;
          color: #aaa;
          text-align: center;
          max-width: 600px;
        }
        
        /* Scene 3 - Disaster */
        .disaster-scene {
          background: radial-gradient(circle at center, rgba(220, 50, 50, 0.1) 0%, transparent 70%);
        }
        
        .scale-transition {
          display: flex;
          align-items: center;
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .scale-from .crossed {
          text-decoration: line-through;
          color: #666;
          font-size: 24px;
        }
        
        .scale-arrow {
          font-size: 32px;
          color: #dc3545;
        }
        
        .scale-to .huge-number {
          font-size: 36px;
          font-weight: 600;
          color: #ff6b6b;
        }
        
        .chaos-cloud {
          position: relative;
          width: 400px;
          height: 200px;
          margin: 30px 0;
        }
        
        .cloud-particles {
          position: relative;
          width: 100%;
          height: 100%;
        }
        
        .particle {
          position: absolute;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          color: rgba(255, 255, 255, 0.5);
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        .disaster-number {
          text-align: center;
          margin: 30px 0;
        }
        
        .number-label {
          font-size: 16px;
          color: #888;
          margin-bottom: 10px;
        }
        
        .huge-exp {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 36px;
          color: #dc3545;
        }
        
        .comparison {
          display: flex;
          align-items: center;
          gap: 40px;
          margin-top: 40px;
        }
        
        .comp-item {
          text-align: center;
        }
        
        .comp-icon {
          font-size: 48px;
          margin-bottom: 10px;
        }
        
        .comp-text {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
        }
        
        .comp-vs {
          font-size: 32px;
          color: #dc3545;
        }
        
        .dramatic-text {
          margin-top: 40px;
          font-size: 22px;
          font-style: italic;
          color: #ff6b6b;
          text-align: center;
        }
        
        /* Scene 4 - Phase Space */
        .phase-space-intro {
          position: relative;
        }
        
        .hard-cut {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 10;
          pointer-events: none;
        }
        
        .conceptual-shift {
          margin-bottom: 40px;
        }
        
        .shift-label {
          font-size: 24px;
          font-weight: 300;
          color: #28a745;
          text-transform: uppercase;
          letter-spacing: 4px;
        }
        
        .majorana-intro {
          margin: 40px 0;
        }
        
        .mode-split {
          display: flex;
          align-items: center;
          gap: 40px;
        }
        
        .fermionic-mode, .majorana-pair {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 30px;
          text-align: center;
        }
        
        .mode-label, .pair-label {
          font-size: 12px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 15px;
        }
        
        .mode-symbol {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 32px;
          color: #fff;
        }
        
        .split-arrow {
          font-size: 32px;
          color: #28a745;
        }
        
        .majorana-pair {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .majorana-pair > div:first-child {
          display: flex;
          gap: 20px;
        }
        
        .majorana-op {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 8px;
          padding: 20px;
        }
        
        .maj-symbol {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 24px;
          color: #5cb85c;
        }
        
        .majorana-network {
          margin-top: 40px;
        }
        
        .network-label {
          font-size: 16px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .network-nodes {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          justify-content: center;
          max-width: 500px;
        }
        
        .majorana-node {
          width: 50px;
          height: 50px;
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #5cb85c;
          animation: nodeAppear 0.3s ease forwards;
        }
        
        @keyframes nodeAppear {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .representation-label {
          margin-top: 40px;
          font-size: 18px;
          font-style: italic;
          color: #aaa;
        }
        
        /* Scene 5 - Covariance Matrix */
        .covariance-scene {
          padding-top: 30px;
        }
        
        .matrix-section {
          margin-bottom: 30px;
        }
        
        .matrix-label {
          font-size: 14px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .matrix-grid {
          display: grid;
          grid-template-columns: repeat(12, 28px);
          gap: 2px;
          background: rgba(255, 255, 255, 0.05);
          padding: 10px;
          border-radius: 8px;
        }
        
        .matrix-cell {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          border-radius: 2px;
          transition: all 0.3s ease;
        }
        
        .matrix-cell.diagonal {
          color: #666;
        }
        
        .matrix-cell.upper {
          color: #ff6b6b;
        }
        
        .matrix-cell.lower {
          color: #555;
        }
        
        .matrix-dims {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #666;
          margin-top: 10px;
          text-align: center;
        }
        
        .antisymmetry-note {
          display: flex;
          gap: 40px;
          margin: 20px 0;
        }
        
        .property {
          font-size: 16px;
        }
        
        .property .math {
          font-size: 16px;
        }
        
        .highlight-upper {
          margin: 20px 0;
        }
        
        .highlight-label {
          color: #ff6b6b;
          font-weight: 500;
          font-size: 18px;
        }
        
        .formula-box {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 8px;
          padding: 20px 40px;
          margin: 30px 0;
          text-align: center;
        }
        
        .formula {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 18px;
          margin-bottom: 15px;
        }
        
        .frac {
          display: inline-flex;
          flex-direction: column;
          vertical-align: middle;
          text-align: center;
          margin: 0 10px;
        }
        
        .frac .num {
          border-bottom: 1px solid #888;
          padding-bottom: 2px;
        }
        
        .frac .den {
          padding-top: 2px;
        }
        
        .substitution {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 20px;
        }
        
        .key-insight {
          margin-top: 30px;
          font-size: 20px;
          font-style: italic;
          color: #aaa;
        }
        
        /* Scene 6 - Split Screen */
        .split-scene {
          padding: 30px;
        }
        
        .split-container {
          display: flex;
          width: 100%;
          max-width: 1000px;
          gap: 20px;
        }
        
        .split-left, .split-right {
          flex: 1;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 30px;
        }
        
        .split-divider {
          width: 1px;
          background: rgba(255, 255, 255, 0.2);
        }
        
        .split-header {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 25px;
          padding-bottom: 15px;
          border-bottom: 2px solid;
        }
        
        .hilbert-header {
          color: #dc3545;
          border-color: #dc3545;
        }
        
        .phase-header {
          color: #28a745;
          border-color: #28a745;
        }
        
        .amplitude-stack, .variable-stack {
          margin-bottom: 25px;
        }
        
        .amplitude-label, .variable-label {
          font-size: 14px;
          color: #888;
          margin-bottom: 15px;
        }
        
        .amplitudes, .variables {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .amplitude, .variable {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          padding: 8px 12px;
          border-radius: 4px;
        }
        
        .amplitude {
          background: rgba(220, 50, 50, 0.1);
          border: 1px solid rgba(220, 50, 50, 0.3);
          color: #ff6b6b;
        }
        
        .variable {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          color: #5cb85c;
        }
        
        .amplitude.dots, .variable.dots {
          background: transparent;
          border: none;
        }
        
        .amplitude.count, .variable.count {
          background: transparent;
          border: none;
          font-weight: 600;
        }
        
        .equation-type, .sde-box {
          margin-bottom: 25px;
        }
        
        .eq-label {
          font-size: 12px;
          color: #888;
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        
        .schrodinger {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 18px;
          color: #ff6b6b;
        }
        
        .sde {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          color: #5cb85c;
          line-height: 1.6;
        }
        
        .deriv {
          color: #fff;
        }
        
        .density-explosion {
          background: rgba(220, 50, 50, 0.1);
          border: 1px solid rgba(220, 50, 50, 0.3);
          border-radius: 8px;
          padding: 20px;
          text-align: center;
        }
        
        .density-label {
          font-size: 12px;
          color: #888;
          margin-bottom: 10px;
        }
        
        .density-size {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 18px;
          color: #ff6b6b;
          margin-bottom: 10px;
        }
        
        .explosion-icon {
          font-size: 32px;
        }
        
        .stochastic-note {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 8px;
          padding: 20px;
          text-align: center;
        }
        
        .note-label {
          font-size: 14px;
          color: #888;
          margin-bottom: 10px;
        }
        
        .check-icon {
          font-size: 20px;
          color: #5cb85c;
          font-weight: 600;
        }
        
        .comparison-note {
          margin-top: 30px;
          font-size: 18px;
          font-style: italic;
          color: #aaa;
          text-align: center;
        }
        
        /* Scene 7 - Scaling */
        .scaling-scene {
          padding-top: 30px;
        }
        
        .scaling-table {
          width: 100%;
          max-width: 800px;
          margin-bottom: 40px;
        }
        
        .table-header {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
          padding: 15px 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px 8px 0 0;
        }
        
        .th {
          font-size: 12px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .table-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
          padding: 15px 20px;
          background: rgba(255, 255, 255, 0.02);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .td {
          font-size: 14px;
        }
        
        .td.method {
          font-weight: 500;
        }
        
        .td.scaling {
          font-family: 'IBM Plex Mono', monospace;
        }
        
        .td.result {
          position: relative;
        }
        
        .exploding-bar, .large-bar, .manageable-bar {
          display: inline-block;
          height: 24px;
          line-height: 24px;
          padding: 0 10px;
          border-radius: 4px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          transition: width 1s ease;
          overflow: hidden;
          white-space: nowrap;
        }
        
        .exploding-bar {
          background: linear-gradient(90deg, #dc3545, #ff6b6b);
          color: #fff;
        }
        
        .large-bar {
          background: linear-gradient(90deg, #fd7e14, #ffc107);
          color: #000;
        }
        
        .manageable-bar {
          background: linear-gradient(90deg, #28a745, #5cb85c);
          color: #fff;
        }
        
        .visual-bars {
          width: 100%;
          max-width: 800px;
          margin: 30px 0;
        }
        
        .bar-container {
          margin-bottom: 15px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
          overflow: hidden;
        }
        
        .bar {
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 15px;
          transition: width 1.5s ease;
          position: relative;
        }
        
        .bar-label {
          font-size: 12px;
          color: #fff;
          white-space: nowrap;
        }
        
        .overflow {
          animation: scrollRight 0.5s linear infinite;
        }
        
        @keyframes scrollRight {
          from { transform: translateX(0); }
          to { transform: translateX(10px); }
        }
        
        .key-message {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 40px;
          font-size: 20px;
        }
        
        .exponential {
          color: #dc3545;
          font-weight: 500;
        }
        
        .arrow {
          font-size: 28px;
          color: #888;
        }
        
        .polynomial {
          color: #28a745;
          font-weight: 500;
        }
        
        /* Scene 8 - Final */
        .final-scene {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 140px);
        }
        
        .final-fade {
          width: 100%;
          display: flex;
          justify-content: center;
        }
        
        .final-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 60px;
          max-width: 800px;
          text-align: center;
        }
        
        .final-title {
          font-size: 28px;
          font-weight: 300;
          color: #888;
          margin-bottom: 40px;
          text-transform: uppercase;
          letter-spacing: 4px;
        }
        
        .main-message {
          font-size: 24px;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        
        .main-message .emphasis {
          color: #dc3545;
          font-weight: 700;
          font-size: 28px;
        }
        
        .secondary-message {
          font-size: 20px;
          line-height: 1.6;
          color: #aaa;
          margin-bottom: 30px;
        }
        
        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          margin: 40px auto;
          transition: width 0.8s ease;
        }
        
        .subtext {
          font-size: 18px;
          font-style: italic;
          color: #888;
          margin-bottom: 40px;
        }
        
        .subtext .from {
          color: #dc3545;
        }
        
        .subtext .to {
          color: #28a745;
        }
        
        .transformation-visual {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 40px;
          margin-top: 40px;
        }
        
        .trans-from, .trans-to {
          text-align: center;
        }
        
        .trans-icon {
          font-size: 48px;
          margin-bottom: 15px;
        }
        
        .trans-label {
          font-size: 18px;
          font-weight: 500;
          margin-bottom: 8px;
        }
        
        .trans-from .trans-label {
          color: #dc3545;
        }
        
        .trans-to .trans-label {
          color: #28a745;
        }
        
        .trans-scale {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          color: #666;
        }
        
        .trans-arrow {
          font-size: 36px;
          color: #888;
        }
      `}),q(),a.jsxs("div",{className:"controls",children:[a.jsx("div",{className:"scene-nav",children:[...Array(se)].map((he,pe)=>a.jsx("button",{className:`scene-btn ${h===pe+1?"active":""}`,onClick:()=>Z(pe+1),children:pe+1},pe))}),a.jsx("div",{className:"progress-bar",children:a.jsx("div",{className:"progress-fill",style:{width:`${p*100}%`}})}),a.jsxs("div",{className:"play-controls",children:[a.jsx("button",{className:"play-btn",onClick:()=>{p>=1&&I(0),O(!M)},children:M?"⏸ Pause":"▶ Play Scene"}),a.jsxs("label",{className:"auto-play-toggle",children:[a.jsx("input",{type:"checkbox",checked:V,onChange:he=>Y(he.target.checked)}),"Auto-advance"]})]})]})]})}function qf(){return a.jsxs("div",{style:{padding:"20px",textAlign:"center"},children:[a.jsx("h2",{children:"Fermionic / Quasiparticle Animation"}),a.jsx(Zf,{})]})}Af.createRoot(document.getElementById("root")).render(a.jsx(_t.StrictMode,{children:a.jsx(qf,{})}));
