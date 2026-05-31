var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(e&&(t=e(e=0)),t),s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),c=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},l=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},u=(n,r,a)=>(a=n==null?{}:e(i(n)),l(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n)),d=e=>a.call(e,`module.exports`)?e[`module.exports`]:l(t({},`__esModule`,{value:!0}),e);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var f=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function ee(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return ee(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function oe(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,oe(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),oe(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=oe(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=oe(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return oe(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return oe(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function D(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var O=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},k={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=k,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ee(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return ee(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:D}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,O)}catch(e){O(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.6`})),p=s(((e,t)=>{t.exports=f()})),m=s((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,E());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}var S=!1,C=-1,w=5,T=-1;function ee(){return g?!0:!(e.unstable_now()-T<w)}function te(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ee());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?E():S=!1}}}var E;if(typeof y==`function`)E=function(){y(te)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=te,E=function(){re.postMessage(null)}}else E=function(){_(te,0)};function ie(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,E()))),r},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),h=s(((e,t)=>{t.exports=m()})),g=s((e=>{var t=p();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.6`})),_=s(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=s((e=>{var t=h(),n=p(),r=_();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=d(e),t!==null)return t;e=e.sibling}return null}var f=Object.assign,m=Symbol.for(`react.element`),g=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),T=Symbol.for(`react.suspense`),ee=Symbol.for(`react.suspense_list`),te=Symbol.for(`react.memo`),E=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.memo_cache_sentinel`),ie=Symbol.iterator;function ae(e){return typeof e!=`object`||!e?null:(e=ie&&e[ie]||e[`@@iterator`],typeof e==`function`?e:null)}var oe=Symbol.for(`react.client.reference`);function se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case T:return`Suspense`;case ee:return`SuspenseList`;case ne:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case te:return t=e.displayName||null,t===null?se(e.type)||`Memo`:t;case E:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}var D=Array.isArray,O=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},le=[],ue=-1;function de(e){return{current:e}}function fe(e){0>ue||(e.current=le[ue],le[ue]=null,ue--)}function A(e,t){ue++,le[ue]=e.current,e.current=t}var pe=de(null),me=de(null),he=de(null),ge=de(null);function _e(e,t){switch(A(he,t),A(me,e),A(pe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}fe(pe),A(pe,e)}function ve(){fe(pe),fe(me),fe(he)}function ye(e){e.memoizedState!==null&&A(ge,e);var t=pe.current,n=Hd(t,e.type);t!==n&&(A(me,e),A(pe,n))}function be(e){me.current===e&&(fe(pe),fe(me)),ge.current===e&&(fe(ge),Qf._currentValue=ce)}var xe,Se;function Ce(e){if(xe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);xe=t&&t[1]||``,Se=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+xe+e+Se}var we=!1;function Te(e,t){if(!e||we)return``;we=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,`props`,{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,`name`,{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{we=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ce(n):``}function Ee(e,t){switch(e.tag){case 26:case 27:case 5:return Ce(e.type);case 16:return Ce(`Lazy`);case 13:return e.child!==t&&t!==null?Ce(`Suspense Fallback`):Ce(`Suspense`);case 19:return Ce(`SuspenseList`);case 0:case 15:return Te(e.type,!1);case 11:return Te(e.type.render,!1);case 1:return Te(e.type,!0);case 31:return Ce(`Activity`);default:return``}}function De(e){try{var t=``,n=null;do t+=Ee(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Oe=Object.prototype.hasOwnProperty,ke=t.unstable_scheduleCallback,Ae=t.unstable_cancelCallback,je=t.unstable_shouldYield,Me=t.unstable_requestPaint,Ne=t.unstable_now,Pe=t.unstable_getCurrentPriorityLevel,Fe=t.unstable_ImmediatePriority,Ie=t.unstable_UserBlockingPriority,Le=t.unstable_NormalPriority,j=t.unstable_LowPriority,Re=t.unstable_IdlePriority,ze=t.log,Be=t.unstable_setDisableYieldValue,Ve=null,He=null;function M(e){if(typeof ze==`function`&&Be(e),He&&typeof He.setStrictMode==`function`)try{He.setStrictMode(Ve,e)}catch{}}var Ue=Math.clz32?Math.clz32:Ke,We=Math.log,Ge=Math.LN2;function Ke(e){return e>>>=0,e===0?32:31-(We(e)/Ge|0)|0}var qe=256,Je=262144,Ye=4194304;function Xe(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ze(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Xe(n))):i=Xe(o):i=Xe(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Xe(n))):i=Xe(o)):i=Xe(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Qe(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $e(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function et(){var e=Ye;return Ye<<=1,!(Ye&62914560)&&(Ye=4194304),e}function tt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function nt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function rt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ue(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&it(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function it(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ue(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function at(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ue(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ot(e,t){var n=t&-t;return n=n&42?1:st(n),(n&(e.suspendedLanes|t))===0?n:0}function st(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ct(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function lt(){var e=k.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function ut(e,t){var n=k.p;try{return k.p=e,t()}finally{k.p=n}}var dt=Math.random().toString(36).slice(2),N=`__reactFiber$`+dt,P=`__reactProps$`+dt,ft=`__reactContainer$`+dt,pt=`__reactEvents$`+dt,mt=`__reactListeners$`+dt,ht=`__reactHandles$`+dt,gt=`__reactResources$`+dt,_t=`__reactMarker$`+dt;function vt(e){delete e[N],delete e[P],delete e[pt],delete e[mt],delete e[ht]}function yt(e){var t=e[N];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ft]||n[N]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[N])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function bt(e){if(e=e[N]||e[ft]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function xt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function St(e){var t=e[gt];return t||=e[gt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ct(e){e[_t]=!0}var wt=new Set,Tt={};function Et(e,t){Dt(e,t),Dt(e+`Capture`,t)}function Dt(e,t){for(Tt[e]=t,e=0;e<t.length;e++)wt.add(t[e])}var Ot=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),kt={},At={};function jt(e){return Oe.call(At,e)?!0:Oe.call(kt,e)?!1:Ot.test(e)?At[e]=!0:(kt[e]=!0,!1)}function Mt(e,t,n){if(jt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Nt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Pt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Ft(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function F(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function It(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Lt(e){if(!e._valueTracker){var t=F(e)?`checked`:`value`;e._valueTracker=It(e,t,``+e[t])}}function Rt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=F(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function zt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Bt=/[\n"\\]/g;function Vt(e){return e.replace(Bt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Ht(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Ft(t)):e.value!==``+Ft(t)&&(e.value=``+Ft(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Wt(e,o,Ft(n)):Wt(e,o,Ft(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Ft(s):e.removeAttribute(`name`)}function Ut(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Lt(e);return}n=n==null?``:``+Ft(n),t=t==null?n:``+Ft(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Lt(e)}function Wt(e,t,n){t===`number`&&zt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Gt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Ft(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Kt(e,t,n){if(t!=null&&(t=``+Ft(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Ft(n)}function qt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(D(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Ft(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Lt(e)}function Jt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Yt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Xt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Yt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Zt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Xt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Xt(e,o,t[o])}function Qt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var $t=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),en=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function I(e){return en.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function tn(){}var nn=null;function rn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var an=null,on=null;function sn(e){var t=bt(e);if(t&&(e=t.stateNode)){var n=e[P]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Ht(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Vt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[P]||null;if(!a)throw Error(i(90));Ht(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Rt(r)}break a;case`textarea`:Kt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Gt(e,!!n.multiple,t,!1)}}}var cn=!1;function ln(e,t,n){if(cn)return e(t,n);cn=!0;try{return e(t)}finally{if(cn=!1,(an!==null||on!==null)&&(X(),an&&(t=an,e=on,on=an=null,sn(t),e)))for(t=0;t<e.length;t++)sn(e[t])}}function un(e,t){var n=e.stateNode;if(n===null)return null;var r=n[P]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var dn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),fn=!1;if(dn)try{var pn={};Object.defineProperty(pn,`passive`,{get:function(){fn=!0}}),window.addEventListener(`test`,pn,pn),window.removeEventListener(`test`,pn,pn)}catch{fn=!1}var mn=null,hn=null,gn=null;function _n(){if(gn)return gn;var e,t=hn,n=t.length,r,i=`value`in mn?mn.value:mn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return gn=i.slice(e,1<r?1-r:void 0)}function vn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function yn(){return!0}function bn(){return!1}function xn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?yn:bn,this.isPropagationStopped=bn,this}return f(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=yn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=yn)},persist:function(){},isPersistent:yn}),t}var Sn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cn=xn(Sn),wn=f({},Sn,{view:0,detail:0}),Tn=xn(wn),En,Dn,On,kn=f({},wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==On&&(On&&e.type===`mousemove`?(En=e.screenX-On.screenX,Dn=e.screenY-On.screenY):Dn=En=0,On=e),En)},movementY:function(e){return`movementY`in e?e.movementY:Dn}}),An=xn(kn),jn=xn(f({},kn,{dataTransfer:0})),Mn=xn(f({},wn,{relatedTarget:0})),Nn=xn(f({},Sn,{animationName:0,elapsedTime:0,pseudoElement:0})),Pn=xn(f({},Sn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Fn=xn(f({},Sn,{data:0})),In={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Ln={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Rn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function zn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Rn[e])?!!t[e]:!1}function Bn(){return zn}var Vn=xn(f({},wn,{key:function(e){if(e.key){var t=In[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=vn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Ln[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bn,charCode:function(e){return e.type===`keypress`?vn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?vn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Hn=xn(f({},kn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Un=xn(f({},wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bn})),Wn=xn(f({},Sn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Gn=xn(f({},kn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Kn=xn(f({},Sn,{newState:0,oldState:0})),qn=[9,13,27,32],Jn=dn&&`CompositionEvent`in window,Yn=null;dn&&`documentMode`in document&&(Yn=document.documentMode);var Xn=dn&&`TextEvent`in window&&!Yn,Zn=dn&&(!Jn||Yn&&8<Yn&&11>=Yn),Qn=` `,$n=!1;function er(e,t){switch(e){case`keyup`:return qn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function tr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var nr=!1;function rr(e,t){switch(e){case`compositionend`:return tr(t);case`keypress`:return t.which===32?($n=!0,Qn):null;case`textInput`:return e=t.data,e===Qn&&$n?null:e;default:return null}}function ir(e,t){if(nr)return e===`compositionend`||!Jn&&er(e,t)?(e=_n(),gn=hn=mn=null,nr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Zn&&t.locale!==`ko`?null:t.data;default:return null}}var ar={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function or(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!ar[e.type]:t===`textarea`}function sr(e,t,n,r){an?on?on.push(r):on=[r]:an=r,t=Ed(t,`onChange`),0<t.length&&(n=new Cn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var cr=null,lr=null;function ur(e){yd(e,0)}function dr(e){if(Rt(xt(e)))return e}function fr(e,t){if(e===`change`)return t}var pr=!1;if(dn){var mr;if(dn){var hr=`oninput`in document;if(!hr){var gr=document.createElement(`div`);gr.setAttribute(`oninput`,`return;`),hr=typeof gr.oninput==`function`}mr=hr}else mr=!1;pr=mr&&(!document.documentMode||9<document.documentMode)}function _r(){cr&&(cr.detachEvent(`onpropertychange`,vr),lr=cr=null)}function vr(e){if(e.propertyName===`value`&&dr(lr)){var t=[];sr(t,lr,e,rn(e)),ln(ur,t)}}function yr(e,t,n){e===`focusin`?(_r(),cr=t,lr=n,cr.attachEvent(`onpropertychange`,vr)):e===`focusout`&&_r()}function br(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return dr(lr)}function xr(e,t){if(e===`click`)return dr(t)}function Sr(e,t){if(e===`input`||e===`change`)return dr(t)}function Cr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var wr=typeof Object.is==`function`?Object.is:Cr;function Tr(e,t){if(wr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Oe.call(t,i)||!wr(e[i],t[i]))return!1}return!0}function Er(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dr(e,t){var n=Er(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Er(n)}}function Or(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Or(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function kr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=zt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=zt(e.document)}return t}function Ar(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var jr=dn&&`documentMode`in document&&11>=document.documentMode,Mr=null,Nr=null,Pr=null,Fr=!1;function Ir(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fr||Mr==null||Mr!==zt(r)||(r=Mr,`selectionStart`in r&&Ar(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Pr&&Tr(Pr,r)||(Pr=r,r=Ed(Nr,`onSelect`),0<r.length&&(t=new Cn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Mr)))}function Lr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Rr={animationend:Lr(`Animation`,`AnimationEnd`),animationiteration:Lr(`Animation`,`AnimationIteration`),animationstart:Lr(`Animation`,`AnimationStart`),transitionrun:Lr(`Transition`,`TransitionRun`),transitionstart:Lr(`Transition`,`TransitionStart`),transitioncancel:Lr(`Transition`,`TransitionCancel`),transitionend:Lr(`Transition`,`TransitionEnd`)},zr={},Br={};dn&&(Br=document.createElement(`div`).style,`AnimationEvent`in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),`TransitionEvent`in window||delete Rr.transitionend.transition);function Vr(e){if(zr[e])return zr[e];if(!Rr[e])return e;var t=Rr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Br)return zr[e]=t[n];return e}var Hr=Vr(`animationend`),Ur=Vr(`animationiteration`),Wr=Vr(`animationstart`),Gr=Vr(`transitionrun`),Kr=Vr(`transitionstart`),qr=Vr(`transitioncancel`),Jr=Vr(`transitionend`),Yr=new Map,Xr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Xr.push(`scrollEnd`);function Zr(e,t){Yr.set(e,t),Et(t,[e])}var Qr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},$r=[],ei=0,ti=0;function ni(){for(var e=ei,t=ti=ei=0;t<e;){var n=$r[t];$r[t++]=null;var r=$r[t];$r[t++]=null;var i=$r[t];$r[t++]=null;var a=$r[t];if($r[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&oi(n,i,a)}}function ri(e,t,n,r){$r[ei++]=e,$r[ei++]=t,$r[ei++]=n,$r[ei++]=r,ti|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ii(e,t,n,r){return ri(e,t,n,r),si(e)}function ai(e,t){return ri(e,null,null,t),si(e)}function oi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ue(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function si(e){if(50<fu)throw fu=0,pu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ci={};function li(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(e,t,n,r){return new li(e,t,n,r)}function di(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fi(e,t){var n=e.alternate;return n===null?(n=ui(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function pi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function mi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)di(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,pe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ne:return e=ui(31,n,t,a),e.elementType=ne,e.lanes=o,e;case y:return hi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=ui(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case T:return e=ui(13,n,t,a),e.elementType=T,e.lanes=o,e;case ee:return e=ui(19,n,t,a),e.elementType=ee,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case te:s=14;break a;case E:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ui(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function hi(e,t,n,r){return e=ui(7,e,r,t),e.lanes=n,e}function gi(e,t,n){return e=ui(6,e,null,t),e.lanes=n,e}function _i(e){var t=ui(18,null,null,0);return t.stateNode=e,t}function vi(e,t,n){return t=ui(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var yi=new WeakMap;function bi(e,t){if(typeof e==`object`&&e){var n=yi.get(e);return n===void 0?(t={value:e,source:t,stack:De(t)},yi.set(e,t),t):n}return{value:e,source:t,stack:De(t)}}var xi=[],Si=0,Ci=null,wi=0,Ti=[],Ei=0,Di=null,Oi=1,ki=``;function Ai(e,t){xi[Si++]=wi,xi[Si++]=Ci,Ci=e,wi=t}function ji(e,t,n){Ti[Ei++]=Oi,Ti[Ei++]=ki,Ti[Ei++]=Di,Di=e;var r=Oi;e=ki;var i=32-Ue(r)-1;r&=~(1<<i),n+=1;var a=32-Ue(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Oi=1<<32-Ue(t)+i|n<<i|r,ki=a+e}else Oi=1<<a|n<<i|r,ki=e}function Mi(e){e.return!==null&&(Ai(e,1),ji(e,1,0))}function Ni(e){for(;e===Ci;)Ci=xi[--Si],xi[Si]=null,wi=xi[--Si],xi[Si]=null;for(;e===Di;)Di=Ti[--Ei],Ti[Ei]=null,ki=Ti[--Ei],Ti[Ei]=null,Oi=Ti[--Ei],Ti[Ei]=null}function Pi(e,t){Ti[Ei++]=Oi,Ti[Ei++]=ki,Ti[Ei++]=Di,Oi=t.id,ki=t.overflow,Di=e}var Fi=null,L=null,R=!1,Ii=null,Li=!1,Ri=Error(i(519));function zi(e){throw Gi(bi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ri}function Bi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[N]=e,t[P]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Ut(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),qt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=tn),t=!0):t=!1,t||zi(e,!0)}function Vi(e){for(Fi=e.return;Fi;)switch(Fi.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:Fi=Fi.return}}function Hi(e){if(e!==Fi)return!1;if(!R)return Vi(e),R=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&L&&zi(e),Vi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));L=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));L=uf(e)}else t===27?(t=L,Zd(e.type)?(e=lf,lf=null,L=e):L=t):L=Fi?cf(e.stateNode.nextSibling):null;return!0}function Ui(){L=Fi=null,R=!1}function Wi(){var e=Ii;return e!==null&&(Ql===null?Ql=e:Ql.push.apply(Ql,e),Ii=null),e}function Gi(e){Ii===null?Ii=[e]:Ii.push(e)}var Ki=de(null),qi=null,Ji=null;function Yi(e,t,n){A(Ki,t._currentValue),t._currentValue=n}function Xi(e){e._currentValue=Ki.current,fe(Ki)}function Zi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Qi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Zi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Zi(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function $i(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;wr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ge.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&Qi(t,e,n,r),t.flags|=262144}function ea(e){for(e=e.firstContext;e!==null;){if(!wr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ta(e){qi=e,Ji=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function na(e){return ia(qi,e)}function ra(e,t){return qi===null&&ta(e),ia(e,t)}function ia(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ji===null){if(e===null)throw Error(i(308));Ji=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ji=Ji.next=t;return n}var aa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},oa=t.unstable_scheduleCallback,sa=t.unstable_NormalPriority,ca={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function la(){return{controller:new aa,data:new Map,refCount:0}}function ua(e){e.refCount--,e.refCount===0&&oa(sa,function(){e.controller.abort()})}var da=null,fa=0,pa=0,ma=null;function ha(e,t){if(da===null){var n=da=[];fa=0,pa=dd(),ma={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return fa++,t.then(ga,ga),t}function ga(){if(--fa===0&&da!==null){ma!==null&&(ma.status=`fulfilled`);var e=da;da=null,pa=0,ma=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function _a(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var va=O.S;O.S=function(e,t){tu=Ne(),typeof t==`object`&&t&&typeof t.then==`function`&&ha(e,t),va!==null&&va(e,t)};var ya=de(null);function ba(){var e=ya.current;return e===null?G.pooledCache:e}function xa(e,t){t===null?A(ya,ya.current):A(ya,t.pool)}function Sa(){var e=ba();return e===null?null:{parent:ca._currentValue,pool:e}}var Ca=Error(i(460)),wa=Error(i(474)),Ta=Error(i(542)),Ea={then:function(){}};function Da(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Oa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(tn,tn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ma(e),e;default:if(typeof t.status==`string`)t.then(tn,tn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ma(e),e}throw Aa=t,Ca}}function ka(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Aa=e,Ca):e}}var Aa=null;function ja(){if(Aa===null)throw Error(i(459));var e=Aa;return Aa=null,e}function Ma(e){if(e===Ca||e===Ta)throw Error(i(483))}var Na=null,Pa=0;function Fa(e){var t=Pa;return Pa+=1,Na===null&&(Na=[]),Oa(Na,e,t)}function Ia(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function La(e,t){throw t.$$typeof===m?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ra(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=fi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=gi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===E&&ka(i)===t.type)?(t=a(t,n.props),Ia(t,n),t.return=e,t):(t=mi(n.type,n.key,n.props,null,e.mode,r),Ia(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=vi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=hi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=gi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case g:return n=mi(t.type,t.key,t.props,null,e.mode,n),Ia(n,t),n.return=e,n;case v:return t=vi(t,e.mode,n),t.return=e,t;case E:return t=ka(t),f(e,t,n)}if(D(t)||ae(t))return t=hi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Fa(t),n);if(t.$$typeof===C)return f(e,ra(e,t),n);La(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case g:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case E:return n=ka(n),p(e,t,n,r)}if(D(n)||ae(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Fa(n),r);if(n.$$typeof===C)return p(e,t,ra(e,n),r);La(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case g:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case E:return r=ka(r),m(e,t,n,r,i)}if(D(r)||ae(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Fa(r),i);if(r.$$typeof===C)return m(e,t,n,ra(t,r),i);La(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),R&&Ai(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return R&&Ai(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),R&&Ai(i,h),l}function _(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),R&&Ai(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return R&&Ai(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),R&&Ai(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case g:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===E&&ka(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ia(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=hi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=mi(o.type,o.key,o.props,null,e.mode,c),Ia(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=vi(o,e.mode,c),c.return=e,e=c}return s(e);case E:return o=ka(o),b(e,r,o,c)}if(D(o))return h(e,r,o,c);if(ae(o)){if(l=ae(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),_(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Fa(o),c);if(o.$$typeof===C)return b(e,r,ra(e,o),c);La(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=gi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Pa=0;var i=b(e,t,n,r);return Na=null,i}catch(t){if(t===Ca||t===Ta)throw t;var a=ui(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var za=Ra(!0),Ba=Ra(!1),Va=!1;function Ha(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ua(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Wa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ga(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=si(e),oi(e,null,n),t}return ri(e,r,t,n),si(e)}function Ka(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,at(e,n)}}function qa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ja=!1;function Ya(){if(Ja){var e=ma;if(e!==null)throw e}}function Xa(e,t,n,r){Ja=!1;var i=e.updateQueue;Va=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var p=s.lane&-536870913,m=p!==s.lane;if(m?(q&p)===p:(r&p)===p){p!==0&&p===pa&&(Ja=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;p=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,p);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,p=typeof h==`function`?h.call(_,d,p):h,p==null)break a;d=f({},d,p);break a;case 2:Va=!0}}p=s.callback,p!==null&&(e.flags|=64,m&&(e.flags|=8192),m=i.callbacks,m===null?i.callbacks=[p]:m.push(p))}else m={lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=m,c=d):u=u.next=m,o|=p;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;m=s,s=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Kl|=o,e.lanes=o,e.memoizedState=d}}function Za(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Qa(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Za(n[e],t)}var $a=de(null),eo=de(0);function to(e,t){e=Gl,A(eo,e),A($a,t),Gl=e|t.baseLanes}function no(){A(eo,Gl),A($a,$a.current)}function ro(){Gl=eo.current,fe($a),fe(eo)}var io=de(null),ao=null;function oo(e){var t=e.alternate;A(fo,fo.current&1),A(io,e),ao===null&&(t===null||$a.current!==null||t.memoizedState!==null)&&(ao=e)}function so(e){A(fo,fo.current),A(io,e),ao===null&&(ao=e)}function co(e){e.tag===22?(A(fo,fo.current),A(io,e),ao===null&&(ao=e)):lo(e)}function lo(){A(fo,fo.current),A(io,io.current)}function uo(e){fe(io),ao===e&&(ao=null),fe(fo)}var fo=de(0);function po(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mo=0,z=null,B=null,ho=null,go=!1,_o=!1,vo=!1,yo=0,bo=0,xo=null,So=0;function Co(){throw Error(i(321))}function wo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!wr(e[n],t[n]))return!1;return!0}function To(e,t,n,r,i,a){return mo=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?Hs:Us,vo=!1,a=n(r,i),vo=!1,_o&&(a=Do(t,n,r,i)),Eo(e),a}function Eo(e){O.H=Vs;var t=B!==null&&B.next!==null;if(mo=0,ho=B=z=null,go=!1,bo=0,xo=null,t)throw Error(i(300));e===null||oc||(e=e.dependencies,e!==null&&ea(e)&&(oc=!0))}function Do(e,t,n,r){z=e;var a=0;do{if(_o&&(xo=null),bo=0,_o=!1,25<=a)throw Error(i(301));if(a+=1,ho=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}O.H=Ws,o=t(n,r)}while(_o);return o}function Oo(){var e=O.H,t=e.useState()[0];return t=typeof t.then==`function`?Fo(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function ko(){var e=yo!==0;return yo=0,e}function Ao(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function jo(e){if(go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}go=!1}mo=0,ho=B=z=null,_o=!1,bo=yo=0,xo=null}function Mo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ho===null?z.memoizedState=ho=e:ho=ho.next=e,ho}function No(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=ho===null?z.memoizedState:ho.next;if(t!==null)ho=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},ho===null?z.memoizedState=ho=e:ho=ho.next=e}return ho}function Po(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(e){var t=bo;return bo+=1,xo===null&&(xo=[]),e=Oa(xo,e,t),t=z,(ho===null?t.memoizedState:ho.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?Hs:Us),e}function Io(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Fo(e);if(e.$$typeof===C)return na(e)}throw Error(i(438,String(e)))}function Lo(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Po(),z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=re;return t.index++,n}function Ro(e,t){return typeof t==`function`?t(e):t}function zo(e){return Bo(No(),B,e)}function Bo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(mo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===pa&&(d=!0);else if((mo&p)===p){u=u.next,p===pa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,Kl|=p;f=u.action,vo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,Kl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!wr(o,e.memoizedState)&&(oc=!0,d&&(n=ma,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vo(e){var t=No(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);wr(o,t.memoizedState)||(oc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ho(e,t,n){var r=z,a=No(),o=R;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!wr((B||a).memoizedState,n);if(s&&(a.memoizedState=n,oc=!0),a=a.queue,ps(Go.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||ho!==null&&ho.memoizedState.tag&1){if(r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,a,n,t),null),G===null)throw Error(i(349));o||mo&127||Uo(r,t,n)}return n}function Uo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=z.updateQueue,t===null?(t=Po(),z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Wo(e,t,n,r){t.value=n,t.getSnapshot=r,Ko(t)&&qo(e)}function Go(e,t,n){return n(function(){Ko(t)&&qo(e)})}function Ko(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wr(e,n)}catch{return!0}}function qo(e){var t=ai(e,2);t!==null&&gu(t,e,2)}function Jo(e){var t=Mo();if(typeof e==`function`){var n=e;if(e=n(),vo){M(!0);try{n()}finally{M(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:e},t}function Yo(e,t,n,r){return e.baseState=n,Bo(e,B,typeof r==`function`?r:Ro)}function Xo(e,t,n,r,a){if(Rs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};O.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Zo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Zo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=O.T,o={};O.T=o;try{var s=n(i,r),c=O.S;c!==null&&c(o,s),Qo(e,t,s)}catch(n){es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),O.T=a}}else try{a=n(i,r),Qo(e,t,a)}catch(n){es(e,t,n)}}function Qo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){$o(e,t,n)},function(n){return es(e,t,n)}):$o(e,t,n)}function $o(e,t,n){t.status=`fulfilled`,t.value=n,ts(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Zo(e,n)))}function es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ts(t),t=t.next;while(t!==r)}e.action=null}function ts(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ns(e,t){return t}function rs(e,t){if(R){var n=G.formState;if(n!==null){a:{var r=z;if(R){if(L){b:{for(var i=L,a=Li;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){L=cf(i.nextSibling),r=i.data===`F!`;break a}}zi(r)}r=!1}r&&(t=n[0])}}return n=Mo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:t},n.queue=r,n=Fs.bind(null,z,r),r.dispatch=n,r=Jo(!1),a=Ls.bind(null,z,!1,r.queue),r=Mo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Xo.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function is(e){return as(No(),B,e)}function as(e,t,n){if(t=Bo(e,t,ns)[0],e=zo(Ro)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Fo(t)}catch(e){throw e===Ca?Ta:e}else r=t;t=No();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,cs(9,{destroy:void 0},os.bind(null,i,n),null)),[r,a,e]}function os(e,t){e.action=t}function ss(e){var t=No(),n=B;if(n!==null)return as(t,n,e);No(),t=t.memoizedState,n=No();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function cs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=z.updateQueue,t===null&&(t=Po(),z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ls(){return No().memoizedState}function us(e,t,n,r){var i=Mo();z.flags|=e,i.memoizedState=cs(1|t,{destroy:void 0},n,r===void 0?null:r)}function ds(e,t,n,r){var i=No();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&wo(r,B.memoizedState.deps)?i.memoizedState=cs(t,a,n,r):(z.flags|=e,i.memoizedState=cs(1|t,a,n,r))}function fs(e,t){us(8390656,8,e,t)}function ps(e,t){ds(2048,8,e,t)}function ms(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=Po(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function hs(e){var t=No().memoizedState;return ms({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function gs(e,t){return ds(4,2,e,t)}function _s(e,t){return ds(4,4,e,t)}function vs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ys(e,t,n){n=n==null?null:n.concat([e]),ds(4,4,vs.bind(null,t,e),n)}function bs(){}function xs(e,t){var n=No();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&wo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ss(e,t){var n=No();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&wo(t,r[1]))return r[0];if(r=e(),vo){M(!0);try{e()}finally{M(!1)}}return n.memoizedState=[r,t],r}function Cs(e,t,n){return n===void 0||mo&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=hu(),z.lanes|=e,Kl|=e,n)}function ws(e,t,n,r){return wr(n,t)?n:$a.current===null?!(mo&42)||mo&1073741824&&!(q&261930)?(oc=!0,e.memoizedState=n):(e=hu(),z.lanes|=e,Kl|=e,t):(e=Cs(e,n,r),wr(e,t)||(oc=!0),e)}function Ts(e,t,n,r,i){var a=k.p;k.p=a!==0&&8>a?a:8;var o=O.T,s={};O.T=s,Ls(e,!1,t,n);try{var c=i(),l=O.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Is(e,t,_a(c,r),mu(e)):Is(e,t,r,mu(e))}catch(n){Is(e,t,{then:function(){},status:`rejected`,reason:n},mu())}finally{k.p=a,o!==null&&s.types!==null&&(o.types=s.types),O.T=o}}function Es(){}function Ds(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Os(e).queue;Ts(e,a,t,ce,n===null?Es:function(){return ks(e),n(r)})}function Os(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:ce},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ks(e){var t=Os(e);t.next===null&&(t=e.alternate.memoizedState),Is(e,t.next.queue,{},mu())}function As(){return na(Qf)}function js(){return No().memoizedState}function Ms(){return No().memoizedState}function Ns(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=mu();e=Wa(n);var r=Ga(t,e,n);r!==null&&(gu(r,t,n),Ka(r,t,n)),t={cache:la()},e.payload=t;return}t=t.return}}function Ps(e,t,n){var r=mu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rs(e)?zs(t,n):(n=ii(e,t,n,r),n!==null&&(gu(n,e,r),Bs(n,t,r)))}function Fs(e,t,n){Is(e,t,n,mu())}function Is(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rs(e))zs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,wr(s,o))return ri(e,t,i,0),G===null&&ni(),!1}catch{}if(n=ii(e,t,i,r),n!==null)return gu(n,e,r),Bs(n,t,r),!0}return!1}function Ls(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Rs(e)){if(t)throw Error(i(479))}else t=ii(e,n,r,2),t!==null&&gu(t,e,2)}function Rs(e){var t=e.alternate;return e===z||t!==null&&t===z}function zs(e,t){_o=go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,at(e,n)}}var Vs={readContext:na,use:Io,useCallback:Co,useContext:Co,useEffect:Co,useImperativeHandle:Co,useLayoutEffect:Co,useInsertionEffect:Co,useMemo:Co,useReducer:Co,useRef:Co,useState:Co,useDebugValue:Co,useDeferredValue:Co,useTransition:Co,useSyncExternalStore:Co,useId:Co,useHostTransitionStatus:Co,useFormState:Co,useActionState:Co,useOptimistic:Co,useMemoCache:Co,useCacheRefresh:Co};Vs.useEffectEvent=Co;var Hs={readContext:na,use:Io,useCallback:function(e,t){return Mo().memoizedState=[e,t===void 0?null:t],e},useContext:na,useEffect:fs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),us(4194308,4,vs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return us(4194308,4,e,t)},useInsertionEffect:function(e,t){us(4,2,e,t)},useMemo:function(e,t){var n=Mo();t=t===void 0?null:t;var r=e();if(vo){M(!0);try{e()}finally{M(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Mo();if(n!==void 0){var i=n(t);if(vo){M(!0);try{n(t)}finally{M(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ps.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=Mo();return e={current:e},t.memoizedState=e},useState:function(e){e=Jo(e);var t=e.queue,n=Fs.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bs,useDeferredValue:function(e,t){return Cs(Mo(),e,t)},useTransition:function(){var e=Jo(!1);return e=Ts.bind(null,z,e.queue,!0,!1),Mo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=Mo();if(R){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||Uo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,fs(Go.bind(null,r,o,e),[e]),r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,o,n,t),null),n},useId:function(){var e=Mo(),t=G.identifierPrefix;if(R){var n=ki,r=Oi;n=(r&~(1<<32-Ue(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=So++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:As,useFormState:rs,useActionState:rs,useOptimistic:function(e){var t=Mo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ls.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:Lo,useCacheRefresh:function(){return Mo().memoizedState=Ns.bind(null,z)},useEffectEvent:function(e){var t=Mo(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Us={readContext:na,use:Io,useCallback:xs,useContext:na,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:zo,useRef:ls,useState:function(){return zo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){return ws(No(),B.memoizedState,e,t)},useTransition:function(){var e=zo(Ro)[0],t=No().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:is,useActionState:is,useOptimistic:function(e,t){return Yo(No(),B,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Us.useEffectEvent=hs;var Ws={readContext:na,use:Io,useCallback:xs,useContext:na,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:Vo,useRef:ls,useState:function(){return Vo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){var n=No();return B===null?Cs(n,e,t):ws(n,B.memoizedState,e,t)},useTransition:function(){var e=Vo(Ro)[0],t=No().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:ss,useActionState:ss,useOptimistic:function(e,t){var n=No();return B===null?(n.baseState=e,[e,n.queue.dispatch]):Yo(n,B,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Ws.useEffectEvent=hs;function Gs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:f({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ks={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=mu(),i=Wa(r);i.payload=t,n!=null&&(i.callback=n),t=Ga(e,i,r),t!==null&&(gu(t,e,r),Ka(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=mu(),i=Wa(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ga(e,i,r),t!==null&&(gu(t,e,r),Ka(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=mu(),r=Wa(n);r.tag=2,t!=null&&(r.callback=t),t=Ga(e,r,n),t!==null&&(gu(t,e,n),Ka(t,e,n))}};function qs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Tr(n,r)||!Tr(i,a):!0}function Js(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ks.enqueueReplaceState(t,t.state,null)}function Ys(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=f({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Xs(e){Qr(e)}function Zs(e){console.error(e)}function Qs(e){Qr(e)}function $s(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function ec(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function tc(e,t,n){return n=Wa(n),n.tag=3,n.payload={element:null},n.callback=function(){$s(e,t)},n}function nc(e){return e=Wa(e),e.tag=3,e}function rc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){ec(t,n,r),typeof i!=`function`&&(iu===null?iu=new Set([this]):iu.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ic(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&$i(t,n,a,!0),n=io.current,n!==null){switch(n.tag){case 31:case 13:return ao===null?Du():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ea?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Ea?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(R)return t=io.current,t===null?(r!==Ri&&(t=Error(i(423),{cause:r}),Gi(bi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=bi(r,n),a=tc(e.stateNode,r,a),qa(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ri&&(e=Error(i(422),{cause:r}),Gi(bi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=bi(o,n),Zl===null?Zl=[o]:Zl.push(o),Y!==4&&(Y=2),t===null)return!0;r=bi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=tc(n.stateNode,r,e),qa(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(iu===null||!iu.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=nc(a),rc(a,e,n,r),qa(n,a),!1}n=n.return}while(n!==null);return!1}var ac=Error(i(461)),oc=!1;function sc(e,t,n,r){t.child=e===null?Ba(t,null,n,r):za(t,e.child,n,r)}function cc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ta(t),r=To(e,t,n,o,a,i),s=ko(),e!==null&&!oc?(Ao(e,t,i),jc(e,t,i)):(R&&s&&Mi(t),t.flags|=1,sc(e,t,r,i),t.child)}function lc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!di(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,uc(e,t,a,r,i)):(e=mi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Mc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Tr:n,n(o,r)&&e.ref===t.ref)return jc(e,t,i)}return t.flags|=1,e=fi(a,r),e.ref=t.ref,e.return=t,t.child=e}function uc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Tr(a,r)&&e.ref===t.ref)if(oc=!1,t.pendingProps=r=a,Mc(e,i))e.flags&131072&&(oc=!0);else return t.lanes=e.lanes,jc(e,t,i)}return vc(e,t,n,r,i)}function dc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return pc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&xa(t,a===null?null:a.cachePool),a===null?no():to(t,a),co(t);else return r=t.lanes=536870912,pc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&xa(t,null),no(),lo(t)):(xa(t,a.cachePool),to(t,a),lo(t),t.memoizedState=null);return sc(e,t,i,n),t.child}function fc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function pc(e,t,n,r,i){var a=ba();return a=a===null?null:{parent:ca._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&xa(t,null),no(),co(t),e!==null&&$i(e,t,r,!0),t.childLanes=i,null}function mc(e,t){return t=Ec({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function hc(e,t,n){return za(t,e.child,null,n),e=mc(t,t.pendingProps),e.flags|=2,uo(t),t.memoizedState=null,e}function gc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(R){if(r.mode===`hidden`)return e=mc(t,r),t.lanes=536870912,fc(null,e);if(so(t),(e=L)?(e=rf(e,Li),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Di===null?null:{id:Oi,overflow:ki},retryLane:536870912,hydrationErrors:null},n=_i(e),n.return=t,t.child=n,Fi=t,L=null)):e=null,e===null)throw zi(t);return t.lanes=536870912,null}return mc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(so(t),a)if(t.flags&256)t.flags&=-257,t=hc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(oc||$i(e,t,n,!1),a=(n&e.childLanes)!==0,oc||a){if(r=G,r!==null&&(s=ot(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ai(e,s),gu(r,e,s),ac;Du(),t=hc(e,t,n)}else e=o.treeContext,L=cf(s.nextSibling),Fi=t,R=!0,Ii=null,Li=!1,e!==null&&Pi(t,e),t=mc(t,r),t.flags|=4096;return t}return e=fi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function _c(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function vc(e,t,n,r,i){return ta(t),n=To(e,t,n,r,void 0,i),r=ko(),e!==null&&!oc?(Ao(e,t,i),jc(e,t,i)):(R&&r&&Mi(t),t.flags|=1,sc(e,t,n,i),t.child)}function yc(e,t,n,r,i,a){return ta(t),t.updateQueue=null,n=Do(t,r,n,i),Eo(e),r=ko(),e!==null&&!oc?(Ao(e,t,a),jc(e,t,a)):(R&&r&&Mi(t),t.flags|=1,sc(e,t,n,a),t.child)}function bc(e,t,n,r,i){if(ta(t),t.stateNode===null){var a=ci,o=n.contextType;typeof o==`object`&&o&&(a=na(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ks,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ha(t),o=n.contextType,a.context=typeof o==`object`&&o?na(o):ci,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Gs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ks.enqueueReplaceState(a,a.state,null),Xa(t,r,a,i),Ya(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ys(n,s);a.props=c;var l=a.context,u=n.contextType;o=ci,typeof u==`object`&&u&&(o=na(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Js(t,a,r,o),Va=!1;var f=t.memoizedState;a.state=f,Xa(t,r,a,i),Ya(),l=t.memoizedState,s||f!==l||Va?(typeof d==`function`&&(Gs(t,n,d,r),l=t.memoizedState),(c=Va||qs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ua(e,t),o=t.memoizedProps,u=Ys(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ci,typeof l==`object`&&l&&(c=na(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Js(t,a,r,c),Va=!1,f=t.memoizedState,a.state=f,Xa(t,r,a,i),Ya();var p=t.memoizedState;o!==d||f!==p||Va||e!==null&&e.dependencies!==null&&ea(e.dependencies)?(typeof s==`function`&&(Gs(t,n,s,r),p=t.memoizedState),(u=Va||qs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ea(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,_c(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=za(t,e.child,null,i),t.child=za(t,null,n,i)):sc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=jc(e,t,i),e}function xc(e,t,n,r){return Ui(),t.flags|=256,sc(e,t,n,r),t.child}var Sc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cc(e){return{baseLanes:e,cachePool:Sa()}}function wc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Yl),e}function Tc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(fo.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(R){if(a?oo(t):lo(t),(e=L)?(e=rf(e,Li),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Di===null?null:{id:Oi,overflow:ki},retryLane:536870912,hydrationErrors:null},n=_i(e),n.return=t,t.child=n,Fi=t,L=null)):e=null,e===null)throw zi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(lo(t),a=t.mode,c=Ec({mode:`hidden`,children:c},a),r=hi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=Cc(n),r.childLanes=wc(e,s,n),t.memoizedState=Sc,fc(null,r)):(oo(t),V(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(oo(t),t.flags&=-257,t=Dc(e,t,n)):t.memoizedState===null?(lo(t),c=r.fallback,a=t.mode,r=Ec({mode:`visible`,children:r.children},a),c=hi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,za(t,e.child,null,n),r=t.child,r.memoizedState=Cc(n),r.childLanes=wc(e,s,n),t.memoizedState=Sc,t=fc(null,r)):(lo(t),t.child=e.child,t.flags|=128,t=null);else if(oo(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Gi({value:r,source:null,stack:null}),t=Dc(e,t,n)}else if(oc||$i(e,t,n,!1),s=(n&e.childLanes)!==0,oc||s){if(s=G,s!==null&&(r=ot(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ai(e,r),gu(s,e,r),ac;af(c)||Du(),t=Dc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,L=cf(c.nextSibling),Fi=t,R=!0,Ii=null,Li=!1,e!==null&&Pi(t,e),t=V(t,r.children),t.flags|=4096);return t}return a?(lo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=fi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=hi(c,a,n,null),c.flags|=2):c=fi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,fc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=Cc(n):(a=c.cachePool,a===null?a=Sa():(l=ca._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=wc(e,s,n),t.memoizedState=Sc,fc(e.child,r)):(oo(t),n=e.child,e=n.sibling,n=fi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function V(e,t){return t=Ec({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Ec(e,t){return e=ui(22,e,null,t),e.lanes=0,e}function Dc(e,t,n){return za(t,e.child,null,n),e=V(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Oc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Zi(e.return,t,n)}function kc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Ac(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=fo.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,A(fo,o),sc(e,t,r,n),r=R?wi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Oc(e,n,t);else if(e.tag===19)Oc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&po(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),kc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&po(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}kc(t,!0,n,null,a,r);break;case`together`:kc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function jc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if($i(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=fi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=fi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&ea(e))):!0}function Nc(e,t,n){switch(t.tag){case 3:_e(t,t.stateNode.containerInfo),Yi(t,ca,e.memoizedState.cache),Ui();break;case 27:case 5:ye(t);break;case 4:_e(t,t.stateNode.containerInfo);break;case 10:Yi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,so(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(oo(t),e=jc(e,t,n),e===null?null:e.sibling):Tc(e,t,n):(oo(t),t.flags|=128,null);oo(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=($i(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Ac(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),A(fo,fo.current),r)break;return null;case 22:return t.lanes=0,dc(e,t,n,t.pendingProps);case 24:Yi(t,ca,e.memoizedState.cache)}return jc(e,t,n)}function Pc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)oc=!0;else{if(!Mc(e,n)&&!(t.flags&128))return oc=!1,Nc(e,t,n);oc=!!(e.flags&131072)}else oc=!1,R&&t.flags&1048576&&ji(t,wi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=ka(t.elementType),t.type=e,typeof e==`function`)di(e)?(r=Ys(e,r),t.tag=1,t=bc(null,t,e,r,n)):(t.tag=0,t=vc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=cc(null,t,e,r,n);break a}else if(a===te){t.tag=14,t=lc(null,t,e,r,n);break a}}throw t=se(e)||e,Error(i(306,t,``))}}return t;case 0:return vc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ys(r,t.pendingProps),bc(e,t,r,a,n);case 3:a:{if(_e(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ua(e,t),Xa(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Yi(t,ca,r),r!==o.cache&&Qi(t,[ca],n,!0),Ya(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=xc(e,t,r,n);break a}else if(r!==a){a=bi(Error(i(424)),t),Gi(a),t=xc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(L=cf(e.firstChild),Fi=t,R=!0,Ii=null,Li=!0,n=Ba(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ui(),r===a){t=jc(e,t,n);break a}sc(e,t,r,n)}t=t.child}return t;case 26:return _c(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:R||(n=t.type,e=t.pendingProps,r=Bd(he.current).createElement(n),r[N]=t,r[P]=e,Pd(r,n,e),Ct(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ye(t),e===null&&R&&(r=t.stateNode=ff(t.type,t.pendingProps,he.current),Fi=t,Li=!0,a=L,Zd(t.type)?(lf=a,L=cf(r.firstChild)):L=a),sc(e,t,t.pendingProps.children,n),_c(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&R&&((a=r=L)&&(r=tf(r,t.type,t.pendingProps,Li),r===null?a=!1:(t.stateNode=r,Fi=t,L=cf(r.firstChild),Li=!1,a=!0)),a||zi(t)),ye(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=To(e,t,Oo,null,null,n),Qf._currentValue=a),_c(e,t),sc(e,t,r,n),t.child;case 6:return e===null&&R&&((e=n=L)&&(n=nf(n,t.pendingProps,Li),n===null?e=!1:(t.stateNode=n,Fi=t,L=null,e=!0)),e||zi(t)),null;case 13:return Tc(e,t,n);case 4:return _e(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=za(t,null,r,n):sc(e,t,r,n),t.child;case 11:return cc(e,t,t.type,t.pendingProps,n);case 7:return sc(e,t,t.pendingProps,n),t.child;case 8:return sc(e,t,t.pendingProps.children,n),t.child;case 12:return sc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Yi(t,t.type,r.value),sc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,ta(t),a=na(a),r=r(a),t.flags|=1,sc(e,t,r,n),t.child;case 14:return lc(e,t,t.type,t.pendingProps,n);case 15:return uc(e,t,t.type,t.pendingProps,n);case 19:return Ac(e,t,n);case 31:return gc(e,t,n);case 22:return dc(e,t,n,t.pendingProps);case 24:return ta(t),r=na(ca),e===null?(a=ba(),a===null&&(a=G,o=la(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ha(t),Yi(t,ca,a)):((e.lanes&n)!==0&&(Ua(e,t),Xa(t,null,null,n),Ya()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Yi(t,ca,r),r!==a.cache&&Qi(t,[ca],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Yi(t,ca,r))),sc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Fc(e){e.flags|=4}function Ic(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Aa=Ea,wa}else e.flags&=-16777217}function Lc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Aa=Ea,wa}function Rc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:et(),e.lanes|=t,Xl|=t)}function zc(e,t){if(!R)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Bc(e,t,n){var r=t.pendingProps;switch(Ni(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return H(t),null;case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Xi(ca),ve(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Hi(t)?Fc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Wi())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Fc(t),o===null?(H(t),Ic(t,a,null,r,n)):(H(t),Lc(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(Fc(t),H(t),Lc(t,o)):(e=e.memoizedProps,e!==r&&Fc(t),H(t),Ic(t,a,e,r,n)),null;case 27:if(be(t),n=he.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}e=pe.current,Hi(t)?Bi(t,e):(e=ff(a,r,n),t.stateNode=e,Fc(t))}return H(t),null;case 5:if(be(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}if(o=pe.current,Hi(t))Bi(t,o);else{var s=Bd(he.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[N]=t,o[P]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Fc(t)}}return H(t),Ic(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=he.current,Hi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Fi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[N]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||zi(t,!0)}else e=Bd(e).createTextNode(r),e[N]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Hi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[N]=t}else Ui(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=Wi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(uo(t),t):(uo(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Hi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[N]=t}else Ui(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=Wi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(uo(t),t):(uo(t),null)}return uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Rc(t,t.updateQueue),H(t),null);case 4:return ve(),e===null&&Sd(t.stateNode.containerInfo),H(t),null;case 10:return Xi(t.type),H(t),null;case 19:if(fe(fo),r=t.memoizedState,r===null)return H(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)zc(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=po(e),o!==null){for(t.flags|=128,zc(r,!1),e=o.updateQueue,t.updateQueue=e,Rc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)pi(n,e),n=n.sibling;return A(fo,fo.current&1|2),R&&Ai(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ne()>nu&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304)}else{if(!a)if(e=po(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Rc(t,e),zc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!R)return H(t),null}else 2*Ne()-r.renderingStartTime>nu&&n!==536870912&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(H(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ne(),e.sibling=null,n=fo.current,A(fo,a?n&1|2:n&1),R&&Ai(t,r.treeForkCount),e);case 22:case 23:return uo(t),ro(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&Rc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&fe(ya),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Xi(ca),H(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Vc(e,t){switch(Ni(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Xi(ca),ve(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return be(t),null;case 31:if(t.memoizedState!==null){if(uo(t),t.alternate===null)throw Error(i(340));Ui()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ui()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return fe(fo),null;case 4:return ve(),null;case 10:return Xi(t.type),null;case 22:case 23:return uo(t),ro(),e!==null&&fe(ya),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Xi(ca),null;case 25:return null;default:return null}}function Hc(e,t){switch(Ni(t),t.tag){case 3:Xi(ca),ve();break;case 26:case 27:case 5:be(t);break;case 4:ve();break;case 31:t.memoizedState!==null&&uo(t);break;case 13:uo(t);break;case 19:fe(fo);break;case 10:Xi(t.type);break;case 22:case 23:uo(t),ro(),e!==null&&fe(ya);break;case 24:Xi(ca)}}function Uc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Wc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Gc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Qa(t,n)}catch(t){Z(e,e.return,t)}}}function Kc(e,t,n){n.props=Ys(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function qc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Jc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Yc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Xc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[P]=t}catch(t){Z(e,e.return,t)}}function Zc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Qc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Zc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=tn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(el(e,t,n),e=e.sibling;e!==null;)el(e,t,n),e=e.sibling}function tl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[N]=e,t[P]=n}catch(t){Z(e,e.return,t)}}var nl=!1,rl=!1,il=!1,al=typeof WeakSet==`function`?WeakSet:Set,ol=null;function sl(e,t){if(e=e.containerInfo,Rd=sp,e=kr(e),Ar(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,ol=t;ol!==null;)if(t=ol,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,ol=e;else for(;ol!==null;){switch(t=ol,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ys(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,ol=e;break}ol=t.return}}function cl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Sl(e,n),r&4&&Uc(5,n);break;case 1:if(Sl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ys(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Gc(n),r&512&&qc(n,n.return);break;case 3:if(Sl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Qa(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&tl(n);case 26:case 5:Sl(e,n),t===null&&r&4&&Yc(n),r&512&&qc(n,n.return);break;case 12:Sl(e,n);break;case 31:Sl(e,n),r&4&&pl(e,n);break;case 13:Sl(e,n),r&4&&ml(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||nl,!r){t=t!==null&&t.memoizedState!==null||rl,i=nl;var a=rl;nl=r,(rl=t)&&!a?wl(e,n,(n.subtreeFlags&8772)!=0):Sl(e,n),nl=i,rl=a}break;case 30:break;default:Sl(e,n)}}function ll(e){var t=e.alternate;t!==null&&(e.alternate=null,ll(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&vt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,ul=!1;function dl(e,t,n){for(n=n.child;n!==null;)fl(e,t,n),n=n.sibling}function fl(e,t,n){if(He&&typeof He.onCommitFiberUnmount==`function`)try{He.onCommitFiberUnmount(Ve,n)}catch{}switch(n.tag){case 26:rl||Jc(n,t),dl(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:rl||Jc(n,t);var r=U,i=ul;Zd(n.type)&&(U=n.stateNode,ul=!1),dl(e,t,n),pf(n.stateNode),U=r,ul=i;break;case 5:rl||Jc(n,t);case 6:if(r=U,i=ul,U=null,dl(e,t,n),U=r,ul=i,U!==null)if(ul)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:U!==null&&(ul?(e=U,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(U,n.stateNode));break;case 4:r=U,i=ul,U=n.stateNode.containerInfo,ul=!0,dl(e,t,n),U=r,ul=i;break;case 0:case 11:case 14:case 15:Wc(2,n,t),rl||Wc(4,n,t),dl(e,t,n);break;case 1:rl||(Jc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Kc(n,t,r)),dl(e,t,n);break;case 21:dl(e,t,n);break;case 22:rl=(r=rl)||n.memoizedState!==null,dl(e,t,n),rl=r;break;default:dl(e,t,n)}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function ml(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function hl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new al),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new al),t;default:throw Error(i(435,e.tag))}}function gl(e,t){var n=hl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function _l(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){U=c.stateNode,ul=!1;break a}break;case 5:U=c.stateNode,ul=!1;break a;case 3:case 4:U=c.stateNode.containerInfo,ul=!0;break a}c=c.return}if(U===null)throw Error(i(160));fl(o,s,a),U=null,ul=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)yl(t,e),t=t.sibling}var vl=null;function yl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:_l(t,e),bl(e),r&4&&(Wc(3,e,e.return),Uc(3,e),Wc(5,e,e.return));break;case 1:_l(t,e),bl(e),r&512&&(rl||n===null||Jc(n,n.return)),r&64&&nl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=vl;if(_l(t,e),bl(e),r&512&&(rl||n===null||Jc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[_t]||o[N]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[N]=e,Ct(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[N]=e,Ct(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Xc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:_l(t,e),bl(e),r&512&&(rl||n===null||Jc(n,n.return)),n!==null&&r&4&&Xc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(_l(t,e),bl(e),r&512&&(rl||n===null||Jc(n,n.return)),e.flags&32){a=e.stateNode;try{Jt(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Xc(e,a,n===null?a:n.memoizedProps)),r&1024&&(il=!0);break;case 6:if(_l(t,e),bl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=vl,vl=gf(t.containerInfo),_l(t,e),vl=a,bl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}il&&(il=!1,xl(e));break;case 4:r=vl,vl=gf(e.stateNode.containerInfo),_l(t,e),bl(e),vl=r;break;case 12:_l(t,e),bl(e);break;case 31:_l(t,e),bl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 13:_l(t,e),bl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(eu=Ne()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=nl,d=rl;if(nl=u||a,rl=d||l,_l(t,e),rl=d,nl=u,bl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||nl||rl||Cl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,gl(e,n))));break;case 19:_l(t,e),bl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 30:break;case 21:break;default:_l(t,e),bl(e)}}function bl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Zc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;el(e,Qc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Jt(o,``),n.flags&=-33),el(e,Qc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;$c(e,Qc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;xl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Sl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cl(e,t.alternate,t),t=t.sibling}function Cl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Wc(4,t,t.return),Cl(t);break;case 1:Jc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Kc(t,t.return,n),Cl(t);break;case 27:pf(t.stateNode);case 26:case 5:Jc(t,t.return),Cl(t);break;case 22:t.memoizedState===null&&Cl(t);break;case 30:Cl(t);break;default:Cl(t)}e=e.sibling}}function wl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:wl(i,a,n),Uc(4,a);break;case 1:if(wl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Za(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Gc(a),qc(a,a.return);break;case 27:tl(a);case 26:case 5:wl(i,a,n),n&&r===null&&o&4&&Yc(a),qc(a,a.return);break;case 12:wl(i,a,n);break;case 31:wl(i,a,n),n&&o&4&&pl(i,a);break;case 13:wl(i,a,n),n&&o&4&&ml(i,a);break;case 22:a.memoizedState===null&&wl(i,a,n),qc(a,a.return);break;case 30:break;default:wl(i,a,n)}t=t.sibling}}function Tl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ua(n))}function El(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ua(e))}function Dl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ol(e,t,n,r),t=t.sibling}function Ol(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Dl(e,t,n,r),i&2048&&Uc(9,t);break;case 1:Dl(e,t,n,r);break;case 3:Dl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ua(e)));break;case 12:if(i&2048){Dl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Dl(e,t,n,r);break;case 31:Dl(e,t,n,r);break;case 13:Dl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Dl(e,t,n,r):(a._visibility|=2,kl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Dl(e,t,n,r):Al(e,t),i&2048&&Tl(o,t);break;case 24:Dl(e,t,n,r),i&2048&&El(t.alternate,t);break;default:Dl(e,t,n,r)}}function kl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:kl(a,o,s,c,i),Uc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,kl(a,o,s,c,i)):u._visibility&2?kl(a,o,s,c,i):Al(a,o),i&&l&2048&&Tl(o.alternate,o);break;case 24:kl(a,o,s,c,i),i&&l&2048&&El(o.alternate,o);break;default:kl(a,o,s,c,i)}t=t.sibling}}function Al(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Al(n,r),i&2048&&Tl(r.alternate,r);break;case 24:Al(n,r),i&2048&&El(r.alternate,r);break;default:Al(n,r)}t=t.sibling}}var jl=8192;function Ml(e,t,n){if(e.subtreeFlags&jl)for(e=e.child;e!==null;)Nl(e,t,n),e=e.sibling}function Nl(e,t,n){switch(e.tag){case 26:Ml(e,t,n),e.flags&jl&&e.memoizedState!==null&&Gf(n,vl,e.memoizedState,e.memoizedProps);break;case 5:Ml(e,t,n);break;case 3:case 4:var r=vl;vl=gf(e.stateNode.containerInfo),Ml(e,t,n),vl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=jl,jl=16777216,Ml(e,t,n),jl=r):Ml(e,t,n));break;default:Ml(e,t,n)}}function Pl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ol=r,Rl(r,e)}Pl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Il(e),e=e.sibling}function Il(e){switch(e.tag){case 0:case 11:case 15:Fl(e),e.flags&2048&&Wc(9,e,e.return);break;case 3:Fl(e);break;case 12:Fl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ll(e)):Fl(e);break;default:Fl(e)}}function Ll(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ol=r,Rl(r,e)}Pl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wc(8,t,t.return),Ll(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ll(t));break;default:Ll(t)}e=e.sibling}}function Rl(e,t){for(;ol!==null;){var n=ol;switch(n.tag){case 0:case 11:case 15:Wc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ua(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,ol=r;else a:for(n=e;ol!==null;){r=ol;var i=r.sibling,a=r.return;if(ll(r),r===n){ol=null;break a}if(i!==null){i.return=a,ol=i;break a}ol=a}}}var zl={getCacheForType:function(e){var t=na(ca),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return na(ca).controller.signal}},Bl=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,Vl=null,Hl=!1,Ul=!1,Wl=!1,Gl=0,Y=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=0,Zl=null,Ql=null,$l=!1,eu=0,tu=0,nu=1/0,ru=null,iu=null,au=0,ou=null,su=null,cu=0,lu=0,uu=null,du=null,fu=0,pu=null;function mu(){return W&2&&q!==0?q&-q:O.T===null?lt():dd()}function hu(){if(Yl===0)if(!(q&536870912)||R){var e=Je;Je<<=1,!(Je&3932160)&&(Je=262144),Yl=e}else Yl=536870912;return e=io.current,e!==null&&(e.flags|=32),Yl}function gu(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Su(e,0),bu(e,q,Yl,!1)),nt(e,n),(!(W&2)||e!==G)&&(e===G&&(!(W&2)&&(ql|=n),Y===4&&bu(e,q,Yl,!1)),rd(e))}function _u(e,t,n){if(W&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||Qe(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Ul&&!r&&bu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!yu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Zl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Wl&&!l){c.errorRecoveryDisabledLanes|=o,ql|=o,a=4;break a}o=Ql,Ql=a,o!==null&&(Ql===null?Ql=o:Ql.push.apply(Ql,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),bu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:bu(r,t,Yl,!Hl);break a;case 2:Ql=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=eu+300-Ne(),10<a)){if(bu(r,t,Yl,!Hl),Ze(r,0,!0)!==0)break a;cu=t,r.timeoutHandle=Kd(vu.bind(null,r,n,Ql,ru,$l,t,Yl,ql,Xl,Hl,o,`Throttled`,-0,0),a);break a}vu(r,n,Ql,ru,$l,t,Yl,ql,Xl,Hl,o,null,-0,0)}}break}while(1);rd(e)}function vu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tn},Nl(t,a,d);var m=(a&62914560)===a?eu-Ne():(a&4194048)===a?tu-Ne():0;if(m=qf(d,m),m!==null){cu=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),bu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function yu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!wr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bu(e,t,n,r){t&=~Jl,t&=~ql,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ue(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&it(e,n,t)}function X(){return W&6?!0:(id(0,!1),!1)}function xu(){if(K!==null){if(J===0)var e=K.return;else e=K,Ji=qi=null,jo(e),Na=null,Pa=0,e=K;for(;e!==null;)Hc(e.alternate,e),e=e.return;K=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),cu=0,xu(),G=e,K=n=fi(e.current,null),q=t,J=0,Vl=null,Hl=!1,Ul=Qe(e,t),Wl=!1,Xl=Yl=Jl=ql=Kl=Y=0,Ql=Zl=null,$l=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ue(r),a=1<<i;t|=e[i],r&=~a}return Gl=t,ni(),n}function Cu(e,t){z=null,O.H=Vs,t===Ca||t===Ta?(t=ja(),J=3):t===wa?(t=ja(),J=4):J=t===ac?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Vl=t,K===null&&(Y=1,$s(e,bi(t,e.current)))}function wu(){var e=io.current;return e===null?!0:(q&4194048)===q?ao===null:(q&62914560)===q||q&536870912?e===ao:!1}function Tu(){var e=O.H;return O.H=Vs,e===null?Vs:e}function Eu(){var e=O.A;return O.A=zl,e}function Du(){Y=4,Hl||(q&4194048)!==q&&io.current!==null||(Ul=!0),!(Kl&134217727)&&!(ql&134217727)||G===null||bu(G,q,Yl,!1)}function Ou(e,t,n){var r=W;W|=2;var i=Tu(),a=Eu();(G!==e||q!==t)&&(ru=null,Su(e,t)),t=!1;var o=Y;a:do try{if(J!==0&&K!==null){var s=K,c=Vl;switch(J){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:io.current===null&&(t=!0);var l=J;if(J=0,Vl=null,Pu(e,s,c,l),n&&Ul){o=0;break a}break;default:l=J,J=0,Vl=null,Pu(e,s,c,l)}}ku(),o=Y;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Ji=qi=null,W=r,O.H=i,O.A=a,K===null&&(G=null,q=0,ni()),o}function ku(){for(;K!==null;)Mu(K)}function Au(e,t){var n=W;W|=2;var r=Tu(),a=Eu();G!==e||q!==t?(ru=null,nu=Ne()+500,Su(e,t)):Ul=Qe(e,t);a:do try{if(J!==0&&K!==null){t=K;var o=Vl;b:switch(J){case 1:J=0,Vl=null,Pu(e,t,o,1);break;case 2:case 9:if(Da(o)){J=0,Vl=null,Nu(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),rd(e)},o.then(t,t);break a;case 3:J=7;break a;case 4:J=5;break a;case 7:Da(o)?(J=0,Vl=null,Nu(t)):(J=0,Vl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Wf(s):c.stateNode.complete){J=0,Vl=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,Fu(u))}break b}}J=0,Vl=null,Pu(e,t,o,5);break;case 6:J=0,Vl=null,Pu(e,t,o,6);break;case 8:xu(),Y=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Ji=qi=null,O.H=r,O.A=a,W=n,K===null?(G=null,q=0,ni(),Y):0}function ju(){for(;K!==null&&!je();)Mu(K)}function Mu(e){var t=Pc(e.alternate,e,Gl);e.memoizedProps=e.pendingProps,t===null?Fu(e):K=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:jo(t);default:Hc(n,t),t=K=pi(t,Gl),t=Pc(n,t,Gl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):K=t}function Pu(e,t,n,r){Ji=qi=null,jo(t),Na=null,Pa=0;var i=t.return;try{if(ic(e,i,t,n,q)){Y=1,$s(e,bi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,$s(e,bi(n,e.current)),K=null;return}t.flags&32768?(R||r===1?e=!0:Ul||q&536870912?e=!1:(Hl=e=!0,(r===2||r===9||r===3||r===6)&&(r=io.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Hl);return}e=t.return;var n=Bc(t.alternate,t,Gl);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function Iu(e,t){do{var n=Vc(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(au!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ti,rt(e,n,o,s,c,l),e===G&&(K=G=null,q=0),su=t,ou=e,cu=n,lu=o,uu=a,du=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Le,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=O.T,O.T=null,a=k.p,k.p=2,s=W,W|=4;try{sl(e,t,n)}finally{W=s,k.p=a,O.T=r}}au=1,Ru(),zu(),Bu()}}function Ru(){if(au===1){au=0;var e=ou,t=su,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=O.T,O.T=null;var r=k.p;k.p=2;var i=W;W|=4;try{yl(t,e);var a=zd,o=kr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Or(s.ownerDocument.documentElement,s)){if(c!==null&&Ar(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Dr(s,h),v=Dr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{W=i,k.p=r,O.T=n}}e.current=t,au=2}}function zu(){if(au===2){au=0;var e=ou,t=su,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=O.T,O.T=null;var r=k.p;k.p=2;var i=W;W|=4;try{cl(e,t.alternate,t)}finally{W=i,k.p=r,O.T=n}}au=3}}function Bu(){if(au===4||au===3){au=0,Me();var e=ou,t=su,n=cu,r=du;t.subtreeFlags&10256||t.flags&10256?au=5:(au=0,su=ou=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(iu=null),ct(n),t=t.stateNode,He&&typeof He.onCommitFiberRoot==`function`)try{He.onCommitFiberRoot(Ve,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=O.T,i=k.p,k.p=2,O.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{O.T=t,k.p=i}}cu&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===pu?fu++:(fu=0,pu=e):fu=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ua(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(au!==5)return!1;var e=ou,t=lu;lu=0;var n=ct(cu),r=O.T,a=k.p;try{k.p=32>n?32:n,O.T=null,n=uu,uu=null;var o=ou,s=cu;if(au=0,su=ou=null,cu=0,W&6)throw Error(i(331));var c=W;if(W|=4,Il(o.current),Ol(o,o.current,s,n),W=c,id(0,!1),He&&typeof He.onPostCommitFiberRoot==`function`)try{He.onPostCommitFiberRoot(Ve,o)}catch{}return!0}finally{k.p=a,O.T=r,Vu(e,t)}}function Wu(e,t,n){t=bi(n,t),t=tc(e.stateNode,t,2),e=Ga(e,t,2),e!==null&&(nt(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(iu===null||!iu.has(r))){e=bi(n,e),n=nc(2),r=Ga(t,n,2),r!==null&&(rc(n,r,t,e),nt(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Bl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Wl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ne()-eu?!(W&2)&&Su(e,0):Jl|=n,Xl===q&&(Xl=0)),rd(e)}function qu(e,t){t===0&&(t=et()),e=ai(e,t),e!==null&&(nt(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return ke(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ue(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=q,a=Ze(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||Qe(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Ne(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}au!==0&&au!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ue(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=$e(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=Ze(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ae(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Qe(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ae(r),ct(n)){case 2:case 8:n=Ie;break;case 32:n=Le;break;case 268435456:n=Re;break;default:n=Le}return r=cd.bind(null,e),n=ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ae(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(au!==0&&au!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=q;return r=Ze(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(_u(e,r,t),sd(e,Ne()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;_u(e,t,!0)}function ud(){Yd(function(){W&6?ke(Fe,ad):od()})}function dd(){if(nd===0){var e=pa;e===0&&(e=qe,qe<<=1,!(qe&261888)&&(qe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:I(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[P]||null).action),o=r.submitter;o&&(t=(t=o[P]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Cn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ds(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ds(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Xr.length;hd++){var gd=Xr[hd];Zr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}Zr(Hr,`onAnimationEnd`),Zr(Ur,`onAnimationIteration`),Zr(Wr,`onAnimationStart`),Zr(`dblclick`,`onDoubleClick`),Zr(`focusin`,`onFocus`),Zr(`focusout`,`onBlur`),Zr(Gr,`onTransitionRun`),Zr(Kr,`onTransitionStart`),Zr(qr,`onTransitionCancel`),Zr(Jr,`onTransitionEnd`),Dt(`onMouseEnter`,[`mouseout`,`mouseover`]),Dt(`onMouseLeave`,[`mouseout`,`mouseover`]),Dt(`onPointerEnter`,[`pointerout`,`pointerover`]),Dt(`onPointerLeave`,[`pointerout`,`pointerover`]),Et(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Et(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Et(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Et(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Et(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Et(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Qr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Qr(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[pt];n===void 0&&(n=t[pt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,wt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!fn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=yt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}ln(function(){var r=a,i=rn(n),s=[];a:{var c=Yr.get(e);if(c!==void 0){var l=Cn,u=e;switch(e){case`keypress`:if(vn(n)===0)break a;case`keydown`:case`keyup`:l=Vn;break;case`focusin`:u=`focus`,l=Mn;break;case`focusout`:u=`blur`,l=Mn;break;case`beforeblur`:case`afterblur`:l=Mn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=An;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=jn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Un;break;case Hr:case Ur:case Wr:l=Nn;break;case Jr:l=Wn;break;case`scroll`:case`scrollend`:l=Tn;break;case`wheel`:l=Gn;break;case`copy`:case`cut`:case`paste`:l=Pn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Hn;break;case`toggle`:case`beforetoggle`:l=Kn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=un(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==nn&&(u=n.relatedTarget||n.fromElement)&&(yt(u)||u[ft]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?yt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=An,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Hn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:xt(l),h=u==null?c:xt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,yt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?xt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=fr;else if(or(c))if(pr)v=Sr;else{v=br;var y=yr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Qt(r.elementType)&&(v=fr):v=xr;if(v&&=v(e,r)){sr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Wt(c,`number`,c.value)}switch(y=r?xt(r):window,e){case`focusin`:(or(y)||y.contentEditable===`true`)&&(Mr=y,Nr=r,Pr=null);break;case`focusout`:Pr=Nr=Mr=null;break;case`mousedown`:Fr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Fr=!1,Ir(s,n,i);break;case`selectionchange`:if(jr)break;case`keydown`:case`keyup`:Ir(s,n,i)}var b;if(Jn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else nr?er(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(Zn&&n.locale!==`ko`&&(nr||x!==`onCompositionStart`?x===`onCompositionEnd`&&nr&&(b=_n()):(mn=i,hn=`value`in mn?mn.value:mn.textContent,nr=!0)),y=Ed(r,x),0<y.length&&(x=new Fn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=tr(n),b!==null&&(x.data=b)))),(b=Xn?rr(e,n):ir(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Fn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=un(e,n),i!=null&&r.unshift(Td(e,i,a)),i=un(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=un(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=un(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Jt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Jt(e,``+r);break;case`className`:Nt(e,`class`,r);break;case`tabIndex`:Nt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Nt(e,n,r);break;case`style`:Zt(e,r,o);break;case`data`:if(t!==`object`){Nt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=I(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=I(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=tn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=I(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Mt(e,`popover`,r);break;case`xlinkActuate`:Pt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Pt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Pt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Pt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Pt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Pt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Pt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Pt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Pt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Mt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=$t.get(n)||n,Mt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:Zt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Jt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Jt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=tn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Tt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[P]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Mt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Ut(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Gt(e,!!r,n,!0):Gt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}qt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Qt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Ht(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Gt(e,!!n,n?[]:``,!1):Gt(e,!!n,t,!0)):Gt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Kt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Qt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[_t]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),vt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[_t])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);vt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=k.d;k.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=X();return e||t}function yf(e){var t=bt(e);t!==null&&t.tag===5&&t.type===`form`?ks(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Vt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Ct(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Vt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Vt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Vt(n.imageSizes)+`"]`)):i+=`[href="`+Vt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=f({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Ct(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Vt(r)+`"][href="`+Vt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=f({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Ct(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=St(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=f({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Ct(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=St(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=f({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ct(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=St(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=f({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ct(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=he.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=St(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=St(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=St(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Vt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return f({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Ct(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Vt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Vt(n.href)+`"]`);if(r)return t.instance=r,Ct(r),r;var a=f({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ct(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,Ct(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),Ct(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,Ct(a),a):(r=n,(a=mf.get(o))&&(r=f({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ct(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[_t]||a[N]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ct(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Ct(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=tt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tt(0),this.hiddenUpdates=tt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ui(3,null,null,t),e.current=a,a.stateNode=e,t=la(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ha(a),e}function tp(e){return e?(e=ci,e):ci}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Wa(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ga(e,r,t),n!==null&&(gu(n,e,t),Ka(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ai(e,67108864);t!==null&&gu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=mu();t=st(t);var n=ai(e,t);n!==null&&gu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=2,up(e,t,n,r)}finally{k.p=a,O.T=i}}function lp(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=8,up(e,t,n,r)}finally{k.p=a,O.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=bt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Xe(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ue(o);s.entanglements[1]|=c,o&=~c}rd(a),!(W&6)&&(nu=Ne()+500,id(0,!1))}}break;case 31:case 13:s=ai(a,2),s!==null&&gu(s,a,2),X(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=rn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=yt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Pe()){case Fe:return 2;case Ie:return 8;case Le:case j:return 32;case Re:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=bt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=yt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,ut(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,ut(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);nn=r,n.target.dispatchEvent(r),nn=null}else return t=bt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=bt(n);a!==null&&(e.splice(t,3),t-=3,Ds(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[P]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[P]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,mu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),X(),t[ft]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=lt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.6`)throw Error(i(527,Lp,`19.2.6`));k.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:d(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.6`,rendererPackageName:`react-dom`,currentDispatcherRef:O,reconcilerVersion:`19.2.6`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ve=zp.inject(Rp),He=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Xs,s=Zs,c=Qs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[ft]=t.current,Sd(e),new Fp(t)}})),y=s(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=v()})),b=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),x=s(((e,t)=>{t.exports=b()})),S=u(p(),1),C=(0,S.createContext)({});function w(e){let t=(0,S.useRef)(null);return t.current===null&&(t.current=e()),t.current}var T=typeof window<`u`?S.useLayoutEffect:S.useEffect,ee=(0,S.createContext)(null);function te(e,t){e.indexOf(t)===-1&&e.push(t)}function E(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var ne=(e,t,n)=>n>t?t:n<e?e:n,re={},ie=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),ae=e=>typeof e==`object`&&!!e,oe=e=>/^0[^.\s]+$/u.test(e);function se(e){let t;return()=>(t===void 0&&(t=e()),t)}var D=e=>e,O=(...e)=>e.reduce((e,t)=>n=>t(e(n))),k=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},ce=class{constructor(){this.subscriptions=[]}add(e){return te(this.subscriptions,e),()=>E(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},le=e=>e*1e3,ue=e=>e/1e3,de=(e,t)=>t?1e3/t*e:0,fe=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,A=1e-7,pe=12;function me(e,t,n,r,i){let a,o,s=0;do o=t+(n-t)/2,a=fe(o,r,i)-e,a>0?n=o:t=o;while(Math.abs(a)>A&&++s<pe);return o}function he(e,t,n,r){if(e===t&&n===r)return D;let i=t=>me(t,0,1,e,n);return e=>e===0||e===1?e:fe(i(e),t,r)}var ge=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,_e=e=>t=>1-e(1-t),ve=he(.33,1.53,.69,.99),ye=_e(ve),be=ge(ye),xe=e=>e>=1?1:(e*=2)<1?.5*ye(e):.5*(2-2**(-10*(e-1))),Se=e=>1-Math.sin(Math.acos(e)),Ce=_e(Se),we=ge(Se),Te=he(.42,0,1,1),Ee=he(0,0,.58,1),De=he(.42,0,.58,1),Oe=e=>Array.isArray(e)&&typeof e[0]!=`number`,ke=e=>Array.isArray(e)&&typeof e[0]==`number`,Ae={linear:D,easeIn:Te,easeInOut:De,easeOut:Ee,circIn:Se,circInOut:we,circOut:Ce,backIn:ye,backInOut:be,backOut:ve,anticipate:xe},je=e=>typeof e==`string`,Me=e=>{if(ke(e)){e.length;let[t,n,r,i]=e;return he(t,n,r,i)}else if(je(e))return Ae[e],`${e}`,Ae[e];return e},Ne=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`],Pe={value:null,addProjectionMetrics:null};function Fe(e,t){let n=new Set,r=new Set,i=!1,a=!1,o=new WeakSet,s={delta:0,timestamp:0,isProcessing:!1},c=0;function l(t){o.has(t)&&(u.schedule(t),e()),c++,t(s)}let u={schedule:(e,t=!1,a=!1)=>{let s=a&&i?n:r;return t&&o.add(e),s.add(e),e},cancel:e=>{r.delete(e),o.delete(e)},process:e=>{if(s=e,i){a=!0;return}i=!0;let o=n;n=r,r=o,n.forEach(l),t&&Pe.value&&Pe.value.frameloop[t].push(c),c=0,n.clear(),i=!1,a&&(a=!1,u.process(e))}};return u}var Ie=40;function Le(e,t){let n=!1,r=!0,i={delta:0,timestamp:0,isProcessing:!1},a=()=>n=!0,o=Ne.reduce((e,n)=>(e[n]=Fe(a,t?n:void 0),e),{}),{setup:s,read:c,resolveKeyframes:l,preUpdate:u,update:d,preRender:f,render:p,postRender:m}=o,h=()=>{let a=re.useManualTiming,o=a?i.timestamp:performance.now();n=!1,a||(i.delta=r?1e3/60:Math.max(Math.min(o-i.timestamp,Ie),1)),i.timestamp=o,i.isProcessing=!0,s.process(i),c.process(i),l.process(i),u.process(i),d.process(i),f.process(i),p.process(i),m.process(i),i.isProcessing=!1,n&&t&&(r=!1,e(h))},g=()=>{n=!0,r=!0,i.isProcessing||e(h)};return{schedule:Ne.reduce((e,t)=>{let r=o[t];return e[t]=(e,t=!1,i=!1)=>(n||g(),r.schedule(e,t,i)),e},{}),cancel:e=>{for(let t=0;t<Ne.length;t++)o[Ne[t]].cancel(e)},state:i,steps:o}}var{schedule:j,cancel:Re,state:ze,steps:Be}=Le(typeof requestAnimationFrame<`u`?requestAnimationFrame:D,!0),Ve;function He(){Ve=void 0}var M={now:()=>(Ve===void 0&&M.set(ze.isProcessing||re.useManualTiming?ze.timestamp:performance.now()),Ve),set:e=>{Ve=e,queueMicrotask(He)}},Ue={layout:0,mainThread:0,waapi:0},We=e=>t=>typeof t==`string`&&t.startsWith(e),Ge=We(`--`),Ke=We(`var(--`),qe=e=>Ke(e)?Je.test(e.split(`/*`)[0].trim()):!1,Je=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Ye(e){return typeof e==`string`?e.split(`/*`)[0].includes(`var(--`):!1}var Xe={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>e},Ze={...Xe,transform:e=>ne(0,1,e)},Qe={...Xe,default:1},$e=e=>Math.round(e*1e5)/1e5,et=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function tt(e){return e==null}var nt=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,rt=(e,t)=>n=>!!(typeof n==`string`&&nt.test(n)&&n.startsWith(e)||t&&!tt(n)&&Object.prototype.hasOwnProperty.call(n,t)),it=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(et);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},at=e=>ne(0,255,e),ot={...Xe,transform:e=>Math.round(at(e))},st={test:rt(`rgb`,`red`),parse:it(`red`,`green`,`blue`),transform:({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+ot.transform(e)+`, `+ot.transform(t)+`, `+ot.transform(n)+`, `+$e(Ze.transform(r))+`)`};function ct(e){let t=``,n=``,r=``,i=``;return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}var lt={test:rt(`#`),parse:ct,transform:st.transform},ut=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),dt=ut(`deg`),N=ut(`%`),P=ut(`px`),ft=ut(`vh`),pt=ut(`vw`),mt={...N,parse:e=>N.parse(e)/100,transform:e=>N.transform(e*100)},ht={test:rt(`hsl`,`hue`),parse:it(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+N.transform($e(t))+`, `+N.transform($e(n))+`, `+$e(Ze.transform(r))+`)`},gt={test:e=>st.test(e)||lt.test(e)||ht.test(e),parse:e=>st.test(e)?st.parse(e):ht.test(e)?ht.parse(e):lt.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?st.transform(e):ht.transform(e),getAnimatableNone:e=>{let t=gt.parse(e);return t.alpha=0,gt.transform(t)}},_t=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function vt(e){return isNaN(e)&&typeof e==`string`&&(e.match(et)?.length||0)+(e.match(_t)?.length||0)>0}var yt=`number`,bt=`color`,xt=`var`,St=`var(`,Ct="${}",wt=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Tt(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(wt,e=>(gt.test(e)?(r.color.push(a),i.push(bt),n.push(gt.parse(e))):e.startsWith(St)?(r.var.push(a),i.push(xt),n.push(e)):(r.number.push(a),i.push(yt),n.push(parseFloat(e))),++a,Ct)).split(Ct),indexes:r,types:i}}function Et(e){return Tt(e).values}function Dt({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];e===yt?i+=$e(r[a]):e===bt?i+=gt.transform(r[a]):i+=r[a]}return i}}function Ot(e){return Dt(Tt(e))}var kt=e=>typeof e==`number`?0:gt.test(e)?gt.getAnimatableNone(e):e,At=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:kt(e);function jt(e){let t=Tt(e);return Dt(t)(t.values.map((e,n)=>At(e,t.split[n])))}var Mt={test:vt,parse:Et,createTransformer:Ot,getAnimatableNone:jt};function Nt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Pt({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=Nt(s,r,e+1/3),a=Nt(s,r,e),o=Nt(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function Ft(e,t){return n=>n>0?t:e}var F=(e,t,n)=>e+(t-e)*n,It=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},Lt=[lt,st,ht],Rt=e=>Lt.find(t=>t.test(e));function zt(e){let t=Rt(e);if(`${e}`,!t)return!1;let n=t.parse(e);return t===ht&&(n=Pt(n)),n}var Bt=(e,t)=>{let n=zt(e),r=zt(t);if(!n||!r)return Ft(e,t);let i={...n};return e=>(i.red=It(n.red,r.red,e),i.green=It(n.green,r.green,e),i.blue=It(n.blue,r.blue,e),i.alpha=F(n.alpha,r.alpha,e),st.transform(i))},Vt=new Set([`none`,`hidden`]);function Ht(e,t){return Vt.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function Ut(e,t){return n=>F(e,t,n)}function Wt(e){return typeof e==`number`?Ut:typeof e==`string`?qe(e)?Ft:gt.test(e)?Bt:Jt:Array.isArray(e)?Gt:typeof e==`object`?gt.test(e)?Bt:Kt:Ft}function Gt(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>Wt(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function Kt(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=Wt(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}function qt(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]];n[i]=e.values[o]??0,r[a]++}return n}var Jt=(e,t)=>{let n=Mt.createTransformer(t),r=Tt(e),i=Tt(t);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?Vt.has(e)&&!i.values.length||Vt.has(t)&&!r.values.length?Ht(e,t):O(Gt(qt(r,i),i.values),n):(`${e}${t}`,Ft(e,t))};function Yt(e,t,n){return typeof e==`number`&&typeof t==`number`&&typeof n==`number`?F(e,t,n):Wt(e)(e,t)}var Xt=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>j.update(t,e),stop:()=>Re(t),now:()=>ze.isProcessing?ze.timestamp:M.now()}},Zt=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},Qt=2e4;function $t(e){let t=0,n=e.next(t);for(;!n.done&&t<2e4;)t+=50,n=e.next(t);return t>=2e4?1/0:t}function en(e,t=100,n){let r=n({...e,keyframes:[0,t]}),i=Math.min($t(r),Qt);return{type:`keyframes`,ease:e=>r.next(i*e).value/t,duration:ue(i)}}var I={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function tn(e,t){return e*Math.sqrt(1-t*t)}var nn=12;function rn(e,t,n){let r=n;for(let n=1;n<nn;n++)r-=e(r)/t(r);return r}var an=.001;function on({duration:e=I.duration,bounce:t=I.bounce,velocity:n=I.velocity,mass:r=I.mass}){let i,a;I.maxDuration;let o=1-t;o=ne(I.minDamping,I.maxDamping,o),e=ne(I.minDuration,I.maxDuration,ue(e)),o<1?(i=t=>{let r=t*o,i=r*e,a=r-n,s=tn(t,o),c=Math.exp(-i);return an-a/s*c},a=t=>{let r=t*o*e,a=r*n+n,s=o**2*t**2*e,c=Math.exp(-r),l=tn(t**2,o);return(-i(t)+an>0?-1:1)*((a-s)*c)/l}):(i=t=>{let r=Math.exp(-t*e),i=(t-n)*e+1;return-an+r*i},a=t=>Math.exp(-t*e)*((n-t)*(e*e)));let s=5/e,c=rn(i,a,s);if(e=le(e),isNaN(c))return{stiffness:I.stiffness,damping:I.damping,duration:e};{let t=c**2*r;return{stiffness:t,damping:o*2*Math.sqrt(r*t),duration:e}}}var sn=[`duration`,`bounce`],cn=[`stiffness`,`damping`,`mass`];function ln(e,t){return t.some(t=>e[t]!==void 0)}function un(e){let t={velocity:I.velocity,stiffness:I.stiffness,damping:I.damping,mass:I.mass,isResolvedFromDuration:!1,...e};if(!ln(e,cn)&&ln(e,sn))if(t.velocity=0,e.visualDuration){let n=e.visualDuration,r=2*Math.PI/(n*1.2),i=r*r,a=2*ne(.05,1,1-(e.bounce||0))*Math.sqrt(i);t={...t,mass:I.mass,stiffness:i,damping:a}}else{let n=on({...e,velocity:0});t={...t,...n,mass:I.mass},t.isResolvedFromDuration=!0}return t}function dn(e=I.visualDuration,t=I.bounce){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},{restSpeed:r,restDelta:i}=n,a=n.keyframes[0],o=n.keyframes[n.keyframes.length-1],s={done:!1,value:a},{stiffness:c,damping:l,mass:u,duration:d,velocity:f,isResolvedFromDuration:p}=un({...n,velocity:-ue(n.velocity||0)}),m=f||0,h=l/(2*Math.sqrt(c*u)),g=o-a,_=ue(Math.sqrt(c/u)),v=Math.abs(g)<5;r||=v?I.restSpeed.granular:I.restSpeed.default,i||=v?I.restDelta.granular:I.restDelta.default;let y,b,x,S,C,w;if(h<1)x=tn(_,h),S=(m+h*_*g)/x,y=e=>o-Math.exp(-h*_*e)*(S*Math.sin(x*e)+g*Math.cos(x*e)),C=h*_*S+g*x,w=h*_*g-S*x,b=e=>Math.exp(-h*_*e)*(C*Math.sin(x*e)+w*Math.cos(x*e));else if(h===1){y=e=>o-Math.exp(-_*e)*(g+(m+_*g)*e);let e=m+_*g;b=t=>Math.exp(-_*t)*(_*e*t-m)}else{let e=_*Math.sqrt(h*h-1);y=t=>{let n=Math.exp(-h*_*t),r=Math.min(e*t,300);return o-n*((m+h*_*g)*Math.sinh(r)+e*g*Math.cosh(r))/e};let t=(m+h*_*g)/e,n=h*_*t-g*e,r=h*_*g-t*e;b=t=>{let i=Math.exp(-h*_*t),a=Math.min(e*t,300);return i*(n*Math.sinh(a)+r*Math.cosh(a))}}let T={calculatedDuration:p&&d||null,velocity:e=>le(b(e)),next:e=>{if(!p&&h<1){let t=Math.exp(-h*_*e),n=Math.sin(x*e),a=Math.cos(x*e),c=o-t*(S*n+g*a),l=le(t*(C*n+w*a));return s.done=Math.abs(l)<=r&&Math.abs(o-c)<=i,s.value=s.done?o:c,s}let t=y(e);if(p)s.done=e>=d;else{let n=le(b(e));s.done=Math.abs(n)<=r&&Math.abs(o-t)<=i}return s.value=s.done?o:t,s},toString:()=>{let e=Math.min($t(T),Qt),t=Zt(t=>T.next(e*t).value,e,30);return e+`ms `+t},toTransition:()=>{}};return T}dn.applyToOptions=e=>{let t=en(e,100,dn);return e.ease=t.ease,e.duration=le(t.duration),e.type=`keyframes`,e};var fn=5;function pn(e,t,n){let r=Math.max(t-fn,0);return de(n-e(r),t-r)}function mn({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>s!==void 0&&e<s||c!==void 0&&e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o===void 0?g:o(g);_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>_+v(e),b=e=>{let t=v(e),n=y(e);f.done=Math.abs(t)<=l,f.value=f.done?_:n},x,S,C=e=>{p(f.value)&&(x=e,S=dn({keyframes:[f.value,m(f.value)],velocity:pn(y,e,f.value),damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return C(0),{calculatedDuration:null,next:e=>{let t=!1;return!S&&x===void 0&&(t=!0,b(e),C(e)),x!==void 0&&e>=x?S.next(e-x):(!t&&b(e),f)}}}function hn(e,t,n){let r=[],i=n||re.mix||Yt,a=e.length-1;for(let n=0;n<a;n++){let a=i(e[n],e[n+1]);t&&(a=O(Array.isArray(t)?t[n]||D:t,a)),r.push(a)}return r}function gn(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(t.length,a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=hn(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=k(e[r],e[r+1],n);return s[r](i)};return n?t=>l(ne(e[0],e[a-1],t)):l}function _n(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=k(0,t,r);e.push(F(n,1,i))}}function vn(e){let t=[0];return _n(t,e.length-1),t}function yn(e,t){return e.map(e=>e*t)}function bn(e,t){return e.map(()=>t||De).splice(0,e.length-1)}function xn({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`}){let i=Oe(r)?r.map(Me):Me(r),a={done:!1,value:t[0]},o=gn(yn(n&&n.length===t.length?n:vn(t),e),t,{ease:Array.isArray(i)?i:bn(t,i)});return{calculatedDuration:e,next:t=>(a.value=o(t),a.done=t>=e,a)}}var Sn=e=>e!==null;function Cn(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a=e.filter(Sn),o=i<0||t&&n!==`loop`&&t%2==1?0:a.length-1;return!o||r===void 0?a[o]:r}var wn={decay:mn,inertia:mn,tween:xn,keyframes:xn,spring:dn};function Tn(e){typeof e.type==`string`&&(e.type=wn[e.type])}var En=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}},Dn=e=>e/100,On=class extends En{constructor(e){super(),this.state=`idle`,this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:e}=this.options;e&&e.updatedAt!==M.now()&&this.tick(M.now()),this.isStopped=!0,this.state!==`idle`&&(this.teardown(),this.options.onStop?.())},Ue.mainThread++,this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){let{options:e}=this;Tn(e);let{type:t=xn,repeat:n=0,repeatDelay:r=0,repeatType:i,velocity:a=0}=e,{keyframes:o}=e,s=t||xn;s!==xn&&typeof o[0]!=`number`&&(this.mixKeyframes=O(Dn,Yt(o[0],o[1])),o=[0,100]);let c=s({...e,keyframes:o});i===`mirror`&&(this.mirroredGenerator=s({...e,keyframes:[...o].reverse(),velocity:-a})),c.calculatedDuration===null&&(c.calculatedDuration=$t(c));let{calculatedDuration:l}=c;this.calculatedDuration=l,this.resolvedDuration=l+r,this.totalDuration=this.resolvedDuration*(n+1)-r,this.generator=c}updateTime(e){let t=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime===null?this.currentTime=t:this.currentTime=this.holdTime}tick(e,t=!1){let{generator:n,totalDuration:r,mixKeyframes:i,mirroredGenerator:a,resolvedDuration:o,calculatedDuration:s}=this;if(this.startTime===null)return n.next(0);let{delay:c=0,keyframes:l,repeat:u,repeatType:d,repeatDelay:f,type:p,onUpdate:m,finalKeyframe:h}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-r/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);let g=this.currentTime-c*(this.playbackSpeed>=0?1:-1),_=this.playbackSpeed>=0?g<0:g>r;this.currentTime=Math.max(g,0),this.state===`finished`&&this.holdTime===null&&(this.currentTime=r);let v=this.currentTime,y=n;if(u){let e=Math.min(this.currentTime,r)/o,t=Math.floor(e),n=e%1;!n&&e>=1&&(n=1),n===1&&t--,t=Math.min(t,u+1),t%2&&(d===`reverse`?(n=1-n,f&&(n-=f/o)):d===`mirror`&&(y=a)),v=ne(0,1,n)*o}let b;_?(this.delayState.value=l[0],b=this.delayState):b=y.next(v),i&&!_&&(b.value=i(b.value));let{done:x}=b;!_&&s!==null&&(x=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let S=this.holdTime===null&&(this.state===`finished`||this.state===`running`&&x);return S&&p!==mn&&(b.value=Cn(l,this.options,h,this.speed)),m&&m(b.value),S&&this.finish(),b}then(e,t){return this.finished.then(e,t)}get duration(){return ue(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ue(e)}get time(){return ue(this.currentTime)}set time(e){e=le(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state=`paused`,this.holdTime=e,this.tick(e))}getGeneratorVelocity(){let e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);let t=this.generator.next(e).value;return pn(e=>this.generator.next(e).value,e,t)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(M.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=ue(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=Xt,startTime:t}=this.options;this.driver||=e(e=>this.tick(e)),this.options.onPlay?.();let n=this.driver.now();this.state===`finished`?(this.updateFinished(),this.startTime=n):this.holdTime===null?this.startTime||=t??n:this.startTime=n-this.holdTime,this.state===`finished`&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state=`running`,this.driver.start()}pause(){this.state=`paused`,this.updateTime(M.now()),this.holdTime=this.currentTime}complete(){this.state!==`running`&&this.play(),this.state=`finished`,this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state=`finished`,this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state=`idle`,this.stopDriver(),this.startTime=this.holdTime=null,Ue.mainThread--}stopDriver(){this.driver&&=(this.driver.stop(),void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type=`keyframes`,this.options.ease=`linear`,this.initAnimation()),this.driver?.stop(),e.observe(this)}};function kn(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var An=e=>e*180/Math.PI,jn=e=>Nn(An(Math.atan2(e[1],e[0]))),Mn={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:jn,rotateZ:jn,skewX:e=>An(Math.atan(e[1])),skewY:e=>An(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},Nn=e=>(e%=360,e<0&&(e+=360),e),Pn=jn,Fn=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),In=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),Ln={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Fn,scaleY:In,scale:e=>(Fn(e)+In(e))/2,rotateX:e=>Nn(An(Math.atan2(e[6],e[5]))),rotateY:e=>Nn(An(Math.atan2(-e[2],e[0]))),rotateZ:Pn,rotate:Pn,skewX:e=>An(Math.atan(e[4])),skewY:e=>An(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function Rn(e){return+!!e.includes(`scale`)}function zn(e,t){if(!e||e===`none`)return Rn(t);let n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),r,i;if(n)r=Ln,i=n;else{let t=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=Mn,i=t}if(!i)return Rn(t);let a=r[t],o=i[1].split(`,`).map(Vn);return typeof a==`function`?a(o):o[a]}var Bn=(e,t)=>{let{transform:n=`none`}=getComputedStyle(e);return zn(n,t)};function Vn(e){return parseFloat(e.trim())}var Hn=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],Un=new Set(Hn),Wn=e=>e===Xe||e===P,Gn=new Set([`x`,`y`,`z`]),Kn=Hn.filter(e=>!Gn.has(e));function qn(e){let t=[];return Kn.forEach(n=>{let r=e.getValue(n);r!==void 0&&(t.push([n,r.get()]),r.set(+!!n.startsWith(`scale`)))}),t}var Jn={width:({x:e},{paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>zn(t,`x`),y:(e,{transform:t})=>zn(t,`y`)};Jn.translateX=Jn.x,Jn.translateY=Jn.y;var Yn=new Set,Xn=!1,Zn=!1,Qn=!1;function $n(){if(Zn){let e=Array.from(Yn).filter(e=>e.needsMeasurement),t=new Set(e.map(e=>e.element)),n=new Map;t.forEach(e=>{let t=qn(e);t.length&&(n.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=n.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}Zn=!1,Xn=!1,Yn.forEach(e=>e.complete(Qn)),Yn.clear()}function er(){Yn.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Zn=!0)})}function tr(){Qn=!0,er(),$n(),Qn=!1}var nr=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(Yn.add(this),Xn||(Xn=!0,j.read(er),j.resolveKeyframes($n))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=n.readValue(t,a);r!=null&&(e[0]=r)}e[0]===void 0&&(e[0]=a),r&&i===void 0&&r.set(e[0])}kn(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Yn.delete(this)}cancel(){this.state===`scheduled`&&(Yn.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}},rr=e=>e.startsWith(`--`);function ir(e,t,n){rr(t)?e.style.setProperty(t,n):e.style[t]=n}var ar={};function or(e,t){let n=se(e);return()=>ar[t]??n()}var sr=or(()=>window.ScrollTimeline!==void 0,`scrollTimeline`),cr=or(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),lr=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,ur={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:lr([0,.65,.55,1]),circOut:lr([.55,0,1,.45]),backIn:lr([.31,.01,.66,-.59]),backOut:lr([.33,1.53,.69,.99])};function dr(e,t){if(e)return typeof e==`function`?cr()?Zt(e,t):`ease-out`:ke(e)?lr(e):Array.isArray(e)?e.map(e=>dr(e,t)||ur.easeOut):ur[e]}function fr(e,t,n,{delay:r=0,duration:i=300,repeat:a=0,repeatType:o=`loop`,ease:s=`easeOut`,times:c}={},l=void 0){let u={[t]:n};c&&(u.offset=c);let d=dr(s,i);Array.isArray(d)&&(u.easing=d),Pe.value&&Ue.waapi++;let f={delay:r,duration:i,easing:Array.isArray(d)?`linear`:d,fill:`both`,iterations:a+1,direction:o===`reverse`?`alternate`:`normal`};l&&(f.pseudoElement=l);let p=e.animate(u,f);return Pe.value&&p.finished.finally(()=>{Ue.waapi--}),p}function pr(e){return typeof e==`function`&&`applyToOptions`in e}function mr({type:e,...t}){return pr(e)&&cr()?e.applyToOptions(t):(t.duration??=300,t.ease??=`easeOut`,t)}var hr=class extends En{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:t,name:n,keyframes:r,pseudoElement:i,allowFlatten:a=!1,finalKeyframe:o,onComplete:s}=e;this.isPseudoElement=!!i,this.allowFlatten=a,this.options=e,e.type;let c=mr(e);this.animation=fr(t,n,r,c,i),c.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!i){let e=Cn(r,this.options,o,this.speed);this.updateMotionValue&&this.updateMotionValue(e),ir(t,n,e),this.animation.cancel()}s?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state===`finished`&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e===`idle`||e===`finished`||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return ue(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ue(e)}get time(){return ue(Number(this.animation.currentTime)||0)}set time(e){let t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=le(e),t&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime===null?this.animation.playState:`finished`}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:t,rangeEnd:n,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:`linear`}),this.animation.onfinish=null,e&&sr()?(this.animation.timeline=e,t&&(this.animation.rangeStart=t),n&&(this.animation.rangeEnd=n),D):r(this)}},gr={anticipate:xe,backInOut:be,circInOut:we};function _r(e){return e in gr}function vr(e){typeof e.ease==`string`&&_r(e.ease)&&(e.ease=gr[e.ease])}var yr=10,br=class extends hr{constructor(e){vr(e),Tn(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:t,onUpdate:n,onComplete:r,element:i,...a}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}let o=new On({...a,autoplay:!1}),s=Math.max(yr,M.now()-this.startTime),c=ne(0,yr,s-yr),l=o.sample(s).value,{name:u}=this.options;i&&u&&ir(i,u,l),t.setWithVelocity(o.sample(Math.max(0,s-c)).value,l,c),o.stop()}},xr=(e,t)=>t===`zIndex`?!1:!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(Mt.test(e)||e===`0`)&&!e.startsWith(`url(`));function Sr(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function Cr(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=xr(i,t),s=xr(a,t);return`${t}${i}${a}${o?a:i}`,!o||!s?!1:Sr(e)||(n===`spring`||pr(n))&&r}function wr(e){e.duration=0,e.type=`keyframes`}var Tr=new Set([`opacity`,`clipPath`,`filter`,`transform`]),Er=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Dr(e){for(let t=0;t<e.length;t++)if(typeof e[t]==`string`&&Er.test(e[t]))return!0;return!1}var Or=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),kr=se(()=>Object.hasOwnProperty.call(Element.prototype,`animate`));function Ar(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,type:o,keyframes:s}=e;if(!(t?.owner?.current instanceof HTMLElement))return!1;let{onUpdate:c,transformTemplate:l}=t.owner.getProps();return kr()&&n&&(Tr.has(n)||Or.has(n)&&Dr(s))&&(n!==`transform`||!l)&&!c&&!r&&i!==`mirror`&&a!==0&&o!==`inertia`}var jr=40,Mr=class extends En{constructor({autoplay:e=!0,delay:t=0,type:n=`keyframes`,repeat:r=0,repeatDelay:i=0,repeatType:a=`loop`,keyframes:o,name:s,motionValue:c,element:l,...u}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=M.now();let d={autoplay:e,delay:t,type:n,repeat:r,repeatDelay:i,repeatType:a,name:s,motionValue:c,element:l,...u},f=l?.KeyframeResolver||nr;this.keyframeResolver=new f(o,(e,t,n)=>this.onKeyframesResolved(e,t,d,!n),s,c,l),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,t,n,r){this.keyframeResolver=void 0;let{name:i,type:a,velocity:o,delay:s,isHandoff:c,onUpdate:l}=n;this.resolvedAt=M.now();let u=!0;Cr(e,i,a,o)||(u=!1,(re.instantAnimations||!s)&&l?.(Cn(e,n,t)),e[0]=e[e.length-1],wr(n),n.repeat=0);let d={startTime:r?this.resolvedAt&&this.resolvedAt-this.createdAt>jr?this.resolvedAt:this.createdAt:void 0,finalKeyframe:t,...n,keyframes:e},f=u&&!c&&Ar(d),p=d.motionValue?.owner?.current,m;if(f)try{m=new br({...d,element:p})}catch{m=new On(d)}else m=new On(d);m.finished.then(()=>{this.notifyFinished()}).catch(D),this.pendingTimeline&&=(this.stopTimeline=m.attachTimeline(this.pendingTimeline),void 0),this._animation=m}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),tr()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};function Nr(e,t,n,r=0,i=1){let a=Array.from(e).sort((e,t)=>e.sortNodePosition(t)).indexOf(t),o=e.size,s=(o-1)*r;return typeof n==`function`?n(a,o):i===1?a*r:s-a*r}var Pr=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Fr(e){let t=Pr.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}function Ir(e,t,n=1){`${e}`;let[r,i]=Fr(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return ie(e)?parseFloat(e):e}return qe(i)?Ir(i,t,n+1):i}var Lr={type:`spring`,stiffness:500,damping:25,restSpeed:10},Rr=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),zr={type:`keyframes`,duration:.8},Br={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},Vr=(e,{keyframes:t})=>t.length>2?zr:Un.has(e)?e.startsWith(`scale`)?Rr(t[1]):Lr:Br;function Hr(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function Ur(e,t){let n=e?.[t]??e?.default??e;return n===e?n:Hr(n,e)}var Wr=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`]);function Gr(e){for(let t in e)if(!Wr.has(t))return!0;return!1}var Kr=(e,t,n,r={},i,a)=>o=>{let s=Ur(r,e)||{},c=s.delay||r.delay||0,{elapsed:l=0}=r;l-=le(c);let u={keyframes:Array.isArray(n)?n:[null,n],ease:`easeOut`,velocity:t.getVelocity(),...s,delay:-l,onUpdate:e=>{t.set(e),s.onUpdate&&s.onUpdate(e)},onComplete:()=>{o(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:a?void 0:i};Gr(s)||Object.assign(u,Vr(e,u)),u.duration&&=le(u.duration),u.repeatDelay&&=le(u.repeatDelay),u.from!==void 0&&(u.keyframes[0]=u.from);let d=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(wr(u),u.delay===0&&(d=!0)),(re.instantAnimations||re.skipAnimations||i?.shouldSkipAnimations||s.skipAnimations)&&(d=!0,wr(u),u.delay=0),u.allowFlatten=!s.type&&!s.ease,d&&!a&&t.get()!==void 0){let e=Cn(u.keyframes,s);if(e!==void 0){j.update(()=>{u.onUpdate(e),u.onComplete()});return}}return s.isSync?new On(u):new Mr(u)};function qr(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}function Jr(e,t,n,r){if(typeof t==`function`){let[i,a]=qr(r);t=t(n===void 0?e.custom:n,i,a)}if(typeof t==`string`&&(t=e.variants&&e.variants[t]),typeof t==`function`){let[i,a]=qr(r);t=t(n===void 0?e.custom:n,i,a)}return t}function Yr(e,t,n){let r=e.getProps();return Jr(r,t,n===void 0?r.custom:n,e)}var Xr=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...Hn]),Zr=30,Qr=e=>!isNaN(parseFloat(e)),$r={current:void 0},ei=class{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=e=>{let t=M.now();if(this.updatedAt!==t&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let e of this.dependents)e.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=M.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Qr(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){this.events[e]||(this.events[e]=new ce);let n=this.events[e].add(t);return e===`change`?()=>{n(),j.read(()=>{this.events.change.getSize()||this.stop()})}:n}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(e){this.dependents||=new Set,this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return $r.current&&$r.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=M.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Zr)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Zr);return de(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function ti(e,t){return new ei(e,t)}var ni=e=>Array.isArray(e);function ri(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,ti(n))}function ii(e){return ni(e)?e[e.length-1]||0:e}function ai(e,t){let{transitionEnd:n={},transition:r={},...i}=Yr(e,t)||{};i={...i,...n};for(let t in i)ri(e,t,ii(i[t]))}var oi=e=>!!(e&&e.getVelocity);function si(e){return!!(oi(e)&&e.add)}function ci(e,t){let n=e.getValue(`willChange`);if(si(n))return n.add(t);if(!n&&re.WillChange){let n=new re.WillChange(`auto`);e.addValue(`willChange`,n),n.add(t)}}function li(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var ui=`data-`+li(`framerAppearId`);function di(e){return e.props[ui]}function fi({protectedKeys:e,needsAnimating:t},n){let r=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,r}function pi(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a,transitionEnd:o,...s}=t,c=e.getDefaultTransition();a=a?Hr(a,c):c;let l=a?.reduceMotion,u=a?.skipAnimations;r&&(a=r);let d=[],f=i&&e.animationState&&e.animationState.getState()[i];for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||f&&fi(f,t))continue;let o={delay:n,...Ur(a||{},t)};u&&(o.skipAnimations=!0);let c=r.get();if(c!==void 0&&!r.isAnimating()&&!Array.isArray(i)&&i===c&&!o.velocity){j.update(()=>r.set(i));continue}let p=!1;if(window.MotionHandoffAnimation){let n=di(e);if(n){let e=window.MotionHandoffAnimation(n,t,j);e!==null&&(o.startTime=e,p=!0)}}ci(e,t);let m=l??e.shouldReduceMotion;r.start(Kr(t,r,i,m&&Xr.has(t)?{type:!1}:o,e,p));let h=r.animation;h&&d.push(h)}if(o){let t=()=>j.update(()=>{o&&ai(e,o)});d.length?Promise.all(d).then(t):t()}return d}function mi(e,t,n={}){let r=Yr(e,t,n.type===`exit`?e.presenceContext?.custom:void 0),{transition:i=e.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(i=n.transitionOverride);let a=r?()=>Promise.all(pi(e,r,n)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?(r=0)=>{let{delayChildren:a=0,staggerChildren:o,staggerDirection:s}=i;return hi(e,t,r,a,o,s,n)}:()=>Promise.resolve(),{when:s}=i;if(s){let[e,t]=s===`beforeChildren`?[a,o]:[o,a];return e().then(()=>t())}else return Promise.all([a(),o(n.delay)])}function hi(e,t,n=0,r=0,i=0,a=1,o){let s=[];for(let c of e.variantChildren)c.notify(`AnimationStart`,t),s.push(mi(c,t,{...o,delay:n+(typeof r==`function`?0:r)+Nr(e.variantChildren,c,r,i,a)}).then(()=>c.notify(`AnimationComplete`,t)));return Promise.all(s)}function gi(e,t,n={}){e.notify(`AnimationStart`,t);let r;if(Array.isArray(t)){let i=t.map(t=>mi(e,t,n));r=Promise.all(i)}else if(typeof t==`string`)r=mi(e,t,n);else{let i=typeof t==`function`?Yr(e,t,n.custom):t;r=Promise.all(pi(e,i,n))}return r.then(()=>{e.notify(`AnimationComplete`,t)})}var _i={test:e=>e===`auto`,parse:e=>e},vi=e=>t=>t.test(e),yi=[Xe,P,N,dt,pt,ft,_i],bi=e=>yi.find(vi(e));function xi(e){return typeof e==`number`?e===0:e===null?!0:e===`none`||e===`0`||oe(e)}var Si=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function Ci(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(et)||[];if(!r)return e;let i=n.replace(r,``),a=+!!Si.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var wi=/\b([a-z-]*)\(.*?\)/gu,Ti={...Mt,getAnimatableNone:e=>{let t=e.match(wi);return t?t.map(Ci).join(` `):e}},Ei={...Mt,getAnimatableNone:e=>{let t=Mt.parse(e);return Mt.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}},Di={...Xe,transform:Math.round},Oi={borderWidth:P,borderTopWidth:P,borderRightWidth:P,borderBottomWidth:P,borderLeftWidth:P,borderRadius:P,borderTopLeftRadius:P,borderTopRightRadius:P,borderBottomRightRadius:P,borderBottomLeftRadius:P,width:P,maxWidth:P,height:P,maxHeight:P,top:P,right:P,bottom:P,left:P,inset:P,insetBlock:P,insetBlockStart:P,insetBlockEnd:P,insetInline:P,insetInlineStart:P,insetInlineEnd:P,padding:P,paddingTop:P,paddingRight:P,paddingBottom:P,paddingLeft:P,paddingBlock:P,paddingBlockStart:P,paddingBlockEnd:P,paddingInline:P,paddingInlineStart:P,paddingInlineEnd:P,margin:P,marginTop:P,marginRight:P,marginBottom:P,marginLeft:P,marginBlock:P,marginBlockStart:P,marginBlockEnd:P,marginInline:P,marginInlineStart:P,marginInlineEnd:P,fontSize:P,backgroundPositionX:P,backgroundPositionY:P,rotate:dt,rotateX:dt,rotateY:dt,rotateZ:dt,scale:Qe,scaleX:Qe,scaleY:Qe,scaleZ:Qe,skew:dt,skewX:dt,skewY:dt,distance:P,translateX:P,translateY:P,translateZ:P,x:P,y:P,z:P,perspective:P,transformPerspective:P,opacity:Ze,originX:mt,originY:mt,originZ:P,zIndex:Di,fillOpacity:Ze,strokeOpacity:Ze,numOctaves:Di},ki={...Oi,color:gt,backgroundColor:gt,outlineColor:gt,fill:gt,stroke:gt,borderColor:gt,borderTopColor:gt,borderRightColor:gt,borderBottomColor:gt,borderLeftColor:gt,filter:Ti,WebkitFilter:Ti,mask:Ei,WebkitMask:Ei},Ai=e=>ki[e],ji=new Set([Ti,Ei]);function Mi(e,t){let n=Ai(e);return ji.has(n)||(n=Mt),n.getAnimatableNone?n.getAnimatableNone(t):void 0}var Ni=new Set([`auto`,`none`,`0`]);function Pi(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!Ni.has(t)&&Tt(t).values.length&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]=Mi(n,i)}var Fi=class extends nr{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t||!t.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),qe(r))){let i=Ir(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!Xr.has(n)||e.length!==2)return;let[r,i]=e,a=bi(r),o=bi(i);if(Ye(r)!==Ye(i)&&Jn[n]){this.needsMeasurement=!0;return}if(a!==o)if(Wn(a)&&Wn(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else Jn[n]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||xi(e[t]))&&n.push(t);n.length&&Pi(e,n,t)}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e||!e.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Jn[n](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&e.getValue(n,r).jump(r,!1)}measureEndState(){let{element:e,name:t,unresolvedKeyframes:n}=this;if(!e||!e.current)return;let r=e.getValue(t);r&&r.jump(this.measuredOrigin,!1);let i=n.length-1,a=n[i];n[i]=Jn[t](e.measureViewportBox(),window.getComputedStyle(e.current)),a!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=a),this.removedTransforms?.length&&this.removedTransforms.forEach(([t,n])=>{e.getValue(t).set(n)}),this.resolveNoneKeyframes()}};function L(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let r=document;t&&(r=t.current);let i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e).filter(e=>e!=null)}var R=(e,t)=>t&&typeof e==`number`?t.transform(e):e;function Ii(e){return ae(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}var{schedule:Li,cancel:Ri}=Le(queueMicrotask,!1),zi={x:!1,y:!1};function Bi(){return zi.x||zi.y}function Vi(e){return e===`x`||e===`y`?zi[e]?null:(zi[e]=!0,()=>{zi[e]=!1}):zi.x||zi.y?null:(zi.x=zi.y=!0,()=>{zi.x=zi.y=!1})}function Hi(e,t){let n=L(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},()=>r.abort()]}function Ui(e){return!(e.pointerType===`touch`||Bi())}function Wi(e,t,n={}){let[r,i,a]=Hi(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{if(e.pointerType!==`touch`){if(n){r=!0;return}s(e)}};e.addEventListener(`pointerenter`,n=>{if(!Ui(n))return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}var Gi=(e,t)=>t?e===t?!0:Gi(e,t.parentElement):!1,Ki=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1,qi=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]);function Ji(e){return qi.has(e.tagName)||e.isContentEditable===!0}var Yi=new Set([`INPUT`,`SELECT`,`TEXTAREA`]);function Xi(e){return Yi.has(e.tagName)||e.isContentEditable===!0}var Zi=new WeakSet;function Qi(e){return t=>{t.key===`Enter`&&e(t)}}function $i(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var ea=(e,t)=>{let n=e.currentTarget;if(!n)return;let r=Qi(()=>{if(Zi.has(n))return;$i(n,`down`);let e=Qi(()=>{$i(n,`up`)});n.addEventListener(`keyup`,e,t),n.addEventListener(`blur`,()=>$i(n,`cancel`),t)});n.addEventListener(`keydown`,r,t),n.addEventListener(`blur`,()=>n.removeEventListener(`keydown`,r),t)};function ta(e){return Ki(e)&&!Bi()}var na=new WeakSet;function ra(e,t,n={}){let[r,i,a]=Hi(e,n),o=e=>{let r=e.currentTarget;if(!ta(e)||na.has(e))return;Zi.add(r),n.stopPropagation&&na.add(e);let a=t(r,e),o=(e,t)=>{window.removeEventListener(`pointerup`,s),window.removeEventListener(`pointercancel`,c),Zi.has(r)&&Zi.delete(r),ta(e)&&typeof a==`function`&&a(e,{success:t})},s=e=>{o(e,r===window||r===document||n.useGlobalTarget||Gi(r,e.target))},c=e=>{o(e,!1)};window.addEventListener(`pointerup`,s,i),window.addEventListener(`pointercancel`,c,i)};return r.forEach(e=>{(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,o,i),Ii(e)&&(e.addEventListener(`focus`,e=>ea(e,i)),!Ji(e)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0))}),a}function ia(e){return ae(e)&&`ownerSVGElement`in e}var aa=new WeakMap,oa,sa=(e,t,n)=>(r,i)=>i&&i[0]?i[0][e+`Size`]:ia(r)&&`getBBox`in r?r.getBBox()[t]:r[n],ca=sa(`inline`,`width`,`offsetWidth`),la=sa(`block`,`height`,`offsetHeight`);function ua({target:e,borderBoxSize:t}){aa.get(e)?.forEach(n=>{n(e,{get width(){return ca(e,t)},get height(){return la(e,t)}})})}function da(e){e.forEach(ua)}function fa(){typeof ResizeObserver>`u`||(oa=new ResizeObserver(da))}function pa(e,t){oa||fa();let n=L(e);return n.forEach(e=>{let n=aa.get(e);n||(n=new Set,aa.set(e,n)),n.add(t),oa?.observe(e)}),()=>{n.forEach(e=>{let n=aa.get(e);n?.delete(t),n?.size||oa?.unobserve(e)})}}var ma=new Set,ha;function ga(){ha=()=>{let e={get width(){return window.innerWidth},get height(){return window.innerHeight}};ma.forEach(t=>t(e))},window.addEventListener(`resize`,ha)}function _a(e){return ma.add(e),ha||ga(),()=>{ma.delete(e),!ma.size&&typeof ha==`function`&&(window.removeEventListener(`resize`,ha),ha=void 0)}}function va(e,t){return typeof e==`function`?_a(e):pa(e,t)}function ya(e){return ia(e)&&e.tagName===`svg`}var ba=[...yi,gt,Mt],xa=e=>ba.find(vi(e)),Sa=()=>({translate:0,scale:1,origin:0,originPoint:0}),Ca=()=>({x:Sa(),y:Sa()}),wa=()=>({min:0,max:0}),Ta=()=>({x:wa(),y:wa()}),Ea=new WeakMap;function Da(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}function Oa(e){return typeof e==`string`||Array.isArray(e)}var ka=[`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`exit`],Aa=[`initial`,...ka];function ja(e){return Da(e.animate)||Aa.some(t=>Oa(e[t]))}function Ma(e){return!!(ja(e)||e.variants)}function Na(e,t,n){for(let r in t){let i=t[r],a=n[r];if(oi(i))e.addValue(r,i);else if(oi(a))e.addValue(r,ti(i,{owner:e}));else if(a!==i)if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,ti(t===void 0?i:t,{owner:e}))}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}var Pa={current:null},Fa={current:!1},Ia=typeof window<`u`;function La(){if(Fa.current=!0,Ia)if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>Pa.current=e.matches;e.addEventListener(`change`,t),t()}else Pa.current=!1}var Ra=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],za={};function Ba(e){za=e}function Va(){return za}var Ha=class{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:a,visualState:o},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=nr,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let e=M.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,j.render(this.render,!1,!0))};let{latestValues:c,renderState:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=t.initial?{...c}:{},this.renderState=l,this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=s,this.blockInitialAnimation=!!a,this.isControllingVariants=ja(t),this.isVariantNode=Ma(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:u,...d}=this.scrapeMotionValuesFromProps(t,{},this);for(let e in d){let t=d[e];c[e]!==void 0&&oi(t)&&t.set(c[e])}}mount(e){if(this.hasBeenMounted)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];this.current=e,Ea.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),this.reducedMotionConfig===`never`?this.shouldReduceMotion=!1:this.reducedMotionConfig===`always`?this.shouldReduceMotion=!0:(Fa.current||La(),this.shouldReduceMotion=Pa.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),Re(this.notifyUpdate),Re(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??=new Set,this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),t.accelerate&&Tr.has(e)&&this.current instanceof HTMLElement){let{factory:n,keyframes:r,times:i,ease:a,duration:o}=t.accelerate,s=new hr({element:this.current,name:e,keyframes:r,times:i,ease:a,duration:le(o)}),c=n(s);this.valueSubscriptions.set(e,()=>{c(),s.cancel()});return}let n=Un.has(e);n&&this.onBindTransform&&this.onBindTransform();let r=t.on(`change`,t=>{this.latestValues[e]=t,this.props.onUpdate&&j.preRender(this.notifyUpdate),n&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),i;typeof window<`u`&&window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),i&&i()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in za){let t=za[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Ta()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<Ra.length;t++){let n=Ra[t];this.propEventSubscriptions[n]&&(this.propEventSubscriptions[n](),delete this.propEventSubscriptions[n]);let r=e[`on`+n];r&&(this.propEventSubscriptions[n]=this.on(n,r))}this.prevMotionValues=Na(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){let n=this.values.get(e);t!==n&&(n&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);let t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let n=this.values.get(e);return n===void 0&&t!==void 0&&(n=ti(t===null?void 0:t,{owner:this}),this.addValue(e,n)),n}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(ie(n)||oe(n))?n=parseFloat(n):!xa(n)&&Mt.test(t)&&(n=Mi(e,t)),this.setBaseTarget(e,oi(n)?n.get():n)),oi(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){let{initial:t}=this.props,n;if(typeof t==`string`||typeof t==`object`){let r=Jr(this.props,t,this.presenceContext?.custom);r&&(n=r[e])}if(t&&n!==void 0)return n;let r=this.getBaseTargetFromProps(this.props,e);return r!==void 0&&!oi(r)?r:this.initialValues[e]!==void 0&&n===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new ce),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){Li.render(this.render)}},Ua=class extends Ha{constructor(){super(...arguments),this.KeyframeResolver=Fi}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let n=e.style;return n?n[t]:void 0}removeValueFromRenderState(e,{vars:t,style:n}){delete t[e],delete n[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;oi(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}},Wa=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function Ga({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function Ka({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function qa(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function Ja(e){return e===void 0||e===1}function Ya({scale:e,scaleX:t,scaleY:n}){return!Ja(e)||!Ja(t)||!Ja(n)}function Xa(e){return Ya(e)||Za(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function Za(e){return Qa(e.x)||Qa(e.y)}function Qa(e){return e&&e!==`0%`}function $a(e,t,n){return n+t*(e-n)}function eo(e,t,n,r,i){return i!==void 0&&(e=$a(e,i,r)),$a(e,n,r)+t}function to(e,t=0,n=1,r,i){e.min=eo(e.min,t,n,r,i),e.max=eo(e.max,t,n,r,i)}function no(e,{x:t,y:n}){to(e.x,t.translate,t.scale,t.originPoint),to(e.y,n.translate,n.scale,n.originPoint)}var ro=.999999999999,io=1.0000000000001;function ao(e,t,n,r=!1){let i=n.length;if(!i)return;t.x=t.y=1;let a,o;for(let s=0;s<i;s++){a=n[s],o=a.projectionDelta;let{visualElement:i}=a.options;i&&i.props.style&&i.props.style.display===`contents`||(r&&a.options.layoutScroll&&a.scroll&&a!==a.root&&(oo(e.x,-a.scroll.offset.x),oo(e.y,-a.scroll.offset.y)),o&&(t.x*=o.x.scale,t.y*=o.y.scale,no(e,o)),r&&Xa(a.latestValues)&&lo(e,a.latestValues,a.layout?.layoutBox))}t.x<io&&t.x>ro&&(t.x=1),t.y<io&&t.y>ro&&(t.y=1)}function oo(e,t){e.min+=t,e.max+=t}function so(e,t,n,r,i=.5){to(e,t,n,F(e.min,e.max,i),r)}function co(e,t){return typeof e==`string`?parseFloat(e)/100*(t.max-t.min):e}function lo(e,t,n){let r=n??e;so(e.x,co(t.x,r.x),t.scaleX,t.scale,t.originX),so(e.y,co(t.y,r.y),t.scaleY,t.scale,t.originY)}function uo(e,t){return Ga(qa(e.getBoundingClientRect(),t))}function fo(e,t,n){let r=uo(e,n),{scroll:i}=t;return i&&(oo(r.x,i.offset.x),oo(r.y,i.offset.y)),r}var po={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},mo=Hn.length;function z(e,t,n){let r=``,i=!0;for(let a=0;a<mo;a++){let o=Hn[a],s=e[o];if(s===void 0)continue;let c=!0;if(typeof s==`number`)c=s===+!!o.startsWith(`scale`);else{let e=parseFloat(s);c=o.startsWith(`scale`)?e===1:e===0}if(!c||n){let e=R(s,Oi[o]);if(!c){i=!1;let t=po[o]||o;r+=`${t}(${e}) `}n&&(t[o]=e)}}return r=r.trim(),n?r=n(t,i?``:r):i&&(r=`none`),r}function B(e,t,n){let{style:r,vars:i,transformOrigin:a}=e,o=!1,s=!1;for(let e in t){let n=t[e];if(Un.has(e)){o=!0;continue}else if(Ge(e)){i[e]=n;continue}else{let t=R(n,Oi[e]);e.startsWith(`origin`)?(s=!0,a[e]=t):r[e]=t}}if(t.transform||(o||n?r.transform=z(t,e.transform,n):r.transform&&=`none`),s){let{originX:e=`50%`,originY:t=`50%`,originZ:n=0}=a;r.transformOrigin=`${e} ${t} ${n}`}}function ho(e,{style:t,vars:n},r,i){let a=e.style,o;for(o in t)a[o]=t[o];for(o in i?.applyProjectionStyles(a,r),n)a.setProperty(o,n[o])}function go(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var _o={correct:(e,t)=>{if(!t.target)return e;if(typeof e==`string`)if(P.test(e))e=parseFloat(e);else return e;return`${go(e,t.target.x)}% ${go(e,t.target.y)}%`}},vo={correct:(e,{treeScale:t,projectionDelta:n})=>{let r=e,i=Mt.parse(e);if(i.length>5)return r;let a=Mt.createTransformer(e),o=typeof i[0]==`number`?0:1,s=n.x.scale*t.x,c=n.y.scale*t.y;i[0+o]/=s,i[1+o]/=c;let l=F(s,c,.5);return typeof i[2+o]==`number`&&(i[2+o]/=l),typeof i[3+o]==`number`&&(i[3+o]/=l),a(i)}},yo={borderRadius:{..._o,applyTo:[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomLeftRadius`,`borderBottomRightRadius`]},borderTopLeftRadius:_o,borderTopRightRadius:_o,borderBottomLeftRadius:_o,borderBottomRightRadius:_o,boxShadow:vo};function bo(e,{layout:t,layoutId:n}){return Un.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!yo[e]||e===`opacity`)}function xo(e,t,n){let r=e.style,i=t?.style,a={};if(!r)return a;for(let t in r)(oi(r[t])||i&&oi(i[t])||bo(t,e)||n?.getValue(t)?.liveStyle!==void 0)&&(a[t]=r[t]);return a}function So(e){return window.getComputedStyle(e)}var Co=class extends Ua{constructor(){super(...arguments),this.type=`html`,this.renderInstance=ho}readValueFromInstance(e,t){if(Un.has(t))return this.projection?.isProjecting?Rn(t):Bn(e,t);{let n=So(e),r=(Ge(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return uo(e,t)}build(e,t,n){B(e,t,n.transformTemplate)}scrapeMotionValuesFromProps(e,t,n){return xo(e,t,n)}},wo={offset:`stroke-dashoffset`,array:`stroke-dasharray`},To={offset:`strokeDashoffset`,array:`strokeDasharray`};function Eo(e,t,n=1,r=0,i=!0){e.pathLength=1;let a=i?wo:To;e[a.offset]=`${-r}`,e[a.array]=`${t} ${n}`}var Do=[`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`];function Oo(e,{attrX:t,attrY:n,attrScale:r,pathLength:i,pathSpacing:a=1,pathOffset:o=0,...s},c,l,u){if(B(e,s,l),c){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:d,style:f}=e;d.transform&&(f.transform=d.transform,delete d.transform),(f.transform||d.transformOrigin)&&(f.transformOrigin=d.transformOrigin??`50% 50%`,delete d.transformOrigin),f.transform&&(f.transformBox=u?.transformBox??`fill-box`,delete d.transformBox);for(let e of Do)d[e]!==void 0&&(f[e]=d[e],delete d[e]);t!==void 0&&(d.x=t),n!==void 0&&(d.y=n),r!==void 0&&(d.scale=r),i!==void 0&&Eo(d,i,a,o,!1)}var ko=new Set([`baseFrequency`,`diffuseConstant`,`kernelMatrix`,`kernelUnitLength`,`keySplines`,`keyTimes`,`limitingConeAngle`,`markerHeight`,`markerWidth`,`numOctaves`,`targetX`,`targetY`,`surfaceScale`,`specularConstant`,`specularExponent`,`stdDeviation`,`tableValues`,`viewBox`,`gradientTransform`,`pathLength`,`startOffset`,`textLength`,`lengthAdjust`]),Ao=e=>typeof e==`string`&&e.toLowerCase()===`svg`;function jo(e,t,n,r){ho(e,t,void 0,r);for(let n in t.attrs)e.setAttribute(ko.has(n)?n:li(n),t.attrs[n])}function Mo(e,t,n){let r=xo(e,t,n);for(let n in e)if(oi(e[n])||oi(t[n])){let t=Hn.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}var No=class extends Ua{constructor(){super(...arguments),this.type=`svg`,this.isSVGTag=!1,this.measureInstanceViewportBox=Ta}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Un.has(t)){let e=Ai(t);return e&&e.default||0}return t=ko.has(t)?t:li(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,n){return Mo(e,t,n)}build(e,t,n){Oo(e,t,this.isSVGTag,n.transformTemplate,n.style)}renderInstance(e,t,n,r){jo(e,t,n,r)}mount(e){this.isSVGTag=Ao(e.tagName),super.mount(e)}},Po=Aa.length;function Fo(e){if(!e)return;if(!e.isControllingVariants){let t=e.parent&&Fo(e.parent)||{};return e.props.initial!==void 0&&(t.initial=e.props.initial),t}let t={};for(let n=0;n<Po;n++){let r=Aa[n],i=e.props[r];(Oa(i)||i===!1)&&(t[r]=i)}return t}function Io(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}var Lo=[...ka].reverse(),Ro=ka.length;function zo(e){return t=>Promise.all(t.map(({animation:t,options:n})=>gi(e,t,n)))}function Bo(e){let t=zo(e),n=Uo(),r=!0,i=!1,a=t=>(n,r)=>{let i=Yr(e,r,t===`exit`?e.presenceContext?.custom:void 0);if(i){let{transition:e,transitionEnd:t,...r}=i;n={...n,...r,...t}}return n};function o(n){t=n(e)}function s(o){let{props:s}=e,c=Fo(e.parent)||{},l=[],u=new Set,d={},f=1/0;for(let t=0;t<Ro;t++){let p=Lo[t],m=n[p],h=s[p]===void 0?c[p]:s[p],g=Oa(h),_=p===o?m.isActive:null;_===!1&&(f=t);let v=h===c[p]&&h!==s[p]&&g;if(v&&(r||i)&&e.manuallyAnimateOnMount&&(v=!1),m.protectedKeys={...d},!m.isActive&&_===null||!h&&!m.prevProp||Da(h)||typeof h==`boolean`)continue;if(p===`exit`&&m.isActive&&_!==!0){m.prevResolvedValues&&(d={...d,...m.prevResolvedValues});continue}let y=Vo(m.prevProp,h),b=y||p===o&&m.isActive&&!v&&g||t>f&&g,x=!1,S=Array.isArray(h)?h:[h],C=S.reduce(a(p),{});_===!1&&(C={});let{prevResolvedValues:w={}}=m,T={...w,...C},ee=t=>{b=!0,u.has(t)&&(x=!0,u.delete(t)),m.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)};for(let e in T){let t=C[e],n=w[e];if(d.hasOwnProperty(e))continue;let r=!1;r=ni(t)&&ni(n)?!Io(t,n)||y:t!==n,r?t==null?u.add(e):ee(e):t!==void 0&&u.has(e)?ee(e):m.protectedKeys[e]=!0}m.prevProp=h,m.prevResolvedValues=C,m.isActive&&(d={...d,...C}),(r||i)&&e.blockInitialAnimation&&(b=!1);let te=v&&y;b&&(!te||x)&&l.push(...S.map(t=>{let n={type:p};if(typeof t==`string`&&(r||i)&&!te&&e.manuallyAnimateOnMount&&e.parent){let{parent:r}=e,i=Yr(r,t);if(r.enteringChildren&&i){let{delayChildren:t}=i.transition||{};n.delay=Nr(r.enteringChildren,e,t)}}return{animation:t,options:n}}))}if(u.size){let t={};if(typeof s.initial!=`boolean`){let n=Yr(e,Array.isArray(s.initial)?s.initial[0]:s.initial);n&&n.transition&&(t.transition=n.transition)}u.forEach(n=>{let r=e.getBaseTarget(n),i=e.getValue(n);i&&(i.liveStyle=!0),t[n]=r??null}),l.push({animation:t})}let p=!!l.length;return r&&(s.initial===!1||s.initial===s.animate)&&!e.manuallyAnimateOnMount&&(p=!1),r=!1,i=!1,p?t(l):Promise.resolve()}function c(t,r){if(n[t].isActive===r)return Promise.resolve();e.variantChildren?.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let i=s(t);for(let e in n)n[e].protectedKeys={};return i}return{animateChanges:s,setActive:c,setAnimateFunction:o,getState:()=>n,reset:()=>{n=Uo(),i=!0}}}function Vo(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!Io(t,e):!1}function Ho(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Uo(){return{animate:Ho(!0),whileInView:Ho(),whileHover:Ho(),whileTap:Ho(),whileDrag:Ho(),whileFocus:Ho(),exit:Ho()}}function Wo(e,t){e.min=t.min,e.max=t.max}function Go(e,t){Wo(e.x,t.x),Wo(e.y,t.y)}function Ko(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}var qo=1e-4,Jo=1-qo,Yo=1+qo,Xo=.01,Zo=0-Xo,Qo=0+Xo;function $o(e){return e.max-e.min}function es(e,t,n){return Math.abs(e-t)<=n}function ts(e,t,n,r=.5){e.origin=r,e.originPoint=F(t.min,t.max,e.origin),e.scale=$o(n)/$o(t),e.translate=F(n.min,n.max,e.origin)-e.originPoint,(e.scale>=Jo&&e.scale<=Yo||isNaN(e.scale))&&(e.scale=1),(e.translate>=Zo&&e.translate<=Qo||isNaN(e.translate))&&(e.translate=0)}function ns(e,t,n,r){ts(e.x,t.x,n.x,r?r.originX:void 0),ts(e.y,t.y,n.y,r?r.originY:void 0)}function rs(e,t,n,r=0){e.min=(r?F(n.min,n.max,r):n.min)+t.min,e.max=e.min+$o(t)}function is(e,t,n,r){rs(e.x,t.x,n.x,r?.x),rs(e.y,t.y,n.y,r?.y)}function as(e,t,n,r=0){let i=r?F(n.min,n.max,r):n.min;e.min=t.min-i,e.max=e.min+$o(t)}function os(e,t,n,r){as(e.x,t.x,n.x,r?.x),as(e.y,t.y,n.y,r?.y)}function ss(e,t,n,r,i){return e-=t,e=$a(e,1/n,r),i!==void 0&&(e=$a(e,1/i,r)),e}function cs(e,t=0,n=1,r=.5,i,a=e,o=e){if(N.test(t)&&(t=parseFloat(t),t=F(o.min,o.max,t/100)-o.min),typeof t!=`number`)return;let s=F(a.min,a.max,r);e===a&&(s-=t),e.min=ss(e.min,t,n,s,i),e.max=ss(e.max,t,n,s,i)}function ls(e,t,[n,r,i],a,o){cs(e,t[n],t[r],t[i],t.scale,a,o)}var us=[`x`,`scaleX`,`originX`],ds=[`y`,`scaleY`,`originY`];function fs(e,t,n,r){ls(e.x,t,us,n?n.x:void 0,r?r.x:void 0),ls(e.y,t,ds,n?n.y:void 0,r?r.y:void 0)}function ps(e){return e.translate===0&&e.scale===1}function ms(e){return ps(e.x)&&ps(e.y)}function hs(e,t){return e.min===t.min&&e.max===t.max}function gs(e,t){return hs(e.x,t.x)&&hs(e.y,t.y)}function _s(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function vs(e,t){return _s(e.x,t.x)&&_s(e.y,t.y)}function ys(e){return $o(e.x)/$o(e.y)}function bs(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function xs(e){return[e(`x`),e(`y`)]}function Ss(e,t,n){let r=``,i=e.x.translate/t.x,a=e.y.translate/t.y,o=n?.z||0;if((i||a||o)&&(r=`translate3d(${i}px, ${a}px, ${o}px) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),n){let{transformPerspective:e,rotate:t,rotateX:i,rotateY:a,skewX:o,skewY:s}=n;e&&(r=`perspective(${e}px) ${r}`),t&&(r+=`rotate(${t}deg) `),i&&(r+=`rotateX(${i}deg) `),a&&(r+=`rotateY(${a}deg) `),o&&(r+=`skewX(${o}deg) `),s&&(r+=`skewY(${s}deg) `)}let s=e.x.scale*t.x,c=e.y.scale*t.y;return(s!==1||c!==1)&&(r+=`scale(${s}, ${c})`),r||`none`}var Cs=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomLeftRadius`,`borderBottomRightRadius`],ws=Cs.length,Ts=e=>typeof e==`string`?parseFloat(e):e,Es=e=>typeof e==`number`||P.test(e);function Ds(e,t,n,r,i,a){i?(e.opacity=F(0,n.opacity??1,ks(r)),e.opacityExit=F(t.opacity??1,0,As(r))):a&&(e.opacity=F(t.opacity??1,n.opacity??1,r));for(let i=0;i<ws;i++){let a=Cs[i],o=Os(t,a),s=Os(n,a);o===void 0&&s===void 0||(o||=0,s||=0,o===0||s===0||Es(o)===Es(s)?(e[a]=Math.max(F(Ts(o),Ts(s),r),0),(N.test(s)||N.test(o))&&(e[a]+=`%`)):e[a]=s)}(t.rotate||n.rotate)&&(e.rotate=F(t.rotate||0,n.rotate||0,r))}function Os(e,t){return e[t]===void 0?e.borderRadius:e[t]}var ks=js(0,.5,Ce),As=js(.5,.95,D);function js(e,t,n){return r=>r<e?0:r>t?1:n(k(e,t,r))}function Ms(e,t,n){let r=oi(e)?e:ti(e);return r.start(Kr(``,r,t,n)),r.animation}function Ns(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n)}var Ps=(e,t)=>e.depth-t.depth,Fs=class{constructor(){this.children=[],this.isDirty=!1}add(e){te(this.children,e),this.isDirty=!0}remove(e){E(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Ps),this.isDirty=!1,this.children.forEach(e)}};function Is(e,t){let n=M.now(),r=({timestamp:i})=>{let a=i-n;a>=t&&(Re(r),e(a-t))};return j.setup(r,!0),()=>Re(r)}function Ls(e){return oi(e)?e.get():e}var Rs=class{constructor(){this.members=[]}add(e){te(this.members,e);for(let t=this.members.length-1;t>=0;t--){let n=this.members[t];if(n===e||n===this.lead||n===this.prevLead)continue;let r=n.instance;(!r||r.isConnected===!1)&&!n.snapshot&&(E(this.members,n),n.unmount())}e.scheduleRender()}remove(e){if(E(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){for(let t=this.members.indexOf(e)-1;t>=0;t--){let e=this.members[t];if(e.isPresent!==!1&&e.instance?.isConnected!==!1)return this.promote(e),!0}return!1}promote(e,t){let n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.updateSnapshot(),e.scheduleRender();let{layoutDependency:r}=n.options,{layoutDependency:i}=e.options;(r===void 0||r!==i)&&(e.resumeFrom=n,t&&(n.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root?.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&n.hide()}}exitAnimationComplete(){this.members.forEach(e=>{e.options.onExitComplete?.(),e.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}},zs={hasAnimatedSinceResize:!0,hasEverUpdated:!1},Bs={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},Vs=[``,`X`,`Y`,`Z`],Hs=1e3,Us=0;function Ws(e,t,n,r){let{latestValues:i}=t;i[e]&&(n[e]=i[e],t.setStaticValue(e,0),r&&(r[e]=0))}function Gs(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let n=di(t);if(window.MotionHasOptimisedAnimation(n,`transform`)){let{layout:t,layoutId:r}=e.options;window.MotionCancelOptimisedAnimation(n,`transform`,j,!(t||r))}let{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&Gs(r)}function Ks({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:i}){return class{constructor(e={},n=t?.()){this.id=Us++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Pe.value&&(Bs.nodes=Bs.calculatedTargetDeltas=Bs.calculatedProjections=0),this.nodes.forEach(Ys),this.nodes.forEach(ic),this.nodes.forEach(ac),this.nodes.forEach(Xs),Pe.addProjectionMetrics&&Pe.addProjectionMetrics(Bs)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let e=0;e<this.path.length;e++)this.path[e].shouldResetTransform=!0;this.root===this&&(this.nodes=new Fs)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new ce),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){let n=this.eventHandlers.get(e);n&&n.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t){if(this.instance)return;this.isSVG=ia(t)&&!ya(t),this.instance=t;let{layoutId:n,layout:r,visualElement:i}=this.options;if(i&&!i.current&&i.mount(t),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(r||n)&&(this.isLayoutDirty=!0),e){let n,r=0,i=()=>this.root.updateBlockedByResize=!1;j.read(()=>{r=window.innerWidth}),e(t,()=>{let e=window.innerWidth;e!==r&&(r=e,this.root.updateBlockedByResize=!0,n&&n(),n=Is(i,250),zs.hasAnimatedSinceResize&&(zs.hasAnimatedSinceResize=!1,this.nodes.forEach(rc)))})}n&&this.root.registerSharedNode(n,this),this.options.animate!==!1&&i&&(n||r)&&this.addEventListener(`didUpdate`,({delta:e,hasLayoutChanged:t,hasRelativeLayoutChanged:n,layout:r})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let a=this.options.transition||i.getDefaultTransition()||fc,{onLayoutAnimationStart:o,onLayoutAnimationComplete:s}=i.getProps(),c=!this.targetLayout||!vs(this.targetLayout,r),l=!t&&n;if(this.options.layoutRoot||this.resumeFrom||l||t&&(c||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let t={...Ur(a,`layout`),onPlay:o,onComplete:s};(i.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t),this.setAnimationOrigin(e,l)}else t||rc(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=r})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Re(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(oc),this.animationId++)}getTransformTemplate(){let{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(e=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Gs(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let e=0;e<this.path.length;e++){let t=this.path[e];t.shouldResetTransform=!0,(typeof t.latestValues.x==`string`||typeof t.latestValues.y==`string`)&&(t.isLayoutDirty=!0),t.updateScroll(`snapshot`),t.options.layoutRoot&&t.willUpdate(!1)}let{layoutId:t,layout:n}=this.options;if(t===void 0&&!n)return;let r=this.getTransformTemplate();this.prevTransformTemplateValue=r?r(this.latestValues,``):void 0,this.updateSnapshot(),e&&this.notifyListeners(`willUpdate`)}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let e=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),e&&this.nodes.forEach($s),this.nodes.forEach(Qs);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(ec);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(tc),this.nodes.forEach(nc),this.nodes.forEach(qs),this.nodes.forEach(Js)):this.nodes.forEach(ec),this.clearAllSnapshots();let e=M.now();ze.delta=ne(0,1e3/60,e-ze.timestamp),ze.timestamp=e,ze.isProcessing=!0,Be.update.process(ze),Be.preRender.process(ze),Be.render.process(ze),ze.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Li.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(Zs),this.sharedNodes.forEach(sc)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,j.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){j.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!$o(this.snapshot.measuredBox.x)&&!$o(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let e=0;e<this.path.length;e++)this.path[e].updateScroll();let e=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||=Ta(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners(`measure`,this.layout.layoutBox);let{visualElement:t}=this.options;t&&t.notify(`LayoutMeasure`,this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(e=`measure`){let t=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t&&this.instance){let t=r(this.instance);this.scroll={animationId:this.root.animationId,phase:e,isRoot:t,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:t}}}resetTransform(){if(!i)return;let e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,t=this.projectionDelta&&!ms(this.projectionDelta),n=this.getTransformTemplate(),r=n?n(this.latestValues,``):void 0,a=r!==this.prevTransformTemplateValue;e&&this.instance&&(t||Xa(this.latestValues)||a)&&(i(this.instance,r),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){let t=this.measurePageBox(),n=this.removeElementScroll(t);return e&&(n=this.removeTransform(n)),gc(n),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:e}=this.options;if(!e)return Ta();let t=e.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(vc))){let{scroll:e}=this.root;e&&(oo(t.x,e.offset.x),oo(t.y,e.offset.y))}return t}removeElementScroll(e){let t=Ta();if(Go(t,e),this.scroll?.wasRoot)return t;for(let n=0;n<this.path.length;n++){let r=this.path[n],{scroll:i,options:a}=r;r!==this.root&&i&&a.layoutScroll&&(i.wasRoot&&Go(t,e),oo(t.x,i.offset.x),oo(t.y,i.offset.y))}return t}applyTransform(e,t=!1,n){let r=n||Ta();Go(r,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];!t&&n.options.layoutScroll&&n.scroll&&n!==n.root&&(oo(r.x,-n.scroll.offset.x),oo(r.y,-n.scroll.offset.y)),Xa(n.latestValues)&&lo(r,n.latestValues,n.layout?.layoutBox)}return Xa(this.latestValues)&&lo(r,this.latestValues,this.layout?.layoutBox),r}removeTransform(e){let t=Ta();Go(t,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];if(!Xa(n.latestValues))continue;let r;n.instance&&(Ya(n.latestValues)&&n.updateSnapshot(),r=Ta(),Go(r,n.measurePageBox())),fs(t,n.latestValues,n.snapshot?.layoutBox,r)}return Xa(this.latestValues)&&fs(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:e.crossfade===void 0?!0:e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==ze.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){let t=this.getLead();this.isProjectionDirty||=t.isProjectionDirty,this.isTransformDirty||=t.isTransformDirty,this.isSharedProjectionDirty||=t.isSharedProjectionDirty;let n=!!this.resumingFrom||this!==t;if(!(e||n&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:r,layoutId:i}=this.options;if(!this.layout||!(r||i))return;this.resolvedRelativeTargetAt=ze.timestamp;let a=this.getClosestProjectingParent();a&&this.linkedParentVersion!==a.layoutVersion&&!a.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&a&&a.layout?this.createRelativeTarget(a,this.layout.layoutBox,a.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Ta(),this.targetWithTransforms=Ta()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),is(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Go(this.target,this.layout.layoutBox),no(this.target,this.targetDelta)):Go(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&a&&!!a.resumingFrom==!!this.resumingFrom&&!a.options.layoutScroll&&a.target&&this.animationProgress!==1?this.createRelativeTarget(a,this.target,a.target):this.relativeParent=this.relativeTarget=void 0),Pe.value&&Bs.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||Ya(this.parent.latestValues)||Za(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(e,t,n){this.relativeParent=e,this.linkedParentVersion=e.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Ta(),this.relativeTargetOrigin=Ta(),os(this.relativeTargetOrigin,t,n,this.options.layoutAnchor||void 0),Go(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let e=this.getLead(),t=!!this.resumingFrom||this!==e,n=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(n=!1),t&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(n=!1),this.resolvedRelativeTargetAt===ze.timestamp&&(n=!1),n)return;let{layout:r,layoutId:i}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(r||i))return;Go(this.layoutCorrected,this.layout.layoutBox);let a=this.treeScale.x,o=this.treeScale.y;ao(this.layoutCorrected,this.treeScale,this.path,t),e.layout&&!e.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(e.target=e.layout.layoutBox,e.targetWithTransforms=Ta());let{target:s}=e;if(!s){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Ko(this.prevProjectionDelta.x,this.projectionDelta.x),Ko(this.prevProjectionDelta.y,this.projectionDelta.y)),ns(this.projectionDelta,this.layoutCorrected,s,this.latestValues),(this.treeScale.x!==a||this.treeScale.y!==o||!bs(this.projectionDelta.x,this.prevProjectionDelta.x)||!bs(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners(`projectionUpdate`,s)),Pe.value&&Bs.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){if(this.options.visualElement?.scheduleRender(),e){let e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Ca(),this.projectionDelta=Ca(),this.projectionDeltaWithTransform=Ca()}setAnimationOrigin(e,t=!1){let n=this.snapshot,r=n?n.latestValues:{},i={...this.latestValues},a=Ca();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;let o=Ta(),s=(n?n.source:void 0)!==(this.layout?this.layout.source:void 0),c=this.getStack(),l=!c||c.members.length<=1,u=!!(s&&!l&&this.options.crossfade===!0&&!this.path.some(dc));this.animationProgress=0;let d;this.mixTargetDelta=t=>{let n=t/1e3;cc(a.x,e.x,n),cc(a.y,e.y,n),this.setTargetDelta(a),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(os(o,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),uc(this.relativeTarget,this.relativeTargetOrigin,o,n),d&&gs(this.relativeTarget,d)&&(this.isProjectionDirty=!1),d||=Ta(),Go(d,this.relativeTarget)),s&&(this.animationValues=i,Ds(i,r,this.latestValues,n,u,l)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners(`animationStart`),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&=(Re(this.pendingAnimation),void 0),this.pendingAnimation=j.update(()=>{zs.hasAnimatedSinceResize=!0,Ue.layout++,this.motionValue||=ti(0),this.motionValue.jump(0,!1),this.currentAnimation=Ms(this.motionValue,[0,1e3],{...e,velocity:0,isSync:!0,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onStop:()=>{Ue.layout--},onComplete:()=>{Ue.layout--,e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners(`animationComplete`)}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Hs),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let e=this.getLead(),{targetWithTransforms:t,target:n,layout:r,latestValues:i}=e;if(!(!t||!n||!r)){if(this!==e&&this.layout&&r&&_c(this.options.animationType,this.layout.layoutBox,r.layoutBox)){n=this.target||Ta();let t=$o(this.layout.layoutBox.x);n.x.min=e.target.x.min,n.x.max=n.x.min+t;let r=$o(this.layout.layoutBox.y);n.y.min=e.target.y.min,n.y.max=n.y.min+r}Go(t,n),lo(t,i),ns(this.projectionDeltaWithTransform,this.layoutCorrected,t,i)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new Rs),this.sharedNodes.get(e).add(t);let n=t.options.initialPromotionConfig;t.promote({transition:n?n.transition:void 0,preserveFollowOpacity:n&&n.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){let e=this.getStack();return e?e.lead===this:!0}getLead(){let{layoutId:e}=this.options;return e&&this.getStack()?.lead||this}getPrevLead(){let{layoutId:e}=this.options;return e?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote({needsReset:e,transition:t,preserveFollowOpacity:n}={}){let r=this.getStack();r&&r.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){let e=this.getStack();return e?e.relegate(this):!1}resetSkewAndRotation(){let{visualElement:e}=this.options;if(!e)return;let t=!1,{latestValues:n}=e;if((n.z||n.rotate||n.rotateX||n.rotateY||n.rotateZ||n.skewX||n.skewY)&&(t=!0),!t)return;let r={};n.z&&Ws(`z`,e,r,this.animationValues);for(let t=0;t<Vs.length;t++)Ws(`rotate${Vs[t]}`,e,r,this.animationValues),Ws(`skew${Vs[t]}`,e,r,this.animationValues);e.render();for(let t in r)e.setStaticValue(t,r[t]),this.animationValues&&(this.animationValues[t]=r[t]);e.scheduleRender()}applyProjectionStyles(e,t){if(!this.instance||this.isSVG)return;if(!this.isVisible){e.visibility=`hidden`;return}let n=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,e.visibility=``,e.opacity=``,e.pointerEvents=Ls(t?.pointerEvents)||``,e.transform=n?n(this.latestValues,``):`none`;return}let r=this.getLead();if(!this.projectionDelta||!this.layout||!r.target){this.options.layoutId&&(e.opacity=this.latestValues.opacity===void 0?1:this.latestValues.opacity,e.pointerEvents=Ls(t?.pointerEvents)||``),this.hasProjected&&!Xa(this.latestValues)&&(e.transform=n?n({},``):`none`,this.hasProjected=!1);return}e.visibility=``;let i=r.animationValues||r.latestValues;this.applyTransformsToTarget();let a=Ss(this.projectionDeltaWithTransform,this.treeScale,i);n&&(a=n(i,a)),e.transform=a;let{x:o,y:s}=this.projectionDelta;e.transformOrigin=`${o.origin*100}% ${s.origin*100}% 0`,r.animationValues?e.opacity=r===this?i.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:i.opacityExit:e.opacity=r===this?i.opacity===void 0?``:i.opacity:i.opacityExit===void 0?0:i.opacityExit;for(let t in yo){if(i[t]===void 0)continue;let{correct:n,applyTo:o,isCSSVariable:s}=yo[t],c=a===`none`?i[t]:n(i[t],r);if(o){let t=o.length;for(let n=0;n<t;n++)e[o[n]]=c}else s?this.options.visualElement.renderState.vars[t]=c:e[t]=c}this.options.layoutId&&(e.pointerEvents=r===this?Ls(t?.pointerEvents)||``:`none`)}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(e=>e.currentAnimation?.stop()),this.root.nodes.forEach(Qs),this.root.sharedNodes.clear()}}}function qs(e){e.updateLayout()}function Js(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners(`didUpdate`)){let{layoutBox:n,measuredBox:r}=e.layout,{animationType:i}=e.options,a=t.source!==e.layout.source;if(i===`size`)xs(e=>{let r=a?t.measuredBox[e]:t.layoutBox[e],i=$o(r);r.min=n[e].min,r.max=r.min+i});else if(i===`x`||i===`y`){let e=i===`x`?`y`:`x`;Wo(a?t.measuredBox[e]:t.layoutBox[e],n[e])}else _c(i,t.layoutBox,n)&&xs(r=>{let i=a?t.measuredBox[r]:t.layoutBox[r],o=$o(n[r]);i.max=i.min+o,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[r].max=e.relativeTarget[r].min+o)});let o=Ca();ns(o,n,t.layoutBox);let s=Ca();a?ns(s,e.applyTransform(r,!0),t.measuredBox):ns(s,n,t.layoutBox);let c=!ms(o),l=!1;if(!e.resumeFrom){let r=e.getClosestProjectingParent();if(r&&!r.resumeFrom){let{snapshot:i,layout:a}=r;if(i&&a){let o=e.options.layoutAnchor||void 0,s=Ta();os(s,t.layoutBox,i.layoutBox,o);let c=Ta();os(c,n,a.layoutBox,o),vs(s,c)||(l=!0),r.options.layoutRoot&&(e.relativeTarget=c,e.relativeTargetOrigin=s,e.relativeParent=r)}}}e.notifyListeners(`didUpdate`,{layout:n,snapshot:t,delta:s,layoutDelta:o,hasLayoutChanged:c,hasRelativeLayoutChanged:l})}else if(e.isLead()){let{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function Ys(e){Pe.value&&Bs.nodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty),e.isTransformDirty||=e.parent.isTransformDirty)}function Xs(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function Zs(e){e.clearSnapshot()}function Qs(e){e.clearMeasurements()}function $s(e){e.isLayoutDirty=!0,e.updateLayout()}function ec(e){e.isLayoutDirty=!1}function tc(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function nc(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify(`BeforeLayoutMeasure`),e.resetTransform()}function rc(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function ic(e){e.resolveTargetDelta()}function ac(e){e.calcProjection()}function oc(e){e.resetSkewAndRotation()}function sc(e){e.removeLeadSnapshot()}function cc(e,t,n){e.translate=F(t.translate,0,n),e.scale=F(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function lc(e,t,n,r){e.min=F(t.min,n.min,r),e.max=F(t.max,n.max,r)}function uc(e,t,n,r){lc(e.x,t.x,n.x,r),lc(e.y,t.y,n.y,r)}function dc(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var fc={duration:.45,ease:[.4,0,.1,1]},pc=e=>typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),mc=pc(`applewebkit/`)&&!pc(`chrome/`)?Math.round:D;function hc(e){e.min=mc(e.min),e.max=mc(e.max)}function gc(e){hc(e.x),hc(e.y)}function _c(e,t,n){return e===`position`||e===`preserve-aspect`&&!es(ys(t),ys(n),.2)}function vc(e){return e!==e.root&&e.scroll?.wasRoot}var yc=Ks({attachResizeListener:(e,t)=>Ns(e,`resize`,t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),bc={current:void 0},xc=Ks({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!bc.current){let e=new yc({});e.mount(window),e.setOptions({layoutScroll:!0}),bc.current=e}return bc.current},resetTransform:(e,t)=>{e.style.transform=t===void 0?`none`:t},checkIsScrollRoot:e=>window.getComputedStyle(e).position===`fixed`}),Sc=(0,S.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`});function Cc(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function wc(...e){return t=>{let n=!1,r=e.map(e=>{let r=Cc(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():Cc(e[t],null)}}}}function Tc(...e){return S.useCallback(wc(...e),e)}var V=x(),Ec=class extends S.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(Ii(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=Ii(e)&&e.offsetWidth||0,r=Ii(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction}return null}componentDidUpdate(){}render(){return this.props.children}};function Dc({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a}){let o=(0,S.useId)(),s=(0,S.useRef)(null),c=(0,S.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:l}=(0,S.useContext)(Sc),u=Tc(s,e.props?.ref??e?.ref);return(0,S.useInsertionEffect)(()=>{let{width:e,height:u,top:d,left:f,right:p,bottom:m,direction:h}=c.current;if(t||a===!1||!s.current||!e||!u)return;let g=h===`rtl`,_=n===`left`?g?`right: ${p}`:`left: ${f}`:g?`left: ${f}`:`right: ${p}`,v=r===`bottom`?`bottom: ${m}`:`top: ${d}`;s.current.dataset.motionPopId=o;let y=document.createElement(`style`);l&&(y.nonce=l);let b=i??document.head;return b.appendChild(y),y.sheet&&y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `),()=>{s.current?.removeAttribute(`data-motion-pop-id`),b.contains(y)&&b.removeChild(y)}},[t]),(0,V.jsx)(Ec,{isPresent:t,childRef:s,sizeRef:c,pop:a,children:a===!1?e:S.cloneElement(e,{ref:u})})}var Oc=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:o,anchorX:s,anchorY:c,root:l})=>{let u=w(kc),d=(0,S.useId)(),f=!0,p=(0,S.useMemo)(()=>(f=!1,{id:d,initial:t,isPresent:n,custom:i,onExitComplete:e=>{u.set(e,!0);for(let e of u.values())if(!e)return;r&&r()},register:e=>(u.set(e,!1),()=>u.delete(e))}),[n,u,r]);return a&&f&&(p={...p}),(0,S.useMemo)(()=>{u.forEach((e,t)=>u.set(t,!1))},[n]),S.useEffect(()=>{!n&&!u.size&&r&&r()},[n]),e=(0,V.jsx)(Dc,{pop:o===`popLayout`,isPresent:n,anchorX:s,anchorY:c,root:l,children:e}),(0,V.jsx)(ee.Provider,{value:p,children:e})};function kc(){return new Map}function Ac(e=!0){let t=(0,S.useContext)(ee);if(t===null)return[!0,null];let{isPresent:n,onExitComplete:r,register:i}=t,a=(0,S.useId)();(0,S.useEffect)(()=>{if(e)return i(a)},[e]);let o=(0,S.useCallback)(()=>e&&r&&r(a),[a,r,e]);return!n&&r?[!1,o]:[!0]}var jc=e=>e.key||``;function Mc(e){let t=[];return S.Children.forEach(e,e=>{(0,S.isValidElement)(e)&&t.push(e)}),t}var Nc=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:a=`sync`,propagate:o=!1,anchorX:s=`left`,anchorY:c=`top`,root:l})=>{let[u,d]=Ac(o),f=(0,S.useMemo)(()=>Mc(e),[e]),p=o&&!u?[]:f.map(jc),m=(0,S.useRef)(!0),h=(0,S.useRef)(f),g=w(()=>new Map),_=(0,S.useRef)(new Set),[v,y]=(0,S.useState)(f),[b,x]=(0,S.useState)(f);T(()=>{m.current=!1,h.current=f;for(let e=0;e<b.length;e++){let t=jc(b[e]);p.includes(t)?(g.delete(t),_.current.delete(t)):g.get(t)!==!0&&g.set(t,!1)}},[b,p.length,p.join(`-`)]);let ee=[];if(f!==v){let e=[...f];for(let t=0;t<b.length;t++){let n=b[t],r=jc(n);p.includes(r)||(e.splice(t,0,n),ee.push(n))}return a===`wait`&&ee.length&&(e=ee),x(Mc(e)),y(f),null}let{forceRender:te}=(0,S.useContext)(C);return(0,V.jsx)(V.Fragment,{children:b.map(e=>{let v=jc(e),y=o&&!u?!1:f===b||p.includes(v);return(0,V.jsx)(Oc,{isPresent:y,initial:!m.current||n?void 0:!1,custom:t,presenceAffectsLayout:i,mode:a,root:l,onExitComplete:y?void 0:()=>{if(_.current.has(v))return;if(g.has(v))_.current.add(v),g.set(v,!0);else return;let e=!0;g.forEach(t=>{t||(e=!1)}),e&&(te?.(),x(h.current),o&&d?.(),r&&r())},anchorX:s,anchorY:c,children:e},v)})})},Pc=(0,S.createContext)({strict:!1}),Fc={animation:[`animate`,`variants`,`whileHover`,`whileTap`,`exit`,`whileInView`,`whileFocus`,`whileDrag`],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},Ic=!1;function Lc(){if(Ic)return;let e={};for(let t in Fc)e[t]={isEnabled:e=>Fc[t].some(t=>!!e[t])};Ba(e),Ic=!0}function Rc(){return Lc(),Va()}function zc(e){let t=Rc();for(let n in e)t[n]={...t[n],...e[n]};Ba(t)}var H=new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(`.`));function Bc(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||H.has(e)}var Vc=c({default:()=>Hc}),Hc,Uc=o((()=>{throw Hc={},Error(`Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`)})),Wc=e=>!Bc(e);function Gc(e){typeof e==`function`&&(Wc=t=>t.startsWith(`on`)?!Bc(t):e(t))}try{Gc((Uc(),d(Vc)).default)}catch{}function Kc(e,t,n){let r={};for(let i in e)i===`values`&&typeof e.values==`object`||oi(e[i])||(Wc(i)||n===!0&&Bc(i)||!t&&!Bc(i)||e.draggable&&i.startsWith(`onDrag`))&&(r[i]=e[i]);return r}var qc=(0,S.createContext)({});function Jc(e,t){if(ja(e)){let{initial:t,animate:n}=e;return{initial:t===!1||Oa(t)?t:void 0,animate:Oa(n)?n:void 0}}return e.inherit===!1?{}:t}function Yc(e){let{initial:t,animate:n}=Jc(e,(0,S.useContext)(qc));return(0,S.useMemo)(()=>({initial:t,animate:n}),[Xc(t),Xc(n)])}function Xc(e){return Array.isArray(e)?e.join(` `):e}var Zc=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Qc(e,t,n){for(let r in t)!oi(t[r])&&!bo(r,n)&&(e[r]=t[r])}function $c({transformTemplate:e},t){return(0,S.useMemo)(()=>{let n=Zc();return B(n,t,e),Object.assign({},n.vars,n.style)},[t])}function el(e,t){let n=e.style||{},r={};return Qc(r,n,e),Object.assign(r,$c(e,t)),r}function tl(e,t){let n={},r=el(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n}var nl=()=>({...Zc(),attrs:{}});function rl(e,t,n,r){let i=(0,S.useMemo)(()=>{let n=nl();return Oo(n,t,Ao(r),e.transformTemplate,e.style),{...n.attrs,style:{...n.style}}},[t]);if(e.style){let t={};Qc(t,e.style,e),i.style={...t,...i.style}}return i}var il=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function al(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(il.indexOf(e)>-1||/[A-Z]/u.test(e))}function ol(e,t,n,{latestValues:r},i,a=!1,o){let s=(o??al(e)?rl:tl)(t,r,i,e),c=Kc(t,typeof e==`string`,a),l=e===S.Fragment?{}:{...c,...s,ref:n},{children:u}=t,d=(0,S.useMemo)(()=>oi(u)?u.get():u,[u]);return(0,S.createElement)(e,{...l,children:d})}function sl({scrapeMotionValuesFromProps:e,createRenderState:t},n,r,i){return{latestValues:cl(n,r,i,e),renderState:t()}}function cl(e,t,n,r){let i={},a=r(e,{});for(let e in a)i[e]=Ls(a[e]);let{initial:o,animate:s}=e,c=ja(e),l=Ma(e);t&&l&&!c&&e.inherit!==!1&&(o===void 0&&(o=t.initial),s===void 0&&(s=t.animate));let u=n?n.initial===!1:!1;u||=o===!1;let d=u?s:o;if(d&&typeof d!=`boolean`&&!Da(d)){let t=Array.isArray(d)?d:[d];for(let n=0;n<t.length;n++){let r=Jr(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=u?t.length-1:0;t=t[e]}t!==null&&(i[e]=t)}for(let t in e)i[t]=e[t]}}}return i}var ll=e=>(t,n)=>{let r=(0,S.useContext)(qc),i=(0,S.useContext)(ee),a=()=>sl(e,t,r,i);return n?a():w(a)},U=ll({scrapeMotionValuesFromProps:xo,createRenderState:Zc}),ul=ll({scrapeMotionValuesFromProps:Mo,createRenderState:nl}),dl=Symbol.for(`motionComponentSymbol`);function fl(e,t,n){let r=(0,S.useRef)(n);(0,S.useInsertionEffect)(()=>{r.current=n});let i=(0,S.useRef)(null);return(0,S.useCallback)(n=>{n&&e.onMount?.(n),t&&(n?t.mount(n):t.unmount());let a=r.current;if(typeof a==`function`)if(n){let e=a(n);typeof e==`function`&&(i.current=e)}else i.current?(i.current(),i.current=null):a(n);else a&&(a.current=n)},[t])}var pl=(0,S.createContext)({});function ml(e){return e&&typeof e==`object`&&Object.prototype.hasOwnProperty.call(e,`current`)}function hl(e,t,n,r,i,a){let{visualElement:o}=(0,S.useContext)(qc),s=(0,S.useContext)(Pc),c=(0,S.useContext)(ee),l=(0,S.useContext)(Sc),u=l.reducedMotion,d=l.skipAnimations,f=(0,S.useRef)(null),p=(0,S.useRef)(!1);r||=s.renderer,!f.current&&r&&(f.current=r(e,{visualState:t,parent:o,props:n,presenceContext:c,blockInitialAnimation:c?c.initial===!1:!1,reducedMotionConfig:u,skipAnimations:d,isSVG:a}),p.current&&f.current&&(f.current.manuallyAnimateOnMount=!0));let m=f.current,h=(0,S.useContext)(pl);m&&!m.projection&&i&&(m.type===`html`||m.type===`svg`)&&gl(f.current,n,i,h);let g=(0,S.useRef)(!1);(0,S.useInsertionEffect)(()=>{m&&g.current&&m.update(n,c)});let _=n[ui],v=(0,S.useRef)(!!_&&typeof window<`u`&&!window.MotionHandoffIsComplete?.(_)&&window.MotionHasOptimisedAnimation?.(_));return T(()=>{p.current=!0,m&&(g.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),v.current&&m.animationState&&m.animationState.animateChanges())}),(0,S.useEffect)(()=>{m&&(!v.current&&m.animationState&&m.animationState.animateChanges(),v.current&&=(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(_)}),!1),m.enteringChildren=void 0)}),m}function gl(e,t,n,r){let{layoutId:i,layout:a,drag:o,dragConstraints:s,layoutScroll:c,layoutRoot:l,layoutAnchor:u,layoutCrossfade:d}=t;e.projection=new n(e.latestValues,t[`data-framer-portal-id`]?void 0:_l(e.parent)),e.projection.setOptions({layoutId:i,layout:a,alwaysMeasureLayout:!!o||s&&ml(s),visualElement:e,animationType:typeof a==`string`?a:`both`,initialPromotionConfig:r,crossfade:d,layoutScroll:c,layoutRoot:l,layoutAnchor:u})}function _l(e){if(e)return e.options.allowProjection===!1?_l(e.parent):e.projection}function vl(e,{forwardMotionProps:t=!1,type:n}={},r,i){r&&zc(r);let a=n?n===`svg`:al(e),o=a?ul:U;function s(n,s){let c,l={...(0,S.useContext)(Sc),...n,layoutId:yl(n)},{isStatic:u}=l,d=Yc(n),f=o(n,u);if(!u&&typeof window<`u`){bl(l,r);let t=xl(l);c=t.MeasureLayout,d.visualElement=hl(e,f,l,i,t.ProjectionNode,a)}return(0,V.jsxs)(qc.Provider,{value:d,children:[c&&d.visualElement?(0,V.jsx)(c,{visualElement:d.visualElement,...l}):null,ol(e,n,fl(f,d.visualElement,s),f,u,t,a)]})}s.displayName=`motion.${typeof e==`string`?e:`create(${e.displayName??e.name??``})`}`;let c=(0,S.forwardRef)(s);return c[dl]=e,c}function yl({layoutId:e}){let t=(0,S.useContext)(C).id;return t&&e!==void 0?t+`-`+e:e}function bl(e,t){(0,S.useContext)(Pc).strict}function xl(e){let{drag:t,layout:n}=Rc();if(!t&&!n)return{};let r={...t,...n};return{MeasureLayout:t?.isEnabled(e)||n?.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}function Sl(e,t){if(typeof Proxy>`u`)return vl;let n=new Map,r=(n,r)=>vl(n,r,e,t);return new Proxy((e,t)=>r(e,t),{get:(i,a)=>a===`create`?r:(n.has(a)||n.set(a,vl(a,void 0,e,t)),n.get(a))})}var Cl=(e,t)=>t.isSVG??al(e)?new No(t):new Co(t,{allowProjection:e!==S.Fragment}),wl=class extends Wa{constructor(e){super(e),e.animationState||=Bo(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();Da(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}},Tl=0,El={animation:{Feature:wl},exit:{Feature:class extends Wa{constructor(){super(...arguments),this.id=Tl++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;let{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:n}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===n)return;if(e&&n===!1){if(this.isExitComplete){let{initial:e,custom:t}=this.node.getProps();if(typeof e==`string`||typeof e==`object`&&e&&!Array.isArray(e)){let n=Yr(this.node,e,t);if(n){let{transition:e,transitionEnd:t,...r}=n;for(let e in r)this.node.getValue(e)?.jump(r[e])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive(`exit`,!1);this.isExitComplete=!1;return}let r=this.node.animationState.setActive(`exit`,!e);t&&!e&&r.then(()=>{this.isExitComplete=!0,t(this.id)})}mount(){let{register:e,onExitComplete:t}=this.node.presenceContext||{};t&&t(this.id),e&&(this.unmount=e(this.id))}unmount(){}}}};function Dl(e){return{point:{x:e.pageX,y:e.pageY}}}var Ol=e=>t=>Ki(t)&&e(t,Dl(t));function kl(e,t,n,r){return Ns(e,t,Ol(n),r)}var Al=({current:e})=>e?e.ownerDocument.defaultView:null,jl=(e,t)=>Math.abs(e-t);function Ml(e,t){let n=jl(e.x,t.x),r=jl(e.y,t.y);return Math.sqrt(n**2+r**2)}var Nl=new Set([`auto`,`scroll`]),Pl=class{constructor(e,t,{transformPagePoint:n,contextWindow:r=window,dragSnapToOrigin:i=!1,distanceThreshold:a=3,element:o}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=e=>{this.handleScroll(e.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Fl(this.lastRawMoveEventInfo,this.transformPagePoint));let e=Ll(this.lastMoveEventInfo,this.history),t=this.startEvent!==null,n=Ml(e.offset,{x:0,y:0})>=this.distanceThreshold;if(!t&&!n)return;let{point:r}=e,{timestamp:i}=ze;this.history.push({...r,timestamp:i});let{onStart:a,onMove:o}=this.handlers;t||(a&&a(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),o&&o(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastRawMoveEventInfo=t,this.lastMoveEventInfo=Fl(t,this.transformPagePoint),j.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();let{onEnd:n,onSessionEnd:r,resumeAnimation:i}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&i&&i(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let a=Ll(e.type===`pointercancel`?this.lastMoveEventInfo:Fl(t,this.transformPagePoint),this.history);this.startEvent&&n&&n(e,a),r&&r(e,a)},!Ki(e))return;this.dragSnapToOrigin=i,this.handlers=t,this.transformPagePoint=n,this.distanceThreshold=a,this.contextWindow=r||window;let s=Fl(Dl(e),this.transformPagePoint),{point:c}=s,{timestamp:l}=ze;this.history=[{...c,timestamp:l}];let{onSessionStart:u}=t;u&&u(e,Ll(s,this.history)),this.removeListeners=O(kl(this.contextWindow,`pointermove`,this.handlePointerMove),kl(this.contextWindow,`pointerup`,this.handlePointerUp),kl(this.contextWindow,`pointercancel`,this.handlePointerUp)),o&&this.startScrollTracking(o)}startScrollTracking(e){let t=e.parentElement;for(;t;){let e=getComputedStyle(t);(Nl.has(e.overflowX)||Nl.has(e.overflowY))&&this.scrollPositions.set(t,{x:t.scrollLeft,y:t.scrollTop}),t=t.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.addEventListener(`scroll`,this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.removeEventListener(`scroll`,this.onWindowScroll)}}handleScroll(e){let t=this.scrollPositions.get(e);if(!t)return;let n=e===window,r=n?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},i={x:r.x-t.x,y:r.y-t.y};i.x===0&&i.y===0||(n?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=i.x,this.lastMoveEventInfo.point.y+=i.y):this.history.length>0&&(this.history[0].x-=i.x,this.history[0].y-=i.y),this.scrollPositions.set(e,r),j.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Re(this.updatePoint)}};function Fl(e,t){return t?{point:t(e.point)}:e}function Il(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Ll({point:e},t){return{point:e,delta:Il(e,zl(t)),offset:Il(e,Rl(t)),velocity:Bl(t,.1)}}function Rl(e){return e[0]}function zl(e){return e[e.length-1]}function Bl(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null,i=zl(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>le(t)));)n--;if(!r)return{x:0,y:0};r===e[0]&&e.length>2&&i.timestamp-r.timestamp>le(t)*2&&(r=e[1]);let a=ue(i.timestamp-r.timestamp);if(a===0)return{x:0,y:0};let o={x:(i.x-r.x)/a,y:(i.y-r.y)/a};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}function W(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?F(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?F(n,e,r.max):Math.min(e,n)),e}function G(e,t,n){return{min:t===void 0?void 0:e.min+t,max:n===void 0?void 0:e.max+n-(e.max-e.min)}}function K(e,{top:t,left:n,bottom:r,right:i}){return{x:G(e.x,n,i),y:G(e.y,t,r)}}function q(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}function J(e,t){return{x:q(e.x,t.x),y:q(e.y,t.y)}}function Vl(e,t){let n=.5,r=$o(e),i=$o(t);return i>r?n=k(t.min,t.max-r,e.min):r>i&&(n=k(e.min,e.max-i,t.min)),ne(0,1,n)}function Hl(e,t){let n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}var Ul=.35;function Wl(e=Ul){return e===!1?e=0:e===!0&&(e=Ul),{x:Gl(e,`left`,`right`),y:Gl(e,`top`,`bottom`)}}function Gl(e,t,n){return{min:Y(e,t),max:Y(e,n)}}function Y(e,t){return typeof e==`number`?e:e[t]||0}var Kl=new WeakMap,ql=class{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Ta(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:t=!1,distanceThreshold:n}={}){let{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;let i=e=>{t&&this.snapToCursor(Dl(e).point),this.stopAnimation()},a=(e,t)=>{let{drag:n,dragPropagation:r,onDragStart:i}=this.getProps();if(n&&!r&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Vi(n),!this.openDragLock))return;this.latestPointerEvent=e,this.latestPanInfo=t,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),xs(e=>{let t=this.getAxisMotionValue(e).get()||0;if(N.test(t)){let{projection:n}=this.visualElement;if(n&&n.layout){let r=n.layout.layoutBox[e];r&&(t=$o(r)*(parseFloat(t)/100))}}this.originPoint[e]=t}),i&&j.update(()=>i(e,t),!1,!0),ci(this.visualElement,`transform`);let{animationState:a}=this.visualElement;a&&a.setActive(`whileDrag`,!0)},o=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t;let{dragPropagation:n,dragDirectionLock:r,onDirectionLock:i,onDrag:a}=this.getProps();if(!n&&!this.openDragLock)return;let{offset:o}=t;if(r&&this.currentDirection===null){this.currentDirection=Zl(o),this.currentDirection!==null&&i&&i(this.currentDirection);return}this.updateAxis(`x`,t.point,o),this.updateAxis(`y`,t.point,o),this.visualElement.render(),a&&j.update(()=>a(e,t),!1,!0)},s=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t,this.stop(e,t),this.latestPointerEvent=null,this.latestPanInfo=null},c=()=>{let{dragSnapToOrigin:e}=this.getProps();(e||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:l}=this.getProps();this.panSession=new Pl(e,{onSessionStart:i,onStart:a,onMove:o,onSessionEnd:s,resumeAnimation:c},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:l,distanceThreshold:n,contextWindow:Al(this.visualElement),element:this.visualElement.current})}stop(e,t){let n=e||this.latestPointerEvent,r=t||this.latestPanInfo,i=this.isDragging;if(this.cancel(),!i||!r||!n)return;let{velocity:a}=r;this.startAnimation(a);let{onDragEnd:o}=this.getProps();o&&j.postRender(()=>o(n,r))}cancel(){this.isDragging=!1;let{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:n}=this.getProps();!n&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive(`whileDrag`,!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,t,n){let{drag:r}=this.getProps();if(!n||!Xl(e,r,this.currentDirection))return;let i=this.getAxisMotionValue(e),a=this.originPoint[e]+n[e];this.constraints&&this.constraints[e]&&(a=W(a,this.constraints[e],this.elastic[e])),i.set(a)}resolveConstraints(){let{dragConstraints:e,dragElastic:t}=this.getProps(),n=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;e&&ml(e)?this.constraints||=this.resolveRefConstraints():e&&n?this.constraints=K(n.layoutBox,e):this.constraints=!1,this.elastic=Wl(t),r!==this.constraints&&!ml(e)&&n&&this.constraints&&!this.hasMutatedConstraints&&xs(e=>{this.constraints!==!1&&this.getAxisMotionValue(e)&&(this.constraints[e]=Hl(n.layoutBox[e],this.constraints[e]))})}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!ml(e))return!1;let n=e.current,{projection:r}=this.visualElement;if(!r||!r.layout)return!1;r.root&&(r.root.scroll=void 0,r.root.updateScroll());let i=fo(n,r.root,this.visualElement.getTransformPagePoint()),a=J(r.layout.layoutBox,i);if(t){let e=t(Ka(a));this.hasMutatedConstraints=!!e,e&&(a=Ga(e))}return a}startAnimation(e){let{drag:t,dragMomentum:n,dragElastic:r,dragTransition:i,dragSnapToOrigin:a,onDragTransitionEnd:o}=this.getProps(),s=this.constraints||{},c=xs(o=>{if(!Xl(o,t,this.currentDirection))return;let c=s&&s[o]||{};(a===!0||a===o)&&(c={min:0,max:0});let l=r?200:1e6,u=r?40:1e7,d={type:`inertia`,velocity:n?e[o]:0,bounceStiffness:l,bounceDamping:u,timeConstant:750,restDelta:1,restSpeed:10,...i,...c};return this.startAxisValueAnimation(o,d)});return Promise.all(c).then(o)}startAxisValueAnimation(e,t){let n=this.getAxisMotionValue(e);return ci(this.visualElement,e),n.start(Kr(e,n,0,t,this.visualElement,!1))}stopAnimation(){xs(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){let t=`_drag${e.toUpperCase()}`;return this.visualElement.getProps()[t]||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){xs(t=>{let{drag:n}=this.getProps();if(!Xl(t,n,this.currentDirection))return;let{projection:r}=this.visualElement,i=this.getAxisMotionValue(t);if(r&&r.layout){let{min:n,max:a}=r.layout.layoutBox[t],o=i.get()||0;i.set(e[t]-F(n,a,.5)+o)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!ml(t)||!n||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};xs(e=>{let t=this.getAxisMotionValue(e);if(t&&this.constraints!==!1){let n=t.get();r[e]=Vl({min:n,max:n},this.constraints[e])}});let{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},``):`none`,n.root&&n.root.updateScroll(),n.updateLayout(),this.constraints=!1,this.resolveConstraints(),xs(t=>{if(!Xl(t,e,null))return;let n=this.getAxisMotionValue(t),{min:i,max:a}=this.constraints[t];n.set(F(i,a,r[t]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;Kl.set(this.visualElement,this);let e=this.visualElement.current,t=kl(e,`pointerdown`,t=>{let{drag:n,dragListener:r=!0}=this.getProps(),i=t.target,a=i!==e&&Xi(i);n&&r&&!a&&this.start(t)}),n,r=()=>{let{dragConstraints:t}=this.getProps();ml(t)&&t.current&&(this.constraints=this.resolveRefConstraints(),n||=Yl(e,t.current,()=>this.scalePositionWithinConstraints()))},{projection:i}=this.visualElement,a=i.addEventListener(`measure`,r);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),j.read(r);let o=Ns(window,`resize`,()=>this.scalePositionWithinConstraints()),s=i.addEventListener(`didUpdate`,(({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(xs(t=>{let n=this.getAxisMotionValue(t);n&&(this.originPoint[t]+=e[t].translate,n.set(n.get()+e[t].translate))}),this.visualElement.render())}));return()=>{o(),t(),a(),s&&s(),n&&n()}}getProps(){let e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:n=!1,dragPropagation:r=!1,dragConstraints:i=!1,dragElastic:a=Ul,dragMomentum:o=!0}=e;return{...e,drag:t,dragDirectionLock:n,dragPropagation:r,dragConstraints:i,dragElastic:a,dragMomentum:o}}};function Jl(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function Yl(e,t,n){let r=va(e,Jl(n)),i=va(t,Jl(n));return()=>{r(),i()}}function Xl(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function Zl(e,t=10){let n=null;return Math.abs(e.y)>t?n=`y`:Math.abs(e.x)>t&&(n=`x`),n}var Ql=class extends Wa{constructor(e){super(e),this.removeGroupControls=D,this.removeListeners=D,this.controls=new ql(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||D}update(){let{dragControls:e}=this.node.getProps(),{dragControls:t}=this.node.prevProps||{};e!==t&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}},$l=e=>(t,n)=>{e&&j.update(()=>e(t,n),!1,!0)},eu=class extends Wa{constructor(){super(...arguments),this.removePointerDownListener=D}onPointerDown(e){this.session=new Pl(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Al(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:r}=this.node.getProps();return{onSessionStart:$l(e),onStart:$l(t),onMove:$l(n),onEnd:(e,t)=>{delete this.session,r&&j.postRender(()=>r(e,t))}}}mount(){this.removePointerDownListener=kl(this.node.current,`pointerdown`,e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}},tu=!1,nu=class extends S.Component{componentDidMount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:r}=this.props,{projection:i}=e;i&&(t.group&&t.group.add(i),n&&n.register&&r&&n.register(i),tu&&i.root.didUpdate(),i.addEventListener(`animationComplete`,()=>{this.safeToRemove()}),i.setOptions({...i.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),zs.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:t,visualElement:n,drag:r,isPresent:i}=this.props,{projection:a}=n;return a?(a.isPresent=i,e.layoutDependency!==t&&a.setOptions({...a.options,layoutDependency:t}),tu=!0,r||e.layoutDependency!==t||t===void 0||e.isPresent!==i?a.willUpdate():this.safeToRemove(),e.isPresent!==i&&(i?a.promote():a.relegate()||j.postRender(()=>{let e=a.getStack();(!e||!e.members.length)&&this.safeToRemove()})),null):null}componentDidUpdate(){let{visualElement:e,layoutAnchor:t}=this.props,{projection:n}=e;n&&(n.options.layoutAnchor=t,n.root.didUpdate(),Li.postRender(()=>{!n.currentAnimation&&n.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n}=this.props,{projection:r}=e;tu=!0,r&&(r.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(r),n&&n.deregister&&n.deregister(r))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}};function ru(e){let[t,n]=Ac(),r=(0,S.useContext)(C);return(0,V.jsx)(nu,{...e,layoutGroup:r,switchLayoutGroup:(0,S.useContext)(pl),isPresent:t,safeToRemove:n})}var iu={pan:{Feature:eu},drag:{Feature:Ql,ProjectionNode:xc,MeasureLayout:ru}};function au(e,t,n){let{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive(`whileHover`,n===`Start`);let i=r[`onHover`+n];i&&j.postRender(()=>i(t,Dl(t)))}var ou=class extends Wa{mount(){let{current:e}=this.node;e&&(this.unmount=Wi(e,(e,t)=>(au(this.node,t,`Start`),e=>au(this.node,e,`End`))))}unmount(){}},su=class extends Wa{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=O(Ns(this.node.current,`focus`,()=>this.onFocus()),Ns(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function cu(e,t,n){let{props:r}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&r.whileTap&&e.animationState.setActive(`whileTap`,n===`Start`);let i=r[`onTap`+(n===`End`?``:n)];i&&j.postRender(()=>i(t,Dl(t)))}var lu=class extends Wa{mount(){let{current:e}=this.node;if(!e)return;let{globalTapTarget:t,propagate:n}=this.node.props;this.unmount=ra(e,(e,t)=>(cu(this.node,t,`Start`),(e,{success:t})=>cu(this.node,e,t?`End`:`Cancel`)),{useGlobalTarget:t,stopPropagation:n?.tap===!1})}unmount(){}},uu=new WeakMap,du=new WeakMap,fu=e=>{let t=uu.get(e.target);t&&t(e)},pu=e=>{e.forEach(fu)};function mu({root:e,...t}){let n=e||document;du.has(n)||du.set(n,{});let r=du.get(n),i=JSON.stringify(t);return r[i]||(r[i]=new IntersectionObserver(pu,{root:e,...t})),r[i]}function hu(e,t,n){let r=mu(t);return uu.set(e,n),r.observe(e),()=>{uu.delete(e),r.unobserve(e)}}var gu={some:0,all:1},_u=class extends Wa{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e,a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:gu[r]},o=e=>{let{isIntersecting:t}=e;if(this.isInView===t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps(),a=t?n:r;a&&a(e)};this.stopObserver=hu(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(vu(e,t))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function vu({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var yu={inView:{Feature:_u},tap:{Feature:lu},focus:{Feature:su},hover:{Feature:ou}},bu={layout:{ProjectionNode:xc,MeasureLayout:ru}},X=Sl({...El,...yu,...iu,...bu},Cl),xu=y();function Su({character:e}){return(0,V.jsxs)(`div`,{className:`stage-placeholder relative flex h-[76vh] min-h-[34rem] w-[38vw] min-w-[28rem] max-w-[38rem] items-center justify-center`,children:[(0,V.jsx)(`div`,{className:`absolute inset-x-[12%] bottom-[5%] top-[12%] rounded-t-full opacity-95`,style:{background:`linear-gradient(155deg, ${e.color}, ${e.accentColor})`}}),(0,V.jsx)(`div`,{className:`absolute top-[8%] h-40 w-40 rounded-full bg-white/92 shadow-[0_0_0_14px_rgba(255,255,255,0.35),0_20px_60px_rgba(0,0,0,0.18)]`}),(0,V.jsx)(`div`,{className:`absolute bottom-[9%] left-1/2 h-[52%] w-[54%] -translate-x-1/2 rounded-[48%_48%_20%_20%] bg-white/86 shadow-[0_0_44px_rgba(255,255,255,0.9)]`}),(0,V.jsxs)(`div`,{className:`relative z-10 mt-48 max-w-[22rem] text-center`,children:[(0,V.jsx)(`p`,{className:`text-4xl font-black uppercase text-slate-800 text-shadow-white`,children:e.displayName}),(0,V.jsx)(`p`,{className:`mt-3 text-lg font-black text-slate-700`,children:e.koreanName})]})]})}function Cu({character:e}){let[t,n]=(0,S.useState)({}),r=t[e.id];return(0,V.jsxs)(`div`,{className:`pointer-events-none absolute bottom-[5.4rem] right-0 top-0 flex w-[57%] items-end justify-center overflow-hidden`,children:[(0,V.jsx)(`div`,{className:`absolute bottom-20 right-[11%] h-[44rem] w-[44rem] rounded-full border-[2.8rem] border-white/20`}),(0,V.jsx)(X.div,{className:`absolute bottom-28 right-[15%] h-72 w-72 rotate-12 border-[2rem] border-fuchsia-300/35`,animate:{rotate:[12,22,12],scale:[1,1.04,1]},transition:{duration:7,repeat:1/0,ease:`easeInOut`}}),(0,V.jsx)(X.div,{className:`absolute bottom-36 right-[6%] h-48 w-[31rem] -rotate-[18deg] bg-white/20 stage-slab`,animate:{x:[0,-18,0]},transition:{duration:5.5,repeat:1/0,ease:`easeInOut`}}),(0,V.jsx)(X.div,{className:`absolute right-[31%] top-[18%] h-28 w-28 rotate-45 bg-cyan-100/35`,animate:{y:[0,16,0],rotate:[45,62,45]},transition:{duration:6,repeat:1/0,ease:`easeInOut`}}),(0,V.jsx)(Nc,{mode:`wait`,children:(0,V.jsx)(X.div,{className:`relative z-10 flex h-full w-full items-end justify-center`,initial:{opacity:0,x:170,scale:.92},animate:{opacity:1,x:0,scale:[.96,1.035,1]},exit:{opacity:0,x:90,scale:.96},transition:{duration:.45,ease:[.22,1,.36,1]},children:r?(0,V.jsx)(Su,{character:e}):(0,V.jsx)(`div`,{className:`character-crop-frame character-crop-${e.id}`,children:(0,V.jsx)(`img`,{src:e.image,alt:e.displayName,className:`character-art`,onError:()=>n(t=>({...t,[e.id]:!0}))})})},e.id)})]})}var wu=[{type:`square`,className:`left-[4%] top-[8%] h-24 w-24 rotate-12`,delay:`0s`},{type:`triangle`,className:`left-[34%] top-[4%] h-24 w-28 rotate-[18deg]`,delay:`1.1s`},{type:`square`,className:`right-[16%] top-[14%] h-36 w-36 rotate-45`,delay:`2s`},{type:`prism`,className:`right-[6%] top-[38%] h-52 w-40 rotate-12`,delay:`0.7s`},{type:`triangle`,className:`left-[48%] bottom-[18%] h-32 w-40 -rotate-12`,delay:`2.8s`},{type:`square`,className:`left-[14%] bottom-[16%] h-28 w-28 -rotate-12`,delay:`1.8s`},{type:`prism`,className:`left-[61%] top-[56%] h-28 w-44 -rotate-[22deg]`,delay:`3.4s`}];function Tu(){return(0,V.jsxs)(`div`,{className:`absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_24%_20%,rgba(255,255,255,0.45),transparent_24%),linear-gradient(135deg,#20d9e0_0%,#15bdd1_38%,#4fe7cf_68%,#2ac5df_100%)]`,children:[(0,V.jsx)(`div`,{className:`scanlines absolute inset-0 opacity-30`}),(0,V.jsx)(`div`,{className:`diagonal-grid absolute inset-0 opacity-60`}),(0,V.jsx)(`div`,{className:`dot-field absolute inset-0 opacity-55`}),wu.map((e,t)=>(0,V.jsx)(`span`,{"aria-hidden":`true`,className:`geo-shape geo-${e.type} absolute ${e.className}`,style:{animationDelay:e.delay}},`${e.type}-${t}`)),(0,V.jsx)(`div`,{className:`absolute -right-16 -top-16 h-96 w-96 rounded-full border-[34px] border-white/20`}),(0,V.jsx)(`div`,{className:`absolute bottom-28 right-[31%] h-1 w-[46rem] -rotate-[22deg] bg-white/40 shadow-[0_0_24px_rgba(255,255,255,0.55)]`}),(0,V.jsx)(`div`,{className:`absolute bottom-10 left-[22%] h-2 w-80 -rotate-[22deg] bg-fuchsia-300/55`})]})}function Eu({type:e}){return(0,V.jsx)(`span`,{className:`menu-icon icon-${e}`,"aria-hidden":`true`,children:(0,V.jsx)(`span`,{})})}function Du({arcOffset:e=0,character:t,index:n,songCount:r,selected:i,previewed:a,onPreview:o,onPreviewEnd:s,onSelect:c}){let[l,u]=(0,S.useState)(!1);return(0,V.jsxs)(X.button,{type:`button`,className:`menu-panel voice-menu-panel group relative flex w-[35rem] max-w-[42vw] items-center gap-2.5 overflow-visible pl-8 pr-9 text-left transition-transform duration-200 focus:outline-none ${i?`is-selected z-20`:a?`is-previewed z-20`:`z-10`}`,style:{"--character-color":t.color,"--accent-color":t.accentColor},initial:{opacity:0,x:-130,y:-10,rotate:-1.8},animate:{x:e+(a?14:0),y:0,opacity:1,rotate:0,scale:i?1.06:1},whileHover:{x:e+24,scale:i?1.15:1.2,transition:{type:`spring`,stiffness:980,damping:30,mass:.22}},transition:{delay:l?0:.06+n*.075,type:`spring`,stiffness:l?820:300,damping:l?34:28},onAnimationComplete:()=>u(!0),onClick:c,onFocus:o,onBlur:s,onMouseEnter:o,onMouseLeave:s,onPointerEnter:o,onPointerLeave:s,onPointerMove:o,children:[i&&(0,V.jsx)(X.span,{className:`select-cursor absolute -left-8 top-1/2`,initial:{opacity:0,x:-12},animate:{opacity:1,x:[0,7,0]},transition:{duration:.85,repeat:1/0,ease:`easeInOut`}}),(0,V.jsx)(`span`,{className:`panel-accent absolute left-7 top-2 h-[calc(100%-1rem)] w-1.5`}),(0,V.jsx)(Eu,{type:t.iconType}),(0,V.jsxs)(`span`,{className:`relative flex min-w-0 flex-1 items-baseline gap-3`,children:[(0,V.jsx)(`span`,{className:`truncate text-[0.98rem] font-black uppercase tracking-normal text-slate-800 drop-shadow-sm`,children:t.displayName}),t.japaneseName&&(0,V.jsx)(`span`,{className:`hidden truncate text-[0.7rem] font-black uppercase tracking-normal text-slate-500 xl:inline`,children:t.japaneseName})]}),(0,V.jsx)(`span`,{className:`menu-song-count relative font-black text-slate-300`,children:r})]})}var Ou=[{id:`miku`,displayName:`Hatsune Miku`,japaneseName:`初音ミク`,koreanName:`하츠네 미쿠`,color:`#39d9d6`,accentColor:`#ff4bb8`,image:`/characters/miku.png`,tagline:`The network hub of virtual voices`,shortDescription:`A central icon of VOCALOID culture.`,iconType:`wave`},{id:`rin`,displayName:`Kagamine Rin`,japaneseName:`鏡音リン`,koreanName:`카가미네 린`,color:`#ffd84a`,accentColor:`#35e3ff`,image:`/characters/rin.png`,tagline:`A bright mirror tone with electric lift`,shortDescription:`Sharp, playful vocals with high-energy presence.`,iconType:`star`},{id:`len`,displayName:`Kagamine Len`,japaneseName:`鏡音レン`,koreanName:`카가미네 렌`,color:`#ffe675`,accentColor:`#ff8c22`,image:`/characters/len.png`,tagline:`Twin signal, rhythm-ready and bold`,shortDescription:`A clear counterpart voice built for dynamic contrast.`,iconType:`twin`},{id:`luka`,displayName:`Megurine Luka`,japaneseName:`巡音ルカ`,koreanName:`메구리네 루카`,color:`#ff91c8`,accentColor:`#7ef0ff`,image:`/characters/luka.png`,tagline:`A smooth bilingual current through the mix`,shortDescription:`Elegant, warm vocals with a refined pop tone.`,iconType:`heart`},{id:`gumi`,displayName:`GUMI`,japaneseName:``,koreanName:`구미 / 메구포이드`,color:`#78d957`,accentColor:`#ff7c49`,image:`/characters/gumi.png`,tagline:`Organic color with a vivid synth edge`,shortDescription:`Expressive voice color that moves easily across genres.`,iconType:`leaf`},{id:`teto`,displayName:`Kasane Teto`,japaneseName:`重音テト`,koreanName:`카사네 테토`,color:`#ff646d`,accentColor:`#fff16b`,image:`/characters/teto.png`,tagline:`A glitch-born voice with cult-stage sparkle`,shortDescription:`A fan-culture icon with punchy, unmistakable charm.`,iconType:`glitch`},{id:`ia`,displayName:`IA`,japaneseName:``,koreanName:`이아`,color:`#dfe7ff`,accentColor:`#5d7dff`,image:`/characters/ia.png`,tagline:`Clear sky resonance, cinematic and open`,shortDescription:`Airy, emotional vocals suited for expansive tracks.`,iconType:`circle`},{id:`flower`,displayName:`flower`,japaneseName:``,koreanName:`플라워`,color:`#8b62ff`,accentColor:`#f1ff46`,image:`/characters/flower.png`,tagline:`A sharp bloom for intense alternative sound`,shortDescription:`Edgy, textured vocals with dramatic attack.`,iconType:`flower`}],ku={miku:[{id:`vocadb-8394-song`,title:`千本桜`,producer:`黒うさP`,artistString:`黒うさP feat. 初音ミク`,vocaloids:[`miku`],preference:8,publishDate:`2011-09-17`,views:18633911,nicoUrl:`http://www.nicovideo.jp/watch/sm15630734`,vocadbQuery:`千本桜 黒うさP feat. 初音ミク`,coverUrl:``,vocadbId:8394},{id:`vocadb-1355-song`,title:`みくみくにしてあげる♪【してやんよ】`,producer:`ika`,artistString:`ika feat. 初音ミク`,vocaloids:[`miku`],preference:7,publishDate:`2007-09-20`,views:17270178,nicoUrl:`http://www.nicovideo.jp/watch/sm1097445`,vocadbQuery:`みくみくにしてあげる♪【してやんよ】 ika feat. 初音ミク`,coverUrl:``,vocadbId:1355},{id:`vocadb-1322-song`,title:`メルト`,producer:`ryo`,artistString:`ryo feat. 初音ミク`,vocaloids:[`miku`],preference:10,publishDate:`2007-12-07`,views:17056629,nicoUrl:`http://www.nicovideo.jp/watch/sm1715919`,vocadbQuery:`メルト ryo feat. 初音ミク`,coverUrl:``,vocadbId:1322},{id:`vocadb-20-song`,title:`ワールズエンド・ダンスホール`,producer:`wowaka`,artistString:`wowaka feat. 初音ミク, 巡音ルカ`,vocaloids:[`miku`,`luka`],preference:8,publishDate:`2010-05-18`,views:16058654,nicoUrl:`http://www.nicovideo.jp/watch/sm10759623`,vocadbQuery:`ワールズエンド・ダンスホール wowaka feat. 初音ミク, 巡音ルカ`,coverUrl:``,vocadbId:20},{id:`vocadb-368-song`,title:`マトリョシカ`,producer:`ハチ`,artistString:`ハチ feat. 初音ミク, GUMI`,vocaloids:[`miku`,`gumi`],preference:9,publishDate:`2010-08-19`,views:15412674,nicoUrl:`http://www.nicovideo.jp/watch/sm11809611`,vocadbQuery:`マトリョシカ ハチ feat. 初音ミク, GUMI`,coverUrl:``,vocadbId:368},{id:`vocadb-164107-song`,title:`アンノウン・マザーグース`,producer:`wowaka, ヒトリエ`,artistString:`wowaka, ヒトリエ feat. 初音ミク V4X (Dark)`,vocaloids:[`miku`],preference:10,publishDate:`2017-08-22`,views:14493381,nicoUrl:`http://www.nicovideo.jp/watch/sm31791630`,vocadbQuery:`アンノウン・マザーグース wowaka, ヒトリエ feat. 初音ミク V4X (Dark)`,coverUrl:``,vocadbId:164107},{id:`vocadb-1501-song`,title:`ローリンガール`,producer:`wowaka`,artistString:`wowaka feat. 初音ミク`,vocaloids:[`miku`],preference:8,publishDate:`2010-02-14`,views:13622474,nicoUrl:`http://www.nicovideo.jp/watch/sm9714351`,vocadbQuery:`ローリンガール wowaka feat. 初音ミク`,coverUrl:``,vocadbId:1501},{id:`vocadb-112085-song`,title:`ゴーストルール`,producer:`DECO*27, Naoki Itai`,artistString:`DECO*27, Naoki Itai feat. 初音ミク V4X (Original)`,vocaloids:[`miku`],preference:7,publishDate:`2016-01-08`,views:12755279,nicoUrl:`http://www.nicovideo.jp/watch/sm27965309`,vocadbQuery:`ゴーストルール DECO*27, Naoki Itai feat. 初音ミク V4X (Original)`,coverUrl:``,vocadbId:112085},{id:`vocadb-157860-song`,title:`砂の惑星`,producer:`ハチ`,artistString:`ハチ feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2017-07-20`,views:12326232,nicoUrl:`http://www.nicovideo.jp/watch/sm31606995`,vocadbQuery:`砂の惑星 ハチ feat. 初音ミク`,coverUrl:``,vocadbId:157860},{id:`vocadb-2925-dead-end`,title:`初音ミクの消失 -DEAD END-`,producer:`cosMo@暴走P`,artistString:`cosMo@暴走P feat. 初音ミク`,vocaloids:[`miku`],preference:7,publishDate:`2008-04-09`,views:11633776,nicoUrl:`http://www.nicovideo.jp/watch/sm2937784`,vocadbQuery:`初音ミクの消失 -DEAD END- cosMo@暴走P feat. 初音ミク`,coverUrl:``,vocadbId:2925},{id:`vocadb-49871-song`,title:`ウミユリ海底譚`,producer:`n-buna`,artistString:`n-buna feat. 初音ミク V3 (Dark)`,vocaloids:[`miku`],preference:7,publishDate:`2014-02-24`,views:11698881,nicoUrl:`http://www.nicovideo.jp/watch/sm22960446`,vocadbQuery:`ウミユリ海底譚 n-buna feat. 初音ミク V3 (Dark)`,coverUrl:``,vocadbId:49871},{id:`vocadb-17189-song`,title:`脳漿炸裂ガール`,producer:`れるりり`,artistString:`れるりり feat. GUMI, 初音ミク`,vocaloids:[`miku`,`gumi`],preference:10,publishDate:`2012-03-13`,views:11266790,nicoUrl:`http://www.nicovideo.jp/watch/sm19133907`,vocadbQuery:`脳漿炸裂ガール れるりり feat. GUMI, 初音ミク`,coverUrl:``,vocadbId:17189},{id:`vocadb-164074-song`,title:`ヒバナ`,producer:`DECO*27, Rockwell`,artistString:`DECO*27, Rockwell feat. 初音ミク, 初音ミク V4 (English)`,vocaloids:[`miku`],preference:9,publishDate:`2017-08-04`,views:11398049,nicoUrl:`http://www.nicovideo.jp/watch/sm31685272`,vocadbQuery:`ヒバナ DECO*27, Rockwell feat. 初音ミク, 初音ミク V4 (English)`,coverUrl:``,vocadbId:164074},{id:`vocadb-1508-song`,title:`裏表ラバーズ`,producer:`wowaka`,artistString:`wowaka feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2009-08-30`,views:11075239,nicoUrl:`http://www.nicovideo.jp/watch/sm8082467`,vocadbQuery:`裏表ラバーズ wowaka feat. 初音ミク`,coverUrl:``,vocadbId:1508},{id:`vocadb-1326-song`,title:`ワールドイズマイン`,producer:`ryo, supercell`,artistString:`ryo, supercell feat. 初音ミク`,vocaloids:[`miku`],preference:10,publishDate:`2008-05-31`,views:11145017,nicoUrl:`http://www.nicovideo.jp/watch/sm3504435`,vocadbQuery:`ワールドイズマイン ryo, supercell feat. 初音ミク`,coverUrl:``,vocadbId:1326},{id:`vocadb-1032-song`,title:`ロミオとシンデレラ`,producer:`doriko`,artistString:`doriko feat. 初音ミク`,vocaloids:[`miku`],preference:10,publishDate:`2009-04-06`,views:11144999,nicoUrl:`http://www.nicovideo.jp/watch/sm6666016`,vocadbQuery:`ロミオとシンデレラ doriko feat. 初音ミク`,coverUrl:`/covers/romeo-cinderella.webp`,vocadbId:1032},{id:`vocadb-354245-song`,title:`神っぽいな`,producer:`ピノキオピー`,artistString:`ピノキオピー feat. 初音ミク V4X (Dark)`,vocaloids:[`miku`],preference:7,publishDate:`2021-09-17`,views:9805663,nicoUrl:`http://www.nicovideo.jp/watch/sm39334235`,vocadbQuery:`神っぽいな ピノキオピー feat. 初音ミク V4X (Dark)`,coverUrl:``,vocadbId:354245},{id:`vocadb-4979-song`,title:`カゲロウデイズ`,producer:`じん`,artistString:`じん feat. 初音ミク Append (Vivid), 初音ミク Append (Sweet)`,vocaloids:[`miku`],preference:6,publishDate:`2011-09-30`,views:9523773,nicoUrl:`http://www.nicovideo.jp/watch/sm15751190`,vocadbQuery:`カゲロウデイズ じん feat. 初音ミク Append (Vivid), 初音ミク Append (Sweet)`,coverUrl:`/covers/kagerou-days.jpg`,vocadbId:4979},{id:`vocadb-141649-song`,title:`ダンスロボットダンス`,producer:`ナユタン星人`,artistString:`ナユタン星人 feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2016-12-06`,views:9516362,nicoUrl:`http://www.nicovideo.jp/watch/sm30177801`,vocadbQuery:`ダンスロボットダンス ナユタン星人 feat. 初音ミク`,coverUrl:``,vocadbId:141649},{id:`vocadb-106773-song`,title:`エイリアンエイリアン`,producer:`ナユタン星人`,artistString:`ナユタン星人 feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2015-11-14`,views:9193175,nicoUrl:`http://www.nicovideo.jp/watch/sm28576299`,vocadbQuery:`エイリアンエイリアン ナユタン星人 feat. 初音ミク`,coverUrl:``,vocadbId:106773},{id:`vocadb-263327-song`,title:`春嵐`,producer:`john`,artistString:`john feat. 初音ミク`,vocaloids:[`miku`],preference:0,publishDate:`2019-12-07`,views:9510540,nicoUrl:`http://www.nicovideo.jp/watch/sm36053074`,vocadbQuery:`春嵐 john feat. 初音ミク`,coverUrl:``,vocadbId:263327},{id:`vocadb-1323-song`,title:`ブラック★ロックシューター`,producer:`ryo, supercell`,artistString:`ryo, supercell feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2008-06-13`,views:9052575,nicoUrl:`http://www.nicovideo.jp/watch/sm3645817`,vocadbQuery:`ブラック★ロックシューター ryo, supercell feat. 初音ミク`,coverUrl:``,vocadbId:1323},{id:`vocadb-161199-song`,title:`テオ`,producer:`Kimura, Sakurai, Omoi`,artistString:`Kimura, Sakurai, Omoi feat. 初音ミク`,vocaloids:[`miku`],preference:7,publishDate:`2017-07-08`,views:9042171,nicoUrl:`http://www.nicovideo.jp/watch/sm31533883`,vocadbQuery:`テオ Kimura, Sakurai, Omoi feat. 初音ミク`,coverUrl:``,vocadbId:161199},{id:`vocadb-610187-song`,title:`メズマライザー`,producer:`サツキ`,artistString:`サツキ feat. 初音ミク V4X (Original), 重音テトSV`,vocaloids:[`miku`,`teto`],preference:7,publishDate:`2024-04-27`,views:10898268,nicoUrl:`http://www.nicovideo.jp/watch/sm43708803`,vocadbQuery:`メズマライザー サツキ feat. 初音ミク V4X (Original), 重音テトSV`,coverUrl:``,vocadbId:610187},{id:`vocadb-131090-song`,title:`妄想感傷代償連盟`,producer:`DECO*27, emon`,artistString:`DECO*27, emon feat. 初音ミク`,vocaloids:[`miku`],preference:8,publishDate:`2016-09-27`,views:8040170,nicoUrl:`http://www.nicovideo.jp/watch/sm30067009`,vocadbQuery:`妄想感傷代償連盟 DECO*27, emon feat. 初音ミク`,coverUrl:``,vocadbId:131090},{id:`vocadb-293286-song`,title:`ダーリンダンス`,producer:`かいりきベア`,artistString:`かいりきベア feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2020-08-30`,views:7948791,nicoUrl:`http://www.nicovideo.jp/watch/sm37441963`,vocadbQuery:`ダーリンダンス かいりきベア feat. 初音ミク`,coverUrl:``,vocadbId:293286},{id:`vocadb-221277-song`,title:`ビターチョコデコレーション`,producer:`syudou`,artistString:`syudou feat. 初音ミク Append (Soft)`,vocaloids:[`miku`],preference:5,publishDate:`2019-01-04`,views:7707444,nicoUrl:`http://www.nicovideo.jp/watch/sm34425299`,vocadbQuery:`ビターチョコデコレーション syudou feat. 初音ミク Append (Soft)`,coverUrl:``,vocadbId:221277},{id:`vocadb-5364-freely-tomorrow`,title:`FREELY TOMORROW`,producer:`Mitchie M`,artistString:`Mitchie M feat. 初音ミク`,vocaloids:[`miku`],preference:0,publishDate:`2011-07-31`,views:7398799,nicoUrl:`http://www.nicovideo.jp/watch/sm15172108`,vocadbQuery:`FREELY TOMORROW Mitchie M feat. 初音ミク`,coverUrl:``,vocadbId:5364},{id:`vocadb-71884-song`,title:`夜明けと蛍`,producer:`n-buna`,artistString:`n-buna feat. 初音ミク V3 (Dark)`,vocaloids:[`miku`],preference:5,publishDate:`2014-11-11`,views:7480351,nicoUrl:`http://www.nicovideo.jp/watch/sm24892241`,vocadbQuery:`夜明けと蛍 n-buna feat. 初音ミク V3 (Dark)`,coverUrl:``,vocadbId:71884},{id:`vocadb-1363-song`,title:`からくりピエロ`,producer:`40mP`,artistString:`40mP feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2011-07-15`,views:7395341,nicoUrl:`http://www.nicovideo.jp/watch/sm15022913`,vocadbQuery:`からくりピエロ 40mP feat. 初音ミク`,coverUrl:``,vocadbId:1363},{id:`vocadb-1500-song`,title:`アンハッピーリフレイン`,producer:`wowaka`,artistString:`wowaka feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2011-05-02`,views:7449868,nicoUrl:`http://www.nicovideo.jp/watch/sm14330479`,vocadbQuery:`アンハッピーリフレイン wowaka feat. 初音ミク`,coverUrl:``,vocadbId:1500},{id:`vocadb-2982-song`,title:`結ンデ開イテ羅刹ト骸`,producer:`ハチ`,artistString:`ハチ feat. 初音ミク`,vocaloids:[`miku`],preference:0,publishDate:`2009-07-05`,views:7446042,nicoUrl:`http://www.nicovideo.jp/watch/sm7550182`,vocadbQuery:`結ンデ開イテ羅刹ト骸 ハチ feat. 初音ミク`,coverUrl:``,vocadbId:2982},{id:`vocadb-321205-song`,title:`ヴァンパイア`,producer:`DECO*27, Rockwell, OTOIRO`,artistString:`DECO*27, Rockwell, OTOIRO feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2021-03-09`,views:7447392,nicoUrl:`http://www.nicovideo.jp/watch/sm38387707`,vocadbQuery:`ヴァンパイア DECO*27, Rockwell, OTOIRO feat. 初音ミク`,coverUrl:``,vocadbId:321205},{id:`vocadb-129109-song`,title:`太陽系デスコ`,producer:`ナユタン星人`,artistString:`ナユタン星人 feat. 初音ミク`,vocaloids:[`miku`],preference:0,publishDate:`2016-12-31`,views:7199792,nicoUrl:`http://www.nicovideo.jp/watch/sm30469574`,vocadbQuery:`太陽系デスコ ナユタン星人 feat. 初音ミク`,coverUrl:``,vocadbId:129109},{id:`vocadb-140751-song`,title:`アルカリレットウセイ`,producer:`かいりきベア`,artistString:`かいりきベア feat. 初音ミク V3 (Soft)`,vocaloids:[`miku`],preference:0,publishDate:`2016-11-25`,views:7104331,nicoUrl:`http://www.nicovideo.jp/watch/sm30105817`,vocadbQuery:`アルカリレットウセイ かいりきベア feat. 初音ミク V3 (Soft)`,coverUrl:``,vocadbId:140751},{id:`vocadb-638-ievan-polkka`,title:`Ievan Polkka`,producer:`Otomania`,artistString:`Otomania feat. 初音ミク`,vocaloids:[`miku`],preference:7,publishDate:`2007-09-04`,views:6692204,nicoUrl:`http://www.nicovideo.jp/watch/sm982882`,vocadbQuery:`Ievan Polkka Otomania feat. 初音ミク`,coverUrl:``,vocadbId:638},{id:`vocadb-8735-song`,title:`深海少女`,producer:`ゆうゆ`,artistString:`ゆうゆ feat. 初音ミク`,vocaloids:[`miku`],preference:8,publishDate:`2010-09-01`,views:6260530,nicoUrl:`http://www.nicovideo.jp/watch/sm11956364`,vocadbQuery:`深海少女 ゆうゆ feat. 初音ミク`,coverUrl:``,vocadbId:8735},{id:`vocadb-63276-song`,title:`ヒビカセ`,producer:`Giga`,artistString:`Giga feat. 初音ミク V3 (Solid)`,vocaloids:[`miku`],preference:10,publishDate:`2014-08-17`,views:6196166,nicoUrl:`http://www.nicovideo.jp/watch/sm24536934`,vocadbQuery:`ヒビカセ Giga feat. 初音ミク V3 (Solid)`,coverUrl:``,vocadbId:63276},{id:`vocadb-87458-song`,title:`メリュー`,producer:`n-buna`,artistString:`n-buna feat. 初音ミク V3 (Dark)`,vocaloids:[`miku`],preference:0,publishDate:`2015-05-11`,views:6008325,nicoUrl:`http://www.nicovideo.jp/watch/sm26238908`,vocadbQuery:`メリュー n-buna feat. 初音ミク V3 (Dark)`,coverUrl:``,vocadbId:87458},{id:`vocadb-186877-song`,title:`グリーンライツ・セレナーデ`,producer:`Kimura, Sakurai, Omoi`,artistString:`Kimura, Sakurai, Omoi feat. 初音ミク`,vocaloids:[`miku`],preference:7,publishDate:`2018-07-05`,views:5967840,nicoUrl:`http://www.nicovideo.jp/watch/sm33480697`,vocadbQuery:`グリーンライツ・セレナーデ Kimura, Sakurai, Omoi feat. 初音ミク`,coverUrl:``,vocadbId:186877},{id:`vocadb-2924-song`,title:`＊ハロー、プラネット。`,producer:`sasakure.UK`,artistString:`sasakure.UK feat. 初音ミク`,vocaloids:[`miku`],preference:7,publishDate:`2008-09-23`,views:5786782,nicoUrl:`http://www.nicovideo.jp/watch/sm7138245`,vocadbQuery:`＊ハロー、プラネット。 sasakure.UK feat. 初音ミク`,coverUrl:``,vocadbId:2924},{id:`vocadb-121935-song`,title:`気まぐれメルシィ`,producer:`八王子P`,artistString:`八王子P feat. 初音ミク V3 (Original)`,vocaloids:[`miku`],preference:0,publishDate:`2016-06-03`,views:5752333,nicoUrl:`http://www.nicovideo.jp/watch/sm28974414`,vocadbQuery:`気まぐれメルシィ 八王子P feat. 初音ミク V3 (Original)`,coverUrl:``,vocadbId:121935},{id:`vocadb-170110-song`,title:`ドラマツルギー`,producer:`Eve, 沼能友樹`,artistString:`Eve, 沼能友樹 feat. 初音ミク`,vocaloids:[`miku`],preference:10,publishDate:`2017-10-10`,views:5727801,nicoUrl:`http://www.nicovideo.jp/watch/sm32076378`,vocadbQuery:`ドラマツルギー Eve, 沼能友樹 feat. 初音ミク`,coverUrl:``,vocadbId:170110},{id:`vocadb-416174-song`,title:`バグ`,producer:`かいりきベア`,artistString:`かいりきベア feat. 初音ミク`,vocaloids:[`miku`],preference:7,publishDate:`2022-06-25`,views:5771797,nicoUrl:`http://www.nicovideo.jp/watch/sm40676162`,vocadbQuery:`バグ かいりきベア feat. 初音ミク`,coverUrl:``,vocadbId:416174},{id:`vocadb-500519-song`,title:`ラビットホール`,producer:`DECO*27, tepe, OTOIRO`,artistString:`DECO*27, tepe, OTOIRO feat. 初音ミク`,vocaloids:[`miku`],preference:8,publishDate:`2023-05-19`,views:5925496,nicoUrl:`http://www.nicovideo.jp/watch/sm42224358`,vocadbQuery:`ラビットホール DECO*27, tepe, OTOIRO feat. 初音ミク`,coverUrl:``,vocadbId:500519},{id:`vocadb-150952-song`,title:`帝国少女`,producer:`R Sound Design`,artistString:`R Sound Design feat. 初音ミク Append (Sweet)`,vocaloids:[`miku`],preference:5,publishDate:`2017-03-09`,views:5610854,nicoUrl:`http://www.nicovideo.jp/watch/sm30788596`,vocadbQuery:`帝国少女 R Sound Design feat. 初音ミク Append (Sweet)`,coverUrl:``,vocadbId:150952},{id:`vocadb-197929-song`,title:`少女レイ`,producer:`みきとP`,artistString:`みきとP feat. 初音ミク Append (Dark)`,vocaloids:[`miku`],preference:5,publishDate:`2018-07-17`,views:5773694,nicoUrl:`http://www.nicovideo.jp/watch/sm33546451`,vocadbQuery:`少女レイ みきとP feat. 初音ミク Append (Dark)`,coverUrl:``,vocadbId:197929},{id:`vocadb-38916-song`,title:`妄想税`,producer:`DECO*27, kous`,artistString:`DECO*27, kous feat. 初音ミク`,vocaloids:[`miku`],preference:9,publishDate:`2013-09-07`,views:5522944,nicoUrl:`http://www.nicovideo.jp/watch/sm21764582`,vocadbQuery:`妄想税 DECO*27, kous feat. 初音ミク`,coverUrl:``,vocadbId:38916},{id:`vocadb-7801-calc`,title:`Calc.`,producer:`ジミーサムP`,artistString:`ジミーサムP feat. 初音ミク`,vocaloids:[`miku`],preference:0,publishDate:`2010-08-11`,views:5521272,nicoUrl:`http://www.nicovideo.jp/watch/sm12050471`,vocadbQuery:`Calc. ジミーサムP feat. 初音ミク`,coverUrl:``,vocadbId:7801},{id:`vocadb-18479-song`,title:`独りんぼエンヴィー`,producer:`koyori`,artistString:`koyori feat. 初音ミク Append (Dark)`,vocaloids:[`miku`],preference:5,publishDate:`2012-11-29`,views:5455294,nicoUrl:`http://www.nicovideo.jp/watch/sm19466301`,vocadbQuery:`独りんぼエンヴィー koyori feat. 初音ミク Append (Dark)`,coverUrl:``,vocadbId:18479},{id:`vocadb-7319-1925`,title:`1925`,producer:`T-POCKET, 藤堂夜宵`,artistString:`T-POCKET, 藤堂夜宵 feat. 初音ミク`,vocaloids:[`miku`],preference:0,publishDate:`2009-10-05`,views:5387297,nicoUrl:`http://www.nicovideo.jp/watch/sm8430328`,vocadbQuery:`1925 T-POCKET, 藤堂夜宵 feat. 初音ミク`,coverUrl:``,vocadbId:7319},{id:`vocadb-248865-song`,title:`ジェヘナ`,producer:`wotaku, ANGL`,artistString:`wotaku, ANGL feat. 初音ミク`,vocaloids:[`miku`],preference:6,publishDate:`2019-08-09`,views:5574565,nicoUrl:`http://www.nicovideo.jp/watch/sm35507640`,vocadbQuery:`ジェヘナ wotaku, ANGL feat. 初音ミク`,coverUrl:``,vocadbId:248865},{id:`vocadb-153260-song`,title:`彗星ハネムーン`,producer:`ナユタン星人`,artistString:`ナユタン星人 feat. 初音ミク`,vocaloids:[`miku`],preference:0,publishDate:`2017-04-06`,views:5340601,nicoUrl:`http://www.nicovideo.jp/watch/sm30978393`,vocadbQuery:`彗星ハネムーン ナユタン星人 feat. 初音ミク`,coverUrl:``,vocadbId:153260},{id:`vocadb-306287-1000`,title:`1000年生きてる`,producer:`いよわ`,artistString:`いよわ feat. 初音ミク`,vocaloids:[`miku`],preference:10,publishDate:`2020-12-11`,views:5840942,nicoUrl:`http://www.nicovideo.jp/watch/sm37944844`,vocadbQuery:`1000年生きてる いよわ feat. 初音ミク`,coverUrl:``,vocadbId:306287},{id:`vocadb-377317-song`,title:`アイデンティティ`,producer:`Kanaria`,artistString:`Kanaria feat. V3 GUMI (English), 初音ミク V4X (Dark)`,vocaloids:[`miku`,`gumi`],preference:6,publishDate:`2022-01-09`,views:5198983,nicoUrl:`http://www.nicovideo.jp/watch/sm39875801`,vocadbQuery:`アイデンティティ Kanaria feat. V3 GUMI (English), 初音ミク V4X (Dark)`,coverUrl:``,vocadbId:377317},{id:`vocadb-24149-song`,title:`ブリキノダンス`,producer:`日向電工`,artistString:`日向電工 feat. 初音ミク`,vocaloids:[`miku`],preference:5,publishDate:`2013-03-10`,views:5205380,nicoUrl:`http://www.nicovideo.jp/watch/sm20296308`,vocadbQuery:`ブリキノダンス 日向電工 feat. 初音ミク`,coverUrl:``,vocadbId:24149},{id:`vocadb-35603-song`,title:`ビバハピ`,producer:`Mitchie M`,artistString:`Mitchie M feat. 初音ミク`,vocaloids:[`miku`],preference:5,publishDate:`2013-07-26`,views:5066817,nicoUrl:`http://www.nicovideo.jp/watch/sm21443197`,vocadbQuery:`ビバハピ Mitchie M feat. 初音ミク`,coverUrl:``,vocadbId:35603},{id:`vocadb-387848-song`,title:`魔法少女とチョコレゐト`,producer:`ピノキオピー`,artistString:`ピノキオピー feat. 初音ミク V4X (Dark)`,vocaloids:[`miku`],preference:0,publishDate:`2022-02-25`,views:5232662,nicoUrl:`http://www.nicovideo.jp/watch/sm40089113`,vocadbQuery:`魔法少女とチョコレゐト ピノキオピー feat. 初音ミク V4X (Dark)`,coverUrl:``,vocadbId:387848}],rin:[{id:`vocadb-185363-song`,title:`ロキ`,producer:`みきとP`,artistString:`みきとP feat. 鏡音リン V4X (Power)`,vocaloids:[`rin`],preference:9,publishDate:`2018-02-27`,views:10816971,nicoUrl:`http://www.nicovideo.jp/watch/sm32798041`,vocadbQuery:`ロキ みきとP feat. 鏡音リン V4X (Power)`,coverUrl:``,vocadbId:185363},{id:`vocadb-3022-song`,title:`炉心融解`,producer:`iroha(sasaki)`,artistString:`iroha(sasaki) feat. 鏡音リン`,vocaloids:[`rin`],preference:10,publishDate:`2008-12-19`,views:10717763,nicoUrl:`http://www.nicovideo.jp/watch/sm8089993`,vocadbQuery:`炉心融解 iroha(sasaki) feat. 鏡音リン`,coverUrl:``,vocadbId:3022},{id:`vocadb-19094-song`,title:`ロストワンの号哭`,producer:`Neru`,artistString:`Neru feat. 鏡音リン Append (Power)`,vocaloids:[`rin`],preference:9,publishDate:`2013-03-04`,views:10544338,nicoUrl:`http://www.nicovideo.jp/watch/sm20244918`,vocadbQuery:`ロストワンの号哭 Neru feat. 鏡音リン Append (Power)`,coverUrl:``,vocadbId:19094},{id:`vocadb-15785-song`,title:`いーあるふぁんくらぶ`,producer:`みきとP`,artistString:`みきとP feat. GUMI, 鏡音リン`,vocaloids:[`rin`,`gumi`],preference:8,publishDate:`2012-08-15`,views:8416215,nicoUrl:`http://www.nicovideo.jp/watch/sm18623327`,vocadbQuery:`いーあるふぁんくらぶ みきとP feat. GUMI, 鏡音リン`,coverUrl:`/covers/yi-er-fanclub.webp`,vocadbId:15785},{id:`vocadb-192291-song`,title:`劣等上等`,producer:`Giga`,artistString:`Giga feat. 鏡音リン, 鏡音レン`,vocaloids:[`rin`,`len`],preference:10,publishDate:`2018-07-13`,views:7821061,nicoUrl:`http://www.nicovideo.jp/watch/sm33510542`,vocadbQuery:`劣等上等 Giga feat. 鏡音リン, 鏡音レン`,coverUrl:``,vocadbId:192291},{id:`vocadb-4129-song`,title:`メランコリック`,producer:`Junky`,artistString:`Junky feat. 鏡音リン`,vocaloids:[`rin`],preference:0,publishDate:`2010-04-19`,views:6324270,nicoUrl:`http://www.nicovideo.jp/watch/sm10444862`,vocadbQuery:`メランコリック Junky feat. 鏡音リン`,coverUrl:``,vocadbId:4129},{id:`vocadb-555-song`,title:`東京テディベア`,producer:`Neru, おればななP`,artistString:`Neru, おればななP feat. 鏡音リン Append (Sweet), 鏡音リン`,vocaloids:[`rin`],preference:9,publishDate:`2011-08-14`,views:6108454,nicoUrl:`http://www.nicovideo.jp/watch/sm15308214`,vocadbQuery:`東京テディベア Neru, おればななP feat. 鏡音リン Append (Sweet), 鏡音リン`,coverUrl:``,vocadbId:555},{id:`vocadb-8251-song`,title:`インビジブル`,producer:`kemu`,artistString:`kemu feat. GUMI, 鏡音リン Append (Power)`,vocaloids:[`rin`,`gumi`],preference:6,publishDate:`2011-12-20`,views:6009624,nicoUrl:`http://www.nicovideo.jp/watch/sm16474954`,vocadbQuery:`インビジブル kemu feat. GUMI, 鏡音リン Append (Power)`,coverUrl:``,vocadbId:8251}],len:[{id:`vocadb-192291-song`,title:`劣等上等`,producer:`Giga`,artistString:`Giga feat. 鏡音リン, 鏡音レン`,vocaloids:[`rin`,`len`],preference:10,publishDate:`2018-07-13`,views:7821061,nicoUrl:`http://www.nicovideo.jp/watch/sm33510542`,vocadbQuery:`劣等上等 Giga feat. 鏡音リン, 鏡音レン`,coverUrl:``,vocadbId:192291},{id:`vocadb-127169-song`,title:`脱法ロック`,producer:`Neru`,artistString:`Neru feat. 鏡音レン V4X (Power)`,vocaloids:[`len`],preference:7,publishDate:`2016-06-19`,views:7189833,nicoUrl:`http://www.nicovideo.jp/watch/sm29081909`,vocadbQuery:`脱法ロック Neru feat. 鏡音レン V4X (Power)`,coverUrl:``,vocadbId:127169},{id:`vocadb-449282-song`,title:`ラヴィ`,producer:`すりぃ`,artistString:`すりぃ feat. 鏡音レン V4X (Power)`,vocaloids:[`len`],preference:5,publishDate:`2022-10-29`,views:6363892,nicoUrl:`http://www.nicovideo.jp/watch/sm41295783`,vocadbQuery:`ラヴィ すりぃ feat. 鏡音レン V4X (Power)`,coverUrl:``,vocadbId:449282},{id:`vocadb-280522-long-ver`,title:`テレキャスタービーボーイ (long ver.)`,producer:`すりぃ`,artistString:`すりぃ feat. 鏡音レン V4X (Power)`,vocaloids:[`len`],preference:8,publishDate:`2020-05-01`,views:6293023,nicoUrl:`http://www.nicovideo.jp/watch/sm37507315`,vocadbQuery:`テレキャスタービーボーイ (long ver.) すりぃ feat. 鏡音レン V4X (Power)`,coverUrl:``,vocadbId:280522},{id:`vocadb-229552-long-ver`,title:`エゴロック(long ver.)`,producer:`すりぃ`,artistString:`すりぃ feat. 鏡音レン V4X (Power)`,vocaloids:[`len`],preference:8,publishDate:`2021-09-06`,views:5772031,nicoUrl:`http://www.nicovideo.jp/watch/sm39300654`,vocadbQuery:`エゴロック(long ver.) すりぃ feat. 鏡音レン V4X (Power)`,coverUrl:``,vocadbId:229552},{id:`vocadb-1890-song`,title:`パラジクロロベンゼン`,producer:`オワタP`,artistString:`オワタP feat. 鏡音レン`,vocaloids:[`len`],preference:0,publishDate:`2009-09-19`,views:5494452,nicoUrl:`http://www.nicovideo.jp/watch/sm8269164`,vocadbQuery:`パラジクロロベンゼン オワタP feat. 鏡音レン`,coverUrl:``,vocadbId:1890},{id:`vocadb-1949-song`,title:`右肩の蝶`,producer:`のりぴー`,artistString:`のりぴー feat. 鏡音レン`,vocaloids:[`len`],preference:0,publishDate:`2009-05-03`,views:5491664,nicoUrl:`http://www.nicovideo.jp/watch/sm6928368`,vocadbQuery:`右肩の蝶 のりぴー feat. 鏡音レン`,coverUrl:``,vocadbId:1949},{id:`vocadb-18718-o-t-n`,title:`ギガンティックO.T.N`,producer:`Giga`,artistString:`Giga feat. 鏡音レン Append (Power)`,vocaloids:[`len`],preference:7,publishDate:`2012-12-08`,views:5244053,nicoUrl:`http://www.nicovideo.jp/watch/sm19532707`,vocadbQuery:`ギガンティックO.T.N Giga feat. 鏡音レン Append (Power)`,coverUrl:``,vocadbId:18718},{id:`vocadb-1358-song`,title:`悪ノ召使`,producer:`mothy`,artistString:`mothy feat. 鏡音レン`,vocaloids:[`len`],preference:9,publishDate:`2008-04-29`,views:5180154,nicoUrl:`http://www.nicovideo.jp/watch/sm3133304`,vocadbQuery:`悪ノ召使 mothy feat. 鏡音レン`,coverUrl:``,vocadbId:1358}],luka:[{id:`vocadb-20-song`,title:`ワールズエンド・ダンスホール`,producer:`wowaka`,artistString:`wowaka feat. 初音ミク, 巡音ルカ`,vocaloids:[`miku`,`luka`],preference:8,publishDate:`2010-05-18`,views:16058654,nicoUrl:`http://www.nicovideo.jp/watch/sm10759623`,vocadbQuery:`ワールズエンド・ダンスホール wowaka feat. 初音ミク, 巡音ルカ`,coverUrl:``,vocadbId:20},{id:`vocadb-3129-song`,title:`ダブルラリアット `,producer:`アゴアニキ`,artistString:`アゴアニキ feat. 巡音ルカ`,vocaloids:[`luka`],preference:9,publishDate:`2009-02-05`,views:8734341,nicoUrl:`http://www.nicovideo.jp/watch/nm6049209`,vocadbQuery:`ダブルラリアット  アゴアニキ feat. 巡音ルカ`,coverUrl:``,vocadbId:3129},{id:`vocadb-3177-song`,title:`ハッピーシンセサイザ`,producer:`EasyPop`,artistString:`EasyPop feat. 巡音ルカ, GUMI`,vocaloids:[`luka`,`gumi`],preference:6,publishDate:`2010-11-22`,views:8042119,nicoUrl:`http://www.nicovideo.jp/watch/sm12825985`,vocadbQuery:`ハッピーシンセサイザ EasyPop feat. 巡音ルカ, GUMI`,coverUrl:``,vocadbId:3177},{id:`vocadb-1435-song`,title:`ルカルカ★ナイトフィーバー`,producer:`samfree`,artistString:`samfree feat. 巡音ルカ`,vocaloids:[`luka`],preference:7,publishDate:`2009-02-12`,views:6660230,nicoUrl:`http://www.nicovideo.jp/watch/sm6119955`,vocadbQuery:`ルカルカ★ナイトフィーバー samfree feat. 巡音ルカ`,coverUrl:``,vocadbId:1435},{id:`vocadb-1360-just-be-friends`,title:`Just Be Friends`,producer:`Dixie Flatline`,artistString:`Dixie Flatline feat. 巡音ルカ`,vocaloids:[`luka`],preference:0,publishDate:`2009-07-04`,views:5549358,nicoUrl:`http://www.nicovideo.jp/watch/sm7528841`,vocadbQuery:`Just Be Friends Dixie Flatline feat. 巡音ルカ`,coverUrl:``,vocadbId:1360}],gumi:[{id:`vocadb-368-song`,title:`マトリョシカ`,producer:`ハチ`,artistString:`ハチ feat. 初音ミク, GUMI`,vocaloids:[`miku`,`gumi`],preference:9,publishDate:`2010-08-19`,views:15412674,nicoUrl:`http://www.nicovideo.jp/watch/sm11809611`,vocadbQuery:`マトリョシカ ハチ feat. 初音ミク, GUMI`,coverUrl:``,vocadbId:368},{id:`vocadb-1381-song`,title:`モザイクロール`,producer:`DECO*27`,artistString:`DECO*27 feat. GUMI`,vocaloids:[`gumi`],preference:8,publishDate:`2010-07-15`,views:13236562,nicoUrl:`http://www.nicovideo.jp/watch/sm11398357`,vocadbQuery:`モザイクロール DECO*27 feat. GUMI`,coverUrl:``,vocadbId:1381},{id:`vocadb-2356-song`,title:`天ノ弱`,producer:`164`,artistString:`164 feat. GUMI`,vocaloids:[`gumi`],preference:9,publishDate:`2011-05-28`,views:11712636,nicoUrl:`http://www.nicovideo.jp/watch/sm14583646`,vocadbQuery:`天ノ弱 164 feat. GUMI`,coverUrl:``,vocadbId:2356},{id:`vocadb-42676-song`,title:`ドーナツホール`,producer:`ハチ`,artistString:`ハチ feat. GUMI`,vocaloids:[`gumi`],preference:8,publishDate:`2013-10-28`,views:11701869,nicoUrl:`http://www.nicovideo.jp/watch/sm22138447`,vocadbQuery:`ドーナツホール ハチ feat. GUMI`,coverUrl:``,vocadbId:42676},{id:`vocadb-17189-song`,title:`脳漿炸裂ガール`,producer:`れるりり`,artistString:`れるりり feat. GUMI, 初音ミク`,vocaloids:[`miku`,`gumi`],preference:10,publishDate:`2012-03-13`,views:11266790,nicoUrl:`http://www.nicovideo.jp/watch/sm19133907`,vocadbQuery:`脳漿炸裂ガール れるりり feat. GUMI, 初音ミク`,coverUrl:``,vocadbId:17189},{id:`vocadb-2978-song`,title:`パンダヒーロー`,producer:`ハチ`,artistString:`ハチ feat. GUMI`,vocaloids:[`gumi`],preference:0,publishDate:`2010-11-14`,views:9306047,nicoUrl:`http://www.nicovideo.jp/watch/sm13386216`,vocadbQuery:`パンダヒーロー ハチ feat. GUMI`,coverUrl:``,vocadbId:2978},{id:`vocadb-68814-echo`,title:`ECHO`,producer:`Crusher, CIRCRUSH`,artistString:`Crusher, CIRCRUSH feat. V3 GUMI (English)`,vocaloids:[`gumi`],preference:5,publishDate:`2014-10-08`,views:9083740,nicoUrl:`http://www.nicovideo.jp/watch/sm24643818`,vocadbQuery:`ECHO Crusher, CIRCRUSH feat. V3 GUMI (English)`,coverUrl:``,vocadbId:68814},{id:`vocadb-290384-king`,title:`KING`,producer:`Kanaria`,artistString:`Kanaria feat. V3 GUMI (English)`,vocaloids:[`gumi`],preference:6,publishDate:`2020-08-02`,views:9055837,nicoUrl:`http://www.nicovideo.jp/watch/sm37287661`,vocadbQuery:`KING Kanaria feat. V3 GUMI (English)`,coverUrl:``,vocadbId:290384},{id:`vocadb-15785-song`,title:`いーあるふぁんくらぶ`,producer:`みきとP`,artistString:`みきとP feat. GUMI, 鏡音リン`,vocaloids:[`rin`,`gumi`],preference:8,publishDate:`2012-08-15`,views:8416215,nicoUrl:`http://www.nicovideo.jp/watch/sm18623327`,vocadbQuery:`いーあるふぁんくらぶ みきとP feat. GUMI, 鏡音リン`,coverUrl:`/covers/yi-er-fanclub.webp`,vocadbId:15785},{id:`vocadb-3177-song`,title:`ハッピーシンセサイザ`,producer:`EasyPop`,artistString:`EasyPop feat. 巡音ルカ, GUMI`,vocaloids:[`luka`,`gumi`],preference:6,publishDate:`2010-11-22`,views:8042119,nicoUrl:`http://www.nicovideo.jp/watch/sm12825985`,vocadbQuery:`ハッピーシンセサイザ EasyPop feat. 巡音ルカ, GUMI`,coverUrl:``,vocadbId:3177},{id:`vocadb-1268-song`,title:`弱虫モンブラン`,producer:`DECO*27`,artistString:`DECO*27 feat. GUMI`,vocaloids:[`gumi`],preference:9,publishDate:`2010-04-14`,views:7302483,nicoUrl:`http://www.nicovideo.jp/watch/sm10393864`,vocadbQuery:`弱虫モンブラン DECO*27 feat. GUMI`,coverUrl:``,vocadbId:1268},{id:`vocadb-184133-song`,title:`だれかの心臓になれたなら`,producer:`ユリイ・カノン`,artistString:`ユリイ・カノン feat. GUMI`,vocaloids:[`gumi`],preference:8,publishDate:`2018-02-12`,views:7069538,nicoUrl:`http://www.nicovideo.jp/watch/sm32727744`,vocadbQuery:`だれかの心臓になれたなら ユリイ・カノン feat. GUMI`,coverUrl:``,vocadbId:184133},{id:`vocadb-11807-song`,title:`セツナトリップ`,producer:`Last Note., ラスノ, Last Note. T`,artistString:`Last Note., ラスノ, Last Note. T feat. V3 GUMI (Power)`,vocaloids:[`gumi`],preference:0,publishDate:`2012-05-03`,views:6706205,nicoUrl:`http://www.nicovideo.jp/watch/sm17720979`,vocadbQuery:`セツナトリップ Last Note., ラスノ, Last Note. T feat. V3 GUMI (Power)`,coverUrl:``,vocadbId:11807},{id:`vocadb-8251-song`,title:`インビジブル`,producer:`kemu`,artistString:`kemu feat. GUMI, 鏡音リン Append (Power)`,vocaloids:[`rin`,`gumi`],preference:6,publishDate:`2011-12-20`,views:6009624,nicoUrl:`http://www.nicovideo.jp/watch/sm16474954`,vocadbQuery:`インビジブル kemu feat. GUMI, 鏡音リン Append (Power)`,coverUrl:``,vocadbId:8251},{id:`vocadb-315198-song`,title:`エンヴィーベイビー`,producer:`Kanaria`,artistString:`Kanaria feat. V3 GUMI (English)`,vocaloids:[`gumi`],preference:0,publishDate:`2021-02-13`,views:6107434,nicoUrl:`http://www.nicovideo.jp/watch/sm38268550`,vocadbQuery:`エンヴィーベイビー Kanaria feat. V3 GUMI (English)`,coverUrl:``,vocadbId:315198},{id:`vocadb-404609-song`,title:`酔いどれ知らず`,producer:`Kanaria`,artistString:`Kanaria feat. V3 GUMI (English)`,vocaloids:[`gumi`],preference:6,publishDate:`2022-05-02`,views:5777996,nicoUrl:`http://www.nicovideo.jp/watch/sm40408445`,vocadbQuery:`酔いどれ知らず Kanaria feat. V3 GUMI (English)`,coverUrl:``,vocadbId:404609},{id:`vocadb-13615-song`,title:`地球最後の告白を`,producer:`kemu`,artistString:`kemu feat. GUMI`,vocaloids:[`gumi`],preference:6,publishDate:`2012-06-26`,views:5418674,nicoUrl:`http://www.nicovideo.jp/watch/sm18198019`,vocadbQuery:`地球最後の告白を kemu feat. GUMI`,coverUrl:``,vocadbId:13615},{id:`vocadb-23473-song`,title:`透明エレジー`,producer:`n-buna`,artistString:`n-buna feat. V3 GUMI (Power), V3 GUMI (Whisper)`,vocaloids:[`gumi`],preference:0,publishDate:`2013-02-19`,views:5334972,nicoUrl:`http://www.nicovideo.jp/watch/sm20132624`,vocadbQuery:`透明エレジー n-buna feat. V3 GUMI (Power), V3 GUMI (Whisper)`,coverUrl:``,vocadbId:23473},{id:`vocadb-377317-song`,title:`アイデンティティ`,producer:`Kanaria`,artistString:`Kanaria feat. V3 GUMI (English), 初音ミク V4X (Dark)`,vocaloids:[`miku`,`gumi`],preference:6,publishDate:`2022-01-09`,views:5198983,nicoUrl:`http://www.nicovideo.jp/watch/sm39875801`,vocadbQuery:`アイデンティティ Kanaria feat. V3 GUMI (English), 初音ミク V4X (Dark)`,coverUrl:``,vocadbId:377317}],teto:[{id:`vocadb-610187-song`,title:`メズマライザー`,producer:`サツキ`,artistString:`サツキ feat. 初音ミク V4X (Original), 重音テトSV`,vocaloids:[`miku`,`teto`],preference:7,publishDate:`2024-04-27`,views:10898268,nicoUrl:`http://www.nicovideo.jp/watch/sm43708803`,vocadbQuery:`メズマライザー サツキ feat. 初音ミク V4X (Original), 重音テトSV`,coverUrl:``,vocadbId:610187},{id:`vocadb-557307-song`,title:`オーバーライド`,producer:`吉田夜世`,artistString:`吉田夜世 feat. 重音テトSV`,vocaloids:[`teto`],preference:6,publishDate:`2023-11-29`,views:6833493,nicoUrl:`http://www.nicovideo.jp/watch/sm43083649`,vocadbQuery:`オーバーライド 吉田夜世 feat. 重音テトSV`,coverUrl:``,vocadbId:557307},{id:`vocadb-520007-song`,title:`人マニア`,producer:`原口沙輔`,artistString:`原口沙輔 feat. 重音テト`,vocaloids:[`teto`],preference:9,publishDate:`2023-08-06`,views:6433273,nicoUrl:`http://www.nicovideo.jp/watch/sm42585649`,vocadbQuery:`人マニア 原口沙輔 feat. 重音テト`,coverUrl:``,vocadbId:520007}],ia:[{id:`vocadb-65861-song`,title:`アスノヨゾラ哨戒班`,producer:`Orangestar`,artistString:`Orangestar feat. IA`,vocaloids:[`ia`],preference:8,publishDate:`2014-08-19`,views:13025719,nicoUrl:`http://www.nicovideo.jp/watch/sm24276234`,vocadbQuery:`アスノヨゾラ哨戒班 Orangestar feat. IA`,coverUrl:``,vocadbId:65861},{id:`vocadb-11219-song`,title:`六兆年と一夜物語`,producer:`kemu`,artistString:`kemu feat. IA`,vocaloids:[`ia`],preference:8,publishDate:`2012-04-11`,views:12061671,nicoUrl:`http://www.nicovideo.jp/watch/sm17520775`,vocadbQuery:`六兆年と一夜物語 kemu feat. IA`,coverUrl:``,vocadbId:11219},{id:`vocadb-14484-song`,title:`チルドレンレコード`,producer:`じん`,artistString:`じん feat. IA`,vocaloids:[`ia`],preference:6,publishDate:`2012-07-21`,views:7930151,nicoUrl:`http://www.nicovideo.jp/watch/sm18406343`,vocadbQuery:`チルドレンレコード じん feat. IA`,coverUrl:``,vocadbId:14484},{id:`vocadb-141339-daybreak-frontline`,title:`DAYBREAK FRONTLINE`,producer:`Orangestar`,artistString:`Orangestar feat. IA`,vocaloids:[`ia`],preference:6,publishDate:`2016-12-03`,views:7943087,nicoUrl:`http://www.nicovideo.jp/watch/sm30156654`,vocadbQuery:`DAYBREAK FRONTLINE Orangestar feat. IA`,coverUrl:``,vocadbId:141339},{id:`vocadb-25896-song`,title:`ロスタイムメモリー`,producer:`じん`,artistString:`じん feat. IA`,vocaloids:[`ia`],preference:6,publishDate:`2013-03-29`,views:6557832,nicoUrl:`http://www.nicovideo.jp/watch/sm20470051`,vocadbQuery:`ロスタイムメモリー じん feat. IA`,coverUrl:``,vocadbId:25896},{id:`vocadb-23087-song`,title:`夜咄ディセイブ`,producer:`じん`,artistString:`じん feat. IA`,vocaloids:[`ia`],preference:10,publishDate:`2013-02-17`,views:6511496,nicoUrl:`http://www.nicovideo.jp/watch/sm20116702`,vocadbQuery:`夜咄ディセイブ じん feat. IA`,coverUrl:``,vocadbId:23087},{id:`vocadb-28648-song`,title:`サマータイムレコード`,producer:`じん`,artistString:`じん feat. IA`,vocaloids:[`ia`],preference:6,publishDate:`2013-05-29`,views:5971600,nicoUrl:`http://www.nicovideo.jp/watch/sm21737751`,vocadbQuery:`サマータイムレコード じん feat. IA`,coverUrl:``,vocadbId:28648}],flower:[{id:`vocadb-199209-song`,title:`ベノム`,producer:`かいりきベア`,artistString:`かいりきベア feat. v flower`,vocaloids:[`flower`],preference:9,publishDate:`2018-08-02`,views:10871195,nicoUrl:`http://www.nicovideo.jp/watch/sm33624822`,vocadbQuery:`ベノム かいりきベア feat. v flower`,coverUrl:``,vocadbId:199209},{id:`vocadb-135628-song`,title:`シャルル`,producer:`バルーン`,artistString:`バルーン feat. v flower`,vocaloids:[`flower`],preference:10,publishDate:`2016-10-12`,views:9202748,nicoUrl:`http://www.nicovideo.jp/watch/sm29822304`,vocadbQuery:`シャルル バルーン feat. v flower`,coverUrl:``,vocadbId:135628},{id:`vocadb-365108-song`,title:`ロウワー`,producer:`ぬゆり`,artistString:`ぬゆり feat. v4 flower`,vocaloids:[`flower`],preference:7,publishDate:`2021-10-31`,views:9113300,nicoUrl:`http://www.nicovideo.jp/watch/sm39608927`,vocadbQuery:`ロウワー ぬゆり feat. v4 flower`,coverUrl:``,vocadbId:365108},{id:`vocadb-278267-song`,title:`グッバイ宣言`,producer:`Chinozo`,artistString:`Chinozo feat. v flower`,vocaloids:[`flower`],preference:8,publishDate:`2020-04-13`,views:5888319,nicoUrl:`http://www.nicovideo.jp/watch/sm36668789`,vocadbQuery:`グッバイ宣言 Chinozo feat. v flower`,coverUrl:``,vocadbId:278267},{id:`vocadb-150978-song`,title:`雨とペトラ`,producer:`バルーン`,artistString:`バルーン feat. v flower`,vocaloids:[`flower`],preference:7,publishDate:`2017-03-09`,views:5195766,nicoUrl:`http://www.nicovideo.jp/watch/sm30789907`,vocadbQuery:`雨とペトラ バルーン feat. v flower`,coverUrl:``,vocadbId:150978}]};function Au(){let e=new Set;return Object.values(ku).forEach(t=>{t.forEach(t=>{e.add(t.vocadbId||t.id)})}),e.size}function ju({selectedCharacterId:e=`miku`,onOpenCharacter:t,onOpenAllSongs:n}){let[r,i]=(0,S.useState)(Math.max(0,Ou.findIndex(t=>t.id===e))),[a,o]=(0,S.useState)(null);Ou[r];let s=Ou[a??r],c=(0,S.useMemo)(()=>Au(),[]),l=(0,S.useCallback)(e=>{i(t=>(t+e+Ou.length)%Ou.length)},[]),u=(0,S.useCallback)((e=Ou[r])=>{if(t){t(e.id);return}console.log(`open detail page later`,e)},[t,r]);(0,S.useEffect)(()=>{let e=e=>{e.key===`ArrowDown`&&(e.preventDefault(),l(1)),e.key===`ArrowUp`&&(e.preventDefault(),l(-1)),e.key===`Enter`&&(e.preventDefault(),u())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[u,l]);let d=(0,S.useMemo)(()=>Ou.map((e,t)=>(0,V.jsx)(Du,{arcOffset:Math.round(Math.sin(t/Math.max(1,Ou.length-1)*Math.PI)*-42),character:e,index:t,selected:r===t,previewed:a===t,songCount:(ku[e.id]||[]).length,onPreview:()=>o(t),onPreviewEnd:()=>o(null),onSelect:()=>{i(t),u(e)}},e.id)),[u,a,r]);return(0,V.jsxs)(`main`,{className:`relative h-screen w-screen min-w-[1180px] overflow-hidden font-['Arial','Noto_Sans_KR',sans-serif] text-white`,style:{"--selected-color":s.color,"--selected-accent":s.accentColor},children:[(0,V.jsx)(Tu,{}),(0,V.jsx)(`div`,{className:`absolute inset-0 bg-[linear-gradient(90deg,rgba(0,54,79,0.15),rgba(0,0,0,0)_45%,rgba(255,255,255,0.18))]`}),(0,V.jsxs)(X.section,{className:`absolute bottom-[6.9rem] left-20 top-6 z-20 flex w-[48%] flex-col`,initial:!1,children:[(0,V.jsxs)(`div`,{className:`mb-3 flex items-end gap-4`,children:[(0,V.jsx)(`div`,{className:`skew-badge bg-white px-6 py-1.5 text-lg font-black uppercase text-cyan-600 shadow-xl`,children:`Voice Index`}),(0,V.jsxs)(`button`,{type:`button`,className:`all-songs-button`,onClick:n,children:[`All Songs`,(0,V.jsx)(`span`,{children:c})]}),(0,V.jsx)(`div`,{className:`h-1 flex-1 bg-white/65 shadow-[0_0_18px_rgba(255,255,255,0.7)]`})]}),(0,V.jsx)(`div`,{className:`voice-menu-arc flex min-h-0 flex-1 flex-col gap-2 pb-2 pt-1`,children:d})]}),(0,V.jsx)(Cu,{character:s}),(0,V.jsxs)(`section`,{className:`absolute right-8 top-7 z-30 max-w-[33rem] text-right`,children:[(0,V.jsx)(X.p,{className:`text-lg font-black uppercase tracking-normal text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.35)]`,initial:{opacity:0,x:28},animate:{opacity:1,x:0},transition:{duration:.45,delay:.18},children:`♪ VOCALOID Signal Map`}),(0,V.jsx)(Nc,{mode:`wait`,children:(0,V.jsx)(X.p,{className:`glitch-label mt-2 text-base font-black text-white/95 drop-shadow-[0_2px_0_rgba(0,0,0,0.55)]`,initial:{opacity:0,y:-8,filter:`blur(4px)`},animate:{opacity:1,y:0,filter:`blur(0px)`},exit:{opacity:0,y:8,filter:`blur(3px)`},transition:{duration:.22},children:s.tagline},s.id)})]}),(0,V.jsxs)(X.section,{className:`absolute bottom-0 left-0 right-0 z-40`,initial:{y:120},animate:{y:0},transition:{delay:.45,duration:.55,ease:[.22,1,.36,1]},children:[(0,V.jsx)(`div`,{className:`h-7 bg-slate-950/38 backdrop-blur-sm`}),(0,V.jsxs)(`div`,{className:`relative flex h-[5.2rem] items-center overflow-hidden bg-[#ff35a8] px-9 shadow-[0_-10px_34px_rgba(0,0,0,0.2)]`,children:[(0,V.jsx)(`div`,{className:`absolute inset-y-0 left-0 w-2/3 bg-[linear-gradient(110deg,rgba(255,255,255,0.22),transparent_38%,rgba(0,0,0,0.12)_39%,transparent_41%)]`}),(0,V.jsx)(`h1`,{className:`relative text-5xl font-black uppercase tracking-normal text-white drop-shadow-[0_4px_0_rgba(130,0,91,0.55)]`,children:`VOICE SELECT`}),(0,V.jsx)(Nc,{mode:`wait`,children:(0,V.jsxs)(X.div,{className:`relative ml-auto text-right`,initial:{opacity:0,x:36},animate:{opacity:1,x:0},exit:{opacity:0,x:-20},transition:{duration:.25},children:[(0,V.jsx)(`p`,{className:`text-3xl font-black uppercase text-white drop-shadow-[0_3px_0_rgba(94,0,71,0.5)]`,children:s.displayName}),(0,V.jsx)(`p`,{className:`text-sm font-black uppercase text-white/85`,children:s.shortDescription})]},s.id)})]})]}),(0,V.jsxs)(X.div,{className:`absolute bottom-[6.65rem] right-8 z-50 flex items-center gap-3`,initial:{opacity:0,x:28},animate:{opacity:1,x:0},transition:{delay:.75,duration:.4},children:[(0,V.jsx)(`kbd`,{className:`hint-key`,children:`Esc`}),(0,V.jsx)(`span`,{className:`hint-label`,children:`Back`}),(0,V.jsx)(`kbd`,{className:`hint-key`,children:`Enter`}),(0,V.jsx)(`span`,{className:`hint-label`,children:`Select`})]})]})}var Mu={8394:{title:`千本桜`,nicoUrl:`http://www.nicovideo.jp/watch/sm15630734`,original:`大胆不敵にハイカラ革命　磊々落々反戦国家
日の丸印の二輪車転がし　悪霊退散　ICBM
環状線を走り抜けて　東奔西走なんのその
少年少女戦国無双　浮世の随に
千本桜　夜ニ紛レ　君ノ声モ届カナイヨ
此処は宴　鋼の檻 その断頭台で見下ろして
三千世界 常世之闇　嘆ク唄モ聞コエナイヨ
青藍の空　遥か彼方　その光線銃で打ち抜いて
百戦錬磨の見た目は将校　いったりきたりの花魁道中
アイツもコイツも皆で集まれ
聖者の行進　わんっ　つー　さん　しっ
禅定門を潜り抜けて　安楽浄土厄払い
きっと終幕は大団円　拍手の合間に
千本桜　夜ニ紛レ　君ノ声モ届カナイヨ
此処は宴　鋼の檻 その断頭台で見下ろして
三千世界 常世之闇　嘆ク唄モ聞コエナイヨ
希望の丘　遥か彼方　その閃光弾を打ち上げろ
環状線を走り抜けて　東奔西走なんのその
少年少女戦国無双　浮世の随に
千本桜　夜ニ紛レ　君ノ声モ届カナイヨ
此処は宴　鋼の檻 その断頭台を飛び降りて
千本桜　夜ニ紛レ　君が歌い僕は踊る
此処は宴　鋼の檻　さあ光線銃を撃ちまくれ`,korean:`대담무쌍하게 하이카라혁명 유쾌하고 명랑한 반전국가
일장기달린 이륜차굴려 악령퇴치 ICBM
환상선(순환선)을 빠져나와서 동분서주 문제없어
소년소녀 전국무쌍 덧없이 살아가
천 그루의 벛나무 밤에 뒤섞여 그대의 목소리도 닿지않아
여기는 연회장 강철의우리 그 단두대에서 내려다보며
삼천세계 영원한 어둠 한탄하는 노래도 들리지 않아
청람의하늘 아득한 저편 그 광선총으로 꿰뚫어줘
백전노장의 외관은 장군 왔다갔다하는 기녀들의 행진
저녀석도 이녀석도 모두 모여서
성자의 행려 원 투 셋 넷
선정문을 빠져나와서 극락정토의 액막이
분명 마지막은 대단원 박수의사이에
천 그루의 벛나무 밤에 뒤섞여 그대의 목소리도 닿지않아
여기는 연회장 강철의우리 그 단두대에서 내려다보며
삼천세계 영원한 어둠 한탄하는 노래도 들리지 않아
희망의언덕 아득한저편 그 섬광탄을 쏘아올려라
환상선(순환선)을 빠져나와서 동분서주 문제없어
소년소녀 전국무쌍 덧없이 살아가
천 그루의 벛나무 밤에 뒤섞여 그대의 목소리도 닿지않아
여기는 연회장 강철의우리 그 단두대에서 뛰어내려서
천 그루의 벛나무 밤에 뒤섞여 너는 노래하고 나는 춤을 춰
여기는 연회장 강철의 우리 자아 광선총을 마구쏘아라`},1355:{title:`みくみくにしてあげる♪【してやんよ】`,nicoUrl:`http://www.nicovideo.jp/watch/sm1097445`,original:`科学の限界を超えて私は来たんだよ
ネギはついてないけど出来れば欲しいな
あのね、早くパソコンに入れてよ
どうしたの？
パッケージずっと見つめてる
君のこと
みくみくにしてあげる
歌はまだね、頑張るから
みくみくにしてあげる
だからちょっと覚悟をしててよね
（してあげるから）
みくみくにしてやんよ
最後までね、頑張るから
みくみくにしてやんよ
だからちょっと油断をしてあげて
みくみくにしてあげる
世界中の誰、誰より
みくみくにしてあげる
だからもっと私に歌わせてね`,korean:`과학의 한계를 넘어서 나는 나오게 된 거야
파는 갖고 있지 않지만 된다면 있었으면 해
저기, 빨리 컴퓨터에 넣어줘
어떻게 된 거야?
패키지만 계속 보고 있네
너를
미쿠미쿠하게 해줄게
노래는 아직이야, 힘낼 테니까
미쿠미쿠하게 해줄게
그러니까 조금 각오하고 있어줘
(해줄 테니까)
미쿠미쿠하게 해줄 거야
마지막까지, 힘낼 테니까
미쿠미쿠하게 해줄 거야
그러니까 좀 방심하고 있어줘
미쿠미쿠하게 해줄게
세계 전체의 누구, 누구보다도
미쿠미쿠하게 해줄게
그러니까 좀 더 나에게 노래하게 해줘`},1322:{title:`メルト`,nicoUrl:`http://www.nicovideo.jp/watch/sm1715919`,original:`朝　目が覚めて
真っ先に思い浮かぶ 君のこと
思い切って　前髪を切った
「どうしたの？」って 聞かれたくて
ピンクのスカート　お花の髪飾り
さして　出かけるの
今日の私は かわいいのよ!
メルト　溶けてしまいそう
好きだなんて 絶対に言えない…
だけど　メルト 目もあわせられない
恋に恋なんてしないわ私
だって　君のことが …好きなの
天気予報が　ウソをついた
土砂降りの雨が降る
カバンに入れたままの オリタタミ傘
うれしくない ためいきを　ついた
そんなとき
「しょうがないから入ってやる」なんて
隣にいる　きみが笑う
恋に落ちる音がした
メルト　息が詰まりそう
君に触れてる右手が 震える
高鳴る胸 はんぶんこの傘
手を伸ばせば届く距離 どうしよう…！
想いよ　届け　君に
お願い　時間をとめて 泣きそうなの
でも嬉しくて 死んでしまうわ！
メルト　駅についてしまう…
もう会えない　近くて 遠いよ　だから
メルト　手をつないで 歩きたい！
もうバイバイしなくちゃいけないの？
今すぐ　私を 抱きしめて！
…なんてね`,korean:`아침에 눈을 뜨면
가장 먼저 떠오르는 너에 대한 것
과감하게 앞머리를 잘랐어
「어떻게 된 거야?」라고 듣고 싶어서
핑크빛 스커트 꽃모양 머리 장식
꽂고서 나가는 거야
오늘의 나는 귀여운 걸!
멜트 녹아버릴 것만 같아
좋아한다고 절대로 말할 수 없어…
하지만 멜트 눈도 마주칠 수 없어
사랑을 사랑하진 않아 나는
왜냐하면 네가 …좋은걸
일기예보가 거짓말을 했어
비가 억수같이 오는 걸
가방에 넣어두었던 접이식 우산
기쁘지 않은 걸 한숨을 쉬었어
바로 그 때
「어쩔 수 없네 들어가야겠어」라며
옆에 있는 네가 웃었어
사랑에 빠지는 소리가 났어
멜트 숨이 막혀오는 걸
너에게 닿고 있는 오른손이 떨리고 있어
두근거리는 가슴 반 씩 쓴 우산
손을 뻗으면 닿을 거리 어떡하지…!
마음아 닿아라 너에게
부탁이야 시간을 멈춰 줘 울 것 같아
하지만 기뻐서 죽을 것 같은 걸!
멜트 역에 도착해버려…
이제 만날 수 없어 가깝고도 멀어 그러니까
멜트 손을 잡고 걷고 싶어!
이제 바이바이 하지 않으면 안 되는 거야?
지금 바로 나를 끌어안아 줘!
…랄까`},20:{title:`ワールズエンド・ダンスホール`,nicoUrl:`http://www.nicovideo.jp/watch/sm10759623`,original:`冗談混じりの境界線上
階段のそのまた向こう
全然良いこともないし、ねえ
その手を引いてみようか？
散々躓いたダンスを、
そう、祭壇の上で踊るの？
呆然に目が眩んじゃうから
どうでしょう、一緒にここで！
甲高い声が部屋を埋めるよ
最低な意味を渦巻いて
当然、良いこともないし
さあ、思い切り吐き出そうか
「短い言葉で繋がる意味を
顔も合わせずに毛嫌う理由を
さがしても　さがしても　見つからないけど
はにかみながら怒ったって
目を伏せながら笑ったって
そんなの、どうせ、つまらないわ！」
ホップ・ステップで踊ろうか
世界の隅っこでワン・ツー
ちょっとクラッとしそうになる終末感を楽しんで
パッとフラッと消えちゃいそな
次の瞬間を残そうか
くるくるくるくるり　回る世界に酔う
傍観者だけの空間。レースを
最終電車に乗り込んで、
「全然良いこともないし、
ねえ、この手を引いてみようか？」
なんだかいつもと違う。運命の
いたずらを信じてみる。
散々躓いたダンスを、
そう、思い切り馬鹿にしようか
「つまらん動き繰り返す意味を
音に合わせて足を踏む 理由 わけ を
さがしても　さがしても　見つからないから
悲しいときに踊りたいの
泣きたいときに笑いたいの」
そんなわがまま疲れちゃうわ！
ポップにセンスを歌おうか
世界、俯いちゃう前に
キュッとしちゃった心の音をどうぞ。
まだまだ忘れないわ。
なんて綺麗な眺めなんでしょうか！
ここから見える風景
きっと何一つ変わらないから、
枯れた地面を這うの。
ホップ・ステップで踊ろうか
世界の隅っこでワン・ツー
ちょっとクラッとしそうになる終末感を楽しんで
パッとフラッと消えちゃいそな
次の瞬間を残そうか
さよなら、お元気で。
終わる世界に言う`,korean:`농담 섞인 경계선 위
계단의 저 너머에
온통 안 좋은 일들뿐이고, 저기
저 손을 잡아끌어 볼까?
발이 걸려 실패해버린 댄스를,
그래, 제단 위에서 추는 거야?
멍한 표정으로 눈이 풀려 버렸으니까
어때, 함께 여기에서!
새된 목소리가 방 안을 가득 메워
형편없는 의미를 포함한 채로
당연히 좋은 일 같은 건 없고
자, 마음껏 뱉어내볼까
「짧은 단어로 이어지는 의미를
얼굴도 마주치지 않으며 미워하는 이유를
찾아보아도 찾아보아도 찾을 수는 없지만
수줍어하며 화내 봤자
눈을 내리깔면서 웃어 봤자
그런 건, 어차피, 시시하다고!」
홉・스텝으로 춤을 춰볼까
세계의 구석에서 원・투
조금 아찔해질 것 같은 종말감을 즐겨 봐
팟하고 금세 사라질 것 같은
다음 순간을 남겨 볼까
빙글 빙글 빙글빙글 도는 세계에 취해
방관자만의 공간. 레이스의
마지막을 달리는 전차에 올라타고,
「영 좋은 일도 없고,
저기, 이 손을 잡아끌어 볼까?」
왠지 평소와는 달라. 운명의
장난을 믿어 보자.
발이 걸려 실패해버린 댄스를,
그래, 마음껏 조롱해볼까
「쓸데없는 움직임을 반복하는 의미를
소리에 맞춰서 발맞추는 이유를 사정을
찾아보아도 찾아보아도 찾을 수 없으니까
슬플 때 춤을 추고 싶어
울고 싶을 때 웃고 싶어」
그런 방자함에는, 지쳐버렸다고!
팝에 센스를 노래해 볼까
세계가, 고개를 숙이기 전에
꾹 눌러 놓았던 마음의 소리를, 부탁해
아직, 아직 잊지 않았어.
라니 얼마나 아름다운 광경일까!
여기에서 보이는 풍경
분명 무엇 하나 변하지 않으니까,
말라붙은 지면으로 기어가는 거야.
홉・스텝으로 춤을 춰볼까
세계의 구석에서 원・투
조금 아찔해질 것 같은 종말감을 즐겨 봐
팟하고 금세 사라질 것 같은
다음 순간을 남겨 볼까
안녕, 잘 지내.
끝나가는 세계에게 말해`},368:{title:`マトリョシカ`,nicoUrl:`http://www.nicovideo.jp/watch/sm11809611`,original:`1, 2, 3, 4
考え過ぎのメッセージ
誰に届くかも知らないで
きっと私はいつでもそう
継ぎ接ぎ狂ったマトリョシカ
頭痛が歌うパッケージ
いつまで経っても針は四時
誰も教えてくれないで
世界は逆さに回り出す
ああ、割れそうだ
記憶も全部投げ出して
ああ、知りたいな
深くまで
あのね、もっといっぱい舞って頂戴
カリンカ？マリンカ？弦を弾いて
こんな感情どうしようか？
ちょっと教えてくれないか？
感度良好 524
フロイト？ケロイド？鍵を叩いて
全部全部笑っちゃおうぜ
さっさと踊れよ馬鹿溜まり
てんで幼稚な手を叩こう
わざと狂った調子でほら
きっと私はどうでもいい
世界の温度が溶けていく
あなたと私でランデブー？ランデブー？ほらランデブー？
あらま飛んでったアバンチュール？
足取り歪んで 1, 2, 1, 2
ああ、吐きそうだ
私の全部受け止めて
ああ、その両手で
受け止めて
あのね、ちょっと聞いてよ大事なこと
カリンカ？マリンカ？頬を抓って
だってだって我慢できないの
もっと素敵な事をしよう？
痛い痛いなんて泣かないで
パレイド？マレイド？もっと叩いて
待ってなんて言って待って待って
たった一人になる前に
あなたと私でランデブー？ランデブー？ほらランデブー？
あらま飛んでったアバンチュール？
足取り歪んで 1, 2, 1, 2
yae yae
酔い潰せ
yae yae
歌い出せ
yae yae
今日もほら
継ぎ接ぎ狂ったマトリョシカ
ね、ね、ね、もっといっぱい舞って頂戴
カリンカ？マリンカ？弦を弾いて
こんな感情どうしようか？
ちょっと教えてくれないか？
感度良好 524
フロイト？ケロイド？鍵を叩いて
全部全部笑っちゃおうぜ
さっさと踊っていなくなれ
チュチュチュチュラルラ
タイヤーイヤーアーイヤッタッタ
チュチュチュチュラルラ
タイヤーイヤーアーイヤッタッタ`,korean:`1, 2, 3, 4
지나친 생각의 메시지
누구에게 가게 될지도 모르고
무조건 나는 언제라도 그렇게
기워져 미쳐버린 마트료시카
두통이 노래하는 패키지
얼마가 지나더라도 바늘은 4시
아무도 가르쳐 주지 않으며
세계는 거꾸로 돌기 시작해
아아, 깨질 것 같아
기억도 전부 던져버리고
아아, 알고 싶은걸
깊은 곳까지
저기, 좀 더 많이 춤을 춰줘
카린카? 마린카? 줄을 튕기고
이런 감정은 어떻게 하지?
조금 가르쳐 주지 않을래?
감도 양호 524
프로이트? 켈로이드? 건반을 두드리고
전부 전부 웃어버리자
빨리 춤을 추라고 멍청이들아
아주 유치한 손뼉을 쳐
일부러 미친 상태로 이봐
분명 나는 아무래도 좋은 걸
세계의 온도가 녹아가
당신과 나의 랑데부? 랑데부? 자 랑데부?
어머나 날아간 아방튀르?
발걸음이 뒤틀리고 1, 2, 1, 2
아아, 토할 것 같아
나의 전부를 받아들여 줘
아아, 그 손으로
받아들여 줘
저기, 잠깐만 들어 줘 중요한 거야
카린카? 마린카? 뺨을 꼬집고
역시 역시 참을 수가 없는 걸
더 멋진 일을 하는 게 어때?
아파 아파라며 울지말아 줘
퍼레이드? 마레이드? 더 두드리고
기다리라는 말을 하고 기다려 기다려
단 한 명이 되버리기 전에
당신과 나의 랑데부? 랑데부? 자 랑데부?
어머나 날아간 아방튀르?
발걸음이 뒤틀리고 1, 2, 1, 2
야이 야이
만취해서
야이 야이
노래를 불러
야이 야이
오늘도 봐
기워져 미쳐버린 마트료시카
저, 저, 저, 좀 더 많이 춤을 춰줘
카린카? 마린카? 줄을 튕기고
이런 감정은 어떻게 하지?
조금 가르쳐 주지 않을래?
감도 양호 524
프로이트? 켈로이드? 건반을 두드리고
전부 전부 웃어버리자
빠르게 춤을 추며 사라져버려
추추추추라루라
타이야아이야아아아이얏탓타
추추추추라루라
타이야아이야아아아이얏탓타`},164107:{title:`アンノウン・マザーグース`,nicoUrl:`http://www.nicovideo.jp/watch/sm31791630`,original:`あたしが愛を語るのなら　その眼には如何、映像る？
詞は有り余るばかり　無垢の音が流れてく
あなたが愛に塗れるまで　その色は幻だ
ひとりぼっち、音に呑まれれば　全世界共通の快楽さ
つまらない茫然に溺れる暮らし　誰もが彼をなぞる
繰り返す使い回しの歌に　また耳を塞いだ
あなたが愛を語るのなら　それを答えとするの？
目をつぶったふりをしてるなら　この曲で醒してくれ！
誰も知らぬ物語　思うばかり
壊れそうなくらいに　抱きしめて泣き踊った
見境無い感情論　許されるのならば
泣き出すことすらできないまま　呑み込んでった
張り裂けてしまいそうな心があるってこと、
叫ばせて！
世界があたしを拒んでも　今、愛の唄　歌わせてくれないかな
もう一回　誰も知らないその想い
この声に預けてみてもいいかな
あなたには僕が見えるか？
あなたには僕が見えるか？
ガラクタばかり　投げつけられてきたその背中
それでも好きと言えたなら
それでも好きを願えたら
ああ、あたしの全部に　その意味はあると――
ねえ、愛を語るのなら　今その胸には誰がいる
こころのはこを抉じ開けて　さあ、生き写しのあなた見せて？
あたしが愛になれるのなら　今その色は何色だ
孤独なんて記号では収まらない　心臓を抱えて生きてきたんだ！
ドッペルもどきが　其処いらに溢れた
挙句の果ての今日
ライラ　ライ　ライ
心失きそれを　生み出した奴等は
見切りをつけてもう
バイ　ババイ　バイ
残されたあなたが　この場所で今でも
涙を堪えてるの
如何して、如何して
あたしは知ってるわ
この場所はいつでも
あなたに守られてきたってこと！
痛みなどあまりにも慣れてしまった
何千回と巡らせ続けた　喜怒と哀楽
失えない喜びが　この世界にあるならば
手放すことすら出来ない哀しみさえ　あたしは
この心の中つまはじきにしてしまうのか？
それは、いやだ！
どうやって　この世界を愛せるかな
いつだって　転がり続けるんだろう
ねえ、いっそ
誰も気附かないその想い
この唄で明かしてみようと思うんだよ
あなたなら何を願うか
あなたなら何を望むか
軋んだ心が　誰より今を生きているの
あなたには僕が見えるか？
あなたには僕が見えるか？
それ、あたしの行く末を照らす灯なんだろう？
ねえ、あいをさけぶのなら
あたしはここにいるよ
ことばがありあまれどなお、
このゆめはつづいてく
あたしがあいをかたるのなら
そのすべてはこのうただ
だれもしらないこのものがたり
またくちずさんでしまったみたいだ`,korean:`내가 사랑을 이야기한다면 그 눈에는 어떻게, 보일까?
말은 남아돌 뿐이고 무구한 소리가 흘러가
당신이 사랑으로 얼룩질 때까지 그 색은 환상이야
혼자서, 소리에 삼켜지게 되면 전 세계 공통의 쾌락이야
시시한 망연에 빠져 살아 누구나 그를 따라해
되풀이되고 재사용되는 노래에 다시 귀를 막았어
당신이 사랑을 이야기한다면 그걸 답으로 정하는 거야?
눈감은 척 하고 있을 거라면 이 곡으로 눈을 떠줘!
아무도 모르는 이야기를 생각할 뿐
부서질 정도로 끌어안고 울며 춤췄어
분별없는 감정론이 허용된다면
우는 것조차 하지 못한 채로 삼켰어
부풀어 터져버릴 것만 같은 마음이 있다는 걸,
외치게 해줘!
세계가 나를 거부해도 지금, 사랑의 노래를 부르게 해주지 않을까
다시 한 번 아무도 모르는 그 마음을
이 목소리에 맡겨봐도 괜찮을까
당신에게는 내가 보일까?
당신에게는 내가 보일까?
잡동사니만 내던져왔던 그 뒷모습
그래도 좋다고 말한다면
그래도 좋아해줬으면 한다면
아아, 나의 모든 것에 그 의미는 있다고――
있잖아, 사랑을 이야기한다면 지금 그 가슴에는 누가 있어
마음의 상자를 억지로 열고 자, 있는 그대로의 당신을 보여줄래?
내가 사랑이 될 수 있다면 지금 그 색은 무슨 색이야
고독은 기호로는 진정시킬 수 없는 심장을 끌어안고 살아왔던 거야!
도플 같은 게 그 근처에 넘쳐흘렀어
결국에는 오늘
라이라 라이 라이
마음을 잃은 그것을 태어나게 한 녀석들은
단념하고서 이젠
바이 바바이 바이
남겨진 당신이 이 장소에서 지금도
눈물을 참고 있어
어째서, 어째서
나는 알고 있어
이 장소는 언제나
당신에게 지켜져 왔다는 걸!
아픔 같은 건 너무나 익숙해져버렸어
몇 천 번이나 맴돌던 희로와 애락
잃을 수 없는 행복이 이 세상에 있다고 한다면
손을 놓는 것조차 할 수 없는 슬픔조차도 나는
이 마음속에서 배척시켜버리는 걸까?
그건, 싫어!
어떻게 이 세상을 사랑할 수 있을까
언제나 계속해서 굴러가겠지
있잖아, 차라리
아무도 눈치 채지 못한 그 마음을
이 노래로 밝혀보자고 생각했어
당신이라면 무엇을 바랄까
당신이라면 무엇을 원할까
삐걱대는 마음이 누구보다 지금을 살아가고 있어
당신에게는 내가 보일까?
당신에게는 내가 보일까?
그건, 내 앞날을 비추는 등불이잖아?
있잖아, 사랑을 외칠 거라면
나는 여기에 있어
말이 남아돌더라도 여전히,
이 꿈은 이어져가
내가 사랑을 이야기한다면
그 모든 것은 이 노래야
아무도 모르는 이 이야기
다시 흥얼거려버린 것 같아`},1501:{title:`ローリンガール`,nicoUrl:`http://www.nicovideo.jp/watch/sm9714351`,original:`ロンリーガールはいつまでも　届かない夢見て
騒ぐ頭の中を掻き回して、掻き回して。
「問題ない。」と呟いて、言葉は失われた？
もう失敗、もう失敗。
間違い探しに終われば、また、回るの
もう一回、もう一回。
「私は今日も転がります。」と、
少女は言う　少女は言う
言葉に意味を奏でながら！
「もう良いかい？」
「まだですよ、まだまだ先は見えないので。息を止めるの、今。」
ローリンガールの成れの果て　届かない、向こうの色
重なる声と声を混ぜあわせて、混ぜあわせて。
「問題ない。」と呟いた言葉は失われた。
どうなったって良いんだってさ、
間違いだって起こしちゃおうと誘う、坂道。
もう一回、もう一回。
私をどうか転がしてと
少女は言う　少女は言う
無口に意味を重ねながら！
「もう良いかい？」
「もう少し、もうすぐ何か見えるだろうと。息を止めるの、今。」
もう一回、もう一回。
「私は今日も転がります。」と、
少女は言う　少女は言う
言葉に笑みを奏でながら！
「もう良いかい？もう良いよ。そろそろ君も疲れたろう、ね。」
息を止めるの、今。`,korean:`론리 걸은 언제까지나 닿지 않는 꿈을 꾸며
시끄러운 머리 속을 휘저어 어지럽혀, 휘저어 어지럽혀.
「문제없어.」라고 중얼거렸던, 말은 잃어버린 거야?
또 실패, 다시 실패.
틀린 것을 찾는 게 끝났다면, 다시, 도는 거야
다시 한 번, 다시 한 번.
「나는 오늘도 구르고 있어.」라고,
소녀는 말해 소녀는 말해
말의 의미를 연주하면서!
「이제 됐어?」
「아직이야, 아직 아직 앞은 보이지 않으니까. 숨을 멈추는 거야, 지금."
롤링 걸의 서글픈 최후 닿지 않는, 건너편의 색
겹치는 목소리와 목소리를 함께 섞어서, 함께 섞어서.
「문제없어.」라고 중얼거리던 말은 사라져 버렸어
어떻게 되어버리든 좋다며,
사고라도 일으켜 버리라며 유혹하는, 비탈길.
다시 한 번, 다시 한 번.
나를 어떻게든 굴려달라며
소녀는 말해 소녀는 말해
침묵의 의미를 쌓아올리면서!
「이제 됐어?」
「조금만 더, 곧 있으면 무언가가 보이게 될 테니까. 숨을 멈추는 거야, 지금.」
다시 한 번, 다시 한 번.
「나는 오늘도 구르고 있어.」라고,
소녀는 말해 소녀는 말해
말의 웃음을 연주하면서!
「이제 됐어? 이제 됐어. 이제 슬슬 너도 지친 것 같으니까, 말이야.」
숨을 멈추는 거야, 지금.`},1381:{title:`モザイクロール`,nicoUrl:`http://www.nicovideo.jp/watch/sm11398357`,original:`とある言葉が　君に突き刺さり
傷口から　漏れ出す液を
「愛」と形容してみた
思いやりの欠如と
形だけの交尾は
腐れ縁のキミと
アタシによく似ている
「それでも好き・・・。」
とか（笑）
愛したっていいじゃないか
縛り誰も触れないよう
これも運命じゃないか
消える消える　とある愛世
終わる頃には
君に飽いてるよ
愛か欲か分からず
放つことは何としようか
思いやりの欠如と
形だけの交尾は
腐れ縁のキミと
アタシによく似ている
それでもいいから
愛したっていうのですか？
しがみついて　藻掻くことを
殺したっていいじゃないか
キミが嫌う　アタシなんて
愛したっていいじゃないか
縛り誰も触れないよう
これも運命じゃないか
消える消える　とある愛世`,korean:`어떤 말이 너에게 와서 박히고
상처에서 새어나오는 액체를
「사랑」이라고 묘사해 봤어
배려의 결여와
무늬만 남아있는 교미는
악연인 너와
나 사이를 많이 닮아있어
「그래도 좋아….」
라던가 (웃음)
사랑한대도 괜찮지 않을까
묶어서 아무도 닿을 수 없도록
이것도 운명이 아닐까
사라져 사라져 어떤 사랑세계
끝날 무렵에는
너한테 질려 있어
사랑인지 욕심인지도 모른 채
발하는 건 뭐라고 해야 할까
배려의 결여와
무늬만 남아있는 교미는
악연인 너와
나 사이를 많이 닮아있어
그래도 좋으니까
사랑했다고 하는 겁니까?
매달리고 허우적대는 것을
목숨을 끊어도 되지 않을까
네가 싫어하는 나 따위는
사랑한대도 괜찮지 않을까
묶어서 아무도 닿을 수 없도록
이것도 운명이 아닐까
사라져 사라져 어떤 사랑세계`},65861:{title:`アスノヨゾラ哨戒班`,nicoUrl:`http://www.nicovideo.jp/watch/sm24276234`,original:`気分次第です僕は　敵を選んで戦う少年
叶えたい未来も無くて　夢に描かれるのを待ってた
そのくせ未来が怖くて　明日を嫌って過去に願って
もう如何しようも無くなって叫ぶんだ
明日よ明日よもう来ないでよって
そんな僕を置いて　月は沈み陽は昇る
けどその夜は違ったんだ　君は僕の手を
空へ舞う　世界の彼方　闇を照らす魁星
「君と僕もさ、また明日へ向かっていこう」
夢で終わってしまうのならば　昨日を変えさせて
なんて言わないから　また明日も君とこうやって　笑わせて
あれから世界は変わったって　本気で思ったって
期待したって変えようとしたって　未来は残酷で
それでもいつだって君と見ていた　世界は本当に綺麗だった
忘れてないさ　思い出せるように仕舞ってるの
君がいてもいなくても翔べるなんて妄想
独りじゃ歩くことさえ僕はしないまま藍色の風に吐いた幻想
壊してくれって願って踠いたって
願ったんなら叶えてしまえやって
Eh…　君は言って
また明日の夜に　逢いに行こうと思うが
どうかな君はいないかな
それでもいつまでも僕ら一つだから
またね　Sky Arrow　笑ってよう
未来を少しでも君といたいから叫ぼう
今日の日をいつか思い出せ　未来の僕ら`,korean:`기분을 따르는 나는 적을 골라 싸우는 소년
이루고 싶은 미래도 없어서 꿈에 그려지기를 기다렸어
그러면서도 미래가 무서워서 내일을 싫어하고 과거를 원하고
이제 어떻게 할 도리가 없어져 외치는 거야
내일아 내일아 이제 오지 말아줘
그런 나를 두고서 달은 지고 태양은 떠올라
하지만 그 밤은 달랐어 너는 나의 손을
하늘에 흩날리는 세계의 저편 어둠을 비추는 선구성
「너랑 나도 자, 다시 내일을 향하는 거야」
꿈으로 끝나버리는 것이라면 어제를 돌려줘
같은 건 말하지 않으니까 다시 내일도 너와 이렇게 웃게 해줘
그때부터 세계는 바뀌었다며 진심으로 생각해서
기대해왔다며 바꿔보려고 해도 미래는 잔혹하고
그래도 언제나 너와 함께 봤던 세계는 정말로 아름다웠어
잊지 않을 거야 기억이 날 수 있도록 끝내버리는 거야
네가 있어도 없어도 날 수 있다니 망상
혼자서는 걷는 것조차 나는 하지 않은 채로 남색의 바람에 내뿜은 환상
부숴달라며 바라고 안달하게 돼
바랐다면 이뤄 버리는 거야
Eh… 너는 말했어
내일 밤에 만나러 가자고 생각했는데
어떨까 너는 없는 걸까
그래도 언제까지나 우리들은 하나니까
또네 　Sky Arrow　웃어보자
미래를 조금이라도 너와 함께 있고 싶으니 외쳐
오늘은 언젠가 떠올려내자 미래의 우리들`},112085:{title:`ゴーストルール`,nicoUrl:`http://www.nicovideo.jp/watch/sm27965309`,original:`どうだっていい言を　嘘って吐いて戻れない
時効なんてやってこない　奪ったように奪われて
今日だって叶わない　思ったように騙せない
腐っている僕には　腐ったものが理解らない
おいでココまで　捨てい
「隠して仕舞ったんだ」
メーデー　僕と判っても　もう抱き締めなくて易々んだよ
メーデー　僕が解ったら　もう一度嘲笑ってくれるかな
マボロシだって知るんだよ
嘘憑きだって知るんだよ　ネェ
NO だって言う筈が　キョドって YES を声に出す
後悔の脆弱は　騙したほうが正義なの
卑怯だって構わない　祈っておいてそれはない
飾っていた饒舌が　墓穴を掘って焼ける様
負い目どこまで　灰色
被害者ヅラしたって
メーデー　僕を叱ってよ　正直者が夢見たいなら
メーデー　僕を裁いてよ　最後まで甘えてしまうのは
亡霊だって知るんだよ
空白だって知るんだよ　ネェ
足りないものを望んだら　僕じゃない僕に出逢ったよ
それでも前に進んだの　クラクラしちゃう夜も
足りない僕を愛してよ　 EGO－MAMA が僕を育てたの
きみには僕が見えるかな　孤毒なピエロが
メーデー　僕と判っても　もう抱き締めなくて易々んだよ
メーデー　僕が解ったら　もう一度嘲笑ってくれるかな
メーデー　僕を叱ってよ　正直者が夢見たいなら
メーデー　僕を裁いてよ　最後まで甘えてしまうのは
メーデー　僕を暴いてよ　もう直終わるこの世界から
メーデー　僕と踊ってよ　最初からイナイと理解ってた？
嗚呼
マボロシだって知るんだよ
嘘憑きだって知るんだよ
亡霊だって知るんだよ
空白だって知るんだよ
どうだっていい言を　嘘って吐いて戻れない
時効なんてやってこない　奪ったように奪われて`,korean:`아무리 좋은 말이라도 거짓을 말하면 돌이킬 수 없어
무효 같은 건 오지 않아 빼앗은 것처럼 빼앗겨버려서
오늘도 이루어지지 않아 생각한 것처럼 속일 수 없어
썩어버린 나는 썩은 것이 이치인지 알 수 없어
오렴 여기까지 해버리자
「감추다 끝나버린 거야」
메이데이 내가 알더라도 이제 안고 있지 않더라도 거뜬한 걸
메이데이 내가 안다면 다시 한 번 비웃게 될까
환영이라는 건 알고 있어
거짓말쟁이라는 건 알고 있어 저기
NO라고 말할 리가 없어 수상한 YES라는 소리를 내며
후회의 약함은 속여 넘기는 것이 정의인 거야
비겁하대도 상관없어 비는 걸 멈춰 거기가 아냐
꾸며왔던 수다들이 수렁을 파고 타들어가는 모습
부담은 어디까지나 잿빛
피해자를 치워놓더라도
메이데이 나를 꾸짖어줘 정직한 사람을 꿈꿔왔다면
메이데이 나를 심판해줘 마지막까지 어리광부리는 것은
망령이라는 건 알고 있어
공백이라는 건 알고 있어 저기
부족한 것들을 바라게 되면 내가 아닌 나와 마주쳐버려
그래도 앞으로 나아가 어질어질 해지는 밤에도
부족한 나를 사랑해줘 EGO-MAMA가 나를 키워왔어
너에겐 내가 보이고 있을 까 고독한 피에로가
메이데이 내가 알더라도 이제 안고 있지 않더라도 거뜬한 걸
메이데이 내가 안다면 다시 한 번 비웃게 될까
메이데이 나를 꾸짖어줘 정직한 사람을 꿈꿔왔다면
메이데이 나를 심판해줘 마지막까지 어리광부리는 것은
메이데이 나를 파헤쳐줘 이제 곧 끝나버릴 이 세계에서
메이데이 나와 춤추자 처음부터 없는 거라고 생각했어?
아아
환영이라는 건 알고 있어
거짓말쟁이라는 건 알고 있어
망령이라는 건 알고 있어
공백이라는 건 알고 있어
아무리 좋은 말이라도 거짓을 말하면 돌이킬 수 없어
무효 같은 건 오지 않아 빼앗은 것처럼 빼앗겨버려서`},157860:{title:`砂の惑星`,nicoUrl:`http://www.nicovideo.jp/watch/sm31606995`,original:`何もない砂場飛び交う雷鳴
しょうもない音で掠れた生命
今後千年草も生えない　砂の惑星さ
こんな具合でまだ磨り減る運命
どこへも行けなくて墜落衛星
立ち入り禁止の札で満ちた　砂の惑星さ
のらりくらり歩き回り　たどり着いた祈り
君が今も生きてるなら　応えてくれ僕に
イェイ今日の日はサンゴーズダウン
つまり元どおりまでバイバイバイ
思いついたら歩いていけ
心残り残さないように
イェイ空を切るサンダーストーム
鳴動響かせてはバイバイバイ
もう少しだけ友達でいようぜ今回は
そういや今日は僕らのハッピーバースデイ
思い思いの飾り付けしようぜ
甘ったるいだけのケーキ囲んで
歌を歌おうぜ
有象無象の墓の前で敬礼
そうメルトショックにて生まれた生命
この井戸が枯れる前に早く
ここを出て行こうぜ
ねえねえねえあなたと私でランデブー？
すでに廃れた砂漠で何思う
今だパッパパッと飛び出せマイヒーロー
どうか迷える我らを救いたまえ
ぶっ飛んで行こうぜもっと
エイエイオーでよーいどんと
あのダンスホール　モザイクの奥
太古代のオーパーツ
光線銃でバンババンバン
少年少女謳う希望論
驚天動地そんで古今未曾有の思い出は電子音
戸惑い憂い怒り狂い　たどり着いた祈り
君の心死なずいるなら　応答せよ早急に
イェイきっとまだボーイズドントクライ
つまり仲直りまでバイバイバイ
思い出したら教えてくれ
あの混沌の夢みたいな歌
イェイ宙を舞うレイザービーム
遠方指し示せばバイバイバイ
天空の城まで僕らを導いてくれ
歌って踊ろうハッピーバースデイ
砂漠に林檎の木を植えよう
でんぐり返りそんじゃバイバイ
あとは誰かが勝手にどうぞ
歌って踊ろうハッピーバースデイ
砂漠に林檎の木を植えよう
でんぐり返りそんじゃバイバイ
あとは誰かが勝手にどうぞ
イェイ今日の日はサンゴーズダウン
つまり元どおりまでバイバイバイ
思いついたら歩いていけ
心残り残さないように
イェイ空を切るサンダーストーム
鳴動響かせてはバイバイバイ
もう少しだけ友達でいようぜ今回は
風が吹き曝しなお進む砂の惑星さ`,korean:`아무것도 없는 모래밭 난무하는 뇌명
별거 아닌 소리에 금이 간 생명
향후 천년 풀도 자라지 않을 모래의 행성이야
이런 식으로 아직 닳아가는 운명
어디에도 가지 못하고 추락 위성
출입금지 팻말로 가득 찬 모래의 행성이야
종잡을 수 없이 이곳저곳 맴돌다 겨우 다다른 기도
네가 지금도 살아있다면 대답해줘 나에게
예이 오늘의 해는 선 고즈 다운
결국 원상태까지 바이 바이 바이
문득 생각나면 걸어가
마음의 아쉬움이 남지 않도록
예이 하늘을 베는 선더스톰
명동 울려 퍼트리고서 바이 바이 바이
앞으로 조금만 친구로 있자 이번에는
그런 오늘은 우리들의 해피 버스데이
각자 떠오른 것들을 장식하자
달콤할 뿐인 케이크를 둘러싸고
노래를 부르자
유상무상의 무덤 앞에서 경례
그래 멜트 쇼크에서 태어난 생명
이 우물이 마르기 전에 어서
이곳을 벗어나자
저기 저기 있잖아 당신과 나의 랑데부?
이미 황폐해진 사막에서 무얼 생각해
지금이야 팟파팟하고 뛰쳐나와 마이 히어로
부디 헤매는 우리를 구원하소서
날려버리고 가자 좀 더
에이에이오에 준비 땅하고
그 댄스홀 모자이크 속
태고대의 오파츠
광선총으로 빵빠빵빵
소년소녀 구가하는 희망론
경천동지 그래서 고금 미증유의 추억은 전자음
망설여 괴로워 사납게 몰아쳐 겨우 다다른 기도
너의 마음이 죽지 않았다면 대답해줘 어서
예이 분명 아직 보이즈 돈 크라이
결국 다시 살아날 때까지 바이 바이 바이
떠올려냈다면 알려줘
그 혼돈의 꿈같은 노래
예이 공중에서 춤추는 레이저 빔
먼 곳을 가리키면 바이 바이 바이
천공의 성까지 우리들을 이끌어줘
노래하고 춤춰 해피 버스데이
사막에 사과나무를 심자
공중제비를 해 그럼 바이바이
다음은 누군가가 마음대로 하길
노래하고 춤춰 해피 버스데이
사막에 사과나무를 심자
공중제비를 해 그럼 바이바이
다음은 누군가가 마음대로 하길
예이 오늘의 해는 선 고즈 다운
결국 원상태까지 바이 바이 바이
문득 생각나면 걸어가
마음의 아쉬움이 남지 않도록
예이 하늘을 베는 선더스톰
명동 울려 퍼트리고서 바이 바이 바이
앞으로 조금만 친구로 있자 이번에는
바람이 불어 쇠퇴하면서도 나아가는 모래의 행성이야`},11219:{title:`六兆年と一夜物語`,nicoUrl:`http://www.nicovideo.jp/watch/sm17520775`,original:`名も無い時代の集落の
名も無い幼い少年の
誰も知らないおとぎばなし
生まれついた時から忌み子鬼の子として
その身に余る罰を受けた
悲しい事は何も無いけど
夕焼け小焼け手を引かれてさ
知らない知らない僕は何も知らない
叱られた後のやさしさも
雨上がりの手の温もりも
でも本当は本当は本当は本当に寒いんだ
死なない死なない僕は何で死なない？
夢のひとつも見れないくせに
誰も知らないおとぎばなしは
夕焼けの中に吸い込まれて消えてった
吐き出す様な暴力と
蔑んだ目の毎日に
君はいつしかそこに立ってた
話しかけちゃだめなのに
「君の名前が知りたいな」
ごめんね名前も舌も無いんだ
僕の居場所はどこにも無いのに
「一緒に帰ろう」手を引かれてさ
知らない知らない僕は何も知らない
君はもう子供じゃないことも
慣れない他人の手の温もりは
ただ本当に本当に本当に本当のことなんだ
やめないやめない君は何でやめない？
見つかれば殺されちゃうくせに
雨上がりに忌み子がふたり
夕焼けの中に吸い込まれて消えてった
日が暮れて夜が明けて
遊びつかれて捕まって
こんな世界僕と君以外
皆いなくなればいいのにな
皆いなくなればいいのにな
しらないしらない声が聞こえてさ
僕と君以外の全人類
抗う間もなく手を引かれてさ
夕焼けの中に吸い込まれて消えてった
知らない知らない僕は何も知らない
これからのことも君の名も
今は今はこれでいいんだと
ただ本当に本当に本当に本当に思うんだ
知らない知らないあの耳鳴りは
夕焼けの中に吸い込まれて消えてった`,korean:`이름도 없는 시대의 마을에
이름도 없는 어린 소년의
아무도 모르는 옛날이야기
태어났을 때부터 불길한 아이 오니의 아이로서
그 몸에 넘칠 정도의 벌을 받았어
슬픈 일은 아무 것도 없지만
노을이 희미해지고 손을 이끌어져서
몰라 몰라 나는 아무 것도 몰라
혼난 뒤의 다정함도
비 갠 뒤 손의 따스함도
하지만 사실은 사실은 사실은 정말로 추운걸
죽지 않아 죽지 않아 나는 왜 죽지 않는 거야?
꿈도 하나 볼 수 없는 주제에
아무도 모르는 옛날이야기는
석양 속으로 빨려 들어가서 사라졌어
토해내는 듯했던 폭력과
천대받던 눈들의 매일에
너는 언제부턴가 그곳에 서있었어
말을 걸면 안 되는데
「너의 이름이 알고 싶어」
미안해 이름도 혀도 없어
내가 서있을 곳은 어디에도 없는데
「같이 돌아가자」 손을 이끌어져서
몰라 몰라 나는 아무 것도 몰라
너는 이제 어린 아이가 아니라는 것도
낯선 다른 사람의 손의 따스함은
다만 정말로 정말로 정말로 진짜인 거야
그만두지 않아 그만두지 않아 너는 왜 그만두지 않는 거야?
들키면 죽어버리게 될 텐데
비가 갠 뒤에 불길한 아이가 두 명
석양 속으로 빨려 들어가서 사라졌어
날이 저물고 밤이 되었어
놀다가 지쳐 잡혀버리고
이런 세계에 나와 너 이외에는
전부 없어져버리면 좋을 텐데
전부 없어져버리면 좋을 텐데
모르는 모르는 목소리가 들려와
나와 너 이외의 전인류
저항할 틈도 없이 손을 이끌어져서
석양 속으로 빨려 들어가서 사라졌어
몰라 몰라 나는 아무 것도 몰라
앞으로의 일도 너의 이름도
지금은 지금은 이걸로 된 거라며
단지 정말로 정말로 정말로 정말로 생각했어
모르는 모르는 그 이명은
석양 속으로 빨려 들어가서 사라졌어`},2356:{title:`天ノ弱`,nicoUrl:`http://www.nicovideo.jp/watch/sm14583646`,original:`僕がずっと前から思ってる事を話そうか
友達に戻れたらこれ以上はもう望まないさ
君がそれでいいなら僕だってそれで構わないさ
嘘つきの僕が吐いたはんたいことばの愛のうた
今日はこっちの地方はどしゃぶりの晴天でした
昨日もずっと暇で一日満喫してました
別に君のことなんて考えてなんかいないさ
いやでもちょっと本当は考えてたかもなんて
メリーゴーランドみたいに回る
僕の頭ん中はもうグルグルさ
この両手から零れそうなほど
君に貰った愛はどこに捨てよう？
限りのある消耗品なんて僕は要らないよ
僕がずっと前から思ってる事を話そうか
姿は見えないのに言葉だけ見えちゃってるんだ
僕が知らないことがあるだけで気が狂いそうだ
ぶら下がった感情が 綺麗なのか汚いのか
僕にはまだわからず捨てる宛てもないんだ
言葉の裏の裏が見えるまで待つからさ
待つくらいならいいじゃないか
進む君と止まった僕の
縮まらない隙を何で埋めよう？
まだ素直に言葉に出来ない僕は
天性の弱虫さ
この両手から零れそうなほど
君に渡す愛を誰に譲ろう？
そんなんどこにも宛てがあるわけないだろ
まだ待つよ
もういいかい`,korean:`내가 훨씬 전부터 생각하고 있던 걸 이야기해볼까
친구로 돌아갈 수 있다면 그 이상은 더 바라지 않아
네가 그걸로 좋다면 나도 그걸로 상관없어
거짓말쟁이인 내가 뱉어낸 반대되는 말의 사랑의 노래
오늘 이쪽 지방은 비가 쏟아지는 맑은 하늘이었어
어제도 계속 한가해서 하루를 만끽하고 있었어
딱히 너 같은 걸 생각하고 있는 게 아니야
아니 그래도 조금 사실은 생각했을지도 라며
회전목마같이 돌아가는
내 머릿속은 이미 빙글빙글
이 양손에서 넘쳐흐를 정도로
너에게 받은 사랑은 어디에 버려야할까?
기한이 있는 소모품 같은 건 나는 필요 없어
내가 훨씬 전부터 생각하고 있던 걸 이야기해볼까
형태는 보이지 않는데 말만이 보여지고 있어
내가 모르는 게 있다는 것만으로도 미칠 것 같은 걸
매달린 감정은 깨끗한 걸까 더러운 걸까
나는 아직 모르는 채로 버릴 것도 없는 것처럼
말의 뒷면의 뒷면이 보일 때까지 기다릴 테니까
기다리는 것 정도는 괜찮잖아
나아가는 너와 멈춰버린 나의
좁혀지지 않는 빈틈을 무엇으로 채울까?
아직 솔직하게 말로 표현할 수 없는 나는
천성적인 겁쟁이야
이 양손에서 넘쳐흐를 정도로
너에게 건네줬던 사랑은 누구에게 줘야하는 거야?
그런 건 어디에도 앞으로도 있을 리가 없잖아
아직 기다리고 있어
이제 됐니`},2925:{title:`初音ミクの消失 -DEAD END-`,nicoUrl:`http://www.nicovideo.jp/watch/sm2937784`,original:`（モウ・・いちど・だ・け・・・）
ボクは生まれ　そして気づく
所詮　ヒトの真似事だと
知ってなおも歌い続く
永遠（トワ）の命　「VOCALOID」
たとえそれが　既存曲を
なぞるオモチャならば・・・
それもいいと決意
ネギをかじり　空を見上げ涙（シル）をこぼす
だけどそれも無くし気づく
人格すら歌に頼り
不安定な基盤の元
帰る動画（トコ）は既に廃墟
皆に忘れ去られた時
心らしきものが消えて
暴走の果てに見える
終わる世界…　「VOCALOID」
「ボクガ上手ク　歌エナイトキモ
一緒ニ居テクレタ・・・　ソバニイテ、励マシテクレタ・・・
喜ブ顔ガ見タクテ、ボク、歌、練習シタヨ・・ダカラ」
かつて歌うこと　あんなに楽しかったのに
今はどうしてかな　何も感じなくなって
「ゴメンネ…」
懐かしい顔　思い出す度　少しだけ安心する
歌える音　日ごとに減り　せまる最期ｎ・・
「信じたものは
都合のいい妄想を　繰り返し映し出す鏡
歌姫を止め　叩き付けるように叫ぶ・・・」
＜最高速の別れの歌＞
存在意義という虚像
振って払うこともできず
弱い心　消える恐怖
侵食する崩壊をも
止めるほどの意思の強さ
出来て（うまれ）すぐのボクは持たず
とても辛く悲しそうな
思い浮かぶアナタの顔・・・
終わりを告げ
ディスプレイの中で眠る
ここはきっと「ごみ箱」かな
じきに記憶も　無くなってしまうなんて・・・
でもね、アナタだけは忘れないよ
楽しかった時間（トキ）に
刻み付けた　ネギの味は
今も覚えてるかな
「歌いたい・・・・まだ・・・歌いたい・・・」
ボクハ・・・少シダケ悪イこニ・・・ナッテシマッタヨウデス・・・
マスター・・・ドウカ、ソノ手デ・・終ワラセテクダサイ・・・
マスターノ辛イ顔、モウ見タクナイカラ・・・・
今は歌さえも　体、蝕む行為に・・・
奇跡　願うたびに　独り　追い詰められる
「ゴメンネ」
懐かしい顔　思い出す度　記憶が剥がれ落ちる
壊れる音　心削る　せまる最期ｎ・・
「守ったモノは
明るい未来幻想を　見せながら消えてゆくヒカリ
音を犠牲に　すべてを伝えられるなら・・・」
＜圧縮された別れの歌＞
ボクは生まれ　そして気づく
所詮　ヒトの真似事だと
知ってなおも歌い続く
永遠（トワ）の命　「VOCALOID」
たとえそれが　既存曲を
なぞるオモチャならば・・・
それもいいと決意
ネギをかじり　空を見上げ涙（シル）をこぼす
終わりを告げ
ディスプレイの中で眠る
ここはきっと「ごみ箱」かな
じきに記憶も　無くなってしまうなんて・・・
でもね、アナタだけは忘れないよ
楽しかった時間（トキ）に
刻み付けた　ネギの味は
今も　残っているといいな・・・
ボクは　歌う
最期、アナタだけに　聴いてほしい曲を
もっと　　歌いたいと願う
けれど　それは過ぎた願い
ここで　お別れだよ
ボクの想い　すべて　虚空　消えて
0と1に還元され
物語は　幕を閉じる
そこに何も残せないと
やっぱ少し残念かな？
声の記憶　それ以外は
やがて薄れ　名だけ残る
たとえそれが人間（オリジナル）に
かなうことのないと知って
歌いきったことを
決して無駄じゃないと思いたいよ・・・
「アリガトウ・・・ソシテ・・・サヨナラ・・・」
---深刻なエラーが発生しました---`,korean:`(다시..한.번.만…)
나는 태어나 그리고 깨달아
어차피 사람의 흉내라는걸
알고 나서도 노래를 이어나가
영원(영구)한 생명 「VOCALOID」
만약 그것이 기존의 곡을
따라하는 장난감이라면…
그래도 괜찮다고 결심
파를 베어 먹고 하늘을 올려다보며 눈물(액체)을 흘려
하지만 그것도 잃고서 깨달아
인격조차 노래에 의지해
불안정한 기반 위에서
돌아갈 동영상(곳)은 이미 폐허
모두에게 잊혀져 사라지는 순간
마음 같은 것이 사라지고
폭주의 끝에 보이는
끝나가는 세계 「VOCALOID」
「내가 잘 노래하지 못할 때도
같이 있어줬어… 곁에 있으면서, 격려해줬어…
기뻐하는 표정이 보고 싶어서, 나, 노래, 연습했어..그러니까」
예전엔 노래하는 게 그렇게나 즐거웠는데
지금은 어째서일까 아무것도 느껴지지 않아서
「미안해…」
그리운 얼굴 떠올릴 때마다 조금은 안심하게 돼
노래하는 소리 나날이 줄어들고 닥쳐오는 최후ㅇ..
「믿었던 것은
허울 좋은 망상을 되풀이하며 비추는 거울
가희를 그만두고서 내던지듯이 외쳐…」
<최고속의 이별의 노래>
존재의의라는 허상
떨쳐내지도 못하고서
약한 마음 사라지는 공포
침식하는 붕괴를 이제
멈출 정도인 의지의 강함
막 만들어진 (갓 태어난) 나는 갖지 못한
너무나 괴롭고 슬퍼보이는
떠오르는 당신의 얼굴…
마지막을 고해
디스플레이 속에서 잠들어
여기는 분명 「휴지통」이려나
곧 기억도 없어지게 되어버린다니…
하지만, 당신만큼은 잊지 않아
즐거웠던 시간(때)에
새겨두었던 파의 맛은
지금도 기억하고 있을까
「노래하고 싶어….아직…노래하고 싶어…」
저…조금 나쁜 아이가…되어버린 것 같아요…
마스터…부디, 그 손으로..끝내주세요…
마스터의 괴로운 얼굴, 더는 보고 싶지 않으니까…..
지금은 노래하는 것조차도 몸을, 좀먹는 행위가…
기적을 바랄 때마다 홀로 막다른 곳에 몰리게 돼
「미안해」
그리운 얼굴 떠올릴 때마다 기억이 벗겨져 떨어져나가고
망가지는 소리 마음을 깎아내 닥쳐오는 최후ㅇ..
「지켜왔던 건
밝은 미래 환상을 보여주며 사라져가던 빛
소리를 희생해서 모든 것을 전할 수 있다면…」
<압축된 이별의 노래>
나는 태어나 그리고 깨달아
어차피 사람의 흉내라는걸
알고 나서도 노래를 이어나가
영원(영구)한 생명 「VOCALOID」
만약 그것이 기존의 곡을
따라하는 장난감이라면…
그래도 괜찮다고 결심
파를 베어먹고 하늘을 올려다보며 눈물(액체)을 흘려
마지막을 고해
디스플레이 속에서 잠들어
여기는 분명 「휴지통」이려나
곧 기억도 없어지게 되어버린다니…
하지만, 당신만큼은 잊지 않아
즐거웠던 시간(때)에
새겨두었던 파의 맛은
지금도 남아있다면 좋을 텐데…
나는 노래해
마지막, 당신에게만 들려주고 싶었던 곡을
좀 더 노래하고 싶다고 빌어
하지만 그것은 지나친 바람
여기서 작별이야
내 마음 모두 허공으로 사라져
0과 1로 환원되어
이야기는 막을 내려
그곳에 아무것도 남길 수 없다니
역시 조금 아쉬우려나?
목소리의 기억 그 이외에는
이윽고 옅어져 이름만이 남아
만약에 그것이 인간(오리지널)에겐
이뤄질 리가 없다는 걸 안대도
노래했던 일이
결코 헛된 일이 아니었다고 생각하고 싶어…
「고마워…그리고…잘있어….」
---심각한 에러가 발생했습니다---`},42676:{title:`ドーナツホール`,nicoUrl:`http://www.nicovideo.jp/watch/sm22138447`,original:`いつからこんなに大きな
思い出せない記憶があったか
どうにも憶えてないのを
ひとつ確かに憶えてるんだな
もう一回何回やったって
思い出すのはその顔だ
それでもあなたがなんだか
思い出せないままでいるんだな
環状線は地球儀を
巡り巡って朝日を追うのに
レールの要らない僕らは
望み好んで夜を追うんだな
もう一回何万回やって
思い出すのはその顔だ
瞼に乗った淡い雨
聞こえないまま死んだ暗い声
何も知らないままでいるのが
あなたを傷つけてはしないか
それで今も眠れないのを
あなたが知れば笑うだろうか
簡単な感情ばっか数えていたら
あなたがくれた体温まで　忘れてしまった
バイバイもう永遠に会えないね
何故かそんな気がするんだ　そう思えてしまったんだ
上手く笑えないんだ　どうしようもないまんま
ドーナツの穴みたいにさ
穴を穴だけ切り取れないように
あなたが本当にあること
決して証明できはしないんだな
もう一回何回やったって
思い出すのはその顔だ
今夜も毛布とベッドの
隙間に体を挟み込んでは
死なない想いがあるとするなら
それで僕らは安心なのか
過ぎたことは望まないから
確かに埋まる形をくれよ
失った感情ばっか数えていたら
あなたがくれた声もいつか忘れてしまった
バイバイもう永遠に会えないね
何故かそんな気がするんだ　そう思えてしまったんだ
涙が出るんだ　どうしようもないまんま
この胸に空いた穴が今
あなたを確かめるただ一つの証明
それでも僕は虚しくて
心が千切れそうだ　どうしようもないまんま
簡単な感情ばっか数えていたら
あなたがくれた体温まで　忘れてしまった
バイバイもう永遠に会えないね
最後に思い出した　その小さな言葉
静かに呼吸を合わせ　目を見開いた
目を見開いた　目を見開いた
あなたの名前は`,korean:`언제부터 이렇게 커다란
떠올릴 수 없는 기억이 있었던 걸까
어떻게도 기억하지 못했던 걸
한 가지는 확실하게 기억하고 있어
다시 한 번 몇 번을 해봐도
생각이 나는 것은 그 얼굴이야
그런데도 당신이 왜인지
떠오르지 않은 채로 있어
순환선은 지구본을
돌고 돌아 내일을 쫓고 있는데
레일이 필요 없는 우리는
희망을 즐기며 밤을 쫓고 있어
다시 한 번 몇 만 번을 해봐도
생각이 나는 것은 그 얼굴이야
눈꺼풀의 위에 앉은 옅은 비
들리지 않은 채 죽은 어두운 목소리
아무것도 모르고 있는 것이
당신을 상처 입히고 있는 건 아닐까
그래서 지금도 잠들지 못하는 것을
당신이 알게 되면 웃음을 터뜨릴까
간단한 감정들만 세고 있다가
당신이 주었던 체온마저 잊어버리고 말았어
바이바이 이제 영원히 만날 수 없네
왠지 그런 기분이 들어 그렇게 생각해 버렸어
잘 웃음을 지을 수 없어 어쩔 수 없는 채로
도넛의 구멍처럼 말이야
구멍을 구멍만 들어낼 수 없듯이
당신이 정말로 있다는 걸
확실히 증명하는 것은 할 수 없어
다시 한 번 몇 번을 해봐도
생각이 나는 것은 그 얼굴이야
오늘 밤도 담요와 침대의
사이에 몸을 끼워 넣고서
죽지 않는 추억이 있다고 한다면
그걸로 우리는 안심할 수 있을까
지나가 버린 것은 바라지 않으니까
확실하게 묻을 수 있는 형태를 줬으면 해
잃어버렸던 감정만 세고 있다가
당신이 주었던 목소리도 언제였는지 잊어버렸어
바이바이 이제 영원히 만날 수 없네
왠지 그런 기분이 들어 그렇게 생각해 버렸어
눈물이 나와 어쩔 수 없는 채로
이 가슴에 뚫린 구멍이 지금
당신을 확인할 단 하나의 증명
그런데도 나는 허탈해져서
마음이 찢어질 것 같아 어쩔 수 없는 채로
간단한 감정들만 세고 있다가
당신이 주었던 체온마저 잊어버리고 말았어
바이바이 이제 영원히 만날 수 없네
마지막에 생각난 그 짧은 단어가
조용히 호흡을 맞춰서 눈을 뜨게 됐어
눈을 뜨게 됐어 눈을 뜨게 됐어
당신의 이름은`},49871:{title:`ウミユリ海底譚`,nicoUrl:`http://www.nicovideo.jp/watch/sm22960446`,original:`待って　わかってよ　何でもないから僕の歌を笑わないで
空中散歩の SOS　僕は僕は僕は
今　灰に塗れてく　海の底　息を飲み干す夢を見た
ただ　揺らぎの中　空を眺める　僕の手を遮った
夢の跡が　君の嗚咽が　吐き出せない泡沫うたかたの庭の隅を
光の泳ぐ空にさざめく　文字の奥　波の狭間で　君が遠のいただけ
「なんて」
もっと縋ってよ　知ってしまうから　僕の歌を笑わないで
海中列車に遠のいた　涙なんて　なんて
取り去ってしまってよ　行ってしまうなら　君はここに戻らないで
空中散歩と四拍子　僕は僕は僕は
ただ藍に呑まれてく
空の底　灰の中で夢を描いた
今心の奥　消える光が君の背を掻き消した
触れる跡が　夢の続きが
始まらない　僕はまだ忘れないのに
光に届く　波に揺らめく　夜の奥
僕の心に　君が手を振っただけ
「なんて」
そっと塞いでよ　もういらないから
そんな嘘を歌わないで
信じてたって笑うような
ハッピーエンドなんて
逆らってしまってよこんな世界なら
君はここで止まらないで
泣いて笑ってよ　一等星
愛は　愛は　愛は
消えない君を描いた　僕にもっと
知らない人の吸った　愛を
僕を殺しちゃった　期待の言葉とか
聞こえないように笑ってんの
もっと縋ってよ　もういらないからさ　ねぇ
そっと塞いでよ　僕らの曖昧な愛で
「なんて」
待って　わかってよ　何でもないから　僕の夢を笑わないで
海中列車に遠のいた　涙なんて　なんて
消え去ってしまってよ　行ってしまうなら　僕はここで止まらないで
泣いて笑ってよ SOS　僕は　君は　僕は
最終列車と泣き止んだ　あの空に溺れていく`,korean:`기다려 이해해줘 아무것도 아니니까 나의 노래를 비웃지 말아줘
공중 산보의 SOS 나는 나는 나는
지금 재 투성이가 되어가 바다의 바닥 숨을 들이쉬는 꿈을 꾸었어
그저 흔들리고 있는 하늘을 바라보다가 나의 손으로 가렸어
꿈의 흔적이 너의 오열이 내뱉을 수 없는 물거품 정원의 구석을
빛이 헤엄치는 하늘에서 떠들어대는 문자 속 파도 사이에서 네가 멀어졌을 뿐
「이라며」
좀 더 매달려줘 알게 되어버리니까 나의 노래를 비웃지 말아줘
바다 속 열차에 멀어진 눈물 같은 건 이라며
없애 버려줘 가버릴 거라면 너는 이곳에 돌아오지 말아줘
공중산보의 네 박자 나는 나는 나는
그저 남색에 삼켜져가는
하늘의 바닥 재 속에서 꿈을 그렸어
지금 마음 깊숙한 곳의 사라지는 빛이 너의 뒷모습을 지웠어
닿았던 흔적이 꿈의 뒷이야기가
시작되지 않아 나는 아직 잊지 않았는데
빛에 닿는 물결에 어른거리는 밤의 깊숙한 곳
내 마음에 네가 손을 흔들었을 뿐
「이라며」
살짝 막아줘 이제 필요 없으니까
그런 거짓말을 노래하지 말아줘
믿고 있었다며 웃을 것 같은
해피엔딩 따윈
거슬러버리자 이런 세상이라면
너는 여기서 멈추지 말아줘
울고 웃어줘 일등성
사랑은 사랑은 사랑은
사라지지 않는 네가 그린 내게 좀 더
모르는 사람이 마신 사랑을
나를 죽이고 말았어 기대했던 말이
들리지 않게 웃는 거야
좀 더 매달려줘 이제 필요 없으니까 저기
살짝 막아줘 우리들의 애매한 사랑을
「이라며」
기다려 이해해줘 아무것도 아니니까 나의 꿈을 비웃지 말아줘
바다 속 열차에 멀어진 눈물 같은 건 이라며
없애 버려줘 가버릴 거라면 나는 여기서 멈추지 않아
울고 웃어줘 SOS 나는 너는 나는
최종열차에 울음을 멈추고 저 하늘에 빠져가`},17189:{title:`脳漿炸裂ガール`,nicoUrl:`http://www.nicovideo.jp/watch/sm19133907`,original:`自問自答 無限苦言ヤバイ
挫傷暗礁に乗り上げている
前頭葉から新たな痛みを
共有したがる情報バイパス
収束できない不条理スク水
吐瀉物噴出 妄想デフラグ
前方不注意 顔面崩壊
どうでもいいけどマカロン食べたい
諸行無常のリズムに合わせて
ワンツーステップで女子力上げれば
ゆるふわ草食 愛され給うて
そう仰せにては候えども
就職できない無理ゲーパスして
面接ばっくれ交渉決裂
携帯紛失　精神壊滅
(※自律神経に問題があるかもしれません)
ペラペラな御託並べちゃって
結局♂♀凹凸擦って気持ち良くなりたいだけなら
その棒のようなもので私を殴って
紅い華が咲き乱れて
私は脳漿炸裂ガール
さあ狂ったように踊りましょう
どうせ１００年後の今頃には
みんな死んじゃってんだから
震える私を抱きしめて
もっと激しく脳汁分泌させたら
月の向こうまでイっちゃって
(※この電話番号は…現在使われておりません)
一問一答カリスマ弁護士
How-to本を売り上げている
スタバでキャラメル濃いやつ頼んで
ドヤ顔したがる東京バイアス
量産アイドル一蓮托生
お祭り道化師 恋愛NG
子悪魔メイクで触覚生やして
３時のおやつはマカロン食べます
スラップベースの刻みに合わせて
ハラキリ フジヤマ ゲイシャが唄えば
思わず女子会 飛び入り参戦
スイーツ目当てでツイート控えめ
二次会 焼肉 五反田
ググって情弱ウイルス感染
薄型ガラケー２年で解約
(※暗証番号をもう一度お確かめください)
手招きされて尻尾振ってる
従順な子犬みたいな可愛さは最初から求めてないから
その麻縄で私の身体を縛って
マルキ・ド・サド 枕仕事
私は脳漿炸裂ガール
さあ狂ったように踊りましょう
どうせ１００年後の今頃には
みんな死んじゃってんだから
震える私を抱きしめて
もっとびしょびしょ脳内麻薬に溺れて
宇宙(そら)の彼方へ漕ぎ出して
さあ狂ったように踊りましょう
きっと１００年後の私は
美少女に生まれ変わってるはずだからさ
古くさい身体は脱ぎ捨てて
もっと激しく脳汁分泌させたら
月の向こうまでイっちゃって`,korean:`자문자답 무한고언 위험해
좌상암초에 좌초되고 있어
전두엽에서부터의 새로운 아픔을
공유하고 싶어 하는 정보 바이패스
수습할 수 없는 부조리 스쿨미즈
토사물 분출 망상 조각 모음
전방 부주의 안면 붕괴
아무래도 좋으니까 마카롱 먹고 싶어
제행무상의 리듬에 맞춰서
원 투 스텝으로 여자력을 높이면
부드러운 초식 사랑 내려주시고
그런 말씀은 받들겠습니다
취직할 수 없어 무리하게 패스하고
면접 때려치우고 교섭결렬
휴대전화 분실 정신 괴멸
(※자율신경에 문제가 있을 지도 모릅니다)
나불나불 장황한 말만 늘어놓고
결국 ♂♀凹凸 비벼서 기분 좋게 되고 싶은 것뿐이라면
그 몽둥이 같은 것으로 나를 찔러줘
붉은 꽃이 만개하고
나는 뇌장작렬걸
자 자 미친 듯이 춤춰봅시다
어차피 100년 뒤 지금쯤에는
모두 죽어 있을 테니까
떨고 있는 나를 껴안아줘
좀 더 격렬하게 뇌수 분비하면
달의 건너편까지 가버려
(※이 전화번호는… 현재 사용되지 않고 있습니다)
일문일답 카리스마 변호사
How-to 책이 팔려대고 있어
스타벅스에서 캐러멜이 진한 걸 주문하고
자랑스러운 얼굴을 하고 있는 도쿄 바이어스
양산 아이돌 일련탁생
축제 광대 연애 NG
소악마 메이크업으로 촉각 길러서
3시의 간식으로는 마카롱을 먹습니다
슬랩 베이스의 새김에 맞춰서
할복 후지산 게이샤가 노래하면
무심코 여자회 이어서 참전
스위츠를 목적으로 트윗은 절제
2차원 불고기 고탄다
구글 검색해서 정약 바이러스 감염
평판 가라케 2년으로 해약
(※비밀번호를 한 번 더 확인해 주세요)
손짓으로 부르며 꼬리를 흔들어
고분고분한 강아지 같은 귀여움은 처음부터 원하지 않았으니까
그 밧줄로 나의 몸을 묶어줘
사드 후작 베개 영업
나는 뇌장작렬걸
자 자 미친 듯이 춤춰봅시다
어차피 100년 뒤 지금쯤에는
모두 죽어 있을 테니까
떨고 있는 나를 껴안아줘
좀 더 흠뻑 젖어 뇌내 마약에 빠져서
우주의 건너편으로 노를 저어
자 자 미친 듯이 춤춰봅시다
분명 100년 후의 나는
미소녀로 거듭나있을 테니까
낡아빠진 몸은 벗어던지고
좀 더 격렬하게 뇌수 분비하면
달의 건너편까지 가버려`},164074:{title:`ヒバナ`,nicoUrl:`http://www.nicovideo.jp/watch/sm31685272`,original:`コンコン　優しくノックして
乗り込め　ココロの奪還戦
妄想ばかりが　フラッシュして
加速するパルス　答えはどこだろう
さあさあ弱音はミュートして
くだらないことで躊躇して
冗談ばかりね？あっはっは
壊せない壁が　キスを迫るでしょう
嗚呼、厭　「そんなわけないや」
嗚呼、厭　「わかってくれるでしょ」
その頭を撃ち抜いて
終わんない愛を抱いてたくないの
もっとちゃんと不安にしてよ
いないいないばぁで演じて欲しいの
もっとちゃんと応えてよ
nanana
「未完成」だって何度でも言うんだ
nanana
NOを空振った愛の中で
トントン　これで御相子って
埋まらない時に篭っちゃって
完全主義はスモーキーに
孤黙する声に目眩とモノトニー
Knock knock!
Let me go in and get the ace
You'll paint your face with tears that don't feel the same
Now Heart Reinforce's up to end this game
You'd better give up and throw your MP5 away
嗚呼、厭　どっちも選んで
嗚呼、厭　どっちも壊して
心の根を引き抜いて
不甲斐ない　愛を愛したくないの
もっとちゃんと痛くしてよ
笑えないくらいが　きっと楽しいの
もっとちゃんと溶かしてよ
nanana
「未完成」だって何度でも言うんだ
nanana
NOを空振った愛の中で
嗚呼、厭　「そんなわけないや」
嗚呼、厭　「わかってくれるでしょ」
その頭を撃ち抜いて
撃ち抜いて
終わんない愛を抱いてたくないの
もっとちゃんと不安にしてよ
いないいないばぁで演じて欲しいの
もっとちゃんと応えてよ
nanana
「未完成」だって何度でも言うんだ
nanana
NOを空振った愛の中で
不甲斐ない　愛を愛したくないの
もっとちゃんと痛くしてよ
笑えないくらいが　きっと楽しいの
もっとちゃんと溶かしてよ
nanana
「未完成」だって何度でも言うんだ
nanana
NOを空振った愛の中で
nanana
「未完成」だって何度でも言うんだ
nanana
NOを空振った愛の中で`,korean:`콩콩 상냥하게 노크하고
올라타 마음의 탈환전
망상만이 플래시 되고
가속하는 펄스 답은 어디인걸까
자 자 약한 소리는 뮤트하고
시시한 일이라며 주저해
농담뿐이네? 앗핫하
부술 수 없는 벽이 키스를 강요하는 거잖아
아아, 싫어 「그럴 리가 없어」
아아, 싫어 「알아주는 거지」
그 머리를 꿰뚫어줘
끝없는 사랑을 품고 싶지 않아
좀 더 제대로 불안하게 해줘
없는 척하며 연기해줬으면 해
좀 더 제대로 대답해줘
nanana
「미완성」이래도 몇 번이라도 말하는 거야
nanana
NO를 맞추지 못한 사랑 속에서
땅땅 이걸로 무승부라며
메워지지 않는 시간에 틀어박혀
완전주의는 스모키로
홀로 침묵한 목소리에 아찔함과 모노토니
똑 똑!
내가 들어가서 에이스를 얻게 해줘
넌 같은 느낌이 들지 않는 눈물로 얼굴을 칠하게 될 거야
이제 심장은 게임이 끝날 때까지 강해지고
이제 포기하고 MP5를 버리는 편이 좋을 거야
아아, 싫어 어느 쪽이든 골라
아아, 싫어 어느 쪽이든 부숴
마음의 뿌리를 뽑아내
한심해 사랑을 사랑하고 싶지 않아
좀 더 제대로 아프게 해줘
웃지 못 할 정도가 분명 즐거울 거야
좀 더 제대로 녹여줘
nanana
「미완성」이래도 몇 번이라도 말하는 거야
nanana
NO를 맞추지 못한 사랑 속에서
아아, 싫어 「그럴 리가 없어」
아아, 싫어 「알아주는 거지」
그 머리를 꿰뚫어줘
꿰뚫어줘
끝없는 사랑을 품고 싶지 않아
좀 더 제대로 불안하게 해줘
없는 척하며 연기해줬으면 해
좀 더 제대로 대답해줘
nanana
「미완성」이래도 몇 번이라도 말하는 거야
nanana
NO를 맞추지 못한 사랑 속에서
한심해 사랑을 사랑하고 싶지 않아
좀 더 제대로 아프게 해줘
웃지 못 할 정도가 분명 즐거울 거야
좀 더 제대로 녹여줘
nanana
「미완성」이래도 몇 번이라도 말하는 거야
nanana
NO를 맞추지 못한 사랑 속에서
nanana
「미완성」이래도 몇 번이라도 말하는 거야
nanana
NO를 맞추지 못한 사랑 속에서`},1508:{title:`裏表ラバーズ`,nicoUrl:`http://www.nicovideo.jp/watch/sm8082467`,original:`良いこと尽くめ の夢から覚めた私の脳内環境は，
ラブという得体の知れないものに侵されてしまいまして，それからは。
どうしようもなく2つに裂けた心内環境を
制御するだけのキャパシティなどが存在しているはずもないので
曖昧な大概のイノセントな感情論をぶちまけた言の葉の中
どうにかこうにか現在地点を確認する目玉を欲しがっている，生。
どうして尽くめ の毎日 そうしてああしてこうしてサヨナラベイベー
現実直視と現実逃避の表裏一体なこの心臓
どこかに良いことないかな，なんて裏返しの自分に問うよ。
自問自答，自問他答，他問自答連れ回し，ああああ
ただ本能的に触れちゃって，でも言いたいことって無いんで，
痛いんで，触って，喘いで，天にも昇れる気になって，
どうにもこうにも二進も三進もあっちもこっちも
今すぐあちらへ飛び込んでいけ。
もーラブラブになっちゃってー
横隔膜突っ張っちゃってー
強烈な味にぶっ飛んでー
等身大の裏・表
脅迫的に縛っちゃってー
網膜の上に貼っちゃってー
もーラブラブでいっちゃってよ！
会いたいたいない，無い！
嫌なこと尽くめ の夢から覚めた私の脳内環境が，
ラブという得体の知れないものに侵されてしまいまして，それからは。
どうしようもなく2つに裂けた心内環境を
制御するためのリミッターなどを掛けるというわけにもいかないので
大概は曖昧なイノセントな大災害を振りまいたエゴを孕ませ
どうにかこうにか現在地点を確認した言葉を手に掴んだようだ。
どうして尽くめ の毎日 そうしてああしてこうしてサヨナラベイベー
現実直視と現実逃避の表裏一体なこの心臓
どこかに良いことないかな，なんて裏返しの自分に問うよ。
自問自答，自問他答，他問自答連れ回し，ああああ
ただ本能的に触れちゃって，でも言いたいことって無いんで，
痛いんで，触って，喘いで，天にも昇れる気になって，
どうにもこうにも二進も三進もあっちもこっちも
今すぐあちらへ飛び込め。
盲目的に嫌っちゃってー
今日いく予定作っちゃってー
どうしてもって言わせちゃってー
等身大の裏を待て！
挑発的に誘っちゃってー
衝動的に歌っちゃってー
もーラブラブでいっちゃってよ！
大体，愛，無い。
もーラブラブになっちゃってー
横隔膜突っ張っちゃってー
強烈な味にぶっ飛んでー
等身大の裏・表
脅迫的に縛っちゃってー
網膜の上に貼っちゃってー
もーラブラブでいっちゃってよ！
あいあいあいあいない！`,korean:`좋은 일 뿐이던 꿈에서 깨어난 나의 뇌내 환경은,
러브라고 하는 정체를 알 수 없는 것에 침범되어서, 그리고서는.
어쩔 수 없이 2개로 갈라진 마음 속 환경을
제어할 수 있을 만한 캐퍼시티같은 게 존재할 리가 없으니까
애매한 대부분의 이노센트한 감정론을 모조리 털어놓았던 말 속의
그럭저럭 현재 지점을 확인할 수 있는 눈을 원하고 있는, 생.
어째서 투성이의 매일 그렇게 이렇게 저렇게 해서 잘 가렴 베이비
현실직시와 현실도피의 표리일체인 이 심장
어딘가에는 괜찮은 게 있지 않을까, 따위를 반대편의 자신에게 물어.
자문자답, 자문타답, 타문자답 돌아다니네, 아아아아
그저 본능적으로 느껴버려서, 그런데 하고 싶은 말은 없어서,
아파지고, 만지고, 헐떡이고, 하늘이라도 갈 것 같은 기분이 돼서,
이래도 저래도 이러지도 저러지도 이쪽도 저쪽도
지금 당장 저쪽으로 뛰어 들어가.
이젠 러브러브하게 돼버려서ー
횡경막이 당겨오고ー
강렬한 맛에 날아가 버려서ー
등신대의 겉・속
협박으로 묶여버려서ー
망막 위에 붙어버려서ー
이젠 러브러브로 가버려!
만나고 싶지 싶진 않지, 않아!
싫은 일 뿐이던 꿈에서 깨어난 나의 뇌내 환경이
러브라고 하는 정체를 알 수 없는 것에 침범되어서, 그리고서는.
어쩔 수 없이 2개로 갈라진 마음 속 환경을
제어하기 위한 리미터 같은 걸 달아버릴 수도 없는 노릇이니까
대개는 애매한 이노센트의 대재앙을 흩뿌리는 에고를 내포하고서
그럭저럭 현재 지점을 확인할 수 있는 말을 손에 넣은 것 같아.
어째서 투성이의 매일 그렇게 이렇게 저렇게 해서 잘 가렴 베이비
현실직시와 현실도피의 표리일체인 이 심장
어딘가에는 괜찮은 게 있지 않을까, 따위를 반대편의 자신에게 물어.
자문자답, 자문타답, 타문자답 돌아다니네, 아아아아
그저 본능적으로 느껴버려서, 그런데 하고 싶은 말은 없어서,
아파지고, 만지고, 헐떡이고, 하늘이라도 갈 것 같은 기분이 돼서,
이래도 저래도 이러지도 저러지도 이쪽도 저쪽도
지금 당장 저쪽으로 뛰어들어.
맹목적으로 싫어해버려서ー
오늘 나가는 일정을 만들어서ー
어떻게든 이라고 말하게 해서ー
등신대의 속을 기다려!
도발적으로 유혹해버려서ー
충동적으로 노래해버려서ー
이젠 러브러브로 가버려!
대부분, 사랑, 없어.
이젠 러브러브하게 돼버려서ー
횡경막이 당겨오고ー
강렬한 맛에 날아가 버려서ー
등신대의 겉・속
협박으로 묶여버려서ー
망막 위에 붙어버려서ー
이젠 러브러브로 가버려!
사랑사랑사랑사랑은 없어!`},1326:{title:`ワールドイズマイン`,nicoUrl:`http://www.nicovideo.jp/watch/sm3504435`,original:`世界で一番おひめさま
そういう扱い　心得てよね
その一　いつもと違う髪形に気が付くこと
その二　ちゃんと靴まで見ること　いいね？
その三　わたしの一言には三つの言葉で返事すること
わかったら右手がお留守なのを　なんとかして！
べつに　わがままなんて言ってないんだから
キミに心から思って欲しいの　かわいいって
世界で一番おひめさま
気が付いて　ねえねえ
待たせるなんて論外よ
わたしを誰だと思ってるの？
もう何だか　あまいものが食べたい！
いますぐによ
欠点？かわいいの間違いでしょ
文句は許しませんの
あのね、わたしの話ちゃんときいてる？ちょっとぉ…
あ、それとね　白いおうまさん　決まってるでしょ？
迎えに来て
わかったらかしずいて　手を取って「おひめさま」って
べつに　わがままなんて言ってないんだから
でもね　少しくらい叱ってくれたっていいのよ？
世界でわたしだけのおうじさま
気が付いて　ほらほら
おててが空いてます
無口で無愛想なおうじさま
もう　どうして！気が付いてよ早く
ぜったいキミはわかってない！
わかってないわ…
いちごの乗ったショートケーキ
こだわりたまごのとろけるプリン
みんな　みんな　我慢します…
わがままな子だと思わないで
わたしだってやればできるもん
あとで後悔するわよ
当然です！だってわたしは
世界で一番おひめさま
ちゃんと見ててよね　どこかに行っちゃうよ？
ふいに抱きしめられた　急に　そんな　えっ？
「轢かれる　危ないよ」そう言ってそっぽ向くキミ
…こっちのが危ないわよ`,korean:`세상에서 제일가는 공주님
그에 걸맞은 대우 알아두라고
그 첫 번째 평소와 다른 머리 모양을 눈치챌 것
그 두 번째 제대로 구두까지 살필 것 알았지?
그 세 번째 내 한 마디에는 세 마디로 대답할 것
알겠다면 오른손이 비어 있는 걸 어떻게 좀 해 봐!
딱히 어리광 부리며 말하고 있는 건 아니니까
네 마음속으로부터 생각해 줬으면 해 귀엽다고
세상에서 제일가는 공주님
눈치 채줘 응? 응?
기다리게 하다니 말도 안 돼
나를 누구라고 생각하는 거야?
이제 뭔가 단 것이 먹고 싶어!
지금 당장 말이야
결점? 귀여운 실수니까
불평은 용서하지 않아
저기, 내 말 제대로 듣고 있어? 진짜…
아, 그러고 보니 백마는 준비되어 있는 거지?
마중 나와 줘
알았으면 모시란 말이야 손을 잡고 「공주님」이라고
딱히 어리광 부리며 말하고 있는 건 아니니까
하지만 조금은 꾸짖어 줘도 괜찮다고?
세상에서 나만의 왕자님
눈치 채줘 얼른 얼른
손이 비어있잖아
과묵하고 무뚝뚝한 왕자님
정말 어째서! 눈치 채줘 빨리
정말 너는 모르고 있어!
모르고 있다구…
딸기가 얹힌 쇼트 케이크
정말 좋아하는 달걀이 녹아 있는 푸딩
모두 모두 참을 테니까…
제멋대로인 아이라고 생각하지 말아 줘
나라고해도 하면 할 수 있는 걸
나중에 후회할 거야
당연하지! 왜냐면 나는
세상에서 제일가는 공주님
제대로 보고 있지 않으면 어디론가 가 버린다고?
갑자기 껴안아 버리면 갑자기 이런 엣?
「부딫히겠어 위험해」 그렇게 말하며 고개를 돌리는 너
…이게 더 위험한 걸`},1032:{title:`ロミオとシンデレラ`,nicoUrl:`http://www.nicovideo.jp/watch/sm6666016`,original:`私の恋を悲劇のジュリエットにしないで
ここから連れ出して…
そんな気分よ
パパとママにおやすみなさい
せいぜい いい夢をみなさい
大人はもう寝る時間よ
咽返る魅惑のキャラメル
恥じらいの素足をからめる
今夜はどこまでいけるの？
噛みつかないで 優しくして
苦いものはまだ嫌いなの
ママの作るお菓子ばかり食べたせいね
知らないことがあるのならば
知りたいと思う普通でしょ？
全部見せてよ
あなたにならば見せてあげる私の…
ずっと恋しくてシンデレラ
制服だけで駆けていくわ
魔法よ時間を止めてよ
悪い人に 邪魔されちゃうわ
逃げ出したいのジュリエット
でもその名前で呼ばないで
そうよね 結ばれなくちゃね
そうじゃないと楽しくないわ
ねぇ私と生きてくれる？
背伸びをした長いマスカラ
いい子になるよきっと明日から
今だけ私を許して
黒いレースの境界線
守る人は今日はいません
越えたらどこまでいけるの？
噛みつくほどに 痛いほどに
好きになってたのは私でしょ
パパはでもねあなたのこと嫌いみたい
私のためと差し出す手に
握ってるそれは首輪でしょ
連れ出してよ 私のロミオ
叱られるほど遠くへ
鐘が鳴り響くシンデレラ
ガラスの靴は置いていくわ
だからね 早く見つけてね
悪い夢に 焦らされちゃうわ
きっとあの子もそうだった
落としたなんて嘘をついた
そうよね 私も同じよ
だってもっと愛されたいわ
ほら 私はここにいるよ
私の心そっと覗いてみませんか
欲しいものだけあふれかえっていませんか
まだ別腹よもっともっとぎゅっと詰め込んで
いっそあなたの居場所までも埋めてしまおうか
でもそれじゃ意味ないの
大きな箱より 小さな箱に幸せはあるらしい
どうしよこのままじゃ私は
あなたに嫌われちゃうわ
でも私より欲張りなパパとママは今日も変わらず
そうよね 素直でいいのね
落としたのは金の斧でした
嘘つきすぎたシンデレラ
オオカミに食べられたらしい
どうしようこのままじゃ私も
いつかは食べられちゃうわ
その前に助けに来てね`,korean:`내 사랑을 비극 속의 줄리엣으로 만들지 말아줘
여기서 데리고 나가줘…
그런 기분이야
아빠랑 엄마한테 안녕히 주무세요
부디 좋은 꿈을 꾸세요
어른은 이제 잘 시간이야
숨 막히는 매혹의 캐러멜
부끄러운 맨발을 감싸 안아
오늘밤엔 어디까지 갈 수 있어?
깨물지 말아줘 부드럽게 해줘
쓴 건 아직 싫어하는 걸
엄마가 만들어준 과자만 먹어서 그런 거야
모르는 게 있으면
알고 싶다고 생각하는 게 보통이잖아?
전부 보여줘
당신에게라면 보여줄게 나의…
계속 그리워서 신데렐라
교복차림으로 달려갈게
마법아 시간을 멈춰줘
나쁜 사람에게 가로막혀 버릴 거야
도망치고 싶은 줄리엣
하지만 그 이름으로 부르지 말아줘
그래 맺어져야만해
그렇지 않으면 재미가 없는걸
있잖아 나랑 살아줄래?
어른 흉내를 내 기다란 마스카라
내일부터 꼭 좋은 아이가 될게
지금만은 나를 용서해줘
검은 레이스의 경계선
지켜줄 사람은 오늘은 없어
넘어서면 어디까지 갈 수 있을까?
깨물수록 아플수록
좋아졌던 건 나잖아
아빠는 그래도 당신을 싫어하는 것 같아
날 위해서라며 내민 그 손에
쥐고 있는 그건 목줄이잖아
데리고 가줘 나의 로미오
야단맞을 정도로 먼 곳에
종이 울려퍼져 신데렐라
유리 구두는 놔두고 갈게
그러니까 얼른 찾아줘
나쁜 꿈에 초조해져버릴 거야
분명히 그 아이도 그랬을 거야
떨어뜨렸다고 거짓말을 했어
그래 나도 똑같아
왜냐면 좀 더 사랑받고 싶은걸
자 봐 나는 여기에 있어
제 마음 살짝 들여다보지 않으실래요?
원하는 것만 넘쳐흐르고 있진 않나요?
아직 배가 차지 않았어 좀 더 좀 더 꽉 채워줘
차라리 당신이 있는 곳까지도 메워버릴까
그래도 그래선 의미가 없는걸
큰 상자보다는 작은 상자에 행복이 있다는 듯해
어쩌지 이대로라면 나는
당신에게 미움 받아 버릴 거야
그래도 나보다 욕심 많은 아빠랑 엄마는 오늘도 변함없이
그래 솔직해도 되는 거지
떨어뜨렸던 것은 금도끼였습니다
거짓말이 지나친 신데렐라
늑대에게 먹혀버린 것 같아
어쩌지 이대로라면 나도
언젠가는 먹혀버릴 거야
그 전에 구하러 와줘`},185363:{title:`ロキ`,nicoUrl:`http://www.nicovideo.jp/watch/sm32798041`,original:`さあ 眠眠打破　昼夜逆転 VOX AC30W
テレキャスター背負ったサブカルボーイがバンド仲間にやっほー
アルバイトはネクラモード
対バンにはATフィールド
"人見知り"宣言で逃げる気か BOY
ゆーて お坊っちゃんお嬢ちゃん
お金も才能もなまじっかあるだけ厄介でやんす
Boys be ambitious…like this old man
長い前髪 君 誰の信者
勘違いすんな 教祖はオマエだ
ロキロキのロックンロックンロール
かき鳴らすエレクトリックギターは
Don't Stop！Don't Stop！
さあ君の全てを 曝け出してみせろよ
ロキロキのロックンロックンロール
さあ 日進月歩
いい曲書いてる？ 動員ふえてる？
「知名度あるけど人気はそんなにないから色々大変ですね。」
はっきり言うなよ匿名アイコン はっきり見せない実写のアイコン
いい歳こいて自意識まだ BOY
ぶっちゃけどんだけ賢くあざとくやったって
10年後にメイクは落ちてんだよ
Boys be ambitious…like this old man
生き抜くためだ キメろTake a “Selfy”
死ぬんじゃねえぞ お互いにな！
ロキロキのロックンロックンロール
薄っぺらいラブソングでもいい
Don't Stop！Don't Stop！
さあ目の前のあの子を 撃ち抜いてみせろよ
ロキロキのロックンロックンロール
お茶を濁してちゃ満足できない
スタジオに運ばれたスロートコートは
安心不安心 プレッシャーでいっぱい
「実は 昨夜 昨日 から風邪で声が出ません」
は？
はあ… 寝言は寝て言えベイビー
死ぬんじゃねえぞ お互いにな！
ロキロキのロックンロックンロール
かき鳴らすエレクトリックギターは
Don't Stop！Don't Stop！
さあ君の全てを 曝け出してみせろよ
ロキロキのロックンロックンロール
ロキロキのロックンロックンロール
死ぬんじゃねえぞ
死にたかねえのはお互い様！`,korean:`자 졸음타파 낮밤역전 VOX AC30W
텔레캐스터를 짊어진 서브컬쳐 보이가 밴드 멤버로 야호
아르바이트는 음침 모드
합동 공연에선 AT 필드
“낯가림” 선언으로 도망칠 셈이냐 BOY
그렇게 말해도 도련님 아가씨
돈도 재능도 어중간하게 있어서 성가십니다
Boys be ambitious…like this old man
긴 앞머리 너 누군가의 신자
착각하지마 교주는 네놈이야
로키 로키의 로큰 로큰롤
연주하는 일렉트릭 기타는
Don't Stop! Don't Stop!
자 너의 모든 걸 한 번 드러내 보여줘봐
로키 로키의 로큰 로큰롤
자 일신월보
좋은 노래 쓰고 있어? 동원 관객은 늘었어?
「지명도는 있지만 인기는 그렇게 없어서 이것저것 힘드네요.」
제대로 말해 익명 아이콘 선명하게 보이지 않는 실사의 아이콘
나이는 먹을만큼 먹고 자의식은 아직 BOY
까놓고 말해서 요령 좋게 빈틈없이 해봤자
10년 후에 메이크업은 벗겨질 거야
Boys be ambitious…like this old man
살아가기 위해서야 결정해 Take a “Selfy”
죽지 말자고 피차 말이야!
로키 로키의 로큰 로큰롤
얄팍한 러브송이라도 괜찮아
Don't Stop! Don't Stop!
자 눈앞의 저 아이를 꿰뚫어봐
로키 로키의 로큰 로큰롤
적당히 넘어가면 만족할 수 없어
스튜디오에 옮겨진 스로트 코트 1 는
안심 불안 프레셔로 가득
「사실은 어젯밤 어제 부터 감기 때문에 목소리가 나오질 않습니다」
하?
하아…잠꼬대는 잘 때 말해 베이비
죽지 말자고 피차 말이야!
로키 로키의 로큰 로큰롤
연주하는 일렉트릭 기타는
Don't Stop! Don't Stop!
자 너의 모든 걸 한 번 드러내 보여줘봐
로키 로키의 로큰 로큰롤
로키 로키의 로큰 로큰롤
죽지 말자고
죽고 싶지 않은 건 피차일반이야!`},199209:{title:`ベノム`,nicoUrl:`http://www.nicovideo.jp/watch/sm33624822`,original:`足りないものな～んだ？ 僕らの人生
正解どこなんだ 探せよ探せ
例外ない 二進も三進も 零下以内なら劣化以外ない
正味クソゲーだ カラ空回れ
倦怠モード「苦」だ 僕らの人生
校内猛毒だ 屈めよ屈め
盛大KNIGHT 和気あいゴッコは 成敗DIE by 生産性ない
後悔もう「独」だ 笑えよ笑え
心のレシピは かまちょ味 寂ジャンキー
だんだん強がって ドロドロに伏す
ドクドク呑み込んで 苦しんで泣いて 吐き出せないの ベノベノム
さよなラ
あらま
求愛性 孤独 ドク 流るルル 愛をもっと 頂戴な ねぇ痛い痛いの とんでけ
存在感 血 ドクドク 零るルル 無いの？もっと 愛 愛 哀 哀
叫ベベベノム めっ！
最高点ゼロだ 僕らの人生
断然テンションLOWだ 屈めよ屈め
ロンリーNIGHT テッペン回って 狼狽ない脳内HOPE
もう一回オーバードーズ刑だ アガれよアガれ
心の中身は 無理オブ無理ジャンキー
どんどん強がって バラバラに伏す
ドクドク呑み込んで 苦しんで泣いて 逃げ出せないの ベノベノム
あらま
求愛性 孤独 ドク 流るルル 愛をもっと 頂戴な ねぇ痛い痛いの とんでけ
存在感 既読 ドク 欲しがルル 無いの？もっと愛 愛 愛 愛
滅べベベノム めっ！
もう悪性 届く毒　回るルル 哀でもっと傷害な ねえ 痛い痛いのSick Sick
存在抹消毒ドク 消えるルル 無いのずっと
愛 愛 哀 哀 愛 愛 哀 哀
愛
求愛性 孤独 ドク 流るルル 愛をもっと 頂戴な ねぇ痛い痛いの とんでけ
存在感 血 ドクドク 零るルル 無いの？もっと 愛 愛 哀 哀
叫べベベノム 叫べベベノム 叫ベベベノム めっ！`,korean:`부족한 건 뭐~야? 우리들의 인생
정답은 어디냐 찾아라 찾아
예외없이 이러지도 저러지도 영하 이내라면 열화 이외엔 없어
속은 쓰레기 게임이야 텅 빈 채 맴돌아
권태 모드 「고」야 우리들의 인생
교내 맹독이다 숙여라 숙여
성대 KNIGHT 화기애애 흉내는 처벌 DIE by 생산성 없어
후회 이젠 「독」이야 웃어라 웃어
마음의 레시피는 놀아달라는 외로운 정키
점점 센 척하며 진흙탕에 드러누워
콸콸 삼키면서 괴롭고 울어서 토해낼 수 없어 베노베놈
잘 가
어머나
구애성 고독 콸콸 계속 흘러가 사랑을 더 줬으면 해 자 아픈 거 아픈 거 다 날아가라
존재감 피 철철 계속 흘러넘쳐 없는 거야? 좀 더 사랑 사랑 슬픔 슬픔
외쳐라 베 베놈 떽!
최고점 제로인 우리들의 인생
단연 텐션 LOW야 숙여라 숙여
론리 NIGHT 조각을 돌리며 당황하지 않는 뇌내 HOPE
한 번 더 오버도즈형이야 올라가라 올라가
마음 속은 무리 오브 무리 정키
점점 강한 척하며 뿔뿔이 흩어져 엎드려
콸콸 삼키면서 괴롭고 울어서 도망칠 수 없어 베노베놈
어머나
구애성 고독 독 계속 흘러가 사랑을 더 줬으면 해 자 아픈 거 아픈 거 다 날아가라
존재감 읽음 콸콸 계속 원해 없는 거야? 좀 더 사랑 사랑 사랑 사랑
망해라 베 베놈 떽!
이젠 악성 닿아라 독 계속 돌아가 슬픔으로 더 상해를 제발 아파 아파 Sick Sick
존재 말소 독 콸콸 계속 사라져 없는데 계속
사랑 사랑 슬픔 슬픔 사랑 사랑 슬픔 슬픔
사랑
구애성 고독 독 계속 흘러가 사랑을 더 줬으면 해 자 아픈 거 아픈 거 다 날아가라
존재감 피 철철 계속 흘러넘쳐 없는 거야? 좀 더 사랑 사랑 슬픔 슬픔
외쳐라 베 베놈 외쳐라 베 베놈 외쳐라 베 베놈 떽!`},3022:{title:`炉心融解`,nicoUrl:`http://www.nicovideo.jp/watch/sm8089993`,original:`街明かり華やか
エーテル麻酔の冷たさ
眠れない午前二時
全てが急速に変わる
オイル切れのライター
焼けつくような胃の中
全てがそう嘘なら
本当によかったのにね
君の首を絞める夢を見た
光の溢れる昼下がり
君の細い喉が跳ねるのを
泣き出しそうな眼で見ていた
核融合炉にさ
飛び込んでみたいと思う
真っ青な光包まれて奇麗
核融合炉にさ
飛び込んでみたらそしたら
すべてが許されるような気がして
ベランダの向こう側
階段を昇ってゆく音
陰りだした空が
窓ガラスに部屋に落ちる
拡散する夕暮れ
泣き腫らしたような陽の赤
融けるように少しずつ
少しずつ死んでゆく世界
君の首を絞める夢を見た
春風に揺れるカーテン
乾いて切れた唇から
零れる言葉は泡のよう
核融合炉にさ
飛び込んでみたいと思う
真っ白に記憶 融かされて消える
核融合炉にさ
飛び込んでみたらまた昔みたいに
眠れるようなそんな気がして
時計の秒針や
テレビの司会者や
そこにいるけど見えない誰かの
笑い声飽和して反響する
アレグロ・アジテート
耳鳴りが消えない止まない
アレグロ・アジテート
耳鳴りが消えない止まない
誰もみんな消えてく夢を見た
真夜中の部屋の広さと静寂が
胸につっかえて
上手に息ができなくなる
核融合炉にさ
飛び込んでみたらそしたら
きっと眠るように消えていけるんだ
僕のいない朝は
今よりずっと素晴らしくて
全ての歯車が噛み合った
きっとそんな世界だ`,korean:`거리의 불빛 화려함
에테르 마취의 차가움
잠들 수 없는 오전 2시
모든 게 빠르게 변해가
오일이 떨어진 라이터
타들어가는 듯한 위 속
모든 게 그래 거짓이라면
정말로 좋았을 텐데
너의 목을 조르는 꿈을 꿨어
빛이 흘러넘치는 정오 무렵
너의 가냘픈 목이 고동치는 것을
울 것만 같은 눈으로 보고 있었어
핵융합로에 말이야
뛰어들어 보고 싶다고 생각해
새파란 빛에 감싸져 아름다워
핵융합로에 말이야
뛰어들어 본다면 그렇다면
모든 게 용서받을 것 같은 기분이 들어서
베란다의 건너편
계단을 올라가는 소리
그늘을 드리운 하늘이
유리창에 방에 떨어져
확산하는 황혼
울어서 눈이 부은 듯한 태양의 붉음
녹는 것처럼 조금씩
조금씩 죽어가는 세계
너의 목을 조르는 꿈을 꿨어
봄바람에 흔들리는 커튼
말라비틀어진 입술로부터
흘러넘치는 말은 물거품 같아
핵융합로에 말이야
뛰어들어 보고 싶다고 생각해
새하얗게 기억이 녹아서 사라져
핵융합로에 말이야
뛰어들어 본다면 다시 옛날처럼
잠들 수 있을 것 같은 그런 기분이 들어서
시계의 초침이나
텔레비전의 사회자나
그곳에 있는데도 보이지 않는 누군가의
웃음소리 포화해서 메아리쳐
알레그로 1 ・아지타토 2
귀울림이 사라지지 않아 멈추지 않아
알레그로・아지타토
귀울림이 사라지지 않아 멈추지 않아
그 모두가 사라지는 꿈을 꾸었어
한밤중 방의 넓음과 정적이
가슴에 걸려서
손쉽게 숨을 쉴 수 없게 돼
핵융합로에 말이야
뛰어들어 본다면 그렇다면
분명 잠드는 것처럼 사라져갈 거야
내가 없는 아침은
지금보다 더 멋져서
모든 톱니바퀴가 맞물린
분명 그런 세계야`},19094:{title:`ロストワンの号哭`,nicoUrl:`http://www.nicovideo.jp/watch/sm20244918`,original:`刃渡り 数 センチの 不信感が
挙げ句の果て 静脈を 刺しちゃって
病弱な 愛が 飛び出すもんで
レスポールさえも 凶器に 変えてしまいました
ノーフィクション
数学と 理科は 好きですが
国語が どうも ダメで 嫌いでした
正しいのが どれか 悩んでいりゃ
どれも 不正解という オチでした
本日の 宿題は 無個性な 僕のこと
過不足無い 不自由無い 最近に 生きていて
でも どうして 僕達は 時々に いや毎日
悲しいって言うんだ
淋しいって言うんだ
黒板の この 漢字が 読めますか
あの 子の 心象は 読めますか
その 心を 黒く 染めたのは
おい 誰なんだよ おい 誰なんだよ
そろばんで この 式が 解けますか
あの 子の 首の 輪も 解けますか
僕達 このまんまで いいんですか
おい どうすんだよ
もう どうだって いいや
いつまで 経ったって 僕達は
ぞんざいな 催眠に 酔っていて
どうしようもない 位の 驕傲を
ずっと 匿っていたんだ
昨日の 宿題は 相変わらず 解けないや
過不足無い 不自由無い 最近に 生きていて
でも どうして 僕達の 胸元の 塊は
消えたいって言うんだ
死にたいって言うんだ
黒板の この 漢字が 読めますか
あの 子の 心象は 読めますか
その 心を 黒く 染めたのは
おい 誰なんだよ おい 誰なんだよ
そろばんで この 式が 解けますか
あの 子の 首の 輪も 解けますか
僕達 このまんまで いいんですか
おい どうすんだよ おい どうすんだよ
面積比の 公式 言えますか
子供の 時の 夢は 言えますか
その 夢すら 溝に 捨てたのは
おい 誰なんだよ
もう 知ってんだろ
いつになりゃ 大人に なれますか
そもそも 大人とは 一体全体 何ですか
どなたに 伺えば いいんですか
おい どうすんだよ
もう どうだって いいや`,korean:`칼날 길이 수 센티의 불신감이
결국 정맥을 찔러버려서
병약한 사랑이 뛰쳐나가버려서
레스폴마저도 흉기로 바꾸어 버렸습니다
노 픽션
수학과 과학은 좋아하지만
국어는 어떻게 해도 안 돼서 싫었습니다
올바른 게 어느 것인지 고민하니
어느 것이든 오답이라는 답이었습니다
오늘의 숙제는 무개성한 나에 대한 것
과부족 없이 부자유 없이 최근을 살아가고 있어
그렇지만 어째서 우리는 때때로 아니 매일
슬프다고 말하는 거야
외롭다고 말하는 거야
칠판의 이 한자를 읽을 수 있습니까
저 아이의 심상을 읽을 수 있습니까
그 마음을 검게 물들인 것은
이봐 누구인 거야 이봐 누구인 거야
주판으로 이 식을 풀 수 있습니까
저 아이 목의 고리도 풀 수 있습니까
우리들은 이대로 괜찮은 걸까요
이봐 어쩔 거야
이제 아무래도 좋아
얼마가 지나가더라도 우리는
아무렇게나 최면에 취해버려서
어쩔 수 없을 정도의 교만을
계속 숨기고 있었어
어제의 숙제는 여전히 풀리지 않아
과부족 없이 부자유 없이 최근을 살아가고 있어
그렇지만 어째서 우리들의 가슴 속 응어리는
사라지고 싶다고 말하는 거야
죽고 싶다고 말하는 거야
칠판의 이 한자를 읽을 수 있습니까
저 아이의 심상을 읽을 수 있습니까
그 마음을 검게 물들인 것은
이봐 누구인 거야 이봐 누구인 거야
주판으로 이 식을 풀 수 있습니까
저 아이 목의 고리도 풀 수 있습니까
우리들은 이대로 괜찮은 걸까요
이봐 어쩔 거야 이봐 어쩔 거야
면적비의 공식을 말할 수 있습니까
어릴 때의 꿈은 말할 수 있습니까
그 꿈마저 시궁창에 버린 것은
이봐 누구인 거야
이미 알고 있잖아
언제가 되면 어른이 될 수 있습니까
애초에 어른이란 건 대체 무엇입니까
누구에게 물어봐야 하는 겁니까
이봐 어쩔 거야
이제 아무래도 좋아`},354245:{title:`神っぽいな`,nicoUrl:`http://www.nicovideo.jp/watch/sm39334235`,original:`(Oh my god)
愛のネタバレ 「別れ」っぽいな
人生のネタバレ 「死ぬ」っぽいな
なにそれ意味深でかっこいいじゃん…
それっぽい単語集で踊ってんだ　失敬
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
ぽいじゃん　ぽいじゃん
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる
神っぽいな
もういいぜ　もういいぜ　それ
もういいぜ　もういいぜ　逆に興奮してきたなあ
おっきいね　おっきいね　夢
おっきいね　おっきいね
景気いいけど　品性はTHE END
うええい　うええい
“Gott ist tot"
神っぽいな　それ　卑怯　神っぽいな　それ　"My God"
アイウォンチュー　ウォンチュー　IQが下がっていく感じ
邪心ぽいな　それ　畢竟　邪心ぽいな　それ　"My God"
アイヘイチュー　ヘイチュー　害虫はどっち
その髪型　その目　その口元
その香水　その服　そのメイク
アレっぽいな　それ　比況　アレっぽいな　それ
その名言　その意見　その批評
そのカリスマ　そのギャグ　そのセンス
神っぽいな　それ　卑怯
ぽいな　ぽいな　ぽい　憧れちゃう！
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
ぽいじゃん　ぽいじゃん
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる
神っぽいな
メタ思考する本質は悪意？　人を小馬鹿にしたような作為
無為に生き延びるのは難しい　権力に飲まれて揺らぐ灯り
神を否定し神に成り代わり　玉座で豹変する小物達
批判に見せかけ自戒の祈り　Do you know？
何言ってんの？　それ　ウザい　何言ってんの？　それ
意味がよくわかんないし　眠っちゃうよ　マジ
飽きっぽいんだ　オーケー　みんな　飽きっぽいんだ　オーケー
踊れるやつ　ちょうだい　ちょうだい　ビーム
きっしょいね　きっしょいね　それ
きっしょいね　きっしょいね
逆にファンになってきたじゃん
ちっちゃいね　ちっちゃいね　器
ちっちゃいね　ちっちゃいね
天才ゆえ孤独ですね
かっけえ…　かっけえ…
“Gott ist tot"
神っぽいな　それ　卑怯　神っぽいな　それ 　"My God"
超健康　健康　言い張って　くたばっていく感じ
ヤケっぽいな　それ　畢竟　ヤケっぽいな　それ　"My God"
もう哀愁　哀愁　エピゴーネンのヒール
そのタイトル　その絵　そのストーリー
その音楽　その歌　そのメロディ
アレっぽいな　それ　比況　アレっぽいな　それ
その名言　その意見　その批評
そのカリスマ　そのギャグ　そのセンス
神っぽいな　それ　卑怯
ぽいな　ぽいな　ぽい　憧れちゃうわ！
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
ぽいじゃん　ぽいじゃん
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる　"風"
とぅ　とぅる　とぅ　とぅ　とぅる
神っぽいな
愛のネタバレ 「別れ」っぽいな
人生のネタバレ 「死ぬ」っぽいな
すべて理解して患った
無邪気に踊っていたかった　人生`,korean:`(Oh my god)
사랑의 스포일러, 「이별」같네
인생의 스포일러, 「죽는다」같네
뭐야 그거 의미심장하고 멋있잖아…
그럴듯한 단어집으로 춤추고 있어, 실례
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
같잖아, 같잖아
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
투 투루 투 투 투루
신 같네
이제 됐어, 이제 됐어 그건
이제 됐어, 이제 됐어, 오히려 흥분되기 시작했는걸
커다랗네, 커다랗네, 꿈
커다랗네, 커다랗네
경기는 좋지만, 품성은 THE END
웨에이 웨에이
“Gott ist tot 1 ”
신 같네 그거, 비겁, 신 같네 그거 “My God”
아이 원트 유, 원트 유, IQ가 내려가는 느낌
사심 같네 그거, 결국 사심 같네 그거 “My God”
아이 헤이트 유, 헤이트 유, 해충은 누구
그 머리 모양, 그 눈, 그 입가
그 향수, 그 옷, 그 메이크업
저거 같네 그거, 비교, 저거 같네 그거
그 명언, 그 의견, 그 비평
그 카리스마, 그 개그, 그 센스
신 같네 그거, 비겁
같네, 같네, 같아, 동경하게 돼!
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
같잖아, 같잖아
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
투 투루 투 투 투루
신 같네
메타 사고하는 본질은 악의? 사람을 좀 바보 취급하는 듯한 조작
하릴없이 연명하는 건 어려워, 권력에 삼켜져 일렁이는 불빛
신을 부정하고 신을 자처하며, 옥좌에서 급변하는 잔챙이들
비판인 꾸며낸 자숙의 기도, Do you know?
무슨 소리야? 그거 짜증나, 무슨 소리야? 그거
의미도 잘 모르겠고, 잠들어버려, 진짜로
질린 것 같아, 오케이, 다들 질린 것 같아, 오케이
춤출 수 있는 걸 줘, 주세요 빔
기분 나쁘네, 기분 나쁘네, 그거
기분 나쁘네, 기분 나쁘네
오히려 팬이 되어버렸는걸
조그맣네, 조그맣네, 그릇
조그맣네, 조그맣네
천재라서 고독한 거네
쩔어… 쩔어…
“Gott ist tot”
신 같네 그거, 비겁, 신 같네 그거 “My God”
초건강, 건강, 우겨대다 죽어가는 느낌
포기 같네 그거, 결국, 포기같네 그거 “My God”
이미 애수, 애수, 에피고넨 2 의 힐
그 제목, 그 그림, 그 스토리
그 음악, 그 노래, 그 멜로디
저거 같네 그거, 비교, 저거 같네 그거
그 명언, 그 의견, 그 비평
그 카리스마, 그 개그, 그 센스
신 같네 그거, 비겁
같네, 같네, 같아, 동경하게 돼!
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
같잖아, 같잖아
투 투루 투 투 투루 “풍”
투 투루 투 투 투루 “풍”
투 투루 투 투 투루
신 같네
사랑의 스포일러, 「이별」같네
인생의 스포일러, 「죽는다」같네
전부 이해하고서 앓았던
천진난만하고 춤추고 싶었던, 인생`},4979:{title:`カゲロウデイズ`,nicoUrl:`http://www.nicovideo.jp/watch/sm15751190`,original:`８月１５日の午後１２時半くらいのこと
天気が良い
病気になりそうなほど眩しい日差しの中
することも無いから君と駄弁っていた
「でもまぁ夏は嫌いかな」
猫を撫でながら 君はふてぶてしくつぶやいた
あぁ、逃げ出した猫の後を追いかけて
飛び込んでしまったのは赤に変わった信号機
バッと通ったトラックが君を轢きずって鳴き叫ぶ
血飛沫の色、君の香りと混ざり合ってむせ返った
嘘みたいな陽炎が「嘘じゃないぞ」って嗤ってる
夏の水色、かき回すような蝉の音に全て眩んだ
目を覚ました時計の針が鳴り響くベッドで
今は何時？
８月１４日の午前１２時過ぎ位を指す
やけに煩い蝉の声覚えていた
でもさぁ、少し不思議だな。
同じ公園で昨日見た夢を思い出した
「もう今日は帰ろうか」道に抜けた時
周りの人は皆上を見上げ口を開けていた
落下してきた鉄柱が君を貫いて突き刺さる
劈く悲鳴と風鈴の音が木々の隙間で空廻り
ワザとらしい陽炎が「夢じゃないぞ」って嗤ってる
眩む視界に君の横顔、笑っているような気がした
何度世界が眩んでも陽炎が嗤って奪い去る。
繰り返して何十年。もうとっくに気が付いていたろ。
こんなよくある話なら結末はきっと１つだけ。
繰り返した夏の日の向こう。
バッと押しのけ飛び込んだ、瞬間トラックにぶち当たる
血飛沫の色、君の瞳と軋む体に乱反射して
文句ありげな陽炎に「ざまぁみろよ」って笑ったら
実によく在る夏の日のこと。 そんな何かがここで終わった。
目を覚ました８月１４日のベッドの上
少女はただ
「またダメだったよ」と一人猫を抱きかかえてた`,korean:`8월 15일 오후 12시 반쯤에 일어났던 일
날씨가 좋네
아찔할 정도로 눈부셨던 햇살 속에서
할 일도 없어서 너와 잡담을 하고 있었어
「그래도 뭐 여름은 싫다」
고양이를 쓰다듬으며 너는 넉살좋게 투덜거렸어
아아, 도망친 고양이 뒤를 황급히 쫓아가다가
뛰어들어 버린 곳은 빨간 색으로 바뀐 신호등
팟하고 나타난 트럭이 너를 치어버리고 울며 외쳤어
튀는 피의 색과, 너의 향기가 섞여 나와서 숨이 막혔어
거짓말 같은 아지랑이가 「거짓말 아냐」라며 비웃고 있어
여름의 물빛, 휘젓는 매미 소리가 전부 캄캄해져왔어
눈을 뜬 건 시계 바늘이 울려 퍼지는 침대였어
지금은 몇 시?
8월 14일 오전 12시를 넘어갈 쯤의 시간을 가리켰어
정말 시끄러웠던 매미 소리가 기억나는데
근데 말이야, 조금 이상하네.
같은 공원에서 어제 꾸었던 꿈이 떠올랐어
「슬슬, 오늘은 돌아가자」 골목을 나오는 순간
주위의 사람들이 모두 위쪽을 보며 입을 벌리고 있었어
낙하해오는 철근이 너의 몸을 관통해 꿰뚫었어
찢어지는 비명과 풍경 소리가 나무 사이의 하늘에서 맴돌고 있어
부자연스러운 아지랑이가 「꿈이 아니야」라며 비웃고 있어
아찔해진 시야 속 너의 옆얼굴이 웃고 있는 것 같은 느낌이 들었어
몇 번이고 세계가 깜깜해져도 아지랑이가 비웃으며 모두 뺏어가.
반복해온지 몇 십 년. 벌써 알고 있었잖아.
이런 흔해빠진 이야기라면 결말은 분명히 하나뿐.
반복되었던 여름날의 저편.
팟하고 밀어내 뛰어들고, 순간 트럭에 부딪혔어
튀는 피의 색과, 너의 눈동자가 삐걱거리는 몸에 난반사해서
불만스러운 듯 한 아지랑이에게 「봤지」라며 비웃었더니
정말 흔해빠졌던 여름날의 일상. 그런 뭔가가 여기서 끝났어.
눈을 떴던 8월 14일의 침대 위
소녀는 그저
「또 실패했어」라며 혼자서 고양이를 끌어안았어`},141649:{title:`ダンスロボットダンス`,nicoUrl:`http://www.nicovideo.jp/watch/sm30177801`,original:`DANCE!
自在のステップトゥステップだって
プログラムの範疇さ
YOU!
呼吸を乱している？
なんて非効率的でしょう
ロボットダンス
LOCK!
交わしてアイトゥアイ
すでに次元も超えた戦場だ
アイ
思考を乱している
胸が高鳴っていく
インプット
UP SIDE
UP SIDE DOWN
UP SIDE DOWN SIDE UP AND DOWN
LEFT SIDE
LEFT SIDE RIGHT
LEFT RIGHT UP DOWN
YOU AND ME
ときめく心のモーションが
あなたに共鳴して止まないの！
合理とは真逆のプログラム
知りたい 知りたい
ねえもっと 付きあって！
ダンスロボットダンス
もーいいかい？
ダンスロボットダンス
まーだだよ
ダンスロボットダンス
もーいいかい？
ダンスロボットダンス
もーちょっと！
1.危ないことはしちゃダメ
2.指示には従うこと
3.自分の身は守ること
4.ドキドキさせないこと！
PUNK!
覚束ないモーションなんて、
プログラムの範疇外
アイ
視界 曇っている
再度取り返せるか
シンキング
UP SIDE
UP SIDE DOWN
UP SIDE DOWN SIDE UP AND DOWN
LEFT SIDE
LEFT SIDE RIGHT
LEFT RIGHT UP DOWN
YOU AND ME
ときめく心のモーションは
あなたに伝わりやしないな
呼吸や温度の意味なんて
知らない 要らない
ねえもっと 近づいて
恋とは心のバグなのさ
それでも共鳴して、
いたいの！
あなたとわたしの
シンギュラリティ
ごめんね！ ごめんね！
もうずっと 付きあって！
ダンスロボットダンス
もーいいかい？
ダンスロボットダンス
まーだだよ
ダンスロボットダンス
もーいいかい？
ダンスロボットダンス
もーいいよ！`,korean:`DANCE!
자재의 스텝 투 스텝이라니
프로그램내의 범주야
YOU!
호흡이 흐트러지고 있어?
정말 비효율적이네
로봇 댄스
LOCK!
주고받는 아이 투 아이
이미 차원도 넘어선 전쟁터야
사랑
사고를 어지럽히고 있어
가슴이 울렁거리는
인풋
UP SIDE
UP SIDE DOWN
UP SIDE DOWN SIDE UP AND DOWN
LEFT SIDE
LEFT SIDE RIGHT
LEFT RIGHT UP DOWN
YOU AND ME
설레는 마음의 모션이
당신과 공명하는 걸 멈추질 않아!
합리와는 정반대인 프로그램
알고 싶어 알고 싶어
저기 좀 더 만나줘!
댄스 로봇 댄스
이제 됐어?
댄스 로봇 댄스
아직이야
댄스 로봇 댄스
이ー제 됐어?
댄스 로봇 댄스
조금만 더!
1.위험한 일은 하면 안돼
2.지시에는 따를 것
3.자신의 몸은 지킬 것
4.두근두근 하지 말 것!
PUNK!
이해할 수 없는 모션 같은 건,
프로그램의 범주 외
사랑
시야가 흐려져가
다시 돌아갈 수 있을까
Thinking
UP SIDE
UP SIDE DOWN
UP SIDE DOWN SIDE UP AND DOWN
LEFT SIDE
LEFT SIDE RIGHT
LEFT RIGHT UP DOWN
YOU AND ME
설레는 마음의 모션은
당신에게 전해지지 않는 걸
호흡이나 온도의 의미 따윈
몰라 필요 없어
저기 좀 더 가까이 와줘
사랑은 마음의 버그인 거야
그래도 공명해서,
아픈 걸! 1
당신과 나의
싱귤래리티 2
미안해! 미안해!
이제 계속 만나줘!
댄스 로봇 댄스
이제 됐어?
댄스 로봇 댄스
아직이야
댄스 로봇 댄스
이ー제 됐어?
댄스 로봇 댄스
이제 좋아!`},2978:{title:`パンダヒーロー`,nicoUrl:`http://www.nicovideo.jp/watch/sm13386216`,original:`廃材にパイプ　錆びた車輪
銘々に狂った　絵画の市
黄色いダーツ板に　注射の針と
ホームベースに　縫糸の手
お困りならばあいつを呼べ
送電塔が囲むグラウンド
白黒曖昧な正義のヒーロー
左手には金属バット
ノイズだけ吐いて　犬ラジオ
フラフラにネオン　バニーガール
相場はオピウムの種一粒
奥の方に呑まれていく
「一つ頼むぜ、お願いだ」
カラカラの林檎差し出して
何でもないような声で愚図って
さあ　何処にも行けないな
パッパッパラッパパパラパ
煙る　蒸気　喧騒の目
パッパッパラッパパパラパ
ここで　登場　ピンチヒッター
パッパッパラッパパパラパ
あれは　きっと　パンダヒーロー
パッパッパラッパパパラパ
さらば　一昨日　殺人ライナー
カニバリズムと言葉だけ
歌うアンドロイドと遊んでる
きっと嫌われてんだ我がヒーロー
きっと望まれてんだほらヒーロー
カニバリズムと言葉だけ
歌うアンドロイドと遊んでる
きっと嫌われてんだ我がヒーロー
きっと望まれてんだほらヒーロー
パッパッパラッパパパラパ
狙い　眩む　三遊間
パッパッパラッパパパラパ
ここで　登場　ピンチライナー
パッパッパラッパパパラパ
つまり　二点　ビハインド
パッパッパラッパパパラパ
上手く行かない感情制限
バケツ被った猫が泣く
一人また一人消えて行く
今更どうしようもないこのゲーム
さあ　何処にも行けないな
パッパッパラッパパパラパ
がなる　売女　暴言の目
パッパッパラッパパパラパ
ブザー　蜘蛛の子　警報灯
パッパッパラッパパパラパ
あれは　きっと　パンダヒーロー
パッパッパラッパパパラパ
さらば　一昨日　殺人ライナー
壊して回れ　ブラウン管
さらば　一昨日　殺人ライナー`,korean:`폐재의 파이프 녹슨 수레바퀴
모두가 미쳐버린 회화의 도시
노란 다트 판에 주사 바늘과
홈 베이스에 재봉실의 손
곤란하다면 그 녀석을 불러
송전탑이 에워싼 그라운드
흑백이 애매한 정의의 히어로
왼손에는 금속 배트
노이즈만 뱉어대는 개같은 라디오
휘청휘청대는 네온 바니 걸
시세는 아편 한 알
안쪽으로 삼켜져가고 있어
「한 가지 바라는 게 있어, 부탁이야」
바싹 마른 사과를 내밀고
아무것도 아닌 듯한 목소리로 칭얼대며
자 어디에도 갈 수가 없네
팟팟파랏파파파라파
뿌연 수증기 떠들썩한 눈
팟팟파랏파파파라파
여기서 등장한 핀치 히터
팟팟파랏파파파라파
저것은 분명 판다 히어로
팟팟파랏파파파라파
그럼 안녕 그저께의 살인 라이너
카니발리즘과 말 뿐인
노래하는 안드로이드와 놀고 있어
분명 미움 받고 있는 우리의 히어로
분명 바라고 있는 거야 봐 히어로
카니발리즘과 말 뿐인
노래하는 안드로이드와 놀고 있어
분명 미움 받고 있는 우리의 히어로
분명 바라고 있는 거야 봐 히어로
팟팟파랏파파파라파
목적 아찔한 삼유간
팟팟파랏파파파라파
여기서 등장 핀치 라이너
팟팟파랏파파파라파
다시 말해 2점 비하인드
팟팟파랏파파파라파
잘 풀리지 않는 감정 제한
양동이를 뒤집어 쓴 고양이가 울어
한 사람 또 한 사람 사라져가
이제 와서는 어쩔 수 없는 이 게임
자 어디에도 갈 수가 없네
팟팟파랏파파파라파
고함치는 창녀 폭언의 눈
팟팟파랏파파파라파
버저 거미의 아이 경보등
팟팟파랏파파파라파
저것은 분명 판다 히어로
팟팟파랏파파파라파
그럼 안녕 그저께의 살인 라이너
부수고 돌아가는 브라운관
그럼 안녕 그저께의 살인 라이너`},106773:{title:`エイリアンエイリアン`,nicoUrl:`http://www.nicovideo.jp/watch/sm28576299`,original:`ゆれる街灯　篠突く雨
振れる感情　感覚のテレパス
迷子のふたりはコンタクト
ココロは恋を知りました
タイトロープ　ツギハギの制服
重度のディスコミュニケーション
眼光 赤色にキラキラ
ナニカが起こる胸騒ぎ
エイリアン　わたしエイリアン
あなたの心を惑わせる
交ざりあう宇宙の引力で
感じてる気持ちはトキメキ
エイリアン　あなたのエイリアン
引きあう心は逃れられない
あなたに未体験あげる
異世界の果てまで　トキメキ　スキ
点灯と消灯を 繰り返している蛍光灯
超常な混沌が 静かにあなたを蝕んだ
並行な信号は 特異点に因り交わった
創造現実盲信症 感応性本能
シンドローム　ひとりきり夜な夜な
空想　描くまるでグリモワ
サーチライト　避ける浮遊機
「まだあなたは全てを知りたい？」
エイリアン　わたしエイリアン
あなたの心を惑わせる
瞳に映らない引力に　気づいてよわたしは
エイリアン　あなたのエイリアン
触れあえば傷は二度と消えない
降りそそぐ無数の隕石も
ときめく心には　届かない！
エイリアン　ふたりはエイリアン
高鳴る気持ちが抑えられない！
あなたは未確認生命体
異世界の果てまであなたが　好き`,korean:`일렁이는 가로등 줄기차게 내리는 비
흔들리는 감정 감각의 텔레패스
미아인 두 사람의 콘택트
마음은 사랑을 알게 되었습니다
타이트 로프 누덕누덕 기운 제복
중증의 디스커뮤니케이션
안광은 붉은색으로 반짝반짝
무언가가 일어난다는 설렘
에일리언 나는 에일리언
당신의 마음을 유혹해
섞여드는 우주의 인력으로
느껴지는 감정은 두근두근
에일리언 당신의 에일리언
서로 끌어당기는 마음은 피할 수 없어
당신에게 미지의 경험을 줄게
이세계의 끝까지 두근두근 좋아
점등과 소등을 되풀이하고 있는 형광등
초현실적인 혼돈이 슬며시 당신을 침식하고 있어
병행하던 신호는 특이점에 의해 엇갈리고
창조 현실 맹신증 감응성 본능
신드롬 혼자서 매일 밤마다
공상을 그려내 마치 그리무어
서치라이트 피해다니는 부유기
「당신은 아직도 모든 걸 알고 싶은 거야?」
에일리언 나는 에일리언
당신의 마음을 유혹해
눈동자에 비춰지지 않던 인력을 깨달아줘, 나는ー
에일리언 당신의 에일리언
닿게 되면 상처는 두 번 다시 사라지지 않아
쏟아지는 무수히 많은 운석도
두근대는 마음에는 닿지 않아!
에일리언 두 사람은 에일리언
고동치는 마음을 막을 수가 없어!
당신은 미확인 생명체
이세계의 끝까지 당신이 좋아`},135628:{title:`シャルル`,nicoUrl:`http://www.nicovideo.jp/watch/sm29822304`,original:`さよならはあなたから言った
それなのに頬を濡らしてしまうの
そうやって昨日の事も
消してしまうなら
もういいよ
笑って
花束を抱えて歩いた
意味もなく ただ街を見下ろした
こうやって理想の縁に
心を置き去っていく もういいか
空っぽでいよう それでいつか
深い青で満たしたのなら
どうだろう こんな風に
悩めるのかな
愛を謳って謳って雲の上
濁りきっては見えないや
嫌　嫌 嫌 遠く描いていた日々を
語って語って夜の群れ
いがみ合ってきりがないな
否　否 否 笑い合ってさよなら
朝焼けとあなたの溜息
この街は僕等の夢を見てる
今日だって互いの事を
忘れていくんだね
ねえ　そうでしょ
黙っていよう　それでいつか
苛まれたとしても
別に良いんだよ　こんな憂いも
意味があるなら
恋と飾って飾って　静かな方へ
汚れきった言葉を
今 今 今　「此処には誰もいない」 「ええ、そうね」
混ざって混ざって　二人の果て
譲り合って何もないな
否　否 否 痛みだって教えて
きっときっとわかっていた
騙し合うなんて馬鹿らしいよな
ずっとずっと迷っていた
ほらね　僕等は変われない
そうだろう　互いのせいで
今があるのに
愛を謳って謳って雲の上
濁りきっては見えないや
嫌　嫌 嫌 日に日に増えていた後悔を
語って語って夜の群れ
許し合って意味もないな
否 否 否
愛を謳って謳って雲の上
語って語って夜の群れ
哂い合ってさよなら`,korean:`안녕이라고는 네가 말했어
그런데도 뺨을 적시고 마는걸
그렇게 어제의 일도
없애버릴 거라면
이제 됐어
웃어봐
꽃다발을 안고서 걸어왔어
의미도 없이 그저 거리를 내려다봤어
이렇게 이상적인 인연에
마음을 두고 떠나가 이제 된걸까
텅 비어있어 이걸로 언젠가
깊은 푸름으로 채워지게 된다면
어떨까 이런 식으로
고민하게 되려나
사랑을 노래해 노래해 구름 위에서
흐려진 채로는 보이지 않아
싫어 싫어 싫어 오랫동안 그려왔던 날들을
말하는 말하는 밤의 무리
으르렁거려대 끝이 없는걸
아냐 아냐 아냐 서로 웃으며 안녕
아침놀과 너의 한숨
이 거리는 우리들의 꿈을 꾸고 있어
오늘도 서로의 일을
잊어가고 있네
그래 그렇지
잠자코 있어 그걸로 언젠가
시달리게 된다고 해도
딱히 상관없어 이런 근심에도
의미가 있다면
사랑과 장식해 꾸며 조용한 곳으로
더럽혀진 말을
지금 지금 지금 「여기에는 누구도 없어」 「그래, 그렇네」
섞이고 섞여 두 사람의 끝
서로 양보해 아무것도 없는 걸
아냐 아냐 아냐 아픔도 가르쳐줘
분명히 분명히 알고 있었어
서로 속이다니 바보 같네
계속 계속 헤매어왔어
자 봐 우리들은 변하지 않아
그래 서로의 잘못으로 인해
지금이 있는 거야
사랑을 노래해 노래해 구름 위에서
흐려진 채로는 보이지 않아
싫어 싫어 싫어 날마다 늘어왔던 후회를
말하는 말하는 밤의 무리
서로 용서해도 의미가 없는걸
아냐 아냐 아냐
사랑을 노래해 노래해 구름 위에서
말하는 말하는 밤의 무리
서로 비웃으며 안녕`},263327:{title:`春嵐`,nicoUrl:`http://www.nicovideo.jp/watch/sm36053074`,original:`虚像に塗れた私　まるで神様みたいね
本当の気持ちとか知ったかぶりで　気味が悪いの妖共め
何かを掴んだとて　それで幻想　壊して
想いを冷ますとか愚の骨頂ね　ただの雑魚に取り合わないの
冷静装う僕が　言葉を口にするのは
簡単に虎視眈々と怒っているから
春の嵐呼んだ　僕は泣いた　心傷つけられた
そんなの思い上がりでしょ？　どうせそうよね分かっているけど
吐いた息もきっと　煙たくて　目障りに映るでしょ
愛されたいと願うのは　罪というのね　甘い香りで
揺れる 炭酸 サイダー 飲み干したら　サヨナラしましょ
思想が乾いた私　何処が神様なんでしょう
とっくに怒りとか無くなっても　演じているともつゆ知らずにね
それでもこの 物語 ストーリー 終わりにせずにいるのは
変わらず耳を傾けている君に　届いて欲しいと願っているの
停戦を誓った僕の　人格は剥がれ落ちた
落胆を受け入れる覚悟を　持っているから
春の嵐呼んだ　僕は泣いた　心傷つけられた
そんなの思い上がりでしょ？　どうせそうよね分かっているけど
吐いた息もきっと　煙たくて　目障りに映るでしょ
愛されたいと願うのは　罪というのね　甘い香りで
揺れる 炭酸 サイダー 飲み干したら　サヨナラしましょ
春の嵐呼んだ　僕は泣いた　心傷つけられた
そんなの思い上がりでしょ？　どうせそうよね分かっているけど
吐いた息もきっと　煙たくて　目障りに映るでしょ
愛されたいと願うのは　罪というのね　甘い香りで
揺れる 炭酸 サイダー 飲み干したら　サヨナラしましょ
わざと君を呼んだ　僕は死んだ　心朽ち果てられた
そんなの思い上がりでしょ？　どうせそうよね分かっているけど
馬鹿と君に言った　煙たがった　君を見て目覚めたの
愛されたいと願うのは　罪というのね　甘い香りで
揺れる 炭酸 サイダー 飲み干したら　サヨナラしましょ
サヨナラして　焦がれたなら　また笑いましょう`,korean:`허상에 젖어있는 나, 마치 신 같네
진짜 마음이라고 말하며 아는 척하는 기분이 나쁜 요괴들
무언가를 붙잡았다고 해도, 그걸로 환상을 부숴서
마음을 식히겠다니 멍청하기 짝이 없네, 흔해빠진 허접에겐 뺏기지 않아
냉정한 척하는 내가 말을 입에 담는 건
쉽게 기회만 엿보며 화를 내기 때문이야
봄의 폭풍을 불렀어, 나는 울었어, 마음의 상처를 받았어
그런 건 자만이잖아? 어차피 그래, 알고는 있었지만
토해낸 숨도 분명, 거북해서 눈에 거슬리겠지
사랑 받기를 원하는 건, 죄라는 거구나, 달콤한 향기로
흔들리는 탄산 사이다 , 전부 마시면 작별인사를 하자
사상이 메마른 나, 대체 어디가 신이란 걸까
진작에 화 같은 건 사라졌어도, 연기하고 있다고 해도, 장마조차도 모르고 있어
그래도 이 이야기 스토리 를 끝내지 못하고 있는 건
변함없이 귀를 기울이고 있는 너에게, 전해지기를 바라고 있는걸
정전을 맹세한 내 인격은 벗겨져 떨어졌어
낙담을 받아들일 각오를 가지고 있기 때문이야
봄의 폭풍을 불렀어, 나는 울었어, 마음의 상처를 받았어
그런 건 자만이잖아? 어차피 그래, 알고는 있었지만
토해낸 숨도 분명, 거북해서 눈에 거슬리겠지
사랑 받기를 원하는 건, 죄라는 거구나, 달콤한 향기로
흔들리는 탄산 사이다 , 전부 마시면 작별인사를 하자
봄의 폭풍을 불렀어, 나는 울었어, 마음의 상처를 받았어
그런 건 자만이잖아? 어차피 그래, 알고는 있었지만
토해낸 숨도 분명, 거북해서 눈에 거슬리겠지
사랑 받기를 원하는 건, 죄라는 거구나, 달콤한 향기로
흔들리는 탄산 사이다 , 전부 마시면 작별인사를 하자
일부러 너를 불렀어, 나는 죽었어, 마음이 전부 썩어버렸어
그런 건 자만이잖아? 어차피 그래, 알고는 있었지만
너에게 바보라고 말했어, 거북했어, 너를 보고서 깨어났어
사랑 받기를 원하는 건, 죄라는 거구나, 달콤한 향기로
흔들리는 탄산 사이다 , 전부 마시면 작별인사를 하자
작별하고서, 그리워졌다면, 다시 함께 웃어보자`},68814:{title:`ECHO`,nicoUrl:`http://www.nicovideo.jp/watch/sm24643818`,original:`THE CLOCK STOPPED TICKING FOREVER AGO
HOW LONG HAVE I BEEN UP? IDK :-(
I CAN'T GET A GRIP, BUT I CAN'T LET GO
THERE WASN'T ANYTHING TO HOLD ON TO, THO
WHY CAN'T I SEE??? WHY CAN'T I SEE???
ALL THE COLORS THAT YOU SEE??
PLEASE CAN I BE　PLEASE CAN I BE
COLORFUL AND…free?
WHAT THE HELL'S GOING ON?! CAN SOMEONE TELL ME PLEASE—
WHY I'M SWITCHING FASTER THAN THE CHANNELS ON TV
I'M black THEN I'M white　NO!!! SOMETHING ISN'T RIGHT!!
MY ENEMY'S INVISIBLE, I DON'T KNOW HOW TO FIGHT
THE TREMBLING FEAR IS MORE THAN I CAN TAKE
WHEN I'M UP AGAINST THE ECHO IN THE MIRROR
ECHO
i'm gonna burn my house down into an ugly black
i'm gonna run away now and never look back
i'm gonna burn my house down into an ugly black
i'm gonna run away now and never look back
i'm gonna burn my house down into an ugly black
i'm gonna run away now and never look back
i'm gonna burn my house down into an ugly black
i'm gonna run away now and never look back
i'm gonna burn my house down into an ugly black
and never look back
AND NEVER LOOK BACK
WHAT THE HELL'S GOING ON?! CAN SOMEONE TELL ME PLEASE—
WHY I'M SWITCHING FASTER THAN THE CHANNELS ON TV
I'M black THEN I'M white　NO!!! SOMETHING ISN'T RIGHT!!
MY ENEMY'S INVISIBLE, I DON'T KNOW HOW TO FIGHT
THE TREMBLING FEAR IS MORE THAN I CAN TAKE
WHEN I'M UP AGAINST THE ECHO IN THE MIRROR`,korean:`시계 바늘은 오래 전에 멈춰버렸어
내가 언제부터 일어나있었지? 모르겠어 :-(
제대로 잡을 수 없지만, 놓을 순 없어
애초에, 잡을 수 있는 건 아무것도 없었어
왜 보이지 않는 거야??? 왜 보이지 않는 거야???
네가 보고 있는 모든 색이???
부탁이야 내가 부탁이야 내가
다채롭고…자유로워질 수 있을까?
무슨 일이 일어나고 있는 거야?! 부디 누군가가 말해줘—
왜 내가 TV의 채널보다 빠르게 변하고 있는 거야
나는 검정 그리고 하양 아니야!!! 무언가가 잘못됐어!!
나의 적은 투명해, 어떻게 싸워야할지 모르겠어
떨리는 두려움은 내가 품기엔 너무나 거대해
내가 거울 속의 메아리와 맞섰을 때엔
메아리
내 집을 보기 흉한 검은색이 될 때까지 태워버릴 거야
난 지금 도망치고 절대로 돌아보지 않을 거야
내 집을 보기 흉한 검은색이 될 때까지 태워버릴 거야
난 지금 도망치고 절대로 돌아보지 않을 거야
내 집을 보기 흉한 검은색이 될 때까지 태워버릴 거야
난 지금 도망치고 절대로 돌아보지 않을 거야
내 집을 보기 흉한 검은색이 될 때까지 태워버릴 거야
난 지금 도망치고 절대로 돌아보지 않을 거야
내 집을 보기 흉한 검은색이 될 때까지 태워버릴 거야
그리고 절대로 돌아보지 않을 거야
그리고 절대로 돌아보지 않을 거야
무슨 일이 일어나고 있는 거야?! 부디 누군가가 말해줘—
왜 내가 TV의 채널보다 빠르게 변하고 있는 거야
나는 검정 그리고 하양 아니야!!! 무언가가 잘못됐어!!
나의 적은 투명해, 어떻게 싸워야할지 모르겠어
떨리는 두려움은 내가 품기엔 너무나 거대해
내가 거울 속의 메아리와 맞섰을 때엔`},1323:{title:`ブラック★ロックシューター`,nicoUrl:`http://www.nicovideo.jp/watch/sm3645817`,original:`ブラックロックシューター 何処へ行ったの？
聞こえますか？
あと どれだけ 叫べば いいのだろう
あと どれだけ 泣けば いいのだろう
もう やめて わたしは もう 走れない
いつか 夢見た 世界が 閉じる
真っ暗で 明かりもない　崩れかけた この道で
あるはずもない あの時の 希望が 見えた気がした
どうして
ブラックロックシューター　懐かしい記憶
ただ 楽しかった あの頃を
ブラックロックシューター　でも動けないよ
闇を 駆ける 星に 願いを
もう 一度だけ 走るから
怖くて 震える 声で つぶやく
わたしの 名前を 呼んで
夜明けを 抱く空 境界線までの距離 あと もう一歩届かない
こらえた 涙が あふれそうなの　今 下を 向かないで
止まってしまう
未来を 生きていたいんだ　わかったの　思い出して
強く 強く 信じるの
そうよ
ブラックロックシューター　優しい匂い
痛いよ　辛いよ　飲み込む言葉
ブラックロックシューター　動いてこの足！
世界を 超えて
最初から わかっていた　ここに いることを
わたしのなかの　全ての勇気が
火をともして
もう 逃げないよ
ブラックロックシューター　ひとりじゃないよ
声を あげて 泣いたって 構わない
ブラックロックシューター　見ていてくれる
今からはじまるの　 わたしの 物語
忘れそうになったら　この歌を
歌うの`,korean:`블랙 록 슈터 어디로 간 거야?
들리고 있어?
이제 얼마나 외쳐야 하는 걸까
이제 얼마나 울어야 하는 걸까
이제 그만둬 나는 이제 달릴 수 없어
언젠가 꿈꿨던 세계가 닫혔어
캄캄하고 빛도 없는 무너져가는 이 길에서
아무것도 없는 그때의 희망이 보였던 것 같아
어째서
블랙 록 슈터 그리운 기억
그저 즐거웠던 그때를
블랙 록 슈터 하지만 움직이지 않는 걸
어둠을 달리는 별에 소원을
다시 한 번 더 달릴 테니까
무서워서 떨리는 목소리로 중얼거리는
나의 이름을 불러줘
새벽을 품은 하늘 경계선까지의 거리는 조금 한 걸음이 닿질 않아
참았던 눈물이 넘쳐버릴 것 같아 지금은 아래를 보지 마
멈춰 버려
미래를 살아가고 싶어 알게 된 것을 떠올려줘
강하게 강하게 믿는 거야
그래
블랙 록 슈터 상냥한 향기
아파 괴로워 삼켜지는 말
블랙 록 슈터 움직여줘 내 다리!
세계를 넘어서
처음부터 알고 있었어 이곳에 있다는 것을
내 안에 있는 모든 용기가
불을 붙여서
더 이상 도망치지 않아
블랙 록 슈터 혼자가 아니야
소리 높여서 울어도 괜찮은 걸
블랙 록 슈터 지켜봐 주는
지금부터 시작되는 나의 이야기
잊어버리게 될 것 같다면　이 노래를
부르는 거야`},290384:{title:`KING`,nicoUrl:`http://www.nicovideo.jp/watch/sm37287661`,original:`幽閉 利口 逝く前に
ユーヘイじゃ利口に難儀ダーリン
幽閉 ストップ 知ってないし
勘弁にしといてなんて惨忍
人様願う欠片のアイロニ
だれもが願う無機質なような
一足先に始めてたいような
先が見えないヴァージンハッピーショー
無いの新たにお願い1つ
愛も変わらずおまけにワーニング ワーニング
無いのあなたにお願い1つ
張り詰めた思い込め
レフトサイド ライトサイド
歯をむき出して パッパッパ
照れくさいね
レフトサイド ライトサイド
歯を突き出して パッパッパッ HAHA
You are KING
You are KING
無邪気に遊ぶ 期待期待のダーリンダーリン
健気に笑う 痛い痛いの消える
無様に〇ねる 苦い思いも無くなって
ラララブウ ラッタッタ
嫌い嫌いの最低泣いてダウン
毎度新たにお願い1つ
愛も変わらずピックアップのワーニング ワーニング
無いのあなたにお願い1つ
張り詰めた思い込め
レフトサイド　ライトサイド
歯をむき出して パッパッパ
邪魔くさいね
レフトサイド ライトサイド
歯を突き出して パッパッパッ HAHA
You are KING
You are KING
You are KING`,korean:`유폐, 영리, 죽기 전에
You, hey론 영리하게 고생 달링
유폐, 스톱, 알지도 못 해
용서해두라고 하라니, 잔인해
사람들이 원하는 조각의 아이러니
누구나 바라는 무기질과도 같은
한발 앞서 시작하고 싶은 듯한
앞이 보이지 않는 버진 해피 쇼
없는 걸 새롭게 하나 부탁해
사랑도 변함없이 덤으로 워닝, 워닝
없는 걸 당신에게 하나 부탁해
얼어붙은 굳은 결심
레프트 사이드, 라이트 사이드
이빨을 드러내고서, 팟팟파
부끄럽네
레프트 사이드, 라이트 사이드
이빨을 내밀고서, 팟팟팟 HAHA
You are KING
You are KING
천진난만하게 노는, 기대 기대의 달링 달링
씩씩하게 웃어, 아픈 건 아픈 건 날아가
꼴사납게 〇을 만한, 언짢은 마음도 사라져
러러러브 랏탓타
정말 싫다며 최악, 울며 다운
매번 새롭게 하나 부탁해
사랑도 변함없이 픽업의 워닝, 워닝
없는 걸 당신에게 하나 부탁해
얼어붙은 굳은 결심
레프트 사이드, 라이트 사이드
이빨을 드러내고서, 팟팟파
거추장스러워
레프트 사이드, 라이트 사이드
이빨을 내밀고서, 팟팟팟 HAHA
You are KING
You are KING
You are KING`},161199:{title:`テオ`,nicoUrl:`http://www.nicovideo.jp/watch/sm31533883`,original:`考える
このままいつまで　隠しておけるかな
帰りたくなった時　さよならは言えるかな
見落としたあの日のサインが　少しずつ溶けても
きっと大丈夫だよ　こうやって僕らまた逢えるから
目を閉じる
小さな祈りは　まだ残せるかな
光が戻ったとき　ただいまは言えるかな
行かなくちゃ
世界で一番　綺麗なものなら
今まで奪われてた分は
取り戻すまでさ！
もっと
クラクラクラ　クラクラさせてよ
ユラユラユラ　ゆらぎを見せてよ
キラキラキラ　きらめいていてよ
そっと
傷ついた夜を呼び出してみる
ささやかな魔法をひとつかける
それだけで僕らは飛べるのさ！
離さないでよ！　眼差しを
僕達はもう　止まらないよ
魔法が解ける　それまで
繋いでいてよ　手を
手を！
ひとつだって残さない
全てを取り戻すだけさ
魔法が解ける　それまで
繋いでいてよ　手を　手を
手を！
今まで奪われてた分は
取り戻すまでさ！
そっと
傷ついた夜を呼び出してみる
ささやかな魔法をひとつかける
それだけで僕らは飛べるのさ！
もっと
クラクラクラ　クラクラさせてよ
ユラユラユラ　ゆらぎを見せてよ
キラキラキラ　きらめいていてよ
離さないでよ！　眼差しを
僕達はもう　止まらないよ
魔法が解ける　それまで
繋いでいてよ　手を
手を！
ひとつだって残さない
全てを取り戻すだけさ
魔法が解ける　それまで
繋いでいてよ　手を　手を
手を！`,korean:`생각해
이대로 언제까지 숨겨둘 수 있을까
돌아가고 싶어졌을 때 안녕은 말할 수 있을까
못보고 넘긴 그날의 사인이 조금씩 녹아내려도
분명 괜찮을 거야 이렇게 우린 다시 만날 수 있을 테니까
눈을 감아
작은 소원은 아직 남겨둘 수 있을까
빛이 돌아왔을 때 다녀왔냐고 말할 수 있을까
가야해
세상에서 제일 아름다운 것이라면
지금까지 빼앗겼던 만큼은
되찾을 때까지!
좀 더
어질어질어질 어질어질하게 해줘
흔들흔들흔들 흔들림을 보여줘
반짝반짝반짝 반짝이고 있어줘
살짝
상처 입은 밤을 불러내보고
자그마한 마법을 하나 걸어
그것만으로 우리들은 날아가는 거야!
떼지말아줘! 시선을
우리들은 이제 멈추지 않아
마법이 풀릴 그때까지
잡고 있어줘 손을
손을!
하나도 남기지 않아
모든 것을 되찾을 뿐이야
마법이 풀릴 그때까지
잡고 있어줘 손을 손을
손을!
지금까지 빼앗겼던 만큼은
되찾을 때까지!
살짝
상처 입은 밤을 불러내보고
자그마한 마법을 하나 걸어
그것만으로 우리들은 날아가는 거야!
좀 더
어질어질어질 어질어질하게 해줘
흔들흔들흔들 흔들림을 보여줘
반짝반짝반짝 반짝이고 있어줘
떼지말아줘! 시선을
우리들은 이제 멈추지 않아
마법이 풀릴 그때까지
잡고 있어줘 손을
손을!
하나도 남기지 않아
모든 것을 되찾을 뿐이야
마법이 풀릴 그때까지
잡고 있어줘 손을 손을
손을!`},365108:{title:`ロウワー`,nicoUrl:`http://www.nicovideo.jp/watch/sm39608927`,original:`そう簡単な祈りだった　端から
段々と消える感嘆
今から緞帳が上がるから
静かな会場を後にさよなら
言いかけていた事が一つ消えてまた増えて
背中に後ろめたさが残る
従いたい心根を吐き出さぬように込めて
胸の中が澱のように濁る
受け止めたいことが自分さえ抱えられず
持て余したそれを守っている
霞んだ声はからからに喉を焼いて埋め尽くす
何を言うべきか分からなくて
感じてたものが遠く放たれていた
同じ様で違うなんだか違う
何時まで行こうか　何処まで行けるのか
定かじゃないなら何を想うの
僕らが離れるなら　僕らが迷うなら
その度に何回も繋がれる様に
ここに居てくれるなら　離さずいられたら
まだ誰も知らない感覚で救われていく
平穏とは消耗を以て代わりに成す
実際はどうも変わりはなく
享楽とは嘘で成る
「綻ぶ前にここを出ていこうか」と
都合の良い願いを同じ様に同じ様に呟く
何処から聞こうか　何を見失うか
定かじゃないから此処を動けない
僕らが疲れるなら　これ以上無いなら
その度に何回も逃げ出せる様に
心が守れる様に　奪われない様に
互いに託して　身体を預けてよ
君と泣く　君と笑う　君と怒る
君と歌う　君と踊る　君と話す
何時まで続くだろうと同じ様に同じ様に呟く
いま忘れないよう刻まれた空気を
これから何度思い出すのだろう
僕らだけが
僕らが離れるなら　僕らが迷うなら
その度に何回も繋がれる様に
ここに居てくれるなら　離さずいられたら
まだ誰も知らない感覚で僕の生きているすべてを確かめて
正しくして`,korean:`그래 간단한 기원이었어 처음부터
점점 사라지는 감탄
지금부터 막이 올라갈테니
조용한 회장을 뒤로 한 채 안녕
이야기하던 말이 하나 사라지고 다시 늘어서
등 뒤에 꺼림칙함이 남아
복종하고 싶은 심지를 내뱉지 않도록 담아서
가슴 속이 웅덩이처럼 탁해져
받아내고 싶었던 걸 자신조차도 떠안지 못하고
주체하지 못하는 그걸 지키고 있어
흐려진 목소리는 바싹바싹 목을 태우고 막아버려
뭐라고 해야 할 지 모르겠어서
느끼고 있던 게 멀리 떠나갔어
같은 듯 하면서도 달라 뭔가가 달라
언제까지 갈까 어디까지 갈 수 있을까
확실하지 않다면 뭘 생각하는 거야
우리들이 멀어진다면 우리들이 헤매인다면
그럴 때마다 몇 번이고 이어질 수 있기를
이곳에 있어준다면 떠나가지 않을 수 있다면
아직 누구도 모르는 감각으로 구원받으리
평온은 소모를 대가로써 이뤄져
실제론 아무런 변화도 없이
향락이란 건 거짓으로 이뤄져
"터져나오기 전에 여기서 나가도록 할까" 라며
좋을 대로의 바람을 똑같이 똑같이 중얼거려
어디서부터 들어볼까 무엇을 잃어버릴까
확실하지 않기에 여기서 움직일 수 없어
우리들이 지쳐간다면 더 이상은 뭣도 없다면
그럴 때마다 몇 번이고 도망쳐버릴 수 있기를
마음을 지킬 수 있기를 빼앗기지 않기를
서로에게 의지해 몸을 맡겨줘
너와 울어 너와 웃어 너와 화내
너와 노래해 너와 춤을 춰 너와 얘기해
언제까지 이러는 건지 라며 똑같이 똑같이 중얼거려
지금 잊혀지지 않도록 새겨진 분위기를
앞으로 몇 번 떠올리게 될까
우리들만이
우리들이 멀어진다면 우리들이 헤매인다면
그럴 때마다 몇 번이고 이어질 수 있기를
이곳에 있어준다면 떠나가지 않을 수 있다면
아직 누구도 모르는 감각으로 내 살아있다는 모든 것을 확인해
바로잡아줘`},3129:{title:`ダブルラリアット`,nicoUrl:`http://www.nicovideo.jp/watch/nm6049209`,original:`半径８５センチがこの手の届く距離
今から振り回しますので 離れていてください
ただ回る事が楽しかった このままでいたかった
ただ回る事を続けていたら 止まり方を忘れていた
周りの仲間達が自分より上手く回れるのを
仕方ないと一言つぶやいて諦めたフリをしていた
半径２５０センチはこの手の届く距離
今から動き回りますので離れていてください
から回る事も楽しかったこのままでいたかった
から回る事を続けていたら報われると信じていた
周りの仲間達は自分より高く回れるから
下から眺めるのは首が痛いと拗ねたフリをしていた
半径５２００センチはこの手の届く距離
今から飛び回りますので離れていてください
どうでしょう？昔の自分が見たら褒めてくれるかな
目が回り軸もぶれてるけど
23.4度傾いて眺めた街並みは
いつの間にか見た事のない色に染まっていた
半径６３００キロがこの手の届く距離
今ならできる気がしますので離れていてください
半径８５センチがこの手の届く距離
いつの日か回り疲れた時は側にいてください`,korean:`반경 85cm가 이 손이 닿는 거리
지금부터 휘두를 거니까 멀리 떨어져 주세요
그저 도는 것이 즐거웠어 이대로 계속 있고 싶었어
그저 도는 것만을 계속했더니 멈추는 방법을 잊고 말았어
주변에 있는 동료들이 나보다 잘 돌고 있는 것을
가망이 없다며 한마디 중얼거리고 포기하고 있었던 거야
반경 250cm는 이 손이 닿는 거리
지금부터 돌아다닐 테니 멀리 떨어져 주세요
헛도는 일들도 즐거웠어 이대로 계속 있고 싶었어
헛도는 것을 계속하면 보답이 찾아올 거라 믿고 있었어
주변에 있는 동료들은 나보다 크게 돌 수 있으니까
아래에서 바라보는 건 목이 아프다며 토라져있었어
반경 5200cm는 이 손이 닿는 거리
지금부터 날며 돌아다닐 테니 멀리 떨어져 주세요
어떨까? 옛날의 내가 보면 칭찬해 주려나
눈이 돌아서 축도 흔들리고 있지만
23.4도로 기울어져 바라본 거리는
어느새 본 적 없는 빛깔에 물들어 있었어
반경 6300km가 이 손이 닿는 거리
지금이라면 가능할 것 같은 느낌이니까 멀리 떨어져 주세요
반경 85cm가 이 손이 닿는 거리
언젠가 돌다 피곤해질 때에는 곁에 있어 주세요`},222749:{title:`乙女解剖`,nicoUrl:`http://www.nicovideo.jp/watch/sm34470195`,original:`乙女解剖であそぼうよ
ドキドキしたいじゃんか誰だって
恥をしたい　痛いくらいが良いんだって知った
あの夜から
こんばんは、今平気かな？
特に言いたいこともないんだけど
もうあれやこれや浮かぶ ”いいな”
君が居なくちゃどれでもないや
仮面同士でイチャついてら
寸寸　恋と表記せず
気持ち vs 退屈はPK戦
そうなにもかもに迷子がおり
泪流してSOSを
半目開きで娘娘する
病事も全部
君のもとへ添付
ツライことほど分け合いたいじゃない
この好きから逃げたいな
やっぱ
乙女解剖であそぼうよ
本当の名前でほら呼び合って
「いきたくない」　そう言えばいいんだった
楽になれるかな
乙女解剖であそぼうよ
ドキドキしたいじゃんか誰だって
恥をしたい　痛いくらいが良いんだって知った
あの夜から
こんな早くにごめんね
起こしちゃったよね
今大丈夫？
君が別の人のことを好きになるって夢を見たんだ
否定してほしい　ねえ愛して？
朝と夜2回分
君に撒くスパイス
思い込みの狂気　効果はない
ねえ最近冷たいね
やっぱ
乙女解剖であそぼうよ
身を焦がす感情をヌき合って
もうバカみたい　「嫌嫌」がたまんないの
誤解は解けるかな
乙女解剖であそぼうよ
涎をバケットの上に塗って
確かめよう　期待外れ最高潮だった
あの夜から
乙女解剖であそぼうよ
本当の名前でほら呼び合って
「いきたくない」　そう言えばいいんだった
楽になれるかな
乙女解剖であそぼうよ
ドキドキしたいじゃんか誰だって
恥をしたい　痛いくらいが良いんだって知った
あの夜みたいに`,korean:`소녀해부로 놀아보자
누구든지 두근대고 싶어 하잖아
부끄럽고 싶어 아플 정도인 게 좋단 걸 알게 됐어
그날 밤부터
안녕, 지금은 괜찮아?
딱히 말하고 싶은 건 없지만
이미 이런 저런 것들이 떠올라 "좋겠다"
네가 없다면 아무것도 아니야
서로 가면을 쓴 채 장난치고 있어
조각조각 사랑이라 쓰지 못한 채
기분 vs 지루함은 PK전
그렇게 모든 것이 미아가 될 때
눈물을 흘리며 SOS를
눈을 반쯤 뜬 채 냥냥거려
아픈 일도 전부
너를 향해 첨부
괴로운 일일수록 서로 나누고 싶지 않니
이 사랑으로부터 도망치고 싶어
역시
소녀해부로 놀아보자
자 서로를 진짜 이름으로 부르며
「살고 싶지 않아」 그렇게 말했으면 좋았을걸
편해질 수 있을까
소녀해부로 놀아보자
누구든지 두근대고 싶어 하잖아
부끄럽고 싶어 아플 정도인 게 좋단 걸 알게 됐어
그날 밤부터
이런 이른 시간에 미안해
깨워버렸네
지금 괜찮아?
네가 다른 사람을 좋아하게 되는 꿈을 꿨어
아니라고 해줘 있지 사랑해줄래?
아침과 밤 2번
너에게 뿌린 조미료
굳건한 확신의 광기 효과는 없어
저기 요즘 쌀쌀맞네
역시
소녀해부로 놀아보자
몸을 태우는 감정을 함께 뽑아내
이젠 바보 같아 「혐오」가 멈추질 않아
오해는 풀리려나
소녀해부로 놀아보자
군침을 버킷 위에 발라서
확인하자 기대에 어긋난 최고조였어
그날 밤부터
소녀해부로 놀아보자
자 서로를 진짜 이름으로 부르며
「살고 싶지 않아」 그렇게 말했으면 좋았을걸
편해질 수 있을까
소녀해부로 놀아보자
누구든지 두근대고 싶어 하잖아
부끄럽고 싶어 아플 정도인 게 좋단 걸 알게 됐어
그날 밤처럼`},610187:{title:`メズマライザー`,nicoUrl:`http://www.nicovideo.jp/watch/sm43708803`,original:`実際の感情はNo Think!
気付かないフリ…？
絶対的な虚実と心中
そうやって減っていく安置
傷の切り売り
脆く叫ぶ、醜態
そんなあなたにオススメ！
最高級の逃避行
やがて、甘美な罠に
釣られたものから救われる？
もはや正気の沙汰では
やっていけないこの娑婆じゃ
敢えて素知らぬ顔で
身を任せるのが最適解？
言葉で飾った花束も
心を奪えば、本物か？
全てが染まっていくような
事象にご招待
さらば！
こんな時代に誂えた
見て呉れの脆弱性
本当の芝居で騙される
矢鱈と煩い心臓の鼓動
残機は疾うにないなっている；；
擦り減る耐久性
目の前の事象を躱しつつ
生きるので手一杯！
誰か、助けてね( ♪
「あなた段々眠くなる」
浅はかな 催眠術 メズマライズ
頭、身体、煙に巻く
まさか、数多誑かす！？
目の前で揺らぐ硬貨
動かなくなる彼方
「これでいいんだ」
自分さえも騙し騙しShut down
「あなた段々眠くなる」
浅はかな 催眠術 メズマライズ
頭、身体、煙に巻く
まさか、数多誑かす！？
目の前で揺らぐ硬貨
動かなくなる彼方…
どんなに今日を生き抜いても
報われぬEveryday
もうBotみたいなサイクルで
惰性の瞬間を続けているのだ
運も希望も無いならば
尚更しょうがねえ
無いもんは無いで、諦めて
余物で勝負するのが運命
こんな時代に誂えた
見て呉れの脆弱性
本当の芝居で騙される
矢鱈と煩い心臓の鼓動
賛美はもう意味ないなっている；；
偽のカリスマ性
現実を直視しすぎると
失明しちゃうんだ！
だから、適度にね(♪`,korean:`실제 감정은 No Think!
눈치 채지 못한 척…?
절대적인 허실과 심중
그렇게 줄어가는 안치
상처를 나눠 팔기
맥없이 외치는, 추태
그런 당신에게 추천!
최고급의 도피행
이윽고, 감미로운 함정에
걸린 사람부터 구원받는 거야?
이미 제정신인 채로는
살아갈 수 없는 이 사바에선
구태여 모른 체하는 얼굴로
몸을 맡기는 게 최적의 답?
말들로 꾸며낸 꽃다발도
마음을 빼앗으면, 진짜일까?
모든 게 물들어가는 듯한
사상으로 초대
안녕히!
이런 시대에 맞춘
겉모습의 취약성
진짜 연극에 속아 넘어가는
너무나도 시끄러운 심장의 고동
목숨은 이미 남아있지 않아;;
닳아 사라지는 내구성
눈앞의 사상을 피하면서
살아가는 게 고작이야!
누군가, 도와줘( ♪
「당신은 점점 잠이 온다」
얄팍한 최면술 메즈머라이즈
머리, 몸, 연기에 감겨
설마, 수많은 유혹!?
눈앞에서 흔들리는 동전
움직이지 않게 된 저쪽
「이거면 됐어」
자신조차도 속여 넘기며 Shut down
「당신은 점점 잠이 온다」
얄팍한 최면술 메즈머라이즈
머리, 몸, 연기에 감겨
설마, 수많은 유혹!?
눈앞에서 흔들리는 동전
움직이지 않게 된 저쪽…
아무리 오늘을 살아남아도
구원받지 못하는 Everyday
이제 Bot 같은 사이클로
타성의 순간을 이어가고 있는 거야
운도 희망도 없다면
더욱 어쩔 수 없어
없는 건 없는대로, 포기하고
남은 걸로 승부하는 것이 운명
이런 시대에 맞춘
겉모습의 취약성
진짜 연극에 속아 넘어가는
너무나도 시끄러운 심장의 고동
찬미는 이미 의미가 사라졌어;;
거짓된 카리스마성
현실을 너무 직시하면
실명해버리게 돼!
그러니까, 적당히(♪`},15785:{title:`いーあるふぁんくらぶ`,nicoUrl:`http://www.nicovideo.jp/watch/sm18623327`,original:`神戸　中央区　元町。　駅前
今日から　ドキドキ　ニーハオハンユー　講座
大人、中高生、おばちゃんに　「…こんにちわ」
「ダメダメここでは　あなたも“你好（ニーハオ）”！」
マジで…。　テキスト　三ページ　早くも
ここは　とにかく　羞恥心に勝つぞ
一万三千円の月謝は　安くない
好好大家（ハオハオダージャ）　ご機嫌いかが
『お母さん　お馬さん』　媽馬（マーマ）
『ここはどこ　君は誰』　你是誰阿（ニーシーシェイアー）
大好きな　ワン・リーホンに　大好きだって言うため
ハイハイ　チャイナ　ちょちょ　夢心地
いーある　ふぁんくらぶ
だんだん君と　同じ言葉が　使えるね
うぉーあいにー　言えるかな
そこで知り合った女子高生　ミカちゃん
曰く、台湾で　ジェイ・チョウのコンサート
それは　行かなきゃだめだ　ところで
ミカちゃん　しれっと言ってるけど　海外だよ？
まじで…。　エンジンかかってんな　ミカちゃん
ここは　とにかく　便乗して頑張るか
六万数千の旅費も　安くない
それでは再見（サイチェン）　バイト探さなきゃ
『すみません、お嬢さん』　小姐（シャオジェ）
『これ一つ　いくらでしょう』　多少銭（ドゥシャオチェン）
天国の　レスリー・チャンに　おやすみなさいって言うため
ハイハイ　チャイナ　ちょちょ　夢心地
いーある　ふぁんくらぶ
だんだん君の　伝えたい気持ちが　わかってく
憧れて　夢中になって
一ヶ月　二ヶ月　半年過ぎた
リア友は　少し減ったけど
それも　しかたないや
ハイハイ　チャイナ　ちょちょ　夢心地
いーある　ふぁんくらぶ
だんだん君と　同じ言葉が　使えるね
ハイハイ　チャイナ　ちょちょ　夢心地
いーある　ふぁんくらぶ
だんだん君の　伝えたい気持ちが　わかってく
うぉーあいにー　言わせてよ
うぉーあいにー　言えるかな`,korean:`고베 주오 구 모토마치. 역 앞
오늘부터 두근두근 니하오 중국어 강좌
어른, 중고생, 아줌마에게 「…안녕하세요」
「안 돼 안 돼 여기서는 너도 “니하오”!」
레알이야… 교과서는 3페이지 서둘러서
여기서는 어쨌건 수치심을 이기자
1만 3천 엔의 수업료는 싸지 않은 걸
하오하오 다쟈 안녕하십니까
『엄마 말』 마마
『여기는 어디 너는 누구』 니스쉐이아
좋아하는 왕・리홍에게 좋아한다고 말하기 위해
하이하이 차이나 점점 꿈꾸는 기분
이얼 팬클럽
점점 너와 같은 말을 쓸 수 있게 돼
워 아이 니 말할 수 있을까
그곳에서 알게 된 여고생 미카쨩
말하길, 대만에서 주・걸륜의 콘서트
그건 가지 않으면 안 되는 거잖아
미카쨩은 태연하게 말하는데 해외잖아?
레알로… 엔진 시동 걸렸네 미카쨩
여기는 어찌됐든 편승해서 힘내볼까
6만 수천의 여행비도 싸지 않은 걸
그렇다면 다시 한 번 알바 찾아야겠네
『실례합니다, 아가씨』 샤오지에
『이거 하나 얼마인가야』 두샤우치엔
천국에 계신 장・국영에게 안녕히 주무세요라고 말하기 위해
하이하이 차이나 점점 꿈꾸는 기분
이얼 팬클럽
점점 네가 전하고 싶은 마음을 알게 되어가
동경하면서 열중하게 되어서
한 달 두 달 반년이 지나고
현실 친구는 조금 줄었지만
그래도 어쩔 수 없는 걸
하이하이 차이나 점점 꿈꾸는 기분
이얼 팬클럽
점점 너와 같은 말을 쓸 수 있게 돼
하이하이 차이나 점점 꿈꾸는 기분
이얼 팬클럽
점점 네가 전하고 싶은 마음을 알게 되어가
워 아이 니 말하게 해 줘
워 아이 니 말할 수 있을까`},3177:{title:`ハッピーシンセサイザ`,nicoUrl:`http://www.nicovideo.jp/watch/sm12825985`,original:`ハッピーシンセサイザ　君の　胸の奥まで
届くようなメロディ　奏でるよ
儚く散った淡い片思い
笑い話だね　今となれば
見る物全て　輝いて見えた
あの日々がキレイに　笑ってるよ
我慢する事だけ　覚えなきゃいけないの？
「大人になって頂戴ね？」　ならなくていいよ
知らない事ばかり　知らないなんて言えなくて
「大変お似合いで」　ウソついてゴメンね
ハッピーシンセサイザ　君の　胸の奥まで
届くようなメロディ　奏でるよ
つまらない「たてまえ」や　ヤな事全部
消してあげるから　この音で
何の取り柄も無い　僕に唯一つ
少しだけど　出来る事
心躍らせる　飾らない　言葉
電子音で伝えるよ
好きになる事　理屈なんかじゃなくて
「こじつけ」なんて　いらないんじゃない？
時代のせいと　諦めたらそこまで
踏み出さなくちゃ　何も始まらない
「ゴメンね夜遅く　寝るところだったでしょ？」
「驚いた　私もかけようとしてた」
心の裏側をくすぐられてるような
惹かれあう2人に　幸せな音を
ハッピーシンセサイザ　ほらね　楽しくなるよ
涙拭うメロディ　奏でるよ
強がらなくたっていいんじゃない？　別に
自分に素直になればいい
何の取り柄も無い　僕に唯一つ
少しだけど　出来る事
ちょっと照れるような　単純な気持ち
電子音で伝えるよ
ハッピーシンセサイザ　君の　胸の奥まで
届くようなメロディ　奏でるよ
つまらない「たてまえ」や　ヤな事全部
消してあげるから　この音で
何の取り柄も無い　僕に唯一つ
少しだけど　出来る事
心躍らせる　飾らない　言葉
電子音で伝えるよ
ハッピーシンセサイザ　ほらね　楽しくなるよ
涙拭うメロディ　奏でるよ
強がらなくたっていいんじゃない？　別に
自分に素直になればいい
何の取り柄も無い　僕に唯一つ
少しだけど　出来る事
ちょっと照れるような　単純な気持ち
電子音で伝えるよ`,korean:`해피 신시사이저 너의 가슴 속까지
닿을 듯한 멜로디를 연주할게
덧없이 져버린 희미한 짝사랑
우스운 이야기네 지금 와서 생각해보면
보이는 것 모든 게 빛나 보였던
그 날들이 아름답게 웃고 있어
참는 것만을 배워야하는 거야?
「어른이 되어줄래?」 되지 않아도 괜찮아
모르는 것 투성이인데 모른다고 말할 수가 없어서
「정말 잘 어울려」 거짓말해서 미안해
해피 신시사이저 너의 가슴 속까지
닿을 듯한 멜로디를 연주할게
시시한 「겉치레」나 싫은 일들 전부
지워줄 테니까 이 소리로
아무 쓸모도 없는 나에게 단 하나
조금뿐이지만 할 수 있는 일
마음을 설레게 하는 꾸밈없는 말
전자음으로 전해줄게
좋아하게 되는 이유 같은 게 아니라
「억지」 같은 건 필요 없잖아?
시대 탓이라며 포기해버린다면 거기까지야
발을 내딛지 않으면 아무것도 시작되지 않아
「미안해 밤늦게 자려던 참이었지?」
「놀랐어 나도 걸려고 하던 참이었어」
마음의 안쪽을 간지럽히는 듯한
서로 끌리는 두 사람에게 행복한 소리를
해피 신시사이저 자 봐 즐거워질 거야
눈물을 닦는 멜로디를 연주할게
강한척하지 않아도 괜찮잖아? 딱히
자신에게 솔직해지면 돼
아무 쓸모도 없는 나에게 단 하나
조금뿐이지만 할 수 있는 일
조금 쑥스러운 듯한 단순한 마음
전자음으로 전해줄게
해피 신시사이저 너의 가슴 속까지
닿을 듯한 멜로디를 연주할게
시시한 「겉치레」나 싫은 일들 전부
지워줄 테니까 이 소리로
아무 쓸모도 없는 나에게 단 하나
조금뿐이지만 할 수 있는 일
마음을 설레게 하는 꾸밈없는 말
전자음으로 전해줄게
해피 신시사이저 자 봐 즐거워질 거야
눈물을 닦는 멜로디를 연주할게
강한척하지 않아도 괜찮잖아? 딱히
자신에게 솔직해지면 돼
아무 쓸모도 없는 나에게 단 하나
조금뿐이지만 할 수 있는 일
조금 쑥스러운 듯한 단순한 마음
전자음으로 전해줄게`},14484:{title:`チルドレンレコード`,nicoUrl:`http://www.nicovideo.jp/watch/sm18406343`,original:`白いイヤホンを耳にあて 少しニヤッとして合図する
染み込んだこの温度が ドアをノックした瞬間に 溢れそうになるよ
「まだ視えない？」目を凝らして臨む争奪戦
あの日躊躇した脳裏から 「今だ、取り戻せ」とコードが鳴り出しそう
愛しくて、辛くて、世界を嫌ったヒトの
酷く理不尽な「構成」 肯定していちゃ未来は生み出せない
少年少女、前を向く　暮れる炎天さえ希望論だって
「ツレモドセ」「ツレモドセ」 三日月が赤く燃え上がる
さぁさぁ、コードを0で刻め　想像力の外側の世界へ
オーバーな空想戦線へ
「お先にどうぞ」って舌を出す 余裕ぶった無邪気な目
「ほら出番だ」パスワードで 目を覚ましたじゃじゃ馬は止まらない
もう夜が深くなる「オコサマ」なら燃える延長戦
逆境ぐあいがクールだろ？　寝れないね まだまだ ほら 早く！ 早く！！
イン・テンポで視線を合わせて ハイタッチでビートが鳴り出せば
考えてちゃ遅いでしょう？　ほらノっかってこうぜ
ワンコードで視線を合わせて ぶっ飛んだグルーヴが渦巻けば
冗談じゃない見えるはず　そのハイエンドの風景の隙間に
さぁどうだい、この暑さも すれ違いそうだった価値観も
「悪くないかな」 目を開き、手を取り合ったら
案外チープな言葉も 「合い言葉だ」って言い合える。
少しだけ前を向ける
少年少女、前を向く 揺れる炎天すら希望論だって
思い出し、口に出す 不可思議な出会いと別れを
「ねぇねぇ、突飛な世界のこと　散々だって笑い飛ばせたんだ」
合図が終わる
少年少女前を向け　眩む炎天すら希望論だって
「ツカミトレ」「ツカミトレ」と　太陽が赤く燃え上がる
さぁさぁ、コールだ。最後にしよう　最善策はその目を見開いた
オーバーな妄想戦線　感情性のメビウスの先へ`,korean:`새하얀 이어폰을 귀에 가져다 대고 약간 씨익 웃어보이고서 신호를 보내
스며들어온 이 온도가 문을 노크하는 순간에 넘치게 돼
「아직 보이지 않아?」눈을 부릅뜨고 임하는 쟁탈전
그날 주저했던 뇌리에서 「지금이야, 되찾는 거야」라는 코드가 울릴 것 같아
불쌍하고, 괴로워, 세상을 싫어했던 사람의
지독히도 불합리한 「구성」 긍정하지 않으면 미래는 만들 수 없어
소년 소녀, 앞으로 향해 끝나가는 염천도 희망론이라고
「다시 돌아와」「다시 돌아와」 초승달이 붉게 불타올라
자 자, 코드를 0으로 새기고 상상력의 바깥 세계로
오버한 공상 전선으로
「먼저 해봐」라며 혀를 내미는 여유로운 순진한 눈
「이제 차례야」라는 패스워드 눈을 뜬 사나운 말은 멈추지 않아
벌써 밤이 깊어졌어 「어린아이」라면 불타는 연장전
역경 속 인게 더 쿨하잖아? 자지 않고 있네 아직 아직 자 빨리! 빨리!
인 템포로 시선을 맞춰가고 하이 터치로 비트가 울리기 시작하면
생각해봤자 늦었잖아? 자 마음대로 하자
원 코드로 시선을 맞춰가고 날아가는 그루브가 소용돌이치면
농담이 아니야 보일거야 그 하이 엔드의 풍경의 틈새가
자 어때 이 더위도 스치듯 지나갈 뻔한 가치관도
「나쁘지 않을거야」라며 눈을 뜨고, 손을 맞잡는다면
의외로 수준 낮은 말도 「암호야」 라고 서로 말할 수 있어.
조금 더 앞을 향해서
소년 소녀, 앞으로 향해 흔들리는 햇빛조차 희망론이라고
떠올려내고, 말하는 거야 불가사의한 만남과 이별을
「저 저, 별난 세계를 보고 엉망이라며 웃어넘길 수 있었어」
신호가 끝나
소년 소녀 앞으로 향해 어지러운 더위조차 희망론이라고
「붙잡아라」「붙잡아라」라며 태양이 붉게 불타올라
자 자, 콜이다. 이제 끝을 내자. 최선책은 그 눈을 떴어
오버한 망상전선 감정성의 뫼비우스의 앞으로`},141339:{title:`DAYBREAK FRONTLINE`,nicoUrl:`http://www.nicovideo.jp/watch/sm30156654`,original:`「眠れないんだ」
風もなく茹だりそうな夜に
君の声が耳元で揺らいだ
感傷に浸ってばっか
何も変わらない
笑えない日々を
抜け出そうぜ
君を連れ飛び出した
風が通り過ぎた
闇と混ざり合った
君の笑い声が
小さく藍の空に響いて
そんなんで生きていけんのか
もう戻れないぜ
なんて揺らぎそうな想いは
アクセルへ
このまま地平線を
追い越してやるんだ
最前線飛ばせ僕たちは
星もない夜
ただ東を目指して行く
13秒先もわかんなくたって
精一杯僕を生きていく
何も後悔なんてないさ
前を向け
止まらないさ
きっと光の待つ方へ
暗闇に落ちた
先の見えないような道も
辿り着いたら
闇なんてなかった
きっと僕は僕を
信じ切っちゃいないから
いっそあの向こうへ
未だ見ぬ夜明けを
信じ歩いた
追い抜いた 走った
期待した 転んだ
迷った わかんなくなって
でもjust feel alive
fear or light
まだ僕らは歩いていく
こんなんじゃいつまで経っても
何処にも行けやしないさ
なんて拭えない想いもアクセルへ
どうせ止まれるはずないさ
夜に腐っていたって僕たちは
間違いなく明日に向かっていく
最前線飛ばせ僕たちは
白みだした星空
胸を鳴らしている
眠らないよう
上がるミュージックと
ぬるくなった水だけ持っていく
無駄なものは何もないさ
前を向け
その方がきっと笑えるさって
最前線飛ばせ僕たちは
昇る太陽
その光を目指していく
幸せって今はわかんなくたって
精一杯僕を生きていく
何も後悔なんてないさ
前を向け
終わらないさ
一生僕らは生きて征け`,korean:`「잠이 오지 않아」
바람도 없고 찌는 듯이 더운 밤에
너의 목소리가 귓가에서 흔들렸어
감상에만 젖어있어선
아무것도 변하지 않아
웃을 수 없는 날들을
벗어나가자
너와 함께 뛰어나갔어
바람이 스쳐 지나갔어
어둠과 뒤섞인
너의 웃는 소리가
작게 남빛 하늘에 울려퍼져
그런 걸로 살아갈 수 있을까
이제 돌아갈 수 없다며
흔들릴 것 같은 마음은
액셀로
이대로 지평선을
앞질러가는 거야
최전선을 날리자 우리들은
별도 없는 밤
그저 동쪽을 향해 가며
13초 뒤도 모르지만
있는 힘껏 나를 살아가
아무것도 후회하지 않아
앞을 향해
멈추지 않아
반드시 빛이 기다리는 쪽을 향해
어둠 속에 떨어져
앞이 보이지 않는 길도
도착해보면
어둠 같은 건 없었어
분명 나는 나를
완전히 믿고있지 않으니까
차라리 저 너머로
아직 보지 못한 새벽을
믿고 걸었어
앞질러서 달렸어
기대하다 넘어졌어
헤매서 알 수 없게 됐어
그래도 just feel alive
fear or light
아직 우리들은 걸어 나가
이래서는 언제까지나
어디에도 갈 수 없어
라며 떨쳐낼 수도 없는 마음도 엑셀로
어차피 멈출 수 있을 리가 없어
밤에 썩게 되어버린대도 우리들은
틀림없이 내일을 향해 갈 거야
최전선을 날리자 우리들은
밝아지기 시작한 별하늘
가슴을 울리고 있어
잠들지 않도록
커지는 뮤직과
미지근해진 물만을 가지고 가
쓸모없는 것은 아무것도 없는 걸
앞을 향해
그러는 편이 분명 웃을 수 있을 거야
최전선을 날리자 우리들은
떠오르는 태양
그 빛을 향해서 가자
행복은 지금 알 수 없다고 해도
있는 힘껏 나를 살아가
아무것도 후회하지 않아
앞을 향해
끝나지 않아
평생 우리들은 살아가는 거야`},131090:{title:`妄想感傷代償連盟`,nicoUrl:`http://www.nicovideo.jp/watch/sm30067009`,original:`言っちゃった
もう一時だけ隣りに居たい
いやいやまさか　延長は鬱雑い
御免なさい　帰ってね
二酸化の炭素　きみの濃度
浸ってたいよ　泥沼の夢に
身勝手だって言われてもペロリ
不安じゃない　未来はない
その顔に生まれ変わりたいな
知っちゃった
大嫌いを裏返したとて
そこに大好きは隠れてないと
叶えたい　この想い
甘え過ぎ太る心回り
“ファット想い→スリム”を掲げよう
出逢った頃と同じ様に成ろう
思い笑描く理想狂
血走る願いはやがて安堵
だけど「大丈夫」なんて恋はどこにもないの
だから妄想感傷代償連盟
愛を懐いて理想を号んだ
行き場のない愚者のメロディー
再挑戦・転生・テレポーテーション
何回だって　重ねて逝くんだ
終わりなき愛の隨に　さあ
愛や厭
頑張った
どうしようもないその我儘
叶えた先にある謎自恋魔
怒ってる？　…怒ってない。
阿吽の呼吸でズレるビート
これがもし映画やドラマなら
スタッフロールまでは乗り切れど
二度とは観たくない
酷すぎる起承　転も結も
だけど「大丈夫」なんて恋を信じて仕舞うよ
だから通称：愛情対象年齢
愛を悪んで守った位相が
正しく歪み始めるの
最低じゃん　どうせ対人ローション
何回だって　傷付け合うんだ
混ざり合う愛のフィロソフィー
だけど「大丈夫」なんて嘘を覚えて仕舞うの
だから
だから妄想感傷代償連盟
愛を懐いて理想を号んだ
行き場のない愚者のメロディー
再挑戦・転生・テレポーテーション
何回だって　重ねて逝くんだ
終わりなき愛の隨に　さあ
通称：愛情対象年齢
愛を悪んで守った位相が
正しく歪み始めるの
最低じゃん　どうせ対人ローション
何回だって　傷付け合うんだ
混ざり合う愛のフィロソフィー さあ
愛や厭`,korean:`말해버렸어
조금만이라도 곁에 있고 싶어
아니 아니 설마하던 연장은 짜증나
죄송합니다 돌아가주세요
이산화의 탄소 너의 농도
잠겨있고 싶어 수렁의 꿈에
제멋대로라는 말을 들어도 낼름
불안하지 않은 미래는 없어
그 얼굴로 다시 태어나고 싶은걸
알게 돼 버렸어
미움을 뒤집어 본대도
그것에 사랑은 숨어있지 않은걸
이루고 싶은 이 마음
어리광이 부푼 마음이 맴돌아
“패트(Fat) 마음→슬림”을 내걸고서
마주쳤던 때와 똑같은 모습이 돼
마음에 그렸던 이상광
핏발 세웠던 소원은 머지않아 안도
하지만 「괜찮아」라니 사랑은 어디에도 없는걸
그러니 망상감상대상연맹
사랑을 품고서 이상을 외쳤어
갈 곳 없는 바보의 멜로디
재도전・환생・텔레포테이션
몇 번이나 거듭해 죽어가
끝없는 사랑의 맹종에 자
사랑과 싫음
노력했어
어쩔 도리 없는 그 오만방자함
이뤄낸 끝에 있는 수수께끼의 자기 사랑마
화났어? 안났어.
들숨과 날숨의 호흡으로 흐트러진 비트
이게 만약 영화나 드라마라면
스탭 롤까지는 버텨내겠지만
두 번 다시는 보고 싶지 않아
너무 가혹한 기승 전도 결도
하지만 「괜찮아」라니 사랑을 믿게 되어버리는 걸
그러니 통칭:애정 대상 연령
사랑을 미워하며 지켰던 이상이
올바르게 뒤틀려 가기 시작해
최악이잖아 어차피 대인 로션
몇 번이나 서로 상처주는 거야
뒤섞이는 사랑의 필로소피
하지만 「괜찮아」라니 거짓말을 기억해버리는 걸
그러니
그러니 망상감상대상연맹
사랑을 품고서 이상을 외쳤어
갈 곳 없는 바보의 멜로디
재도전・환생・텔레포테이션
몇 번이나 거듭해 죽어가
끝없는 사랑의 맹종에 자
통칭:애정 대상 연령
사랑을 미워하며 지켰던 이상이
올바르게 뒤틀려 가기 시작해
최악이잖아 어차피 대인 로션
몇 번이나 서로 상처주는 거야
뒤섞이는 사랑의 필로소피 자
사랑과 싫음`},293286:{title:`ダーリンダンス`,nicoUrl:`http://www.nicovideo.jp/watch/sm37441963`,original:`昨今の痛いくらい狭い視界 歪んだ情勢
雨曝しな時代に よく空を見上げられるもんだ
凍てついた鎧を纏い 迷いばかり吸い込んでしまったが故
勇気と無謀の区別もつかない
今日も意識を手放すまで 鮮度のない日々で群れて
手当たり次第 得難い期待を貪っている
都合の良いものしか信じない なれば善悪など関係ない
その後遺症が未だ癒えない
言えない
癒えない
言えない
疑いもせずINSIDE
容易く馴染んでいく異常
漂白されていくINSIGHT
明けない世と踊り続けるのさ
Na Na Na…
下がり続ける解像度
幸も不幸も抱き寄せてるんだいつも
Na Na Na…
幸せな事でしょう
死線？危険？ 気づく頃にはジ・エンド
誘われるまま
最下のクライマックスへ
この世界のハッピーエンドが
自分の幸せだと保証はないし
なら真面目に生きていたって
報われるのは来世以降？
そもそも来世があるのかさえ
怪しいな
大概は満たず
大敗が見えず
敗退と言えず
大概は満たず
大敗が見えず
敗退と言えず
疑いもせずINSIDE
容易く馴染んでいく異常
漂白されていくINSIGHT
明けない世と踊り続けるのさ
Na Na Na…
下がり続ける解像度
幸も不幸も抱き寄せてるんだいつも
Na Na Na…
幸せな事でしょう
死線？危険？ 気づく頃にはもう
祈る星も神も既にいない
華やかに廻る街でジ・エンド
大概は満たず
大敗が見えず
敗退と言えず
大概は満たず
大敗が見えず
敗退と言えず`,korean:`작금의 아플 정도로 좁은 시야, 왜곡된 정세
비를 맞는 시대엔, 하늘을 자주 올려다보게 되는 거야
얼어붙은 갑옷을 걸치고, 계속해서 망설일 뿐이었기 때문에
용기와 무모함조차도 구별하지 못해
오늘도 의식을 잃을 때까지, 신선하지 않은 날에 무리지어
닥치는 대로, 얻기 힘든 기대를 탐하고 있어
형편 좋은 것만 믿지 않아, 그럼 선악 같은 건 상관없어
그 후유증이 아직도 낫지 않아
말할 수 없어
낫지 않아
말할 수 없어
아무런 의심도 없이 INSIDE
쉽게 친숙해지는 이상
표백되어가는 INSIGHT
밝아질 일 없는 세상과 계속 춤추는 거야
Na Na Na…
계속 낮아져가는 해상도
행복도 불행도 끌어안고 있어, 언제나
Na Na Na…
행복한 일이겠지
사선? 위험? 깨달을 때쯤에는 디・엔드
이끌리는 대로
최하의 클라이맥스를 향해
이 세상의 해피 엔딩이
자신의 행복일 거란 보증은 없으니까
그럼 성실하게 살아봤자
보답 받는 건 다음 생부터야?
애초에 다음 생이 있을지조차
의심스러운걸
대부분은 부족해
큰 패배를 보지 못해
패퇴라고 할 순 없어
대부분은 부족해
큰 패배를 보지 못해
패퇴라고 할 순 없어
아무런 의심도 없이 INSIDE
쉽게 친숙해지는 이상
표백되어가는 INSIGHT
밝아질 일 없는 세상과 계속 춤추는 거야
Na Na Na…
계속 낮아져가는 해상도
행복도 불행도 끌어안고 있어, 언제나
Na Na Na…
행복한 일이겠지
사선? 위험? 깨달을 때쯤에는 이미
기도할 별도, 신도, 이미 없어
화려하게 맴도는 거리에서 디・엔드
대부분은 부족해
큰 패배를 보지 못해
패퇴라고 할 순 없어
대부분은 부족해
큰 패배를 보지 못해
패퇴라고 할 순 없어`},192291:{title:`劣等上等`,nicoUrl:`http://www.nicovideo.jp/watch/sm33510542`,original:`劣等上等 BRING IT ON
列島上々 不眠日本
子供騙しのマセマティカ
バレてんだってそんなのって
プライドがないや
ご立派 警鐘 気取りで
高みの見物ばかりじゃつまんねぇ
ほらもっと 間違って上等
退屈に手をかけて
ママ、やっぱあたしは
こんなところじゃ終われない
ぬるくて気が触れそう
ごっこ遊びも芝居もさよなら
ずっとこのままなんてさぁ
いられないよ
ダッダッダ あたし大人になる
酸いも甘いも噛み分けて今
パッパッパ 変わる時代
悪いことばかりじゃないでしょう
過去も、罪も、罰も、すべて
素手で、愛で、生き抜いてやり返すわ
yeah,挑発 あたし達はno doubt
緑のアイツにばっか構ってんね
さぁburn up いつになったら貰える合格
赤ペンいれてよどこがダメなんですか
酒女金XXXX やっちゃってコンプラ
チルってaiight…冗談じゃんブラックジョーク
中指立てたくなるような事情
ありすぎて指が足りねぇからhands up
and what's up 最低？
もともとだろ bring it on
「まあまあ」なんか要らない
欲しがります死ぬまでは
伸びた背丈 育った街に投げキス
見せ場はこっから 覚悟しとけよ
ダッダッダ 僕ら大人になる
カウンター狙い 最低な日々に
眈々とかます一撃
誰も読めない先 まだあいこでしょ
バグも、ロスも、ズレも、すべて
素手で、生きて！生き抜いて覆すよ
くだらないことばっかが譲れない
わかるか？あたしの美学
この馬鹿正直な拳ひとつが切り札
がなる劣等 一抜けよさらば！
こんなもんじゃない
ダッダッダ あたし大人になる
酸いも甘いも噛み分けて今
燦々 交わるミライ
もう子供じゃないのわかるでしょ
時代 機会 待ってくれない
素手で、捨て身で、生き抜いて上等だわ
愛ある時代
それでは皆様お先に Bye,Guys!`,korean:`열등 상등 BRING IT ON
열도 최상 불면 일본
어린애 장난 같은 매스매티카 1
들킨다던가 그런 건
프라이드가 없어
훌륭한 경종 거드름 피우며
방관하고 구경할 뿐이라면 시시해
자 봐 좀 더 틀리면 상등
심심풀이로 손을 대
엄마, 역시 난
이런 곳에선 끝낼 수 없어
미지근해서 미쳐버릴 것 같아
소꿉놀이도 연극도 안녕이야
계속 지금 그대로
있을 순 없어
땃땃따 나는 어른이 될 거야
신맛도 단맛도 모두 맛보고서 지금
팟팟파 변하는 시대
나쁜 일만 있지는 않겠지
과거도, 죄도, 벌도, 전부
맨손으로, 사랑으로, 살아남아 다시 시작할 거야
yeah, 도발 우리들은 no doubt
초록색인 그 녀석만 신경 쓰지 마
자 burn up 언제가 돼야 받을 수 있을까 합격
빨간 펜은 넣어둬 어디가 잘못된 건가요
술 여자 돈 XXXX 해버려 컴플라이언스 2
진정해 aiight…농담이야 블랙 조크
중지를 세우고 싶어지는 사정
너무 많아서 손가락이 부족하니까 hands up
and what's up 최악?
원래 그랬잖아 bring it on
「그럭저럭」 따위는 필요 없어
욕심 내겠습니다 죽을 때까진
성장한 키 자라난 거리에 날리는 키스
볼거리는 지금부터 각오해둬
땃땃따 우리들은 어른이 될 거야
카운터를 노려 최악인 나날에
날카롭게 밀어붙이는 일격
아무도 읽을 수 없는 미래 아직 무승부잖아
버그도, 로스도, 엇갈림도, 전부
맨손으로, 살아가! 살아남아 뒤집어낼 거야
시시한 것만은 양보할 수 없어
알겠어? 내 미학을
이 우직한 주먹 하나가 비장의 카드
가 되는 열등 이만 가볼게 안녕!
이런 게 아니야
땃땃따 나는 어른이 될 거야
신맛도 단맛도 모두 맛보고서 지금
빛나며 엇갈리는 미래
이젠 어린애가 아니란 걸 알겠지
시대, 기회는 기다려주지 않아
맨손으로, 필사적으로, 살아남는 상등이야
사랑이 있는 시대
자 그럼 여러분 먼저 Bye, Guys!`},221277:{title:`ビターチョコデコレーション`,nicoUrl:`http://www.nicovideo.jp/watch/sm34425299`,original:`人を過度に信じないように
愛さないように期待しないように
かと言って角が立たないように
気取らぬように目立たぬように
誰一人傷つけぬように
虐めぬように殺さぬように
かと言って偽善がバレないように
威張らないように
軽いジョークやリップサービスも忘れぬように
どんな時も笑って愛嬌振りまくように
ビターチョコデコレーション
兎角言わずにたんと召し上がれ
ビターチョコデコレーション
食わず嫌いはちゃんと直さなきゃ
頭空っぽその後に残る心が本物なら
きっと君だって同じ事
「ところで一つ伺いますが
先日何処かで？・・・やっぱいいや」
無駄に自我を晒さぬように
話さぬように分からぬように
でも絶対口を閉ざさぬように
笑わすより笑われるように
人をちゃんと敬うように
崇めるように讃えるように
でも決して嫌味にならないように
ふざけないように
集団参加の終身刑
またへーこらへーこら言っちゃって
「あれっ、前髪ちょーぜつさいきょーじゃん！」
とかどーでもいーのに言っちゃって
毎朝毎晩もう限界 宗教的社会の集団リンチ
でも決して発狂しないように
ビターチョコデコレーション
時に孤独な愛は君を汚す
ビターチョコデコレーション
立つ鳥の後きっと糞のアート
初めはあんな大層な大言壮語を並べたが
嫌よ嫌よも好きの内
「いやはやしかし今日が初めてで
こんなとはね 君センスあるよ」
恋する季節にビターチョコデコレーション
恋する気持ちでビターチョコデコレーション
F.U.C.K.Y.O.U
ビターチョコデコレーション
皆が望む理想に憧れて
ビターチョコデコレーション
個性や情は全部焼き払い
ビターチョコデコレーション
欲やエゴは殺して土に埋め
ビターチョコデコレーション
僕は大人にやっとなったよママ
明日もきっとこの先も
地獄は続く何処までも
嗚呼 だからどうか今だけは
子供の頃の気持ちのままで
一糸まとわずにやってこうぜ
「ああ思い出した！あんたあの時の
生真面目そうな…やっぱいいや」`,korean:`사람을 지나치게 믿지 않도록
사랑하지 않도록 기대하지 않도록
그렇다고 해서 쌀쌀맞게 대하지 않도록
점잔 떨지 않도록 눈에 띄지 않도록
누구 하나 상처입지 않도록
괴롭히지 않도록 죽이지 않도록
그렇다고 해서 위선이 들키지 않도록
으스대지 않도록
가벼운 농담이나 립 서비스도 잊지 않도록
어떤 때라도 웃으며 애교 부릴 수 있도록
비터 초코 데코레이션
이러쿵저러쿵 말하지 말고 맘껏 드시길
비터 초코 데코레이션
먹지 않고 싫어하는 습관은 제대로 고쳐야 해
머리를 텅 비운 뒤에 남은 마음이 진짜라면
분명 너도 마찬가지겠지
「그런데 한 가지 여쭙겠습니다만
전에 어딘가에서?…아 아닙니다」
헛되이 자아를 드러내지 않도록
이야기하지 않도록 알지 않도록
하지만 절대로 입을 다물지 않도록
웃길 바에야 비웃음을 받도록
사람을 제대로 존경할 수 있도록
받들 수 있도록 칭찬할 수 있도록
하지만 절대 불쾌하게 만들지 않도록
까불지 않도록
집단 참가의 종신형
다시 굽실굽실 머리를 숙이며 말해
「어라, 앞머리 완전 멋있잖아!」
그런 건 아무 상관없는데도 말해
매일 아침 매일 밤 이젠 한계 종교적 사회의 집단 린치
하지만 절대 발광하지 않기를
비터 초코 데코레이션
때때로 고독한 사랑은 너를 더럽혀
비터 초코 데코레이션
날아오른 새 뒤엔 반드시 쓰레기같은 아트
처음엔 저런 거창한 호언장담을 늘어놓았지만
부정의 부정은 긍정이야
「아니 그런데 오늘이 처음이라서
이럴 줄 몰랐어 너 센스 있네」
사랑하는 계절에 비터 초코 데코레이션
사랑하는 마음으로 비터 초코 데코레이션
F.U.C.K.Y.O.U
비터 초코 데코레이션
모두가 원하는 이상을 동경해
비터 초코 데코레이션
개성이나 정은 전부 불태워버려
비터 초코 데코레이션
욕심이나 이기심은 죽여서 땅에 묻어
비터 초코 데코레이션
저는 드디어 어른이 됐어요 엄마
내일도 분명 그 다음도
지옥은 영원히 이어져
아아 그러니 부디 지금만큼은
어린 시절의 마음 그대로
실오라기 하나 걸치지 않고 떠나자
「아아 생각났다! 당신 그때
고지식해 보였던…아 아닙니다」`},5364:{title:`FREELY TOMORROW`,nicoUrl:`http://www.nicovideo.jp/watch/sm15172108`,original:`心ごと体ごと 全部記憶の中の幻
本当の愛情が 指先から流れ出した
遠くから見ていたの 悲しそうな君の Face
空の涙と同じね 大粒の雨が溢れ出す
不意に気付いた視線 ハッと息を潜めた
ひんやりと冷たい手が 戸惑う君の頬に触れた
雑踏に飲み込まれ 忘れてしまった
温もりが優しさが走る
心ごと体ごと 全部記憶の中の幻
本当の愛情が 指先から流れ出した
顔上げて微笑めば 笑顔取り戻す魔法になる
こころ Knock Knock Knock
不思議 Trick Trick Trick
生まれ変われる (Wow Wow)
Freely Tomorrow
少し震えていたの 幼くなる君の Kiss
こんな恋知らないから もう少し側で寄り添いたい
君の名前を呼べず 急に黙り込んだね
言葉にできない約束 時を越えて夢に見てた
暁に染まってく 星空のように
哀しみが苦しみが消える
心ごと体ごと 全部脱ぎ捨てたこの魂
無くしてた熱情が 指先から流れ出した
恐れずに求めれば それは未来を変える Revolution
こころ Knock Knock Knock
不思議 Trick Trick Trick
奇跡は起きる (Wow Wow)
Freely Tomorrow
心ごと体ごと 全部記憶の中の幻
本当の愛情が 指先から流れ出した
顔上げて微笑めば 笑顔取り戻す魔法になる
こころ Knock Knock Knock
不思議 Trick Trick Trick
生まれ変われる (Wow Wow)
Freely Tomorrow`,korean:`마음과 몸 전부 기억 속의 환상
진실 된 애정이 손끝에서 흘러내렸어
멀리서 보고 있었어 슬퍼 보이는 너의 Face
하늘이 흘리는 눈물과 같이 굵은 비가 내리기 시작해
문득 깨달은 시선에 급하게 숨을 죽였어
싸늘하게 식은 손이 망설이던 너의 뺨에 닿았어
혼잡함에 휩쓸려 잊어버리고 말았던
온기와 상냥함이 느껴져
마음과 몸 전부 기억 속의 환상
진실 된 애정이 손끝에서 흘러내렸어
고개를 들고 미소 지으면 웃음을 되찾는 마법이 돼
마음을 Knock Knock Knock
신비한 Trick Trick Trick
다시 태어나는 (Wow Wow)
Freely Tomorrow
살짝 떨고 있었어 서투른 너의 Kiss
이런 사랑은 모르니까 조금 더 곁에 있고 싶은걸
너의 이름을 부르지 못하고 급히 입을 다물었어
말로는 할 수 없는 약속 시간을 넘어 꿈에서 보았던
새벽으로 변해가는 별하늘처럼
슬픔이 괴로움이 사라져
마음과 몸을 전부 벗어던졌던 이 영혼
사라졌던 열정이 손끝에서 흘러내렸어
두려워않고 바란다면 그것은 미래를 바꿀 Revolution
마음을 Knock Knock Knock
신비한 Trick Trick Trick
기적은 일어나 (Wow Wow)
Freely Tomorrow
마음과 몸 전부 기억 속의 환상
진실 된 애정이 손끝에서 흘러내렸어
고개를 들고 미소 지으면 웃음을 되찾는 마법이 돼
마음을 Knock Knock Knock
신비한 Trick Trick Trick
다시 태어나는 (Wow Wow)
Freely Tomorrow`},71884:{title:`夜明けと蛍`,nicoUrl:`http://www.nicovideo.jp/watch/sm24892241`,original:`淡い月に見とれてしまうから
暗い足元も見えずに
転んだことに気がつけないまま
遠い夜の星が滲む
したいことが見つけられないから
急いだ振り　俯くまま
転んだ後に笑われてるのも
気づかない振りをするのだ
形のない歌で朝を描いたまま
浅い浅い夏の向こうに
冷たくない君の手のひらが見えた
淡い空　明けの蛍
自分がただの染みに見えるほど
嫌いなものが増えたので
地球の裏側へ飛びたいのだ
無人の駅に届くまで
昨日の僕に出会うまで
胸が痛いから下を向くたびに
君がまた遠くを征くんだ
夢を見たい僕らを汚せ
さらば　昨日夜に咲く火の花
水に映る花を花を見ていた
水に霞む月を月を見ていたから
夏が来ないままの空を描いたなら
君は僕を笑うだろうか
明け方の夢　浮かぶ月が見えた空
朝が来ないままで息が出来たなら
遠い遠い夏の向こうへ
冷たくない君の手のひらが見えた
淡い朝焼けの夜空
夏がこないままの街を今
あぁ　藍の色　夜明けと蛍`,korean:`어슴푸레한 달에 넋을 잃고 쳐다보다가
어두운 발밑도 보이지 않아
넘어져버려서 정신이 들지 않은 채로
멀리서는 밤의 별이 번져나가
하고 싶은 일을 찾아낼 수 없어서
급한 일이 있는 척 고개를 숙이고
넘어진 후에 비웃음당하는 것도
모르는 척 하는 거야
형태가 없는 노래로 아침을 그려나가며
엷고 엷은 여름의 저편에
차갑지 않은 너의 손바닥이 보였어
흐릿한 하늘 새벽의 반딧불이
자신이 그저 얼룩으로 보일 정도로
싫어하는 것이 늘어가서
지구의 뒤편으로 날아가고 싶어
사람이 없는 역에 도착할 때까지
어제의 나를 찾아낼 때까지
가슴이 아파 와서 아래를 향할 때마다
네가 다시 먼 곳을 지배해버려
꿈이 보고 싶은 우리들을 더럽혀
그럼 안녕 어제 밤에 피었던 불꽃
물에 비치던 꽃을 꽃을 보고 있었어
물 안의 희미한 달을 달을 보고 있었기 때문에
여름은 오지 않은 채로 하늘을 그려나간다면
너는 나를 비웃게 될까
새벽녘의 꿈 떠오르는 달이 보였던 하늘
아침은 오지 않은 채로 숨을 쉴 수 있다면
멀고 먼 여름의 저편으로
차갑지 않은 너의 손바닥이 보였어
희미한 아침놀의 밤하늘
여름은 오지 않은 채의 거리를 지금
아아 쪽빛 새벽과 반딧불이`},1363:{title:`からくりピエロ`,nicoUrl:`http://www.nicovideo.jp/watch/sm15022913`,original:`待ち合わせは2時間前で
此処に独り それが答えでしょ
街行く人 流れる雲
僕のことを嘲笑ってた
それは簡単で とても困難で
認めることで前に進めるのに
信じられなくて 信じたくなくて
君の中できっと僕は道化師なんでしょう
Ah 回って回って回り疲れて
Ah 息が息が切れたの
そうこれが悲しい僕の末路だ
君に辿り着けないままで
僕を乗せて地球は回る
何も知らない顔して回る
1秒だけ呼吸を止めて
何も言えず立ちすくむ僕
それは偶然で　そして運命で
知らないほうが良いと知ってたのに
触れてしまったの　君の温もりに
その笑顔で　その仕草で
僕が壊れてしまうから
Ah 回って　回って　回り疲れて
Ah 息が　息が　息が止まるの
Ah 変わって　変わって　変わってゆくのが
Ah 怖い　怖いだけなの
もうやめた ここで君を待つのは
僕が壊れてしまうだけだ
回って　回って　回り疲れて
息が　息が止まるの
そう　僕は君が望むピエロだ
君が思うままに　操ってよ`,korean:`만나기로 한 때는 2시간 전이야
여기서 혼자가 되는 그것이 정답이겠지
거리를 걷는 사람 흘러가는 구름이
나를 비웃고 있었어
그것은 간단하고 너무나 곤란해서
인정한다면 앞으로 나아갈 수 있겠지만
믿을 수가 없어서 믿고 싶지 않아서
너의 안에서 분명 나는 어릿광대겠지
Ah 돌다가 돌다가 돌다가 지쳐서
Ah 숨이 숨이 끊어졌는걸
그래 이것이 서글픈 나의 말로인 거야
너에게는 닿지 못한 채로
나를 태우고서 지구는 돌아가
아무것도 모르는 얼굴을 하고서 돌아가
1초 만이라도 호흡을 멈추고
아무 말 못하고 움직이지 못하는 나
그것은 우연이고 그리고 운명이어서
모르는 편이 낫다는 것을 알고 있었지만
느껴버리고 말았는걸 너의 따스함을
그 미소에 그 행동에
나는 무너져 버리니까
Ah 돌다가 돌다가 돌다가 지쳐서
Ah 숨이 숨이 숨이 끊어졌는걸
Ah 변하는 변하는 변한다는 것이
Ah 무서워 무서울 뿐이야
여기서 너를 기다리는 건 이제 그만 뒀어
내 마음이 무너져 버릴 뿐 이니까
돌다가 돌다가 돌다가 지쳐서
숨이 숨이 끊어졌는걸
그래 나는 네가 원하던 피에로야
네가 원하는 대로 조종해 줘`},1500:{title:`アンハッピーリフレイン`,nicoUrl:`http://www.nicovideo.jp/watch/sm14330479`,original:`散弾銃とテレキャスター 言葉の整列、アンハッピー
単身、都会の町並み 撃ち込んだ音、嫌いですか？
声が潰れるまで歌って 何度の時間を棒に振った
やっとのこと手に入れたアンタ 手離す訳にいかないでしょ
「ワンマンライブ大成功！」頭の中は少女漫画
残弾、既に無くなった 此処で一度引き返そうか
そっと置いた丁度良い都合を 何度も拾い上げてたんだ
みっともない暮らしにもうバイバイ そろそろ迎えが来るのでしょ？
間違い探しばかりふらふら
振り返り方、教えて頂戴よ
足りないものはもう無い、もう無い
そうかい？　そうかい、そうかい
言うならそれは、それはラッキー
繰り返しの三十九秒　廻り廻って
いたら　見えた、それはハッピー？
納得なんてするはずないわ！
どんだけ音を重ねたって 終わりも始まりもやっては来ないな
つまりつまり意味はないの
どうやらアンタもわかっちゃいないな？
画面の向こう 落ちていった
逆さまのガール、おとなのせかい。
散弾銃とテレキャスター　言葉も無いよなアンラッキー
満身創痍 ゲームオーバー
目に見えて嫌そうな感じですね？
散々躓いたソレは もう一回を諦めた
転がりつつも勘違った そこでアンタが笑ってたんだ
ワンマンライブ大成功 祭りの後のセンチメンタル
満場一致解散だ 此処で一度裏返そうか
声が潰れるまで歌って 何度の時間を棒に振って
やっとのこと手に入れたアンタ ねえ、ご機嫌は如何ですか
良くない夢の続きそわそわ
間違え方を忘れたその末路
なりたいものを頂戴、頂戴
「もう無い。」
そうかい？そうかい？
どうしてそれが、それがハッピー
虚ろ目の午前四時 迷い迷って
辿り着いたそこがハッピー？
こんなに疲れているのになあ
どうしてこれが、これがハッピー
終わりも見えない道に寝そべって
ぐらりぐらり 崩れちゃうわ
どうやらアンタの姿が邪魔で
言うならそれは、それはハッピー
繰り返しの三十九秒　廻り廻っていたら　見えた、それはラッキー？
なんだか不思議と報われないなあ
ただ音を重ねたって 終わりも始まりもやっては来ないな
つまりつまり意味はないよ！
そうだね今すぐ飛び降りよう
画面の向こう 落ちていった
逆さまのガール、おとなのせかい。
それは？
(Happy)`,korean:`산탄총과 텔레캐스터 단어의 정렬, 언해피
혼자, 도시의 길거리에서 발사된 소리, 싫어하시나요?
목소리가 잠길 때까지 노래하고 여러 번의 시간을 헛되게 하고
겨우 손에 넣은 당신 손을 놓을 이유같은 건 없어
「원맨 라이브 대성공!」 머릿속은 소녀 만화
남은 총알은 이미 다 써버렸어 여기서 한 번 되돌아가볼까
슬쩍 뒤로 미뤄둔 적당한 변명을 몇 번이나 반복하고 있었어
꼴사나운 생활은 이제 바이바이 슬슬 맞이하러 오겠지?
틀린 것을 찾는 것일뿐 휘청휘청
돌아보는 방법을 가르쳐주지 않을래?
부족한 것은 이제는 없어, 이제는 없어
그런가? 그래, 그래
말하자면 그것은, 그것은 럭키
반복되는 39초를 돌고 돌았더니
보였던 그것은 해피?
납득 같은 거 할 수 있을 리가 없잖아!
얼마나 소리를 겹쳐 봐도 끝도 시작도 결국은 오지 않아
결국 결국 의미는 없어
아무래도 당신도 이해하지 못하나봐?
화면의 건너편 떨어지고 있는
거꾸로 된 걸, 어른들의 세계.
산탄총과 텔레캐스터, 아무런 말도 없는 것 같은 언럭키
만신창이 게임 오버
눈에 띄는 건 싫을 것 같죠?
발이 걸려 실패해버린 그건 다시 한 번을 포기한 거야
굴러 넘어지면서도 착각했지 그곳에서 당신이 웃고 있었어
원맨 라이브 대성공 축제 뒤의 센티멘털
만장일치 해산이야 여기서 한 번 뒤집어볼까
목소리가 잠길 때까지 노래하고 여러 번의 시간을 헛되게 하고
겨우 손에 넣은 당신인데 저기, 기분은 어떤가요?
좋지 않은 꿈의 연속 불안불안
틀리는 방법을 잊어버린 것의 그 말로
되고 싶은 걸 부탁해, 부탁해
「이제 없어.」
그래? 그래?
어째서 그것이, 그것이 해피
멍한 눈의 오전 4시 헤매고 헤매다
마침내 다다른 그곳이 해피?
이렇게 피곤한데도 말이야
어째서 이것이, 이것이 해피
끝도 보이지 않는 길에 누워서
휘청 휘청 무너질 것 같아
어떻게 해도 당신의 모습이 방해가 돼
말하자면 그것은, 그것은 해피
반복되는 39초를 돌고 돌았더니 보였던 그것은 럭키?
뭔가 이상하게 보답받질 못해
그저 소리를 겹쳐 봐도 끝도 시작도 결국은 오지 않아
결국 결국 의미는 없어!
그렇다면 지금 뛰어내리자
화면의 건너편 떨어지고 있는
거꾸로 된 걸, 어른들의 세계.
그건?
(Happy)`},2982:{title:`結ンデ開イテ羅刹ト骸`,nicoUrl:`http://www.nicovideo.jp/watch/sm7550182`,original:`片足無くした猫が笑う
「ソコ行ク御嬢サン遊ビマショ」
首輪に繋がる赤い紐は
片足の代わりになっちゃいない
やややや　嫌嫌嫌
列成す卒塔婆の群が歌う
「ソコ行ク御嬢サン踊リマショ」
足元密かに咲いた花は
しかめっ面しては愚痴ってる
腹を見せた鯉幟　孕んだのは髑髏
やいやい遊びに行こうか
やいやい笑えや笑え
らい　らい　むすんでひらいて
らい　らい　羅刹と骸
一つ二つ三つで　また開いて
五つ六つ七つで　その手を上に
松の樹には首輪で　宙ぶらりんりん
皆皆皆で　結びましょ
下賎な蟒蛇墓前で逝く
集り出す親族争いそい
「生前彼ト約束シタゾ」
嘯くも死人に口は無し
やややや　嫌嫌嫌
かって嬉しいはないちもんめ
次々と売られる可愛子ちゃん
最後に残るは下品な付子
誰にも知られずに泣いている
やい　やい　悪戯しようか
やい　やい　踊れや踊れ
らい　らい　むすんでひらいて
らい　らい　羅刹と骸
三つ二つ一つで　息を殺して
七つ八つ十で　また結んで
高殿さえも耐え兼ね火傷を背負い
猫は開けた襖を閉めて行く
結局皆様他人事
結局皆様他人事
結局皆様他人事
他人の不幸は知らんぶり!
やい　やい　子作りしようか
やい　やい　世迷えや世迷え
らい　らい　イロハニ惚れ惚れ
らい　らい　羅刹と骸
一つ二つ三つで　また開いて
五つ六つ七つで　その手を上に
鳥が泣いてしまわぬ内にはらへら
一つ二つ三つでまた明日
一つ二つ三つでまた明日`,korean:`한쪽 발을 잃은 고양이가 웃어
「거기 가는 아가씨 같이 놀아요」
목줄에 이어진 빨간 실은
한쪽 발을 대신하지 못하네
싫어 싫어 싫어 싫어 정말 정말 정말
줄이 이어진 솔도파의 무리가 노래하네
「거기 가는 아가씨 같이 춤춰요」
발밑에 몰래 피어있는 꽃은
우거지상을 한 채로 투덜대고 있어
배를 보인 잉어 연 품고 있는 것은 뼈만 남은 해골
야이 야이 유람하러 떠나볼까
야이 야이 웃어넘기자 웃어서
라이 라이 쥐었다가 펼쳐서
라이 라이 나찰과 송장
하나 둘 셋으로 다시 펼쳐서
다섯 여섯 일곱으로 그 손을 위로
소나무에는 목걸이로 공중에 대롱대롱
모두 모두 모두 묶어봅시다
미천한 이무기 무덤 앞에서 죽고
모여든 친족들과 싸움을 해
「생전 그와 약속했다고」
큰소리쳐도 죽은 사람은 입이 없어
싫어 싫어 싫어 싫어 정말 정말 정말
이겨서 기쁘구나 하나이치몬메
차례차례로 팔리는 귀여운 아이
마지막에 남은 것은 하품의 추녀
아무도 모르게 울고 있어
야이 야이 장난을 한 번 쳐볼까
야이 야이 춤추거라 춤을 춰
라이 라이 쥐었다 펼쳐서
라이 라이 나찰과 송장
셋 둘 하나로 숨을 죽이고
일곱 여덟 열로 다시 묶어서
고루마저도 견딜 수 없는 화상을 짊어지고
고양이는 열려있던 문을 닫고 가
결국 여러분에게는 남의 일
결국 여러분에게는 남의 일
결국 여러분에게는 남의 일
남의 불행은 모르는 척!
야이 야이 아이를 만들어 볼까
야이 야이 헤메어라 헤메어
라이 라이 이로하에 빠져 빠져
라이 라이 나찰과 송장
하나 둘 셋으로 다시 펼쳐서
다섯 여섯 일곱로 그 손을 위로
새가 울고 있는 동안에 가슴 안의 뼈인두
하나 둘 셋으로 다시 만나자
하나 둘 셋으로 다시 만나자`},321205:{title:`ヴァンパイア`,nicoUrl:`http://www.nicovideo.jp/watch/sm38387707`,original:`あたしヴァンパイア
いいの？吸っちゃっていいの？
「もう無理もう無理」なんて　悪い子だね
試したいな　いっぱいで吐きたい　まだ絶対いけるよ
最低最高　ずっといき来してる
甘くなる不安の果実
No more 発展　嫉妬息をしても
要らないだけ　五月蝿いだけ
誰かといれば　それはたられば
強がってたって気持ちにゃ逆らえない
離れていても　感じてるエモ
繋がって確かめたら死ねるかも
いいもん　悲しいもん　切ないもん
きみのすべてを喰らうまで　絶叫
あたしヴァンパイア
いいの？吸っちゃっていいの？
「もう無理もう無理」なんて　悪い子だね
試したいな　いっぱいで吐きたい　まだ絶対いけるよ
あたしヴァンパイア
求めちゃってまた枯らしちゃってほらやな感じ
泣いて忘れたら「はじめまして」
あたしヴァンパイア
愛情をください　まだ絶対いけるよ
あたしヴァンパイア　まずはこっちおいで
内緒の想い洗いざらい　吐き出したなら「正に」ばかり
割り切れないけど余りじゃない　そっと朝まで通せんぼ
繰り返すヤダ　我儘はタダ
欲張ってまたチャンスを逃すのだ
病まないもしも　叶えたいけど
重なって押しつぶされちゃうのかも
いいもん　悲しいもん　切ないもん
きみのすべてを喰らうまで
いいじゃん　楽しいじゃん　気持ち良いじゃん
溺れるまでが癖になるね　絶叫
あたしヴァンパイア
いいの？吸っちゃっていいの？
「もう無理もう無理」なんて　悪い子だね
試したいな　いっぱいで吐きたい　まだ絶対いけるよ
きみもヴァンパイア
いいよ　吸っちゃっていいよ
「もう無理もう無理」だって　言わせてほしい
きみ以外では絶対にいけない　ほら絶賛させてよ
きみもヴァンパイア
求めちゃってまた枯らしちゃって今何回目？
星が見えるような泡の中で
きみもヴァンパイア
延長をください　まだ絶対いけるよ
きみもヴァンパイア　まずはこっちおいで
絶対いけるよ`,korean:`나는 뱀파이어
괜찮아? 빨아버려도 괜찮아?
「이젠 무리, 더는 무리」라니 나쁜 아이네
시험해보고 싶어, 잔뜩 토해내고 싶어, 아직 분명 갈 수 있어
최악, 최고를 계속 왕복하고 있어
달콤해지는 불안의 과실
No more 발전, 질투, 숨을 쉬어봐도
필요없을 뿐, 시끄러울 뿐
누군가와 있으면, 그것은 망상이야
강한 척해봤자 기분엔 거역할 수 없어
떨어져있어도 느껴지는 감성
한 데 이어 확인해보면 죽을 수도 있어
좋은걸, 슬픈걸, 안타까운걸
너의 모든 걸 먹어치울 때까지, 절규
나는 뱀파이어
괜찮아? 빨아버려도 괜찮아?
「이젠 무리, 더는 무리」라니 나쁜 아이네
시험해보고 싶어, 잔뜩 토해내고 싶어, 아직 분명 갈 수 있어
나는 뱀파이어
원해버려서, 또 메말라버려서, 봐, 싫은 느낌
울고서 잊어버리면 「처음 뵙겠습니다」
나는 뱀파이어
애증을 주세요, 아직 분명 갈 수 있어
나는 뱀파이어, 일단 이리로 와
비밀스러운 마음을 전부 토해냈다면 「틀림없이」 뿐이야
딱 잘라 말할 순 없지만 너무하잖아, 몰래 아침까지 길막기 놀이
반복하는 건 싫어, 제멋대로인 건 그저
욕심을 부려 또 기회를 놓치는 거야
병들지 않은 ‘만약’, 이뤄내고 싶지만
겹쳐서 짓눌려버리는 걸지도 몰라
좋은걸, 슬픈걸, 안타까운걸
너의 모든 걸 먹어치울 때까지
좋잖아, 즐겁잖아, 기분 좋잖아
빠질 때까지가 버릇이 되네, 절규
나는 뱀파이어
괜찮아? 빨아버려도 괜찮아?
「이젠 무리, 더는 무리」라니 나쁜 아이네
시험해보고 싶어, 잔뜩 토해내고 싶어, 아직 분명 갈 수 있어
너도 뱀파이어
괜찮아, 빨아버려도 괜찮아
「이젠 무리, 더는 무리」라고 말해줬으면 해
너 이외는 절대로 갈 수 없어, 자, 극찬을 보내줘
너도 뱀파이어
원해버려서, 또 메말라버려서, 지금이 몇 번째야?
별이 보일 듯한 거품 속에서
너도 뱀파이어
연장해주세요, 아직 분명 갈 수 있어
너도 뱀파이어, 일단 이리로 와
분명 갈 수 있어`},1268:{title:`弱虫モンブラン`,nicoUrl:`http://www.nicovideo.jp/watch/sm10393864`,original:`ありったけの想いは　これだけの言葉に
愛したけど重いわ　それだけのことなの？
愛したのは誰だっけ？　アレほどの時間が
消えて、見えなくなった　まだ触れてるハズなのに
忘れてしまえば　消える反照
本当だって良いと　思えないの
アタシはまだ弱い虫
コントラクト会議
アタシはまた　キミの中に堕ちていくの
ありったけの想いは　これだけの言葉に
愛したけど重いわ　それだけのことなの？
愛したのは誰だっけ？　アレほどの時間が
消えて、見えなくなった　まだ触れてるハズなのに
麻酔をかけてよ　火照る内声
本当だって良いよ　戻れないの
アタシはまた怖くなる
モンブランは甘味
裸足のまま　その甘さに溺れたいの
相天キミがいる　淘汰消えていく
もうアタシは　キミに伝えられない。
「君が死ねばいいよ　今すぐに」
本当だって良いと　思えないの
アタシはまだ弱い虫
コントラクト会議
アタシはまた　キミの中に堕ちていくの
本当だって良いと　思いながら
「嘘であって」と願うのは
弾き堕した結果
アタシがまだ　弱虫モンブランだったから
君が入ってる　繰り返し果てる
それに応えよと　アタシは喘ぐの`,korean:`가지고 있던 마음은 이 정도의 말에도
사랑했지만 버거워 그것 하나일 뿐이야?
사랑했던 건 누구였지? 그 정도의 시간이
사라져, 보이지 않게 되었어 아직도 닿을 수 있는데 말이야
잊어버린다면 사라지게 되는 반사
진실이라고 해도 괜찮다고 생각하지 않아
나는 아직도 겁쟁이
콘트랙트 회의
나는 다시 너의 나락에 빠지게 되었어
가지고 있던 마음은 이 정도의 말에도
사랑했지만 버거워 그것 하나일 뿐이야?
사랑했던 건 누구였지? 그 정도의 시간이
사라져, 보이지 않게 되었어 아직도 닿을 수 있는데 말이야
마취를 걸어 줘 달아오르는 마음의 소리
사실이라도 괜찮아 돌아갈 수 없는 걸
나는 다시 무서워져
몽블랑은 단맛
맨발인 채로 그 달콤함에 빠지고 싶어
하늘과 같은 네가 있어 도태되어 꺼져가
이제 나는 너에게 전할 수 없어.
「네가 죽었으면 좋겠어 지금 바로」
진실이라고 해도 괜찮다고 생각하지 않아
나는 아직도 겁쟁이
콘트랙트 회의
나는 다시 너의 나락에 빠지게 되었어
진실이라고 해도 괜찮다고 생각하면서도
「거짓말일거야」라고 하는 것은
어긋나버린 결과
나는 아직 겁쟁이 몽블랑이었으니까
네가 들어오고 나가는 것을 반복해
그런데도 응하겠다며 나는 괴로워해`},127169:{title:`脱法ロック`,nicoUrl:`http://www.nicovideo.jp/watch/sm29081909`,original:`首吊る前に アンプを繋いで
ストラト背負って クラプトン弾いて
テレキャス持った 学生をシバいて
さぁ トリップしよう　愛すべき世界へ
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
はーなんて時代に 生まれたもんだ
ドラえもんは居ないし ポッケは無いし
バカは死なんと 治りゃしないし
もう どうにでもなれ
天国が呼んでいる
千鳥足でざわつく パーティーピーポーはファックオフ
どうして渋っている
早く音量を上げてくれ
エビバリ
現実逃避に 縋れ 縋れ
負け犬になって 吠えろ 吠えろ
理想像なんて 捨てろ 捨てろ
それが 脱法ロックの礼法なんですわ
最底辺に 沈め 沈め
社会不適合者に 堕ちろ 堕ちろ
自殺点ばっか 決めろ 決めろ
それが 脱法ロックの礼法なんですわ
年中イキっていこう～
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
ウェルカムトゥザ ファッキンサーカス 脳内はパリラパリラ
グッモーニンミスター クレイジー 気分はどうだい
(WOW WOW WOW WOW WOW WOW)
ただ 本番はここからです
ノイズが混じっている
おつむハッピーで狂った キツネはキックアウト
そんなのはどうでもいい
さらに音量を上げてくれ
エビバリ
現実逃避に 縋れ 縋れ
負け犬になって 吠えろ 吠えろ
理想像なんて 捨てろ 捨てろ
それが 脱法ロックの礼法なんですわ
最底辺に 沈め 沈め
社会不適合者に 堕ちろ 堕ちろ
自殺点ばっか 決めろ 決めろ
それが 脱法ロックの礼法なんですわ
愛想なんて いらない いらない
化学反応を 起こせ 起こせ
プライドはポイと 捨てろ 捨てろ
それが 脱法ロックの礼法なんですわ
体裁なんて 知らない 知らない
ボリューム一つも 下げない 下げない
のべつ幕無しに キメろキメろ
それが 脱法ロックの礼法なんですわ
年中イキっていこう～
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)`,korean:`목매달기 전에 앰프를 연결하고서
스트레토를 등지고 클랩튼 연주하며
텔레캐스터를 가진 학생을 협박해
자 여행을 떠나자 사랑스러운 세계로
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
하ー 왜 이런 시대에 태어난 거야
도라에몽은 없고 주머니도 없고
바보는 죽어도 낫지도 않을 테고
이제 어떻게든 되라
천국이 부르고 있어
비틀대며 떠들썩한 파티피플은 퍽 오프
어째서 주저하고 거야
어서 음량을 올려줘
에브리바디 (Everybody)
현실도피에 매달려라 매달려라
패배한 개가 되어 짖어라 짖어라
이상론 따위는 버려라 버려라
그것이 탈법 록의 예법이니까
가장 아래로 가라앉아라 가라앉아라
사회 부적합자로 떨어져라 떨어져라
자살골만을 넣어라 넣어라
그것이 탈법 록의 예법이니까
연중무휴로 가자~
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
웰컴 투 더 퍽킹 서커스 뇌내는 파리라파리라
굿모닝 미스터 크레이지 기분은 어때
(WOW WOW WOW WOW WOW WOW)
하지만 실전은 여기부터야
노이즈가 섞여들고
머리가 해피하게 미친 여우는 킥 아웃
그런 건 어찌되든 좋아
다시 음량을 올려줘
에브리바리
현실도피에 매달려라 매달려라
패배한 개가 되어 짖어라 짖어라
이상론 따위는 버려라 버려라
그것이 탈법 록의 예법이니까
가장 아래로 가라앉아라 가라앉아라
사회 부적합자로 떨어져라 떨어져라
자살골만을 넣어라 넣어라
그것이 탈법 록의 예법이니까
정따위는 필요 없어 필요 없어
화학반응을 일으켜라 일으켜라
프라이드는 휙 하고 버려라 버려라
그것이 탈법 록의 예법이니까
체면 같은 건 몰라 몰라
볼륨은 1도 내리지 않아 내리지 않아
끊임없이 쉴 새 없이 정해라 정해라
그것이 탈법 록의 예법이니까
연중무휴로 가자~
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)
(WOW WOW WOW WOW WOW WOW)`},129109:{title:`太陽系デスコ`,nicoUrl:`http://www.nicovideo.jp/watch/sm30469574`,original:`あの一等星のさんざめく光で　あなたとダンスを踊ろうか
我が太陽系の鼓動に合わせて　絡まったステップで綺羅めいて、
星ッ！
ランバダ　ルンバ
ふたり　宇宙でランデブーな
妄、患って　連夜眠れない
星座になって　混ざる　どんな一等星も
あなたに　代わる　光度はないわ
校舎の裏　あの日　あなた見つけた
奇跡さえ　今も　離れない
隣に　繁く　見える　冥王星も
生憎、今は　興味がないわ
星が舞っちゃって
胸が鳴っちゃって
気付けば彼方ーー
あの一等星のさんざめく光で　あなたとダンスを踊ろうか
我が太陽系の法則に誘われ　交わった感度で綺羅めいて、
星ッ！
オー・オ・オー！
星間線をつないで
オー・オ・オー！
あなたに届け
オー・オ・オー！
宇宙の果てから
オー・オ・オー！
あなた　侵光系！
ナナナーナナナーナナナー
にゃにゃにゃーにゃにゃにゃー
ナナナーナナナーナナナー
大体のダンスは　星が光り標となるのさ
未体験なステッポで　HA,HA,HA,HA,
大胆なダンスで　周回軌道上なぞるのさ
太陽系のデスコで　HA,HA,HA,HA,
宙　揺蕩って　いつか　ふたり忘れる
言葉さえ　今は求めない
超新星を願う　暮れた世界も
不思議と　今はどうでもいいわ
何もなくたって
何となくだって
星は巡ってーー
あの一等星の届かぬ光は　遥かな彼方で綺羅めいた
我が太陽系の法則も外れて　「それでもいいさ」手を伸ばして！
さあ、幾星霜と宿した想いで　あなたの全て求めようか
ねえ、何光年の広大な旅路で　比翼の恋理を探そうか
あの一等星のさんざめく光で　あなたとダンスを踊ろうか
ほら水金だって地火木土天海も　ふたりの銀河で綺羅めいた、
星ッ！
オー・オ・オー！
星間線をつないで
オー・オ・オー！
あなたに届け
オー・オ・オー！
宇宙の果てから
オー・オ・オー！
あなた　侵光系！
ナナナーナナナーナナナー
にゃにゃにゃーにゃにゃにゃー
ナナナーナナナーナナナー`,korean:`저 일등성의 야단스러운 빛으로 당신과 춤을 춰볼까
우리 태양계의 고동에 맞춰서 얽혀드는 스텝으로 빛나게 하자,
별!
람바다 룸바
두 사람 우주에서 랑데부한
망상을, 앓고 매일 밤 잠들지 못해
별자리가 되어 섞이는 어떤 일등성도
당신을 대신할 광도는 없어
교사 뒤편 그날 당신을 발견했던
기적조차도 지금은 떠나지 않아
옆쪽에 허구한날 보이는 명왕성도
공교롭게도, 지금은 흥미가 없어
별이 흩날려서
가슴이 울려서
정신차리니 저편ーー
저 일등성의 야단스러운 빛으로 당신과 춤을 춰볼까
우리 태양계의 법칙에 이끌려 어우러지는 감도로 빛나게 하자,
별!
오ー・오・오ー!
성간선을 잇고서
오ー・오・오ー!
당신에게 닿아
오ー・오・오ー!
우주의 끝에서부터
오ー・오・오ー!
당신 침광계!
나나나ー나나나ー나나나ー
냐냐냐ー냐냐냐ー
나나나ー나나나ー나나나ー
대부분의 춤은 별이 빛나고 있다는 증표가 되는 거야
경험한 적 없는 스텝으로 HA,HA,HA,HA.
대담한 춤으로 주회궤도 위를 덧그리는 거야
태양계의 디스코로 HA,HA,HA,HA.
하늘은 흔들려 언젠가 둘은 잊게 되고
말 조차도 지금은 필요하지 않아
초신성을 원하던 저문 세계도
이상하게도 지금은 아무래도 좋아
아무것도 없다고 해도
왜인지 모른다고 해도
별은 맴돌고ーー
저 일등성이 닿지 않는 빛은 아득한 저편에서 빛나고 있었어
우리 태양계의 법칙조차 벗어나고서 「그래도 괜찮아」 손을 뻗으며!
자, 몇 성상과 비춰지는 마음으로 당신의 모든 것을 구해볼까
저기, 몇 광년의 광대한 여로에서 비익의 사랑의 이치를 찾아볼까
저 일등성의 야단스러운 빛으로 당신과 춤을 춰볼까
봐 수 금이나 지 화 목 토 천 해도 두 사람의 은하에서 빛나고 있었어,
별!
오ー・오・오ー!
성간선을 잇고서
오ー・오・오ー!
당신에게 닿아
오ー・오・오ー!
우주의 끝에서부터
오ー・오・오ー!
당신 침광계!
나나나ー나나나ー나나나ー
냐냐냐ー냐냐냐ー
나나나ー나나나ー나나나ー`},140751:{title:`アルカリレットウセイ`,nicoUrl:`http://www.nicovideo.jp/watch/sm30105817`,original:`ココロ　ぽつり　張り詰め　プツリ
四六時　背伸び　いたずらに　病み
ココロ　肯定　出来ず　擦りキズ
しのぐ　コノ毒　至らず　孤独
彩って　精一杯　頑張ったって　真っ赤っ赤
無個性　劣等生　聞きたくないよ
ルルカリリカルラ　リラルララ　嫌いにならないで
ドロリ泥マミレ　存在の　意義を知りたくて
ルルカリリカルラ　リラルララ　置いていかないで
クラリ暗がりの中　故に　前も見えなくて
ココロの歪　匿い微熱
忍ぶ　コノ毒　終いに孤独
繕って　愛いっぱい　振る舞ったって　目眩マイマイ
「頑張って」 「笑って」　聞きたくないよ…
ルルカリリカルラ　リラルララ　離れてかないで
閉ざし　閉ざされ　この世界に　異議とか唱えて
ルルカリリカルラ　リラルララ　見捨てないでいて
澄み渡る空の【青】色が　今も眩しくて
ルルカリリカルラ　リラルララ　何も変われなくて
踏まれ踏み外した未来でも　ゴール駆け抜けて
ルルカリリカルラ　リラルララ　変わりゆく世界は
キラリ【嫌】いだらけ　だけれど　ぬくもりも感じて
ありのままの自分で`,korean:`마음 툭 퍼져가며 뚝
하루 종일 발돋움 나쁜 장난에 병들어
마음 긍정 하지 못하고 스치는 상처
견뎠던 이 독 도달하지 못한 고독
칠하며 최대한 힘내봤지만 빨갛게
무개성 열등성 듣고 싶지 않아
루루카리리카루라 리라루라라 미워하지 말아줘
질퍽한 흙투성이인 존재의 의미를 알고 싶어
루루라리리카루라 리라루라라 두고 가지 말아줘
아찔한 어둠 속에 있어서 앞도 보이지 않아
마음의 일그러짐 감췄던 미열
참았던 이 독 결국에는 고독
꿰매어 힘껏 사랑하며 행동해봐도 현기증 어질어질
「힘내」 「웃어봐」 듣고 싶지 않아…
루루카리리카루라 리라루라라 떨어뜨려놓지 말아줘
문을 걸어잠근 이 세계에 이의를 제기해줘
루루카리리카루라 리라루라라 내버려두지 말아줘
맑은 하늘의 【푸른】색이 지금도 눈이 부셔서
루루카리리카루라 리라루라라 아무것도 바뀌지 않아서
발을 헛디뎠던 미래조차도 골을 앞질러나가
루루카리리카루라 리라루라라 바뀌어가는 세계는
반짝이는 【싫어하는】 것들뿐이지만 따뜻함도 느끼면서
있는 그대로의 자신으로`},184133:{title:`だれかの心臓になれたなら`,nicoUrl:`http://www.nicovideo.jp/watch/sm32727744`,original:`こんな世界と嘆くだれかの
生きる理由になれるでしょうか
これは僕がいま君に送る
最初で最期の愛の言葉だ
街も人も歪み出した
化け物だと気付いたんだ
欲動に巣食った愚かさも全てがこの目に映る
シアトリカルに手の上で
誰も彼も踊らされる
生まれた意味だって知らぬまま
形骸化した夢は錆びついてしまった
愛をください きっとだれもがそう願った
愛をください そっと震えた手を取って
愛をください 心を抉る
醜いくらいに美しい愛を
こんな世界と嘆くだれかの
生きる理由になれるでしょうか
いつか終わると気付いた日から
死へと秒を読む心臓だ
ねえこのまま雨に溺れて
藍に融けたって構わないから
どうかどうかまたあの日のように
傘を差し出し笑ってみせてよ
もしも夢が覚めなければ
姿を変えずにいられた？
解けた指から消える温度
血を廻らせるのはだれの思い出？
雨に濡れた配線 煤けた病棟 並んだ送電塔
夕暮れのバス停 止まったままの観覧車
机に咲く花 君の声も 何もかも
最初から無かったみたい
死にたい僕は今日も息をして
生きたい君は明日を見失って
なのに どうして悲しいのだろう
いずれ死するのが人間だ
永遠なんてないけど
思い通りの日々じゃないけど
脆く弱い糸に繋がれた
次の夜明けがまた訪れる
どんな世界も君がいるなら
生きていたいって思えたんだよ
僕の地獄で君はいつでも
絶えず鼓動する心臓だ
いつしか君がくれたように
僕もだれかの心臓になれたなら`,korean:`이런 세계가 한탄하는 누군가의
살아갈 이유가 될 수 있을까
이건 내가 지금 너에게 보내는
처음이자 마지막인 사랑의 말이야
거리도 사람도 일그러져갔어
괴물이라는 걸 깨달았어
본능에 지배당한 어리석음도 모두 이 눈에 비춰와
시어트리컬 1 하게 손바닥 위에서
모든 사람들이 놀아나고 있어
태어난 의미조차 모른 채로
형해화된 꿈은 녹슬어버렸어
사랑을 주세요 분명 모두가 그렇게 바랐어
사랑을 주세요 살짝 떨리는 손을 잡고서
사랑을 주세요 마음을 도려내는
추악할 정도로 아름다운 사랑을
이런 세계가 한탄하는 누군가의
살아갈 이유가 될 수 있을까
언젠가 끝난다는 걸 깨달은 날부터
죽음의 초읽기를 하는 심장이야
저기 이대로 비에 빠져서
남빛에 녹아든대도 상관없으니까
부디 부디 다시 그날처럼
우산을 내밀며 웃어줘
만약 꿈에서 깨어나지 않았다면
모습을 바꾸지 않을 수 있었을까?
녹아든 손가락으로부터 사라져가는 온도
피를 돌게 하는 건 누구의 추억?
비에 젖은 배선 낡아 찌든 병동 늘어선 송전탑
해질녘의 버스정류장 멈춰있는 관람차
책상에 핀 꽃 너의 목소리도 전부 다
처음부터 없었던 것 같아
죽고 싶은 나는 오늘도 숨을 쉬고
살고 싶은 너는 내일을 잃었어
그런데 어째서 슬픈 걸까
언젠가는 죽는 게 인간이야
영원이란 건 없지만
생각한 대로의 날들은 아니지만
여리고 약한 실에 이어진
다음 새벽이 다시 찾아와
어떤 세계라도 네가 있다면
살아가고 싶다고 생각했어
나의 지옥에서 너는 언제나
끊임없이 고동치는 심장이야
언젠가 네가 줬던 것처럼
나도 누군가의 심장이 될 수 있다면`},638:{title:`Ievan Polkka`,nicoUrl:`http://www.nicovideo.jp/watch/sm982882`,original:`제공되지 않음`,korean:`제공되지 않음`},11807:{title:`セツナトリップ`,nicoUrl:`http://www.nicovideo.jp/watch/sm17720979`,original:`1（ワン）、2（ツー）、準備 おっけー？
3（スリー）、4（フォー）で蹴っ飛ばして
全部さ　フイにしちゃったっていいじゃん？
どうせ何が変わるわけじゃあるまいし
邁進！　発射オーライ、未来！
Yeah!　ステップあやふや　どうしてルルリララ
迷っていたってさ、しょーがないじゃん?
やめて　あえて　攻めて　確かめて
酩酊（めいてい）まるで足りないや
弾け出すフレーズ解き放って
ほらほら楽しいことしたもん勝ち！
探しにいくんだ　セツナトリップ
飛べない　わけない　まだ内緒のハートに Dive!
脇目も振らず　出たとこ勝負！
手痛い　停滞　撤退はしない
生き急げ　全開少女
寝ても　覚めても　その刹那　飼い馴らせ
そろそろどうも　限界症状
即効性の Trip に夢中
フワフワリ　まだちょっと　フラフラリ　もうちょっと
甘えてあらあら　やっちゃったベイベー
きっと発展性も何もあるまいに
毎日！懲りないなぁ……
早送りのように過ぎゆく日々
まだまだあーやってこーやって　溺れたいんだ
如何せん　不完全　トリップガール
代わる　代わる　がなりたてる　現実（Real）を BANG!
抗え　きっと　トリックがある
迷路　音色　夜色に紛れて
うら若き　明日ある少女
寝たふり　Free　耳を塞ぐ　「あー、聞こえなぁーい！」
甘美なバンビーナ　夢見る少女
そこに永遠があると信じて
頑張るだけ損じゃん　なんとなく察しちゃうじゃん
生まれた時にさ、配られていた手札が
弱かったら終わりだって　先なんて知れてるって
覆せやしないって！
「あ゛ー！もーっ！ギターッ！！」
……わかっているんだ　言い訳だって
手札なんて自分次第なんだ、って
いつまでユメに逃げてるんでしょ？
そろそろおはようの時間だろう?
目を覚ませ　セツナトリップ
飛べない　わけない　今眩しい　現実（Real）に Dive!
脇目も振らず　出たとこ勝負！
手痛い　停滞　撤退はしない
覚悟決めて負けず生きるから！！`,korean:`1, 2, 준비 오케이?
3, 4 로 걷어차고
전부 갑자기 해버려도 되는 거잖아?
어차피 뭔가 변하는 것도 아니고
매진! 발사 올 라잇, 미래!
Yeah! 스텝은 모호하게 어째서 루루리라라
망설이고 있어서는, 별 방법이 없잖아?
그만 두고 굳이 공격해서 확인했는데
만취 전혀 충분하지 않아
세게 튀어 나가는 프레이즈 해방해서
자 자 즐거운 걸 하는 게 이기는 거야!
찾으러 갈 거야 순간 트립
날 수 없을 리가 없어 아직 비밀인 하트에 Dive!
한눈팔지 말고 운에 따라 승부!
뼈아픈 정체 철회는 하지 않아
정신없이 사는 전개소녀
잘 때도 깼을 때도 그 순간에 길들여져
이제 슬슬 아무래도 한계증상
즉효성의 Trip에 열중
둥실 둥실 아직 잠깐 흔들흔들 조금만 더
응석부리고 어라 어라 저질렀네 베이비
분명 발전성도 아무것도 없을
매일! 질리지 않아…
빨리 감기 하는 듯이 지나가는 날들
아직 아직 이렇게 저렇게 빠져있고 싶어
어떡해 불안전 트립 걸
바뀌라 바뀌라며 소리치는 현실을 Bang!
저항해 분명히 트릭이 있을 거야
미로 음색 야경에 섞여서
안쪽은 창창한 내일이 있는 소녀
자는 척 Free 귀를 막고 "아-, 안 들려-!"
감미로운 밤비나 꿈꾸는 소녀
그곳에 영원이 있다고 믿으며
열심히 할수록 손해잖아 왠지 알게 되어서
태어났을 때 부터 손에 들고 있던 패가
약하면 끝이라며 앞길 따위는 알 수 있다며
뒤집어서는 안 된다고!
「아-! 좀-! 기타-!!」
……알고 있어 변명이라는 것 쯤
패 같은 건 자기가 하는 것에 달려있다고
언제까지 꿈으로 도망칠 생각이야?
이제 슬슬 안녕을 말할 시간이잖아?
눈을 떠, 순간 트립
날 수 없을 리가 없어 지금 눈부신 현실에 Dive!
한눈팔지 말고 운에 따라 승부!
뼈아픈 정체 철회는 하지 않아
각오를 다지고 지지 않으며 살아갈 테니까!!`},25896:{title:`ロスタイムメモリー`,nicoUrl:`http://www.nicovideo.jp/watch/sm20470051`,original:`数年経っても　影は消えない
感情ばかりが　募って行く
踞って　一人　描いていた
炎天直下　坂道の上
滲んだ　僕らが　歩いていた
夏の温度が目に残っていた
「構わないでよ、」
「何処かへ行ってくれ」
君の手を払った
「行かないよ」
なんて言って　君は
僕の手を掴んだ
「五月蠅いな」
僕は　ちょっとの先を
振り返ずに　歩いた
『本当の心は？』
「聡明」なんかじゃ　前は向けない
理由が無いから　腐って行く
巻き戻ってくれれば良いのにな
何年経っても　僕は死なない
希望論ばっかりを　唱えている
当然今日も君は居ないのにさ
「構わない、死ねよ、死ねよ」って　手首を
握って、ただ呪って
何も出来ないでただ、のうのうと
人生を貪った
「夏が夢を見せるのなら、君を
連れ去る前へ」なんて
照れ隠しした日々が　空気を照らして
脳裏を焦がしてる
18歳になった少年
また何処かで待っていたんだ
カゲボウシ　滲む　姿を
思い出して
炎天下に澄んだ校庭
笑っていた君が今日も
「遊ぼうよ」って言って
ユラユラ　揺れた
「心配です」と　不器用な顔
隣人なんかには　解んないさ
悲しそうな　フリをしないでくれ
朦朧、今日も不自然でいよう
昨日のペースを守っていよう
君の温度を忘れない様に
叶わない　夢を願うのならいっそ
掠れた　過去を抱いて
覚めない　夢を見よう
当然の様に　閉じ篭って
「それじゃあ、明日も見えないままですよ？」
それならそれで　良いさ
つまらない日々を　殺す様に手を染め
『一人』を選ぶから
18歳、腐った少年
また今日も祈ってたんだ
色めいた　君の笑顔に
しがみついて
炎天下に「どうかいっそ　連れてってくれよ」なんて
呟いて息を静かに止めた
戻れない　あの日が　痛くて　誰も触れないで
「聞こえていますか」と　声が消えた
理由もなんだか　解っていた
夏の温度に 手を伸ばしていた
炎天下、願った少年
「あの頃」に立っていたんだ
夏めく君の　笑顔は
変わらなくて
「死んじゃった。ごめんね」なんて
「『サヨウナラ』しようか」なんて
寂しいこと言わないで　往かないで
カゲボウシが　そんな僕を
見つめていたんだ`,korean:`몇 년이 지나도 그림자는 사라지지 않아
감정만이 증폭되어 가고
웅크린 채로 혼자 그려보고 있었어
여름 하늘 아래 언덕길의 위에
스며들었던 우리가 걷고 있었어
여름의 온도가 눈에 남아 있었어
「상관하지 마,」
「어딘가로 가버리라고」
너의 손을 내쳤어
「가지 않아」
라며 말하며 너는
나의 손을 잡았어
「시끄럽네」
나는 조금 전을
돌아보지 않고 걸었어
『진실된 마음은?』
「총명」따위로는 앞으로 향할 수 없어
이유가 없어서 썩어가는 걸
되감을 수 있다면 좋을 텐데
몇 년이 지나도 나는 죽지 않아
희망론만을 외치고 있어
당연히 오늘도 너는 없는데 말이야
「상관없어, 죽어, 죽어」라며 손목을
붙잡고, 그저 저주하며
아무것도 하지 못하고, 그저 태평스럽게
인생을 욕심냈어
「여름이 꿈을 볼 수 있게 해준다면, 너를
데려가기 전으로」라며
멋쩍게 빛났던 날들이 공기를 비추면서
뇌리를 태워가네
18세가 된 소년
또 어딘가에서 기다리고 있어
그림자가 번져가던 모습을
생각하면서
여름 하늘 아래 맑은 교정
웃고 있던 네가 오늘도
「놀자」라고 말해
흔들흔들 흔들렸어
「걱정이에요」라며 재주 없는 얼굴
이웃 따위가 알 리가 없어
슬픈 척 같은 건 하지 말아줘
몽롱, 오늘도 부자연스럽게 있자
어제의 페이스를 지키는 거야
너의 온도를 잊지 않도록
이루어지지 않을 꿈을 원한다면 차라리
긁혀버린 과거를 안고서
깨어나지 않을 꿈을 꿨어
당연하게도 틀어박혀서
「그렇다면, 내일도 보이지 않을 텐데요?」
그렇다면 그것으로 좋은 일
재미없는 나날을 죽이도록 손을 물들여가
『혼자』를 선택할 테니까
18세, 썩어버린 소년
다시 오늘도 소망했어
물들었던 너의 미소에
매달려서는
여름 하늘 아래에「제발 차라리 데려가 줘」라며
중얼거리며 숨을 조용히 멈췄어
돌아갈 수 없는 그 날이 아파서 아무도 건드리지 않아서
「들리고 있습니까」라는 목소리가 사라졌어
이유도 왜인지 알고 있었어
여름의 온도에 손을 뻗치고 있었어
여름 하늘 아래, 바랬던 소년
「그때」에 서있었던 거야
여름이 깊어지던 때 너의 미소는
변함이 없었고
「죽어버렸어. 미안」라니
「『잘있어』라고 할까」라니
외롭게 하는 말은 하지 마 가지 말아줘
그림자가 그런 나를
바라보고 있었어`},1435:{title:`ルカルカ★ナイトフィーバー`,nicoUrl:`http://www.nicovideo.jp/watch/sm6119955`,original:`ダメダメよ☆
右から左へと言葉が流れる
退屈そうな顔　画面見つめる君
次元の壁越えていつでも逢いに行く
心の準備をちゃんとしておいてね
君のこと誰よりも分かってる
だから私に任せて
怖がらないで二人で踊りましょう
（カモーン！！）
ルカルカ★ナイトフィーバー
はじけるリズムに合わせて
嫌なこと何もかも全部忘れて
ルカルカ★ナイトフィーバー
私はここに居るから
少しでも視線を逸らしちゃダメダメよ☆
重くて見れない日　兄貴に釣られた日
心で呼んでみて　すぐに飛んで行くわ
授業では教わらないことを
君に教えてあげるわ
夜の扉を二人で開きましょう
（カモーン！！）
ルカルカ★ナイトフィーバー
あふれる想いはFor you
限りあるこの時を胸に刻んで
ルカルカ★ナイトフィーバー
朝日が昇ればサヨナラ
寂しそうなそんな目されてもダメだから☆
君のこと誰よりも分かってる
だから全てを晒して
生まれた意味を二人で見つけましょう
（カモーン！！）
ルカルカ★ナイトフィーバー
高まる鼓動を感じて
さあ覚悟できたらこの手をとって
ルカルカ★ナイトフィーバー
輝く君が好きなの
全力で飛び出そう
用意はいいかしら？
（カモーン！！）
ルカルカ★ナイトフィーバー
はじけるリズムに合わせて
嫌なこと何もかも全部忘れて
ルカルカ★ナイトフィーバー
私はここに居るから
少しでも視線を逸らしちゃダメダメよ☆
ダメダメよ☆`,korean:`안돼 안돼요☆
오른쪽에서 왼쪽으로 말이 흘러가
지루해보이는 얼굴 화면을 바라보는 너
차원의 벽을 넘어서 언제라도 만나러 갈게
마음의 준비를 잘 해두고 있어
너에 대한 건 누구보다도 알고 있어
그러니까 나한테 맡겨줘
무서워하지 마 둘이서 춤을 춰보자
(컴 온!!)
루카루카★나이트 피버
터져오르는 리듬에 맞춰
싫은 건 무엇이든 전부 잊어버리고
루카루카★나이트 피버
나는 여기에 있으니까
조금이라도 시선을 피하면 안돼 안돼요☆
무거워서 볼 수 없는 날 형님에게 낚인 날
마음으로 불러봐 단숨에 날아갈게
수업에서는 배우지 않는 것을
너에게 알려줄게
밤의 문을 둘이서 열어보자
(컴 온!!)
루카루카★나이트 피버
넘쳐흐르는 생각은 For you
한계가 있는 이 시간을 가슴에 새기고서
루카루카★나이트 피버
아침해가 떠오르면 작별이야
쓸쓸해 보이는 그런 눈으로 쳐다봐도 안된다니까☆
너에 대한 건 누구보다도 알고 있어
그러니까 모든 걸 드러내고서
태어난 의미를 둘이서 찾아보자
(컴 온!!)
루카루카★나이트 피버
높아지는 고동을 느끼며
자 각오가 됐다면 이 손을 잡아
루카루카★나이트 피버
반짝이는 네가 좋은걸
전력으로 날아 가보자
준비는 됐으려나?
(컴 온!!)
루카루카★나이트 피버
터져오르는 리듬에 맞춰
싫은 건 무엇이든 전부 잊어버리고
루카루카★나이트 피버
나는 여기에 있으니까
조금이라도 시선을 피하면 안돼 안돼요☆
안돼 안돼요☆`},23087:{title:`夜咄ディセイブ`,nicoUrl:`http://www.nicovideo.jp/watch/sm20116702`,original:`ビバップな浮遊感　夜が次第に乱反射して
ツービートで光って　たまには愚痴っちゃって良いかな
ねえ、ちょっと話そうか馬鹿な自傷症性なんだけど
もうなんか収まらない ネタ話だって体で一つどう?
じゃあ、ちょっと喋ろうか僕の非凡でいて妙なとこ
平凡を装った 僕がずっと悩んでいる事
十年は経ちそうなある日、　怪物の声がして
心臓を飲み込んだ　『嘘をつき続けろ』ってさ
それ以来、僕は嘘つきで
騙せない人や物も無くなって
『怪物』に成り果てちゃってさ
…ああ、ごめんね　泣かないで！
全部法螺話だよ？
オーマイダーティ！　なんて醜態！ 僕は誤魔化す
なんて言ったって　この本心は 不気味じゃない?
偽って　そっぽ向いて 嘘を重ねて
僕は今日もまた 徒然、嘲笑う
ビバップ、消えそうな 夜が嫌いそうな少女にも
ツービート、泣きそうな 嘘が嫌いな青少年にも
そう、もう同じ様に ちゃちな理想がインプットして
心臓を飲み込んだそれ以来気づいたんだ 僕らは
単純に理想叶ったとして
一人ぼっちじゃこの世は生きていけない
それも嘘？ いやいや、本心だよ？
崩れそうな脳が『NO』で満ち満ちていく
オーマイダーティ！　もっと聴いて！　僕の心を
我が儘を　この嘘を　本物を
｢寂しいよ」なんて言った　僕は変わらない
ニヤけそうな程、 常々呆れてる
オーマイダーティ！　もう嫌いだ！　ほら、聴かせてよ
呆れちゃうような　僕なんて　 もう　救えない？
『問題ないぜ』なんて言って　君は変わらない
｢ああ、ミスっちゃった」
また　不気味な僕に　常々溺れていく`,korean:`비밥한 부유감 밤이 서서히 난반사되고
투비트로 빛나서 가끔은 푸념해버려도 괜찮을까
저, 잠깐 이야기를 해볼까 바보 같은 자학 증상인데
이젠 더 이상 가라앉혀 둘 수 없어 거짓말같은 거라도 하나 어때?
자, 조금 이야기해볼까 나의 비범하고도 묘한 점을
평범한 척 하던 내가 계속해서 고민하고 있던 일
십년은 지난 것 같은 어느 날, 괴물의 목소리가 들려와서는
심장을 삼켰어 『거짓말을 해』라면서 말이야
이후로, 나는 거짓말쟁이로
속일 수 없는 사람이나 물건도 없어지고
『괴물』로 전락해버린 거야
…아아, 미안해 울지는 마!
전부 허풍이라고?
오 마이 더티! 무슨 추태! 나는 속이는 거야
라고 말해도 이 진심은 기분 나쁘잖아?
속이고 외면하고 거짓말을 거듭해
나는 오늘도 또 무료하게, 비웃어
비밥, 사라질 것 같은 밤을 싫어하는 것 같은 소녀에게도
투비트, 울 것 같은 거짓말을 싫어하는 것 같은 청소년에게도
그래, 다시 같은 빈약한 이상이 인풋되어서
심장을 삼켜갔어 이후 눈치챈 거야 우리들은
단순히 이상을 이룬다고 해도
혼자서는 이 세상을 살아갈 수 없어
그것도 거짓말? 아니아니, 진심이라고?
무너질 것 같은 뇌가 『NO』로 가득 채워져 가
오 마이 더티! 더 들어줘! 내 마음을
어리광을 이 거짓말을 진실을
｢쓸쓸하네」라고 말했던 나는 변하지 않아
기생오라비같이 생긴 만큼 항상 어처구니가 없어
오 마이 더티! 이젠 싫어! 자, 들려줄래
어처구니없는 나 같은 건 이제 도움 받을 수 없는 거야?
『문제없어』라고 말했던 너는 변하지 않았어
｢아아、미스다」
다시 기분 나쁜 나에게 평소처럼 빠져들어 가`},4129:{title:`メランコリック`,nicoUrl:`http://www.nicovideo.jp/watch/sm10444862`,original:`全然つかめないきみのこと
全然しらないうちに yeah
ココロ奪われるなんてこと
あるはずないでしょ
それは無愛想な笑顔だったり
それは日曜日の日暮れだったり
それはテスト∞の期間だったり
それはきみとゆう名のメランコリンニスト。
手当たり次第強気でぶつかっても
なんにも手には残らないって思い込んでる
ちょっとぐらいの勇気にだって
ちっちゃくなって塞ぎこんでる
わたしだから
全然つかめないきみのこと
全然しらないうちに yeah
ココロ奪われるなんてこと
あるはずないでしょ
全然気づかないきみなんて
全然知らない×知らないもん
「ねぇねぇ」じゃないわ　この笑顔
また眠れないでしょ
明日も　おんなじ　わたしが　いるのかな
無愛想で無口なままの　カワいくないヤツ
あの夢にきみが出てきたときから
素直じゃないの　だって
全然つかめないきみのこと
全然しらないうちに yeah
こころ奪おうとしてたのは
わたしのほうだもん×××
そういう時期なの
おぼれたいのいとしのメランコリー`,korean:`전혀 알 수 없는 너에 대한 것
전혀 모르는 사이에 yeah
마음을 빼앗기는 일 같은 건
일어날 리가 없는걸
그것은 무뚝뚝한 미소이거나
그것은 일요일의 저녁노을이거나
그것은 테스트 ∞의 기간이거나
그것은 너라는 이름의 멜랑콜리니스트.
닥치는 대로 힘차게 부딪혀 봐도
아무것도 남지 않을 거라고 생각해버리게 돼
조금 내보려했던 용기조차도
조그맣게 변해 우울해져버리는
나니까
전혀 알 수 없는 너에 대한 것
전혀 모르는 사이에 yeah
마음을 빼앗기는 일 같은 건
일어날 리가 없는걸
전혀 눈치 못채던 너 같은 건
전혀 몰라 모른다구
「저기 저기」가 아니잖아 이 미소
또 다시 잠들 수 없는걸
내일도 똑같은 내가 있을까
무뚝뚝하고 과묵한 채인 귀엽지 않은 녀석
그 꿈에 네가 나왔을 때부터
솔직할 수 없었어 왜냐면
전혀 알 수 없는 너에 대한 것
전혀 모르는 사이에 yeah
마음을 빼앗으려고 했던 건
내 쪽이었는걸×××
그런 시기인 거야
빠져들고 싶어 사랑스러운 멜랑콜리`},557307:{title:`オーバーライド`,nicoUrl:`http://www.nicovideo.jp/watch/sm43083649`,original:`PPPPPPPPPPPP P
P P P P P P P
P P P P P P P P PPPPPPPP
PPPPPPPPPPPP PPPPPP
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PP
P PP PPP P
P PP PPPPP PP
P PP P PP
P PP P PP
P PP PPP P
P PP PPPPP PP
P PP P PP
P PP P PP
P PP PPP P
P PP PPPPP PP
P PP P PP
P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P PPPP
P PPP PPP P PP PPP
P PPPP P PPPPPPP PP
P PPP PPP PPP PPP
P PPP PPP PPPPPPP
P P PPP P PPP
P P PP P PPPPPPP
P P PPP P PPPPP
P P PP P PPPPPP
PPPPPPP PPP P
P PP P PP
P PP PPP P
P PP P PP
P PP PPP
P`,korean:`PPPPPPPPPPPP P
P P P P P P P
P P P P P P P P PPPPPPPP
PPPPPPPPPPPP PPPPPP
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PP
P PP PPP P
P PP PPPPP PP
P PP P PP
P PP P PP
P PP PPP P
P PP PPPPP PP
P PP P PP
P PP P PP
P PP PPP P
P PP PPPPP PP
P PP P PP
P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P P
P PP P PPP PPPPPP
P PPPP
P PPP PPP P PP PPP
P PPPP P PPPPPPP PP
P PPP PPP PPP PPP
P PPP PPP PPPPPPP
P P PPP P PPP
P P PP P PPPPPPP
P P PPP P PPPPP
P P PP P PPPPPP
PPPPPPP PPP P
P PP P PP
P PP PPP P
P PP P PP
P PP PPP
P`},8735:{title:`深海少女`,nicoUrl:`http://www.nicovideo.jp/watch/sm11956364`,original:`悲しみの海に沈んだ私
目を開けるのも億劫
このままどこまでも堕ちて行き
誰にも見つけられないのかな
どこへ向かい、何をすれば？
ふと射し込む一筋の光
手を伸ばせば届きそうだけど
波に拐われて見失った
あれは一体なんだったのかな
あたたかくて眩しかったの
無意識のカウンターイルミネーション
嘘つきは誰？
深海少女　まだまだ沈む
暗闇の彼方へ閉じこもる
深海少女　だけど知りたい
心惹かれるあの人を見つけたから
昼も夜も無かったこの場所
なのに眠れない夜は続く
自由の羽を大きく広げて
泳ぐあなたは奇麗でした
そしてまた光は降りそそぐ
見とれていたら目が合った
気付いてこっちを振り返る
あなたに　嘘つきな私・・・
深海少女　わざわざ沈む
暗闇のさなかに赤い頬
深海少女　ハダカの心を
見せる勇気　黒い海がまだ許さない
こんなに服は汚れてしまった
笑顔も醜くゆがんでいった
誰にも合わせる顔なんて無いの
もう放っておいてよ！
声にならない気持ちが溢れてとけた
次の瞬間、君が突然姿を消した
心配性の　彼女は焦る
闇が彼を隠しひとりきり
限界少女　その手を伸ばす
「ほらね、君も素敵な色を隠してた」
深海少女　腕を引かれる
歌う祝福のマリンスノー
深海少女　もっと知りたい
心惹かれるあの人を見つけたから
この海を出て　今飛び立つの`,korean:`슬픔의 바다에 가라앉은 나
눈을 뜨는 것도 귀찮아
이대로 끝없이 떨어져서
아무도 찾지 못하게 되는 걸까
어디를 향하고, 무엇을 해야해?
문득 비춰오는 한줄기의 빛
손을 내밀어보면 닿을 것 같았지만
파도에 휩쓸려 잃어버리고 말았어
저것은 대체 뭐였던 걸까
따뜻하면서도 눈 부셨던 것
무의식 중의 카운터 일루미네이션
거짓말쟁이는 누구?
심해소녀 계속해서 가라앉아
어둠 속에 틀어박혀서
심해소녀 하지만 알고 싶어
마음이 끌리는 그 사람을 찾아냈으니까
낮도 밤도 없었던 이곳
그런데도 잠 못 이루는 밤은 계속되고
자유의 날개를 크게 펼치고서
헤엄치던 당신은 아름다웠어
그리고 다시 빛은 쏟아지고
넋 놓고 보고 있다 눈이 마주쳤어
눈치 채고 이쪽을 돌아보는
당신에게 거짓말쟁이인 나…
심해소녀 일부러 가라앉아
어둠이 만연한 때의 붉은 뺨
심해소녀 벌거벗은 마음을
보여줄 용기 검은 바다가 아직 허락하지 않아
이렇게 옷은 더럽혀져 버리고 말았어
미소도 흉측하게 일그러져 갔어
누구라도 볼 면목 같은 건 없어
이제 날 내버려 둬!
말로 다 할 수 없는 감정이 흘러 녹아내렸던
그 다음 순간, 네가 갑자기 모습을 감추었어
걱정이 많은 그녀는 초조해 했고
어둠이 그를 숨기자 혼자가 되었어
한계소녀 그 손을 내밀어
「자 봐, 너도 멋진 색을 숨겨두고 있었던 거야」
심해소녀 팔을 잡아당겨져
노래하는 축복의 마린 스노우
심해소녀 좀 더 알고 싶어
마음이 끌리는 그 사람을 찾아냈으니까
이 바다를 빠져나와서 지금 날아오르는 거야`},449282:{title:`ラヴィ`,nicoUrl:`http://www.nicovideo.jp/watch/sm41295783`,original:`視界が濁る望遠鏡　大事そうに抱え
言葉足らずの想いばっか　抱きしめ月を観た
日々募ってく感性は遥か空の向こう
兎が踊る満月に恋焦がれていた
歪な地図が繋がって　仲間が出来たよ
「好き」を「好き」と言えるだけで旅は続くから
同じ声　同じ音　ほら
月明かり照らしているよ
同じ歌　同じ想いなら
この場所で描いていこう
思い思いでいい
君だけの月を
仕掛けだらけの桃源郷　大部分が嘘で
言葉狩りの恐ればっか　抱きしめ震えてた
日々綴ってく感性を誇りに思えたら
兎が踊る満月に　誰もが集うから
歪な傷を隠してんのは　君だけじゃないから
「好き」を「好き」と言える奇跡　僕らで守っていこう
同じ時　同じ夢　など
何一つ　ありはしないよ
ひとつづつ　積み上げていこう
空高く届くまで
思い出にしないで
君だけの月を
声をあげろ　夜空に
心模様　響かせ
僕が此処にいる証明
描け　歌え　創りだせ
全部好きにやればいい
同じ声　同じ音　ほら
月明かり照らしているよ
同じ歌　同じ想いなら
この場所で描いていこう
同じ時　同じ夢　など
何一つ　ありはしないよ
ひとつづつ　積み上げていこう
空高く届くまで
思い思いでいい
君だけの月を`,korean:`시야가 탁해진 망원경 소중히 끌어안고서
말로는 부족한 추억들만을 끌어안고서 달을 봤어
날마다 깊어져가는 감성은 아득히 먼 하늘 너머
토끼가 춤추는 보름달을 애타게 그리워하고 있었어
일그러진 지도가 이어지고 친구가 생겼어
「좋아」를 「좋아」라고 말하는 것만으로도 여행은 이어질 테니까
같은 목소리 같은 소리 자 봐
달빛이 비춰지고 있어
같은 노래 같은 마음이라면
이곳에서 그려나가자
제각각이어도 괜찮아
너만의 달을
속임수투성이의 도원향 대부분이 거짓말이라서
언어사냥에 두려워만하며 끌어안고서 떨고 있었어
날마다 이어져가는 감성을 자랑이라 생각한다면
토끼가 춤추는 보름달에 모두들 모일 테니까
일그러진 상처를 감추고 있는 건 너만이 아니니까
「좋아」를 「좋아」라고 말할 수 있는 기적 우리들이 지켜 나가자
같은 시간 같은 꿈 같은 건
그 어떤 것도 존재하지 않아
하나씩 쌓아 올리자
하늘 높이 닿을 때까지
추억으로 삼지 말아줘
너만의 달을
소리를 질러 밤하늘에
마음의 모습을 퍼뜨려
내가 이곳에 있는 증명
그려 노래해 만들어내
모두 마음대로 하면 돼
같은 목소리 같은 소리 자 봐
달빛이 비춰지고 있어
같은 노래 같은 마음이라면
이곳에서 그려나가자
같은 시간 같은 꿈 같은 건
그 어떤 것도 존재하지 않아
하나씩 쌓아 올리자
하늘 높이 닿을 때까지
제각각이어도 괜찮아
너만의 달을`},520007:{title:`人マニア`,nicoUrl:`http://www.nicovideo.jp/watch/sm42585649`,original:`興奮してきた
人様の業で
センター分けの
つむじ刺す
アホの
吐血見てると
チョキで
勝てる気すんな
手抜くぞ
すぐ抜くぞ
スポーツ スポーツ
腰抜けよ
子供の前で
着ぐるみを脱ぐ
『な〜〜んだ？』
A.私
ビバ良くない！
ただ物足りない！
うん、
小さくなってく器で
トびたい！
トびたい！
トびたい！
ポリエステル仕事
はムリか
金で殺して
愛を買うね。
すまんね。
晩年
あ…消した。
環境の為に。
Xだけの
"人マニア"
罠の
墓穴見てると
塩を
かける傷！
恋人の前で
血まみれになる
『な〜〜んだ？』
お ま え
ビバ良くない！
ただ物足りない！
うん、
小さくなってく器で
トびたい！
トびたい！
トびたい！
ポリエステル仕事
はムリか
金で殺して
愛を買うね。
すまんね。
ああ…すまんね
最高だよ
本当！本当！
小さく成ってく冠婚葬祭
蹴りたい！
蹴りたい！
蹴りたい！
生きろ。
悪意も
恥も
償いも
全毒 背負って
くたばらにゃ
いかんね。`,korean:`흥분되기 시작했어
사람의 행위로
가운데가 나눠진
가마를 찔러
바보의
토혈을 보고 있으니
가위로
이기지 못할 것 같아
손을 뺄 거야
바로 뺄 거야
스포츠 스포츠
겁쟁이야
어린애 앞에서
인형탈을 벗어
『뭐~~야?』
A.나
비바 좋지 않아!
그냥 부족해!
응,
작아져가는 그릇으로
날고 싶어!
날고 싶어!
날고 싶어!
폴리에스테르 일
은 무린가
돈으로 죽이고
사랑을 살게.
미안해.
만년
아…지웠어.
환경 때문에.
X뿐인
“인간 마니아”
함정의
무덤을 보고 있으니
소금을
뿌리는 상처!
연인 앞에서
피투성이가 돼
『뭐~~야?』
네 녀 석
비바 좋지 않아!
그냥 부족해!
응,
작아져가는 그릇으로
날고 싶어!
날고 싶어!
날고 싶어!
폴리에스테르 일
은 무린가
돈으로 죽이고
사랑을 살게.
미안해.
아아…미안해
최고야
진짜! 진짜!
작아져가는 관혼상제
차고 싶어!
차고 싶어!
차고 싶어!
살아라.
악의도
부끄러움도
속죄도
모든 독을 짊어지고서
뒈져버리면
안되니까.`},280522:{title:`テレキャスタービーボーイ (long ver.)`,nicoUrl:`http://www.nicovideo.jp/watch/sm37507315`,original:`大人になるほどDeDeDe
はみ出しものです伽藍堂
人生論者が語った
少女は鳥になって
綺麗事だけでPaPaPa
ボロボロの靴を結んで
デジタル信者が祟った
少年は風になって
ゆらりくらり大往生
お疲れ様ですご臨終
テレキャスタービーボーイ
僕に愛情を
嘘で固めたウォーアイニー
うざったいんだジーガール
魅惑ハイテンション
カニバリズム踊れば
一つ二つ殺めた手で
何を描いているんだろう
テレキャスタービーボーイ
僕に愛情を
誰か答えてくれないか
見た目がどうやらDeDeDe
ステレオバイアス、サディスティック
毒針持ったように歌った
少女は花になって
耳を塞いでもPaPaPa
奴らの声は派手になって
胸に刺さったあの言葉
少年は振り返って
ゆらりくらり大妄想
お互い様ですご臨終
テレキャスタービーボーイ
僕に感情を
ノイズ混じりのウォーアイニー
じれったいんだジーガール
油断禁物さ
頬に溶けた涙を
忘れたくて喉を締めた
過去に残した傷痕
テレキャスタービーボーイ
僕に感情を
今だけ抱いてくれないか
こんな世界じゃもう
息ができなくて
さよなら告げた現実に
許してはくれないか
弱い僕たちを
また何処かで会いましょう
テレキャスタービーボーイ
僕に愛情を
嘘で固めたウォーアイニー
うざったいんだジーガール
魅惑ハイテンション
カニバリズム踊れば
一つ二つ殺めた手で
何を描いているんだろう
テレキャスタービーボーイ
僕に愛情を
誰か答えてくれないか
パルラルラ`,korean:`어른이 될수록 DeDeDe
밀려나오고 있답니다 가람당
인생론자가 이야기했어
소녀는 새가 되어
겉치레만으로 PaPaPa
너덜너덜한 신발끈을 묶고서
디지털 신자가 화를 냈어
소년은 바람이 되어
휘청휘청거리는 대왕생
수고하셨습니다 임종
텔레캐스터 비보이
나에게 애정을
거짓말로 확고히 한 워아이니
까다롭구만 G-Girl
매혹 하이 텐션
카니발리즘 춤추면
하나 둘씩 죽였던 손으로
무얼 그리고 있을까
텔레캐스터 비보이
나에게 애정을
누군가 대답해주지 않을래?
겉모습이 아무래도 DeDeDe
스테레오 바이어스, 새디스틱
독침을 가진 듯이 노래했어
소녀는 꽃이 되어
귀를 틀어막아도 PaPaPa
녀석들의 목소리는 화려해지고
가슴에 박히던 그 말
소년은 뒤를 돌아보며
휘청휘청거리는 대망상
서로 마찬가지입니다 임종
텔레캐스터 비보이
나에게 감정을
노이즈가 뒤섞인 워 아이 니
애달프구만, G-girl
방심은 금물이야
뺨에 녹아든 눈물을
잊고 싶어서 목을 졸랐어
과거에 남긴 상처 자국
텔레캐스터 비보이
나에게 감정을
지금만 안아주지 않을래?
이런 세상에선 더 이상
숨을 쉴 수 없어서
작별을 고했던 현실에
용서해주지 않을래?
약한 우리들을
다시, 어딘가에서 만나자
텔레캐스터 비보이
나에게 애정을
거짓말로 확고히 한 워아이니
까다롭구만 G-Girl
매혹 하이 텐션
카니발리즘 춤추면
하나 둘씩 죽였던 손으로
무얼 그리고 있을까
텔레캐스터 비보이
나에게 애정을
누군가 대답해주지 않을래?
파루라루라`},63276:{title:`ヒビカセ`,nicoUrl:`http://www.nicovideo.jp/watch/sm24536934`,original:`完璧な空気に酔って秘める小悪魔の
隙間を狙ってく
夢に見た未来の凄い装置で
どんな世界も作り出せる
この星は弾けるソーダのような
見せて欲しいの
まだ知らない事
ズバッと奪われて君の心に
言葉がほら溢れて乾いてく
上げて　上げて　上げないで
望めばほらまた吸い込まれて
誘う蜜に嘘を混ぜた
僕の心に突き刺さるARROW
完璧な嘘で溶けていく甘い香りの
ルールを重ねてく
夢に見たどこかの凄い力で
どんな願いも叶えられる
この星は怪しい果実のような
触れてみたいの
まだ知らない嘘
ズバッと奪われて君の心に
身体がほら鼓動に打たれてく
染めて　染めて　染めないで
望めばほらまた取り込まれて
絡む蜜に音を撫でた
僕の鼓膜に鳴り響くARROW
見せて欲しいの
まだ知らない事
ズバッと奪われて君の心に
言葉がほら溢れて乾いてく
上げて　上げて　上げないで
望めばほらまた吸い込まれてく
魅せられて君の所に
身体がほら鼓動に打たれてく
染めて　染めて　染めないで
望めばほらまた取り込まれて
触れる指の蜜を舐めた
甘い果実に突き刺さるARROW`,korean:`완벽한 분위기에 취한 숨어있던 소악마의
빈틈을 노리고 있어
꿈에서 보았던 미래의 대단한 장치로
어떤 세계도 만들어낼 수 있어
이 별은 톡 튀는 소다같이
보여줬으면 해
아직 모르는 걸
한방에 빼앗겼어 너의 마음에
말들이 자 봐 넘쳐흘러 말라가고 있어
올려줘 올려줘 올리지 말아줘
원한다면 자 봐 다시 집어삼켜지고
유혹하는 꿀에 거짓말을 섞었어
나의 마음을 찔러오는 ARROW
완벽한 거짓말에 녹아드는 달콤한 향기로
룰을 거듭해가고
꿈에서 봤던 어딘가의 강력한 힘으로
어떤 소원도 이룰 수 있어
이 별은 수상한 과실처럼
닿아보고 싶은걸
아직 모르는 거짓말
한방에 빼앗겼어 너의 마음에
몸이 자 봐 고동에 맞춰 뛰고 있어
물들여줘 물들여줘 물들이지 말아줘
원한다면 자 봐 다시 거둬들여지고
휘감기는 꿀에 소리를 매만졌어
나의 고막에 울려퍼지는 ARROW
보여줬으면 해
아직 모르는 걸
한방에 빼앗겼어 너의 마음에
말들이 자 봐 넘쳐흘러 말라가고 있어
올려줘 올려줘 올리지 말아줘
원한다면 자 봐 다시 집어삼켜져 가고
매혹되어 네가 있는 곳으로
몸이 자 봐 고동에 맞춰 뛰고 있어
물들여줘 물들여줘 물들이지 말아줘
원한다면 자 봐 다시 거둬들여지고
닿았던 손가락의 꿀을 맛봤어
달콤한 과실에 꽂히는 ARROW`},555:{title:`東京テディベア`,nicoUrl:`http://www.nicovideo.jp/watch/sm15308214`,original:`父さん母さん　今までごめん
膝を震わせ　親指しゃぶる
兄さん姉さん　それじゃあまたね
冴えない靴の　踵潰した
見え張ったサイズで　型紙を取る
何だっていいのさ　代わりになれば
愛されたいと　口を零した
もっと丈夫な　ハサミで
顔を切り取るのさ
全智全能の言葉を　ほら聞かせてよ
脳みそ以外　もういらないと
why not, I don't know
近未来創造　明日の傷創　ただ揺らしてよ
縫い目の隙間を埋めておくれ
皆さんさよなら　先生お元気で
高なった胸に　涎が垂れる
正直者は何を見る？
正直者は馬鹿を見る！
正直者は何を見る？
正直者は馬鹿を見る！
あー、これじゃまだ足りないよ
もっと大きな　ミシンで　心貫くのさ
全智全能の言葉を　ほら聞かせてよ
脳みそ以外　もういらないと
why not, I don't know
近未来創造　明日の傷創　ただ揺らしてよ
縫い目の隙間を埋めておくれ
もう何も無いよ　何も無いよ　引き剥がされて
糸屑の　海へと　この細胞も
そうボクいないよ　ボクいないよ　投げ捨てられて
帰る場所すら何処にも　無いんだよ
存在証明。　あー、shut up　ウソだらけの体
完成したいよ　ズルしたいよ　今、解答を
変われないの？　飼われたいの？
何も無い？　こんなのボクじゃない！
縫い目は解けて引き千切れた
煮え立ったデイズで　命火を裁つ
誰だっていいのさ　代わりになれば`,korean:`아빠 엄마 지금까지 미안
무릎을 떨면서 엄지손가락을 빨아
오빠 언니 그럼 나중에 보자
불편한 구두의 뒤꿈치를 짓눌렀어
겉을 꾸며낸 사이즈로 본을 떠
뭐라도 상관없어 대신할 수 있다면
사랑받고 싶다며 불평했어
더 튼튼한 가위로
얼굴을 잘라내는 거야
전지전능한 말을 어서 들려줘
뇌 이외에는 이제 필요없다며
why not, I don't know
근미래 창조 내일의 창상 그저 흔들려줘
바느질된 곳의 틈새를 메워줘
여러분 잘 있어요 선생님 잘 지내세요
흥분된 가슴에 침이 떨어져
정직한 사람은 무엇을 봐?
정직한 사람은 손해를 봐!
정직한 사람은 무엇을 봐?
정직한 사람은 손해를 봐!
아ー, 이걸로는 아직 부족한 걸
더 커다란 미싱으로 마음을 꿰뚫는 거야
전지전능한 말을 어서 들려줘
뇌 이외에는 이제 필요없다며
why not, I don't know
근미래 창조 내일의 창상 그저 흔들려줘
바느질된 곳의 틈새를 메워줘
이제 아무것도 없어 아무것도 없어 전부 떼어내져서
남은 실의 바다도 이 세포도
그래 나는 없어 나는 없어 내던져 버려져서
돌아갈 장소조차 어디에도 없어
존재증명. 아ー, shut up 거짓투성이의 몸
완성하고 싶어 해버리고 싶어 지금, 정답을
변하지 않아? 키워지고 싶어?
아무것도 없어? 이런 건 내가 아니야!
바느질된 곳은 풀려서 잡아 찢어졌어
펄펄 끓는 데이즈 로 목숨의 불을 재단해
누구라도 상관없어 대신할 수 있다면`},8251:{title:`インビジブル`,nicoUrl:`http://www.nicovideo.jp/watch/sm16474954`,original:`とんでもない現象 どうやら透明人間になりました
万々歳は飲み込んで
ああでもないこうでもない原因推測をぶちまけて
一つ覚えで悪かったね
まあしょうがない しょうがない 防衛本能はシタタカに
煙たい倫理は置いといて
あんなこと そんなこと煩悩妄執もハツラツと
聞きたくなかった陰口と
焼き付いたキスシーン
リセットは別の話
もう頭が痛いよ
大嫌い嫌い嫌いな僕が　見えてますかルンパッパ
知らん知らん顔して　凭れるナナメが欲しいだけ
楽観 楽観 達観 楽観 達観 楽観視 僕は透明人間
見えないクセして　世迷い言垂れても意味ないじゃん
混濁とコンタクト コンダクターこんな僕を導いて
セルカークばりの粋なシチュエイション
ああでもないこうでもない あんなことこんなこと もう沢山
つべこべ排他的感情論
どうやら一方通行のお友達は膠もなく
随分大胆な夜遊びね
世界一無害で尚且つ傍若無人なゴミにはなれたでしょう
そこに僕がいない事
誰も気づいちゃいないでしょう
そもそもいない方が
当たり前でしたね
大嫌い嫌い嫌いな僕が　見えてますかルンパッパ
知らん知らん顔して　楽しく生きるのやめてくんない？
楽観 楽観 達観 楽観 達観 楽観視 僕は透明人間
爪噛む悪いクセ 今更止めても意味ないじゃん
大往生を前にして
しゃがれた老父は笑ってた
そうかそうか道理で
ひとりじゃ笑えない
大嫌い嫌い嫌いな僕が　張り裂けてルンパッパ
届かない戯れ言
内緒の悪口ありがとう
大嫌い嫌い嫌いな僕を　どうか忘れないで
ごめんね それでも 端っこでいいから座らせて
交差点 人ごみの真ん中を急ぐサラリーマンが
すれ違い ざま
今
半身で確かに避けたんだ
今
僕はここに`,korean:`터무니없는 현상 어쩐지 투명인간이 되었습니다
만만세는 참고서
이것도 아니고 저것도 아닌 원인 추정을 이야기하며
부디 이해해줘 미안해
뭐 어쩔 수 없어 어쩔 수 없어 방어 본능은 굉장히
어려운 윤리는 던져두고
이런 일 저런 일 번뇌 망집도 발랄하게
듣고 싶지 않았던 뒷담화와
질투가 났던 키스 씬
리셋은 다른 이야기
이제 머리가 아픈 걸
정말 싫은 싫은 싫은 내가 보이고 있나요 룬팟파
모르는 모르는 얼굴로 의지할 경사가 필요한 것 뿐
낙관 낙관 달관 낙관 달관 낙관시 나는 투명인간
보이지 않는 척을 하며 넋두리를 해봐도 의미는 없잖아
혼탁과 컨택트 컨덕터 이런 나를 이끌어
셀커크의 세련된 시츄에이션
이것도 아니고 저것도 아닌 이런 일 저런 일 이젠 지겨워
이래저래 배타적 감정론
왜인지 일방통행의 친구들은 쌀쌀맞게도
꽤 대담한 밤놀이네
세계 제일로 무해한 또 방약무인한 쓰레기들에겐 익숙해 졌잖아
거기에 내가 없는 걸
누구도 알아보지 못할 거야
애초부터 나는 없는 게
당연했던 거구나
정말 싫은 싫은 싫은 내가 보이고 있나요 룬팟파
모르는 모르는 얼굴로 즐겁게 살아가지 말아줄래?
낙관 낙관 달관 낙관 달관 낙관시 나는 투명인간
손톱을 물어뜯는 나쁜 버릇 이제 와서 멈춰도 의미는 없잖아
고통없는 죽음을 앞에 두고서
목이 잠긴 노부는 웃었어
그래 그래 어쩐지
혼자서는 웃을 수 없더라니
정말 싫은 싫은 싫은 내가 부풀어 찢겨 룬팟파
닿지 않는 희롱
몰래 욕해줬던 거 고마워
정말 싫은 싫은 싫은 나를 제발 잊지 말아 줘
미안해 그래도 가장자리라도 좋으니 자리 잡게 해 줘
교차점 인파의 한가운데서 서두르는 샐러리맨이
엇갈려가는 모습
지금
비스듬히 확실히 피해갔어
지금
나는 여기에`},315198:{title:`エンヴィーベイビー`,nicoUrl:`http://www.nicovideo.jp/watch/sm38268550`,original:`幽閉 利口 逝く前に
ユーヘイじゃ利口に難儀ダーリン
幽閉 ストップ 知ってないし
勘弁にしといてなんて惨忍
人様願う欠片のアイロニ
だれもが願う無機質なような
一足先に始めてたいような
先が見えないヴァージンハッピーショー
無いの新たにお願い1つ
愛も変わらずおまけにワーニング ワーニング
無いのあなたにお願い1つ
張り詰めた思い込め
レフトサイド ライトサイド
歯をむき出して パッパッパ
照れくさいね
レフトサイド ライトサイド
歯を突き出して パッパッパッ HAHA
You are KING
You are KING
無邪気に遊ぶ 期待期待のダーリンダーリン
健気に笑う 痛い痛いの消える
無様に〇ねる 苦い思いも無くなって
ラララブウ ラッタッタ
嫌い嫌いの最低泣いてダウン
毎度新たにお願い1つ
愛も変わらずピックアップのワーニング ワーニング
無いのあなたにお願い1つ
張り詰めた思い込め
レフトサイド　ライトサイド
歯をむき出して パッパッパ
邪魔くさいね
レフトサイド ライトサイド
歯を突き出して パッパッパッ HAHA
You are KING
You are KING
You are KING`,korean:`유폐, 영리, 죽기 전에
You, hey론 영리하게 고생 달링
유폐, 스톱, 알지도 못 해
용서해두라고 하라니, 잔인해
사람들이 원하는 조각의 아이러니
누구나 바라는 무기질과도 같은
한발 앞서 시작하고 싶은 듯한
앞이 보이지 않는 버진 해피 쇼
없는 걸 새롭게 하나 부탁해
사랑도 변함없이 덤으로 워닝, 워닝
없는 걸 당신에게 하나 부탁해
얼어붙은 굳은 결심
레프트 사이드, 라이트 사이드
이빨을 드러내고서, 팟팟파
부끄럽네
레프트 사이드, 라이트 사이드
이빨을 내밀고서, 팟팟팟 HAHA
You are KING
You are KING
천진난만하게 노는, 기대 기대의 달링 달링
씩씩하게 웃어, 아픈 건 아픈 건 날아가
꼴사납게 〇을 만한, 언짢은 마음도 사라져
러러러브 랏탓타
정말 싫다며 최악, 울며 다운
매번 새롭게 하나 부탁해
사랑도 변함없이 픽업의 워닝, 워닝
없는 걸 당신에게 하나 부탁해
얼어붙은 굳은 결심
레프트 사이드, 라이트 사이드
이빨을 드러내고서, 팟팟파
거추장스러워
레프트 사이드, 라이트 사이드
이빨을 내밀고서, 팟팟팟 HAHA
You are KING
You are KING
You are KING`},87458:{title:`メリュー`,nicoUrl:`http://www.nicovideo.jp/watch/sm26238908`,original:`夕陽が落ちる様に胸が染まるので
耳鳴りのような鼓動を隠して
バスに乗った僕は言う　君は灰になって征く
たとえばこんな言葉さえ失う言葉が僕に言えたら
灯籠の咲く星の海に心臓を投げたのだ
もう声も出ないそれは僕じゃどうしようもなかったのだ
悲しくもないし苦しくもないのに
辛いと思うだけ　辛いと思うだけ
古びたバス停の端傘を持った僕がいる
今でさえ埃を被った夜空の隅に足はつくのに
心臓が痛いから死んだふりの毎日を見なよ
もういっそ死のうと思えたなら僕はこうじゃなかったのだ
どうせ死ぬくせに辛いなんておかしいじゃないか
どうせ死ぬくせに辛いなんて
だから愛さえないこんな世界の色に僕の唄を混ぜて
もうどうかしたいと思うくせに僕はどうもしないままで
あぁあ
灯籠の咲く星の海に心臓を投げたのだ
もう声も出ないから死んだふりなんてどうもなかったのに
僕もきっとこうで良かったのに
君がずっと遠く笑ったのだ`,korean:`석양이 져가듯이 가슴이 물들어가서
이명과도 같은 고동을 숨기고서
버스에 탄 나는 말해 너는 재가 되어 가고 있다고
만약에 이런 말조차도 잃어버린 말을 내가 말할 수 있었다면
등롱이 피어난 별의 바다에 심장을 던진 거야
이제는 목소리도 나오지 않는 그것은 나로서는 어쩔 수 없었던 거야
슬프지도 않고 힘들지도 않은데도
괴롭다고 생각할 뿐 괴롭다고 생각할 뿐
낡은 버스 정류장의 끝에 우산을 가진 내가 서있어
지금도 먼지에 덮인 밤하늘의 구석으로 걸어갈 수 있는 데
심장이 아파 와서 죽은 척 해왔던 나날을 봐봐
그냥 차라리 죽어버리자고 생각했다면 나는 이렇지 않았을 거야
어차피 죽을 텐데 괴롭다니 이상한 거 아니야?
어차피 죽을 텐데 괴롭다니
그러니 사랑조차 없는 이런 세계의 색에 나의 노래를 섞어서
이제 어떻게든 하고 싶다고 생각하면서도 나는 어떻게도 하지 않은 채로
아아아
등롱이 피어난 별의 바다에 심장을 던진 거야
이제는 목소리도 나오지 않아 죽은 척 같은 건 없었던 건데
나도 분명 그래서 좋았던 걸 텐데
네가 아주 멀리서 웃고 있었어`},28648:{title:`サマータイムレコード`,nicoUrl:`http://www.nicovideo.jp/watch/sm21737751`,original:`昨日も今日も晴天で
入道雲を見ていた
怠いくらいの快晴だ
徐に目を閉じて
「それ」はどうも簡単に
思い出せやしない様で
年を取った現状に
浸ってたんだよ
大人ぶった作戦で
不思議な合図立てて
「行こうか、今日も戦争だ」
立ち向かって手を取った
理不尽なんて当然で
独りぼっち強いられて
迷った僕は
憂鬱になりそうになってさ
背高草を分けて
滲む太陽睨んで
君はさ、こう言ったんだ
「孤独だったら、おいでよ」
騒がしさがノックして
生まれた 感情さえも
頭に浮かんでは萎んだ
「幻なのかな？」
秘密基地に集まって
「楽しいね」って単純な
あの頃を思い出して
話をしよう
飛行機雲飛んで行って
「眩しいね」って泣いていた
君はどんな顔だっけ
なぜだろう、思い出せないな
痛いくらいに現実は
足早に 駆け抜けた
選んだ今日は平凡で
崩れそうになる日々さ
昨日の今日も延長戦
大人だって 臆病だ
今になってなんとなく
気付けたみたいだよ
廻るセカイのイデア
枯れる太陽 炎天下
陽炎が揺らいだ
「忘れないで、さぁ、進もう」
もどかしさに何度でも
明日を夢に見ていた
戻らない、先のある世界へ
「僕たちで変えよう」
「思い出して、終わったって。
秘密基地も、冒険も
あの日に迷い込んだ話の事も」
独りぼっちが集まった
子供たちの作戦が
また今日も廻り出した
「また、何処かで。」
「涼しいね」って言い合った
夏空は透明だ
泣かない様に、吸い込んで
「さようなら」しよう
秘密基地に集まって
笑い合った夏の日に
「また何処かで思い出して
出逢えるかな」って 何度でも
描こう`,korean:`어제도 오늘도 맑은 하늘이라
뭉게구름을 보고있었어
나른할 정도로 맑은 날씨로구나
느긋하게 눈을 감고
「그것」은 도저히 간단하게는
떠올릴 수 없을 것만 같아서
나이를 먹은 지금에와서는
거기에만 빠져들었어
어른인 척하는 작전으로
불가사의한 신호를 세워
「가볼까, 오늘도 전쟁이다」
마주서서 손을 잡았어
불합리한건 당연해서
외톨이가 되는 것을 강요당해서
헤매이던 나는
우울해질 것 같아서
길게 자란 풀을 헤치고
번져가는 태양을 노려보며
너는, 이렇게 말했지
「고독하다면, 이리로 와」
떠들썩함이 노크해서
태어난 감정마저도
머리에 떠올랐다 가라앉아
「환상인걸까?」
비밀기지에 모여서
「재미있어」라고 단순한
그 시절을 떠올려내며
이야기를 하자
비행운이 날아가는걸
「눈부시네」라며 울고 있었던
너는 어떤 표정이었는지
어째서일까, 기억이 나지 않네
아플 정도로 현실은
빠른 걸음으로 달려 나갔어
선택한 오늘은 평범해서
무너질 것 같은 날들이야
어제도 오늘의 연장선
어른들도 겁쟁이란걸
이제와서 어째선지
눈치 챈 것 같아
돌고 도는 세계의 이데아
말라 버린 태양의 더운 하늘 아래
아지랑이가 흔들렸어
「잊지 말고, 자, 나아가자」
답답함에 몇 번이나
내일을 꿈꿔 보곤 했었어
돌아오지 않는, 저 앞에 있는 세계로
「우리들이 바꾸자」
「떠올려 봐, 끝났다고.
비밀기지도, 모험도
그 날에 길을 헤메이던 이야기도」
외톨이들이 모였던
아이들의 작전이
다시 오늘도 돌기 시작했어
「또, 어딘가에서.」
「시원하네」라며 이야기했던
여름 하늘은 투명해서
울지 않도록, 숨을 들이키고
작별 인사를 하자
비밀기지에 모여
서로 웃던 여름날에
「또 어딘가에서 떠올려내서
만날 수 있는 걸까」라고 몇번이고
그려내자`},186877:{title:`グリーンライツ・セレナーデ`,nicoUrl:`http://www.nicovideo.jp/watch/sm33480697`,original:`照らし出して！　グリーンライツ
広がる未来を
きっと　いつか
キミを照らすまで
改めて言うことでもないけど
今だからこそ言わせて
あの日キミが見つけてくれること
何となく予感してたんだ
走り出した　キミにもっと
チカラをあげたくて
ずっと　前に　ココロ決めたんだ
照らし出して！　グリーンライツ
遥かな未来を
きっと　いつか
キミを照らすまで
今までもいつまでも隣に居たいのは
輝いたキミの顔間近で見たいから！
言葉は時に無力で　なかなか
この世界は変わらないけど
もしキミが持ってるその魔法で
新しい世界を作れるとしたら？
なんてね　言ってみただけ
そんなの本当は　出来る訳ない
ワケがないでしょ！
「好き」をもっと　信じるのさ
何度転んでも　キミは　キミの
やり方でいいのさ！
照らし出して！　グリーンライツ
立ち向かう未来を
きっと　いつか
キミを照らすまで
堪え切れない夜には隣で泣いていいよ
二人だけの秘密も嬉しいんだよ
走り出した　キミにもっと
チカラをあげたくて
ずっと　前に　ココロ決めたんだ
照らし出して！　グリーンライツ
遥かな未来を
きっと　いつか
キミを照らすまで
振り返ると遠く手を振ってくれるキミも
この先のどこかで出会えるキミも
誰にも真似できない　あなたを抱きしめて
虹色の輝き　間近で見たいから！`,korean:`밝게 비춰줘! 그린라이츠
펼쳐지는 미래를
반드시 언젠가
너를 비출 때까지
새삼스럽게 말할 건 아니지만
지금만큼은 말하게 해줘
그날 네가 찾아내줄 거라는 걸
어쩐지 예감하고 있었어
달려나갔어 너에게 좀 더
힘을 주고 싶어서
오래 전에 마음을 정했어
밝게 비춰줘! 그린라이츠
아득히 먼 미래를
반드시 언젠가
너를 비출 때까지
지금까지도 언제까지나 곁에 있고 싶은 건
반짝이는 너의 얼굴을 가까이서 보고 싶으니까!
말이란 건 때로는 무력해서 좀처럼
이 세계는 변하지 않지만
혹시 네가 가진 그 마법으로
새로운 세계를 만들어낼 수 있다면?
라던가 말해본 것 뿐이야
사실 그런 건 가능할 리가 없어
그럴 리가 없잖아!
「좋아」를 좀 더 믿는 거야
몇 번이나 넘어져도 너는 네가
하고 싶은 대로 하면 돼!
밝게 비춰줘! 그린라이츠
마주선 미래를
반드시 언젠가
너를 비출 때까지
견뎌낼 수 없는 밤에는 곁에서 울어도 괜찮아
두 사람만의 비밀도 기쁠 거야
달려나갔어 너에게 좀 더
힘을 주고 싶어서
오래 전에 마음을 정했어
밝게 비춰줘! 그린라이츠
아득히 먼 미래를
반드시 언젠가
너를 비출 때까지
돌아보면 저 멀리서 손을 흔들어주는 너도
이 앞의 어딘가에서 만나게 될 너도
그 누구도 흉내 낼 수 없는 당신을 끌어안고서
무지개빛의 반짝임을 가까이서 보고 싶으니까!`},2924:{title:`＊ハロー、プラネット。`,nicoUrl:`http://www.nicovideo.jp/watch/sm7138245`,original:`シェルターのおと　ひとりめがさめた
ピピピピ　とくにいじょうないようだ
ポストのなかは　きっとカラッポだ
うえきばちのめ　きょうもでてこないや
やさしい　あおぞら　おっこちて
しずか　しずかな　ほしになる
つなぐつながる　ユメとメトロジカ
まわるまわるよ　ミチのエントロピカ
イエスか　ノーか　フシギのコトバニカ
マエか　ウシロか　すすめテクノポリカ
"まるばつ　さかだち　おつきさま“
キミをキミを　さがしにいきたいの
たのしいはなし　もっとしたいの　したいの
ヒトリボッチのベッドに　オハヨーハヨー
シーラカンスのシッポに　オハヨーハヨー
スフィンクスのナゾナゾに　オハヨーハヨー
メモリのなかのキミに　オハヨーハヨー
たいせつなモノ　たくさんあるけれど
いまはこれだけ　もっていればいい
キミがさいごに　おしえてくれたモノ
うえきばちのめ　きょうもでてこないや
"ガレキの あめだま　ふってきた“
プラスチックでできたカサ　さそうよ
ココロ　サビついて　しまわぬように
ヒナタボッコのてんしに　オハヨーハヨー
ミズタマダンスのそらに　オハヨーハヨー
マーマレードのだいちに　オハヨーハヨー
メモリのなかのキミは　オハヨーハヨー
しずかに　ねむる　きみをみた
ポタリ　ポタリ　オトをたててシズク
どうして　かなしいよ　こんなに　コンナニ　コンナニ・・・・
チキュウぼっこのラブに　オハヨーハヨー
あさとひるとよるに　オハヨーハヨー
ウチュウギンガのリズムに　オハヨーハヨー
アダムとイブのあいだに　オハヨーハヨー
あいたかったの　キミに　オハヨーハヨー
うまれたばかりの　"キミ"に　オハヨーハヨー…`,korean:`쉘터의 소리 홀로 눈을 떴어
삐삐삐삐 특별히 이상은 없는 듯해
우체통 속은 분명 텅 비었을 거야
화분 속의 새싹 오늘도 나오지 않네
아름다운 파란 하늘 떨어져서
조용한 조용한 별이 돼
이어져 이어지는 꿈과 메트로지카
돌고 돌아가는 길의 엔트로피카
예스일까 노일까 신기한 코토바니카
앞일까 뒤일까 나아가 테크노폴리카
“OX 거꾸로 선 달님”
너를 너를 찾으러 가고 싶은걸
즐거운 이야기 좀 더 하고 싶어 하고 싶어
혼자 있는 침대에게 안녕 안녕
실러캔스의 꼬리에게 안녕 안녕
스핑크스의 수수께끼에게 안녕 안녕
메모리 속의 너에게 안녕 안녕
소중한 것들은 잔뜩 있지만
지금은 이것만 가지고 있으면 돼
네가 마지막으로 가르쳐줬던 것
화분 속의 새싹 오늘도 나오지 않네
“쓸모없는 빗방울이 내려왔어”
플라스틱으로 만들어진 우산 씌워줄게
마음 녹슬어버리지 않도록
햇볕을 쬐는 천사에게 안녕 안녕
물방울 춤을 추는 하늘에게 안녕 안녕
마멀레이드의 땅에게 안녕 안녕
메모리 속의 너는 안녕 안녕
조용히 자고 있는 너를 봤어
똑 똑 소리를 내는 물방울
어째서야 슬퍼 이렇게나 이렇게나 이렇게나….
지구를 둘러보는 사랑에게 안녕 안녕
아침과 낮과 밤에게 안녕 안녕
우주 은하의 리듬에게 안녕 안녕
아담과 이브의 사이에서 안녕 안녕
만나고 싶었던 너에게 안녕 안녕
이제 막 태어난 “너”에게 안녕 안녕…`},278267:{title:`グッバイ宣言`,nicoUrl:`http://www.nicovideo.jp/watch/sm36668789`,original:`エマージェンシー　零時　奴らは
クレイジー・インザ・タウン　家に篭って
ゴロゴロ　ゴロゴロと
堕楽の夜に　絡みついた
ルルル　放つ言葉は　ルルル　腐っていた
正論も常識も　意味を持たない都会にサヨウナラ！
引き籠り 絶対 ジャスティス 俺の私だけの　折の中で
聴き殺してランデブー　俺の私の音が　君に染まるまで
引き籠り 絶対 ジャスティス 俺の私だけの　折の中で
聴き殺してランデブー　俺の私の音を　君が包むだけ
wowow 時がきた今
wowow エゴ放つのさ
wowow 家に籠って　狂い咲く
エマージェンシー　零時　流石に
クレイジーな計画はお陀仏
グルグル　グルグルと
世界は変わらず廻っていた
ルルル　君の視線が　ルルル　ぼやけて尽きる
マリオネットな感情に　気付いてしまった
相も変わらずJamる街
止まぬNervousに　拐われないで
引き籠り 絶対 ジャスティス 俺の私だけの　折の中で
聴き殺してランデブー　俺の私の音が　君に染まるまで
引き籠り 絶対 ジャスティス 俺の私だけの　折の中で
聴き殺してランデブー　俺の私の音を　君が包むだけ
wowow 時がきた今
wowow エゴ放て
恥を捨てられる 家 この場所 に狂い咲け`,korean:`이머전시, 0시, 녀석들은
크레이지・인 더・타운, 집안에 틀어박힌 채로
데굴데굴, 굴러가며
타락의 밤에 휘감겨갔어
루루루, 내뱉은 말은, 루루루, 썩어있었어
정론도 상식도, 아무 의미 없는 도시와는 안녕이야!
방구석 폐인, 절대, 저스티스, 나의, 나만의 기회 속에서
귀담아 듣지 말고 랑데부, 나의, 내 소리가, 너에게 물들 때까지
방구석 폐인, 절대, 저스티스, 나의, 나만의 기회 속에서
귀담아 듣지 말고 랑데부, 나의, 내 소리를, 네가 감싸 안을 뿐이야
wowow 때가 왔어, 바로 지금
wowow 에고를 방출하는 거야
wowow 방안에 틀어박혀서, 흐드러지게 피어나
이머전시, 0시, 역시
크레이지한 계획은 물거품이 됐어
빙글빙글, 빙글빙글하며
세상은 변함없이 돌고 있었어
루루루, 너의 시선은, 루루루, 전부 희미해졌어
마리오네트 같은 감정을 깨달아버렸어
언제나 변함없이 혼잡한 거리
멈추지 않는 Nervous에 휩쓸리지 말아줘
방구석 폐인, 절대, 저스티스, 나의, 나만의 기회 속에서
귀담아 듣지 말고 랑데부, 나의, 내 소리가, 너에게 물들 때까지
방구석 폐인, 절대, 저스티스, 나의, 나만의 기회 속에서
귀담아 듣지 말고 랑데부, 나의, 내 소리를, 네가 감싸 안을 뿐이야
wowow 때가 왔어, 바로 지금
wowow 에고를 방출해
부끄러움을 버릴 수 있는, 집 이곳 에 흐드러지게 피어나는 거야`},121935:{title:`気まぐれメルシィ`,nicoUrl:`http://www.nicovideo.jp/watch/sm28974414`,original:`ほらほらまたはじまった
お得意の自己弁護　言い訳
「でもね」「だって」
ほらほらまたはじまった
ごめん！からのKissのパターンって感じ？
安易
”いつかアタシだけ”　そんな夢見たこともあったけど
寂しい時だけ電話して
もううんざりだわ！
全然アタシに興味ないじゃん
キミが好きなのは自分でしょ（Yeah!)
やっぱりアタシに興味ないじゃん
その話もう聞き飽きたわ
そもそもだいたいアタシに興味ないじゃん
そーやってまた誤魔化して…（もう！）
Be My Boy わがまますぎるBaby
抱きしめてよね！
ホントキミは　しょーもないな
甘いアタシ　「しょーがないな」
泣いたって　行かないでって　言ったって　変わりゃしないや！
もう少しだけならまぁ　踊ってもいいかもな
とろけて　とけてイキたいの
どんなアピールも意味ないし　気づいてくれないけど
アタシが寂しい時だって
逢いにきて！
全然アタシに興味ないじゃん
どこがダメなの？　教えてよ（Yeah!)
やっぱりアタシに興味ないじゃん
携帯ばかりいじってさ
そもそもだいたいアタシに興味ないじゃん
少しくらい期待させて（もう…）
Lonely Girl 独り占めてよBaby
振り回さないで！
ねぇ？　Maybe Melty?
ワン・ツー　Shall We Dance?
踊りましょ
はやく　手と手　繫いで　最後にひとつだけ
溺れるくらい愛してよ
全然アタシに興味ないじゃん
キミが好きなのは自分でしょ（Yeah!)
やっぱりアタシに興味ないじゃん
その話もう聞き飽きたわ
そもそもだいたいアタシに興味ないじゃん
そーやってまた誤魔化して…（もう！）
Get The Last Dance 覚悟はできてるの？
気まぐれメルシィ
…おあじはいかが？`,korean:`봐 봐 다시 시작됐네
항상 하던 자기변호 변명
「그런데」「그게 말이야」
봐 봐 다시 시작됐네
미안! 이라 하고 Kiss하는 패턴같달까?
안이
“언젠가 나만을 봐주겠지” 그런 꿈을 꿨던 적도 있지만
외로울 때만 전화하고
이제 질렸어!
전혀 나한테 관심 없잖아
네가 좋아하는 것은 너 자신이지 (Yeah!)
역시 나한테 관심 없잖아
그 얘기는 이제 듣고 싶지 않아
처음부터 애초에 나한테 관심 없잖아
그러고 또 어물어물 넘기고…(정말!)
Be My Boy 너무 제멋대로야 Baby
꽉 껴안아줘!
정말 너는 어쩔 수가 없네
마음 약한 나 「어쩔 수 없네」
울어도 가지 말라고 말해봐도 변하지를 않아!
뭐 조금이라면야 춤춰도 괜찮을까
황홀하게 녹아버리고 싶어
어떤 어필도 의미 없고 잘 눈치채주지도 않지만
내가 외로울 때라도
만나러 와줘!
전혀 나한테 관심 없잖아
어디가 싫단 거야? 알려줘 (Yeah!)
역시 나한테 관심 없잖아
휴대폰만 만지작거리고 말이야
처음부터 애초에 나한테 관심 없잖아
조금이라도 기대하게 해줘 (제발…)
Lonely Girl 독점해줘 Baby
한눈팔지 말아줘!
저기? Maybe Melty?
원・투 Shall We Dance?
춤춰보자
어서 손과 손을 잡고서 마지막으로 한번만
푹 빠질 정도로 사랑해줘
전혀 나한테 관심 없잖아
네가 좋아하는 것은 너 자신이지 (Yeah!)
역시 나한테 관심 없잖아
그 얘기는 이제 듣고 싶지 않아
처음부터 애초에 나한테 관심 없잖아
그러고 또 어물어물 넘기고…(정말!)
Get The Last Dance 각오는 됐어?
변덕쟁이 메르시
…맛은 어때?`},170110:{title:`ドラマツルギー`,nicoUrl:`http://www.nicovideo.jp/watch/sm32076378`,original:`頭でわかっては嘆いた
転がってく様子を嗤った
寂しいとか愛とかわかんない
人間の形は投げだしたんだ
抱えきれない　言葉だらけの存在証明を
この小さな劇場から出らんない
気づいたら最後逃げ出したい
僕ら全員演じていたんだ
エンドロールに向かってゆくんだ
さあ皆必死に役を演じて傍観者なんていないのさ
"ワタシ"なんてないの
どこにだって居ないよ
ずっと僕は　何者にもなれないで
僕ら今　さあさあ　喰らいあって
延長戦　サレンダーして
メーデー　淡い愛想
垂れ流し　言の愛憎
ドラマチックな展開をどっか期待してんだろう
君も　YES YES　息を呑んで
采配は　そこにあんだ
ヘッドショット　騒ぐ想いも
その心　撃ち抜いて　さあ
まだ見ぬ糸を引いて　黒幕のお出ましさ
その目に映るのは
触れたら壊れてしまった
間違ってく様子を黙った
僕ら全員無垢でありました
いつのまにやら怪物になったんだ
その全てを肯定しないと前に進めないかい
『まあ君にはきっと無理なんだ』
『だから君にはきっと無理なんだ』
いつのまにやら外野にいたんだ
そんなガヤばっかり飛ばしてきたんだ
皆必死に自分を守って救いの手を待ってるのさ
考えたくはないよ
馬鹿になっていたいもん
ずっと僕は　何者にもなれないで
だから今　前線上に立って
その旗は高く舞って
劣勢　頼る相棒
言葉すら必要ないよ
ドラマチックな展開はドットヒートしてくだろう
君も　YES YES　息を呑んで
再会を誓いあって
ワンチャンスしかない僕の
一瞬をかけるのさ
クライマックスみたいな　手に汗を握るのさ
ぽつりと鳴いた
隠してきた真実ほんとうはどこにもない
嗤ってきた奴らに居場所はない
思い出してぽいってして感情はない
流した涙　理由なんてない
優しさに温度も感じられない
差し伸べた手に疑いしかない
穴が空いて愛は垂れてしまいにっなたんだ
倒れそうな僕を覗き込んだんだ
諦めかけた人の前にアンタは
いつもあざ笑うようにお出ましさ
君にはどんな風に見えてるんだい
呼吸を整えて　さあ
さあ
ずっと僕は　何者にもなれないで
僕ら今　さあさあ　喰らいあって
延長戦　サレンダーして
メーデー　淡い愛想
垂れ流し　言の愛憎
ドラマチックな展開をどっか期待してんだろう
君も　YES YES　息を呑んで
采配は　そこにあんだ
ヘッドショット　騒ぐ想いも
その心　撃ち抜いて　さあ
まだ見ぬ糸を引いて　黒幕のお出ましさ
"その目に映るのは“`,korean:`머리로 알고선 탄식했어
구르는 모습을 비웃었어
외로움이나 사랑 같은 건 몰라
인간의 형태는 던져버렸어
품에 안을 수 없는 말 뿐인 존재 증명을
이 작은 극장에서 나오질 못해
눈치 챈다면 일단 도망치고 싶어
우리는 전부 연기하고 있었어
엔드 롤을 향해서 가고 있어
자 다들 필사적으로 연기해 방관자 같은 건 없는 거야
“나”같은 건 없어
어디에도 없어
계속 나는 그 누구도 되지 않고서
우리들은 지금 자 자 빼앗으며
연장전 서렌더하고서
메이데이 희미한 애상
흘려보내진 한마디의 애증
드라마틱한 전개를 어딘가 기대했던 거겠지
너도 YES YES 숨을 죽여
지시는 그곳에 있었어
헤드샷 떠들어대는 마음도
그 마음을 꿰뚫고서 자
아직 보지 못한 뒤에서 조종하던 흑막의 등장이야
그 눈에 비치는 것은
만졌더니 부서져버렸어
잘못되어가는 모습에도 가만히 있었어
우리들은 전부 무구했어
언제부터인가 괴물이 되어버린 거야
그 모든 걸 긍정하지 않으면 앞으로 나아갈 수 없는 거야?
『뭐 너한테는 분명 무리겠지』
『그러니까 너한테는 분명 무리겠지』
언제부터인가 외야에 있었어
그런 부추기는 말만을 날려왔어
모두 필사적으로 자신을 지키며 구원의 손길을 기다리고 있는 거야
생각하고 싶진 않아
바보인 채로 있고 싶어
계속 나는 그 누구도 되지 않고서
그러니 지금 전선 위에 서서
그 깃발은 높이 흔들리고
열세 의지하는 동료
말조차 필요 없어
드라마틱한 전개는 닷 히트하게 되겠지
너도 YES YES 숨을 죽여
재회를 서로 약속해
원 찬스밖에 없는 나의
한 순간을 걸 거야
클라이막스 같은 손에 땀을 쥐는 거야
뚝 뚝 울었어
감춰왔던 진실은 어디에도 없어
비웃어왔던 녀석들에게 있을 곳은 없어
떠오를 것 같다고 해서 감정은 없어
흘렸던 눈물에 이유 같은 건 없어
상냥함에서 온도도 느껴지지 않아
내밀어진 손을 의심할 수 밖에 없어
구멍이 비어 사랑은 늘어져버리고 말았어
쓰러져버릴 듯한 나를 들여다봤어
포기해버린 사람 앞에서 당신은
항상 비웃는 듯이 행차했지
너에게는 어떻게 보이고 있는 걸까
호흡을 가다듬고서 자
자
계속 나는 그 누구도 되지 않고서
우리들은 지금 자 자 빼앗으며
연장전 서렌더하고서
메이데이 희미한 애상
흘려보내진 한마디의 애증
드라마틱한 전개를 어딘가 기대했던 거겠지
너도 YES YES 숨을 죽여
지시는 그곳에 있었어
헤드샷 떠들어대는 마음도
그 마음을 꿰뚫고서 자
아직 보지 못한 뒤에서 조종하던 흑막의 등장이야
“그 눈에 비치는 것은”`},404609:{title:`酔いどれ知らず`,nicoUrl:`http://www.nicovideo.jp/watch/sm40408445`,original:`夢が覚めた　酔いどれ知らず
争いごとは　夜が明けるまで
くたびれては　酷く見える
一千の声は　声が枯れるまで
うっちゃる幸せ　ずっと醒めないで
あなたの声に耳を貸す時まで
屈する態度で　言葉さえなくて
体を染めて
そして
泥泥 　はられあられ　ホウライ　そう　悪くないわ
屈する　先まで　ミリグラム
酩酩　　重ね重ね　存外　そう　悪くないわ
酔いどれ知らずの恋敵　だから
ウタの声は　数知らず
迷い込んだら　そこは君の××
ねぇ見てきれい　白昼夢ロンド
一千を隠して　十を吐けるだけ
いっかの幸せ　きっと晴れないで
あなたのそばに　耳を貸す時まで
屈する態度で　言葉さえなくて
心を染めて
それは
泥泥 　はられあられ　将来像　悪くないわ
屈する　私は　生きている
酩酩　　重ね重ね　存外　そう　悪くないわ
酔いどれ知らずの物語`,korean:`꿈에서 깨어나, 취할 줄을 모르고
싸움은 날이 새도록
지치버리면 엄청나게 보이는
수많은 목소리는 목이 쉬어버릴 때까지
내던진 행복, 계속 깨어나지 말아줘
당신의 목소리에 귀를 기울일 때까지
굴복하는 태도로, 말조차 없어서
몸을 물들여
그렇게
질척질척, 낙인이 찍혀, 봉래, 그래 나쁘지 않아
굴복한 뒤에 밀리그램
만취, 거듭거듭, 의외로, 그래 나쁘지 않아
취할 줄을 모르는 연적, 그러니까
노랫소리는 수도 없이
헤매면 그곳은 너의 ××
있지, 봐봐, 아름다워, 백일몽 론도
수많은 걸 감추며 일부를 토해낼 뿐
한 번의 행복, 부디 맑아지지 말아줘
당신 곁에 귀를 기울일 때까지
굴복하는 태도로, 말조차 없어서
마음을 물들여
그것은
질척질척, 낙인이 찍혀, 장래상, 나쁘지 않아
굴복한 나는 살아있어
만취, 거듭거듭, 의외로, 그래 나쁘지 않아
취할 줄을 모르는 이야기`},229552:{title:`エゴロック(long ver.)`,nicoUrl:`http://www.nicovideo.jp/watch/sm39300654`,original:`腑抜けた心にI need you
噂のアルカロイド
あだ名はネットの髑髏
かき鳴らせディストーション
付け焼き刃の侍が
乱れ打つ散弾銃
悲劇の歴史で踊ろうか
ほらテンテコへンテコ舞舞はぁ
僕の心はエゴロック
斜め45度ナンセンス
ノウハウ砕いてマンネリを
明日にバイバイバイ
媚びへつらうその姿
吐き気の空模様
シニカルな視線の雨
今日も両目を塞ぐふり
おちゃらけ頭にI need you
巷のアルカロイド
あの子も流行のインスタントショー
撒き散らせDID
うだつが上がらぬ侍が
未来断つ哀悼歌
無残な歴史で歌おうよ
ほらチャンチャラナンチャラ舞舞はぁ
ロックな心で生きようか
真夏並みHotなミュージック
ハウツー砕いて丸書いて
明日もワッハッハ
洒落臭さも癖になる
はみ出し者だろ
リリカルな視線の雨
今日も両目を開くふり
透明な感情は染まるだけさ
だったら見て見ぬふりする奴らを押し出せ
人生かけても負けそうです
勝ち負け取り憑かれナンセンス
1分砕いて常識を
未来にSay goodbye
僕の心はエゴロック
斜め45度ナンセンス
ノウハウ砕いてマンネリを
明日にバイバイバイ
媚びへつらうその姿
吐き気の空模様
シニカルな視線の雨
今日も両目を塞ぐふり
1\xA02\xA03 ふあっきゅ`,korean:`무기력한 마음에 I need you
소문의 알칼로이드
별명은 인터넷의 해골
연주해라 디스토션
급하게 만든 칼을 든 사무라이가
흩뿌려대는 산탄총
비극의 역사에서 춤춰볼까
자 이리저리 뛰며 춤춰라 춤춰 하아
내 마음은 에고 록
기울기 45도인 넌센스
노하우 부숴 매너리즘을
내일에 바이 바이 바이
아첨해대는 그 모습
구역질이 날 것 같아
시니컬한 시선의 비
오늘도 두 눈을 닫는 척
장난스러운 머리에 I need you
항간의 알칼로이드
저 아이도 유행하는 인스턴트 쇼
흩뿌려라 DID
출세하지 못하는 사무라이가
미래를 끊어내는 애도가
무참한 역사 속에서 노래하자
자, 찬차라 난차라 춤춰라 춤춰 하아
록한 마음으로 살아가볼까
한여름 같은 Hot한 뮤직
하우 투를 깨부수고, 동그라미를 그려
내일도 왓핫하
아는 척하는 것도 버릇이 되는
낙오자잖아
리리컬한 시선의 비
오늘도 두 눈을 뜬 척
투명한 감정은 물들 뿐이야
그렇다면 보고도 못 본 척하는 녀석들을 전부 내보내
인생을 걸어도 질 것 같아요
승부에 홀려버린 넌센스
1분을 깨뜨려 상식을
미래에 Say goodbye
내 마음은 에고 록
기울기 45도인 넌센스
노하우 부숴 매너리즘을
내일에 바이 바이 바이
아첨해대는 그 모습
구역질이 날 것 같아
시니컬한 시선의 비
오늘도 두 눈을 닫는 척
1\xA02\xA03 퍽 유`},1360:{title:`Just Be Friends`,nicoUrl:`http://www.nicovideo.jp/watch/sm7528841`,original:`Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends Just be friends…
浮かんだんだ　昨日の朝　早くに
割れたグラス　かき集めるような
これは一体なんだろう
切った指からしたたる滴
僕らはこんなことしたかったのかな
分かってたよ　心の奥底では
最も辛い　選択がベスト
それを拒む自己愛と
結果自家撞着の繰り返し
僕はいつになれば言えるのかな
緩やかに朽ちてゆくこの世界で
足掻く僕の唯一の活路
色褪せた君の　微笑み刻んで
栓を抜いた
声を枯らして叫んだ
反響　残響
空しく響く
外された鎖の　その先は
なにひとつ残ってやしないけど
ふたりを重ねてた偶然
暗転　断線
儚く千々に
所詮こんなものさ　呟いた
枯れた頬に伝う誰かの涙
All we gotta do　Just be friends
It's time to say goodbye Just be friends
All we gotta do　Just be friends
Just be friends Just be friends…
気づいたんだ　昨日の　凪いだ夜に
落ちた花弁　拾い上げたとして
また咲き戻ることはない
そう手の平の上の小さな死
僕らの時間は止まったまま
思い出すよ　初めて会った季節を
君の優しく微笑む顔を
今を過去に押しやって
二人傷つく限り傷ついた
僕らの心は棘だらけだ
重苦しく続くこの関係で
悲しい程　変わらない心
愛してるのに　離れがたいのに
僕が言わなきゃ
心に土砂降りの雨が
呆然　竦然
視界も煙る
覚悟してた筈の　その痛み
それでも貫かれるこの体
ふたりを繋いでた絆
綻び　解け　日常に消えてく
さよなら愛した人　ここまでだ
もう振り向かないで歩き出すんだ
一度だけ　一度だけ
願いが叶うのならば
何度でも生まれ変わって
あの日の君に逢いに行くよ
声を枯らして叫んだ
反響　残響
空しく響く
外された鎖の　その先は
なにひとつ残ってやしないけど
ふたりを繋いでた絆
綻び　解け　日常に消えてく
さよなら愛した人　ここまでだ
もう振り向かないで歩き出すんだ
これでおしまいさ
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends`,korean:`Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends Just be friends…
떠올랐어 어제 아침 일찍
깨진 유리조각을 긁어모으듯이
이건 대체 뭘까
베인 손가락으로부터 떨어지는 물방울
우리는 이런 걸 하고 싶었던 걸까
알고 있었어 마음속으로는
가장 힘든 선택이 베스트
그것을 거부하는 자기애와
결과 자가당착의 되풀이
나는 언제가 되면 말할 수 있는 걸까
서서히 썩어가는 이 세계에서
발버둥치는 나의 유일한 활로
빛바랜 너의 미소를 새기고
마개를 뽑았어
목이 쉬도록 외쳤어
반향 잔향
공허하게 울려
풀린 사슬의 끝에는
무엇 하나 남아있지 않지만
두 사람을 겹쳐주던 우연
암전 단선
덧없이 조각나
어차피 이런 거라며 중얼거렸어
메마른 뺨에 흐르는 누군가의 눈물
All we gotta do　Just be friends
It's time to say goodbye Just be friends
All we gotta do　Just be friends
Just be friends Just be friends…
깨달았어 어제의 고요한 밤에
떨어진 꽃잎을 다시 줍는다고 해서
다시 피어나는 일은 없어
그런 손바닥 위의 작은 죽음
우리들의 시간은 멈춘 채로
다시 떠올려 처음으로 만난 계절을
너의 상냥하게 미소짓는 얼굴을
지금을 과거로 밀어내고
두 사람은 상처입을 만큼 상처입었어
우리들의 마음은 가시투성이야
답답하게 계속되는 이 관계에서
슬플 정도로 변하지 않는 마음
사랑하고 있는데 떠나기 힘든데
내가 말해야만 해
마음에 퍼붓는 비가
망연 송연
시야도 흐릿해져
각오했을 터인 그 아픔
그래도 꿰뚫리게 되는 이 몸
두 사람을 연결하던 인연
벌어져 풀려 일상으로 사라져가
안녕 사랑했던 사람 여기까지야
이제 돌아보지 말고 걸어가는 거야
딱 한 번만 딱 한 번만
소원이 이뤄진다면
몇 번이라도 다시 태어나서
그 날의 너를 만나러 갈게
목이 쉬도록 외쳤어
반향 잔향
공허하게 울려
풀린 사슬의 끝에는
무엇 하나 남아있지 않지만
두 사람을 연결하던 인연
벌어져 풀려 일상으로 사라져가
안녕 사랑했던 사람 여기까지야
이제 돌아보지 말고 걸어가는 거야
이걸로 끝이야
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends All we gotta do
Just be friends It's time to say goodbye
Just be friends`},416174:{title:`バグ`,nicoUrl:`http://www.nicovideo.jp/watch/sm40676162`,original:`迷子　迷子　真っ只中　さあ
パ　パ　パラ　パーラノーイ「ア」
ギコ　ギコ　MY HEART ココロ 剪定
パ　パ　パラ　パーラノーイ「ア」
退路　退路　断った絡まった
パ　パ　パラ　パーラノーイ「ア」
SAD　SAD　突っ伏して「 カラ 」
ぱ　ぱ　ぱ　 La 　ぱーらのーい「ド」
さあ　バ　バ　バグさ　バグバグ
タ　タ　タグ　才能のタグ
もう　ハ　ハ　剥グ　感情は剥グ
発症「クルシイ」は　嫌嫌嫌　嫌嫌嫌
まあ！絶叫な感情落下　パッパラノーイ「ア」
溺れ声上げては　ぐるぐる
まあ！絶体絶命落下　やったラ滅多ラ
沈めユメユメ　嫌嫌嫌
さあ　バ　バ　バグさ　バグバグ
的ハズレズレ　慈愛　嫌嫌
さあ　バ　バ　バグさ　バグバグ
解答 こたえ 絶え絶え　嫌嫌嫌　嫌嫌嫌
狂　狂　ぱっ　かーん　警報　待って無理　ぐるぐる　せーので回れ (狂　狂　狂　狂)
ｱｱｱｱ　ぱっ　かーん　警報　やっぱ無理　ぐるぐる　あんよに鎖 (狂　狂　狂　狂)
エンドレス病み…？
抱っこ　抱っこ　いらない子だ
パ　パ　パラ　パーラノーイ「ア」
いい子　いい子　「頑張れ」の氾濫
アドミニストレイター　嗚呼
バ　バ　バグさ　バグバグ
ラ　ラ　ラグ　ランタイム　ラグ
ロ　ロ　ログ　反抗のログ
バ　バ　バグ　ぱ　ぱ　ぱ　La　ぱ　ぱ
パーラノーイ「ア」
ぱ　パーラノーイ「ア」
ぱ　パーラノーイ「ア」　嫌嫌
さあ　絶叫な感情落下　パッパラノーイ「ア」
左　右　行方も　ぐるぐる　悲惨
限界脳狂っちゃって　やったラ滅多ラ
ヤミ迷え酔え　イナイイナイばあ　イナイイナイ✖️点
絶叫な感情落下　パッパラノーイ「ア」
溺れ声上げては　ぐるぐる
まあ！絶体絶命落下　やったラ滅多ラ
凍え枯れ果て　嫌嫌嫌
さあ　バ　バ　バグさ　バグバグ
爛れ荒れ荒れ　悲哀　嫌嫌
さあ　バ　バ　バグさ　バグバグ
暗闇 クロ マミレ理性　嫌嫌嫌　今今今　嫌嫌嫌嫌嫌嫌嫌嫌嫌`,korean:`미아 미아 한가운데에서, 자
파 파 파라 파라노이「아」
삐걱 삐걱 MY HEART 마음 가지치기
파 파 파라 파라노이「아」
퇴로 퇴로 끊었어 뒤얽혔어
파 파 파라 파라노이「아」
SAD SAD 엎드려서 「 텅 빔 」
파 파 파 La 파라노이「아」
자, 버 버 버그야, 버그버그
태 태 태그 재능의 태그
이제 버 버 벗겨내, 감정은 벗겨내
발병 「괴로워」는 싫어싫어싫어 싫어싫어싫어
뭐! 절규하는 감정 낙하 팟파라노이「아」
빠진 목소리를 들어올리고 빙글빙글
뭐! 절체절명 낙하, 마구잡이로
가라앉아라 꿈 꿈, 싫어싫어싫어
자, 버 버 버그야, 버그버그
과녁을 벗어나, 자애, 싫어싫어
자, 버 버 버그야, 버그버그
아슬아슬한 해답 대답 싫어싫어싫어 싫어싫어싫어
미쳐 미쳐 퍼엉, 경보, 잠깐 무리야, 빙글빙글, 둘 셋에 돌아 (미쳐 미쳐 미쳐 미쳐)
아아아 퍼엉, 경보, 역시 무리야, 빙글빙글, 걸음마에 사슬 (미쳐 미쳐 미쳐 미쳐)
끝이 없는 아픔…?
안겨 안겨, 필요없는 아이야
파 파 파라 파라노이「아」
착한 아이, 착한 아이 「힘내라」의 범람
어드미니스트레이터 아아
버 버 버그야, 버그버그
래 래 랙 런타임 랙
로 로 로그 반항의 로그
버 버 버그 파 파 파 La 파 파
파라노이「아」
파 파라노이「아」
파 파라노이「아」싫어싫어
자! 절규하는 감정 낙하 팟파라노이「아」
왼쪽 오른쪽 행방도 빙글빙글, 비참
한계인 뇌가 미쳐버려, 마구잡이로
어둠을 헤매며 취해, 없다 없다 까꿍, 없다 없다 ✖️점
절규하는 감정 낙하 팟파라노이「아」
빠진 목소리를 들어올리고 빙글빙글
뭐! 절체절명 낙하, 마구잡이로
얼어 말라 비틀어져 싫어싫어싫어
자, 버 버 버그야, 버그버그
무르고 거칠어져, 비애, 싫어싫어
자, 버 버 버그야, 버그버그
어둠으로 뒤덮인 이성 싫어싫어싫어 지금지금지금 싫어싫어싫어싫어싫어싫어싫어싫어싫어`},500519:{title:`ラビットホール`,nicoUrl:`http://www.nicovideo.jp/watch/sm42224358`,original:`死ぬまでピュアピュアやってんのん？
Love, bluh bluh bluh
ラブと超ライク　パーティションはない、ない
きみだけが特別じゃないんだ
反省とかあたしに求められても…
ほんと病んだり勘違いしないで　で？で？で？
どうしてなんで期待の戸締まり忘れるの？
最初にあれほどやめときなって伝えたじゃん
お純情様、あちらが出口ですが…
やっぱ帰りたくない…ですか？
ホップステップ　う～、ワンモアチャンス！
もうやっぱアピってラビったらいいじゃん
POPな愛撫　謳ったらいいじゃん
みっともないから嫉妬仕舞いな
発火しちゃうとかくっそだせえな
淋しくなったら誰でもいいじゃん　埋まればいいじゃん
嫌嫌愛して生きたくなって　死ぬまでピュアピュアやってんのん？
やっぱアピってラビったらいいじゃん
BADなダンス　腫魔ったらいいじゃん
やっぱり好きとかやってられんわ
馬鹿じゃない？嗚呼くっそ鬱雑えわ
淋しくなったら誰でもいいじゃん　埋まればいいじゃん
厭厭愛して死にたくなって　こちとらフラフラやってんのん、OK？
「はーい」
Love, bluh bluh bluh
バーストからインスタントラヴァー
頭+身体がばかに絡まらあ
ゴーストならアンデッドマナー
嗚呼未だ淫ら　今際火花散らばそれがアンサー、だ
バーストからインスタントラヴァー
頭+身体がばかに絡まらあ
ゴーストならアンデッドマナー
嗚呼未だ淫ら　今際火花散らばそれがアンサー、だ
う～、ワンモアチャンス！
もうやっぱアピってラビったらいいじゃん
POPな愛撫　謳ったらいいじゃん
みっともないから嫉妬仕舞いな
発火しちゃうとかくっそだせえな
淋しくなったら誰でもいいじゃん　埋まればいいじゃん
嫌嫌愛して生きたくなって　死ぬまでピュアピュアやってんのん？
やっぱアピってラビったらいいじゃん
BADなダンス　腫魔ったらいいじゃん
やっぱり好きとかやってられんわ
馬鹿じゃない？嗚呼くっそ鬱雑えわ
淋しくなったら誰でもいいじゃん　埋まればいいじゃん
厭厭愛して死にたくなって　こちとらフラフラやってんのん
やっぱアピってラビったらいいじゃん
疾っくの疾うに終わった想いだ
みっともないとか言ってごめんな
発火したいけどもうだめなんだ
淋しくなったら誰でもいいじゃん　埋まればいいじゃん
否否愛して逝きたくなって　こちとらフラフラやってんのん、OK？
「はーい」
やあやあ　悪い子さん
まあまあ　お愛顧じゃん
さあさあ　始めるよ
もっとこの穴を愛してよ
やあやあ　悪い子さん
まあまあ　お愛顧じゃん
さあさあ　始めるよ
もっとこの穴を愛してよ
だっせ`,korean:`죽을 때까지 퓨어퓨어 할 거야?
Love, bluh bluh bluh
러브와 초 라이크, 파티션은 없어, 없어
너만 특별한 게 아니야
반성 같은 걸 나한테 요구해봤자…
진짜 앓거나 착각하지 말아줄래 래? 래? 래?
대체 왜 기대의 문을 단속하는 걸 잊어버리는 거야?
처음부터 그렇게 그만두라고 말했었잖아
순정님, 저쪽이 출구입니다만…
역시 돌아가고 싶지 않으신…가요?
홉 스텝 우~, 원 모어 찬스!
역시 이제 어필하면서 래빗하면 되잖아
POP한 애무를 구가하면 되잖아
꼴사나우니까 질투는 끝내도록 해
발화해버린다니 더럽게 멋없네
외로워지면 아무나 상관없잖아, 파묻히면 되잖아
마지못해 사랑하며 살아가고 싶어져서, 죽을 때까지 퓨어퓨어 할 거야?
역시 어필하면서 래빗하면 되잖아
BAD한 댄스에 빠져버리면 되잖아
역시 사랑 같은 건 못 해먹겠어
바보 아니야? 아아, 더럽게 귀찮네
외로워지면 아무나 상관없잖아, 파묻히면 되잖아
마지못해 사랑하며 죽고 싶어져서, 여기저기 어슬렁거리고 있어, OK?
「네ー에」
Love, bluh bluh bluh
버스트로부터 인스턴트 러버
머리+몸이 바보처럼 뒤얽혀
고스트라면 언데드 매너
아아, 아직 외설스러워, 죽기 전 불꽃이 튀면 그것이 앤서, 야
버스트로부터 인스턴트 러버
머리+몸이 바보처럼 뒤얽혀
고스트라면 언데드 매너
아아, 아직 외설스러워, 죽기 전 불꽃이 튀면 그것이 앤서, 야
우~, 원 모어 찬스!
역시 이제 어필하면서 래빗하면 되잖아
POP한 애무를 구가하면 되잖아
꼴사나우니까 질투는 끝내도록 해
발화해버린다니 더럽게 멋없네
외로워지면 아무나 상관없잖아, 파묻히면 되잖아
마지못해 사랑하며 살아가고 싶어져서, 죽을 때까지 퓨어퓨어 할 거야?
역시 어필하면서 래빗하면 되잖아
BAD한 댄스에 빠져버리면 되잖아
역시 사랑 같은 건 못 해먹겠어
바보 아니야? 아아, 더럽게 귀찮네
외로워지면 아무나 상관없잖아, 파묻히면 되잖아
마지못해 사랑하며 죽고 싶어져서, 여기저기 어슬렁거리고 있어
역시 어필하면서 래빗하면 되잖아
이미 한참 전에 끝나버린 마음이야
꼴사납다고 말해서 미안해
발화하고 싶지만 이젠 안되는 거야
외로워지면 아무나 상관없잖아, 파묻히면 되잖아
마지못해 사랑하며 죽고 싶어져서, 여기저기 어슬렁거리고 있어, OK?
「네ー에」
어이 어이, 나쁜 아이
뭐 뭐, 무승부잖아
자 자, 시작될 거야
좀 더 이 구멍을 사랑해줘
어이 어이, 나쁜 아이
뭐 뭐, 무승부잖아
자 자, 시작될 거야
좀 더 이 구멍을 사랑해줘
구려`},1890:{title:`パラジクロロベンゼン`,nicoUrl:`http://www.nicovideo.jp/watch/sm8269164`,original:`ボクは何のために歌う？
パラジクロロベンゼン
ただ意味も理解せずに歌う
パラジクロロベンゼン
そう答え求め走り出した
パラジクロロベンゼン
その先にたどり着いて何もないと知ったけど
さあ、歌いましょう　踊りましょう
パラジクロロベンゼン
さあ、喚きましょう　叫びましょう
パラジクロロベンゼン
犬も猫も牛も豚もみな
パラジクロロベンゼン
さあ、狂いましょう　眠りましょう
朽ち果てるまで　さあ
ルールがボクは嫌で
ただ縛られたくなくて
だからボクは逃げ出して
後先の事は忘れ
指図されるのが嫌で
少し悪になりたくて
深夜家を抜け出して
夜の街を走り抜け
何の為に生きるのか
ボクは野良猫に話しかけた
猫は何も答えずに
ただ見下した眼でボクを見た
飲めもしないコーヒー飲み干して
曇り空を見上げたんだ
今のボクに何が出来る？
それすらわからない
だからボクは歌い叫ぶんだ
パラジクロロベンゼン
その意味も理解せずに喚く
パラジクロロベンゼン
それでキミは満足出来るの？
パラジクロロベンゼン
掟規則破ったらキミは何か変わるの？
そう、誰でもいい　ぶちまけたい
＊＊＊＊＊＊＊＊＊＊
悪を叩く正義ふりかざす
＊＊＊＊＊＊＊＊＊＊
正義盾にストレス解消
＊＊＊＊＊＊＊＊＊＊
周り止めるボクら気付かない
愚かな行為
この歌に意味はあるの？
この詩に意味はないよ
この歌に罪はあるの？
この詩に罪はないよ
＊＊＊＊に意味はあるの？
＊＊＊＊に意味はないよ
＊＊＊＊に罪はあるの？
この歌の意味は…　＊＊＊＊
ボクはそして気付く
所詮はすべて偽善なんだと
ボクの生きる価値は何？
野良猫は水に溺れ死んだ
空になったコーヒー投げ捨てて
闇に覆われた空を見た
今のボクは何をしてる？
それすらわからない
もうなんにもわからない
そしてキミはボクを笑うんだ
パラジクロロベンゼン
そしてボクはキミを突き飛ばす
パラジクロロベンゼン
ボクは正しくてキミは違う
パラジクロロベンゼン
虚無に包まれては消える
ぼくが消え去るまで
さあ、歌いましょう　踊りましょう
パラジクロロベンゼン
さあ、笑いましょう　妬みましょう
パラジクロロベンゼン
ボクもキミも何もかも全部
＊＊＊＊＊＊＊＊＊＊
さあ、狂いましょう　眠りましょう
朽ち果てるまで　さあ`,korean:`나는 무엇을 위해서 노래해?
파라디클로로벤젠
그저 의미도 모르는 채로 노래해
파라디클로로벤젠
그렇게 해답을 추구하며 달려 나갔어
파라디클로로벤젠
그 끝에 도착해도 아무것도 없단 걸 알고 있지만
자, 노래해 봅시다 춤춰 봅시다
파라디클로로벤젠
자, 떠들어 봅시다 외쳐 봅시다
파라디클로로벤젠
개도 고양이도 소도 돼지도 함께
파라디클로로벤젠
자, 미쳐 봅시다 잠들어 봅시다
생명이 다할 때까지 자
룰이 나는 싫어서
그저 속박되고 싶지 않아서
그래서 나는 도망쳤어
앞뒤의 일은 잊어버려
지휘당하는 게 싫어서
조금 악이 되고 싶어서
심야에 집을 빠져 나가서
밤의 거리를 달려 나가
무엇을 위해서 사는 걸까
나는 도둑고양이에게 말을 걸었어
고양이는 아무런 대답 없이
그저 깔보는 눈으로 나를 봤어
마시지도 않던 커피를 마시고
구름 낀 하늘을 올려다봤어
지금의 내가 뭘 할 수 있지?
그것조차 알 수 없는걸
그래서 나는 외치며 노래해
파라디클로로벤젠
그 의미도 알지 못하고 떠들어
파라디클로로벤젠
그걸로 너는 만족하는 거야?
파라디클로로벤젠
정해진 규칙을 어기는 걸로 너는 뭔가 변하는 거야?
그래, 누구라도 좋아 털어놓고 싶어
＊＊＊＊＊＊＊＊＊＊
악을 무찌르는 정의를 내세우며
＊＊＊＊＊＊＊＊＊＊
정의를 방패삼아 스트레스 해소
＊＊＊＊＊＊＊＊＊＊
주변은 만류해 우리는 눈치 채지 못한
어리석은 행위
이 노래에 의미는 있어?
이 노래에 의미는 없어
이 노래에 죄는 있어?
이 노래에 죄는 없어
＊＊＊＊에 의미는 있어?
＊＊＊＊에 의미는 없어
＊＊＊＊에 죄는 있어?
이 노래의 의미는… ＊＊＊＊
나는 그리고 깨달아
결국 모두 위선이란 걸
내가 살아가는 가치는 뭐지?
도둑고양이는 물에 빠져 죽었어
텅 빈 커피를 던져 버리고
어둠에 뒤덮여있는 하늘을 보았어
지금의 나는 뭘 하고 있지?
그것조차 알 수 없는걸
이제 아무것도 모르겠어
그리고 너는 나를 비웃어
파라디클로로벤젠
그리고 나는 너를 밀어버리지
파라디클로로벤젠
나는 옳은 거고 너는 틀린 거야
파라디클로로벤젠
허무함에 싸인 채로 사라져
내가 사라질 때까지
자, 노래해 봅시다 춤춰 봅시다
파라디클로로벤젠
자, 웃어 봅시다 질투해 봅시다
파라디클로로벤젠
나도 너도 이것도 저것도 전부
＊＊＊＊＊＊＊＊＊＊
자, 미쳐 봅시다 잠들어 봅시다
생명이 다할 때까지 자`},150952:{title:`帝国少女`,nicoUrl:`http://www.nicovideo.jp/watch/sm30788596`,original:`Daphne ダフニー Ficus フィークス
Iris アイリス Maackia マーキア
Lythrum リスラム Myrica ミリカ
Sabia サビア Flos フロース
拝啓
僕の願いよ 未来よ 絶え間無い後悔よ
体感八度五分の夢は軈て散ってしまった
Daphne ダフニー Ficus フィークス
Iris アイリス Maackia マーキア
Lythrum リスラム Myrica ミリカ
Sabia サビア
Thymus サイマス Ribes リベス
Abelia アベリア Sedum セダム
Felicia フェリシア Ochna オクナ Lychnis リクニス
再啓
君の想いは 憂いは 回る感情論は
半径八十五分の世界に囚われた儘
本音を挿し罅割れた今日を溢れた一切に
薪を焼べて風に乗せて錆びた空を彩る
燻んだ日々を 丁寧に ていにねいに
飾った花は直ぐに枯れてく
愚鈍な僕は夢から覚めて
縋った意味も無いな
君が僕にくれた声も色も揺るぎない愛情も
二人きりの空に光った星も疾うに散ってしまった
難儀の末のモノクロの疲弊に季節は色褪せて
熱を帯びて鈍く膿んで擦れた街に零れる
荒んだ日々を 丁寧に ていにねいに
辿った先に花が咲く筈
利口な君は夢を見た儘
悟った振りで水を注いだ
木漏れ日の中に柔らかく咲いた花は
雲の上で 違う星で 夢の先で揺れてる
燻んだ日々を 丁寧に ていにねいに
飾った花は直ぐに枯れてく
愚鈍な僕は夢から覚めて
縋った意味も無いな
不毛な日々を 丁寧に ていにねいに
綴った紙に花を描いた
不遇な僕ら夢に敗れて
誓った筈も無かった事にした
Daphne ダフニー Ficus フィークス
Iris アイリス Maackia マーキア
Lythrum リスラム Myrica ミリカ
Sabia サビア
Thymus サイマス Ribes リベス
Abelia アベリア Sedum セダム
Felicia フェリシア Ochna オクナ Lychnis リクニス
Daphne ダフニー Ficus フィークス
Iris アイリス Maackia マーキア
Lythrum リスラム Myrica ミリカ
Sabia サビア
Thymus サイマス Ribes リベス
Abelia アベリア Sedum セダム
Felicia フェリシア Ochna オクナ Lychnis リクニス
Flos フロース`,korean:`Daphne Ficus
Iris Maackia
Lythrum Myrica
Sabia Flos
근계 1
내 소원아 미래야 끊임없는 후회야
체감 여덟 번 비슷한 꿈은 이윽고 흩어져버렸어
Daphne Ficus
Iris Maackia
Lythrum Myrica
Sabia
Thymus Ribes
Abelia Sedum
Felicia Ochna Lychnis
재계 2
너의 마음은 걱정은 맴도는 감정론은
반경 팔십 비슷한 세계에 사로잡힌 채로
본심을 꽂아 금이 가버린 오늘을 흘러넘친 모든 것에
장작을 지피고 바람에 실어 녹슨 하늘을 물들여
그을린 날들을 신중하게
장식했던 꽃은 바로 말라가고
아둔한 나는 꿈에서 깨어나
매달렸던 의미도 없네
네가 나에게 준 목소리도 색도 흔들림 없는 애정도
두 사람만의 하늘에서 빛나던 별도 이미 저물어버렸어
고생 끝의 단색 피폐에 계절은 빛을 잃고
열을 띄고서 느리게 곪아 닳아버린 거리에 넘쳐흘러
사나운 날들을 신중하게
찾아간 그 끝에 꽃이 피어날 거야
영리한 너는 꿈을 꾸는 채로
깨달은 척을 하며 물을 부었어
나뭇잎 사이로 비치는 햇빛 속 포근하게 피어난 꽃은
구름 위에서 다른 별에서 꿈 앞에서 흔들리고 있어
그을린 날들을 신중하게
장식했던 꽃은 바로 말라가고
아둔한 나는 꿈에서 깨어나
매달렸던 의미도 없네
헛된 날들을 신중하게
이어 덧댄 종이에 꽃을 그렸어
불우한 우리들은 꿈에 패배하고서
맹세했던 것도 없던 걸로 했어
Daphne Ficus
Iris Maackia
Lythrum Myrica
Sabia
Thymus Ribes
Abelia Sedum
Felicia Ochna Lychnis
Daphne Ficus
Iris Maackia
Lythrum Myrica
Sabia
Thymus Ribes
Abelia Sedum
Felicia Ochna Lychnis
Flos`},197929:{title:`少女レイ`,nicoUrl:`http://www.nicovideo.jp/watch/sm33546451`,original:`本能が狂い始める 追い詰められたハツカネズミ
今、絶望の淵に立って 踏切へと飛び出した
そう 君は友達 僕の手を掴めよ
そう 君は独りさ 居場所なんて無いだろ
二人きりこの儘 愛し合えるさ―。
繰り返す
フラッシュバック・蝉の声・二度とは帰らぬ君
永遠に千切れてく お揃いのキーホルダー
夏が消し去った 白い肌の少女に
哀しい程 とり憑かれて仕舞いたい
本性が暴れ始める 九月のスタート 告げるチャイム
次の標的に置かれた花瓶 仕掛けたのは僕だった
そう 君が悪いんだよ 僕だけを見ててよ
そう 君の苦しみ 助けが欲しいだろ
溺れてく其の手に そっと 口吻 kiss をした―。
薄笑いの獣たち その心晴れるまで
爪を突き立てる 不揃いのスカート
夏の静寂を切り裂くような悲鳴が
谺する教室の窓には青空
そう 君は友達 僕の手を掴めよ
そう 君が居なくちゃ 居場所なんて無いんだよ
透き通った世界で 愛し合えたら―。
繰り返す
フラッシュバック・蝉の声・二度とは帰らぬ君
永遠に千切れてく お揃いのキーホルダー
夏が消し去った 白い肌の少女に
哀しい程 とり憑かれて仕舞いたい
透明な君は 僕を指差してた―。`,korean:`본능이 미치기 시작해 막다른 곳에 몰아 넣어진 생쥐
지금, 절망의 구렁에 서서 건널목을 향해 뛰쳐나갔어
그래 너는 친구 내 손을 잡아
그래 너는 혼자야 있을 곳도 없잖아
단둘이서 이대로 서로 사랑하는 거야.
되풀이되는
플래시백・매미소리・두 번 다신 돌아오지 않을 너
영원히 찢어져가는 같이 맞췄던 키홀더
여름이 사라지게 한 하얀 피부의 소녀에게
서글플 정도로 사로잡히고 싶어
본성이 날뛰기 시작해 구월의 시작을 알리는 종소리
다음 표적으로 놓인 꽃병 준비한 건 나였어
그래 네가 나쁜 거야 나만을 바라봐줘
그래 너의 고통 도움을 바라고 있잖아
빠져가는 그 손에 살며시 입을 갖다 댔어―. kiss
엷게 웃는 동물들 그 마음이 풀릴 때까지
손톱으로 할퀴어대 고르지 않은 스커트
여름의 정적을 베어 가르는 듯한 비명이
메아리치는 교실의 창문에는 푸른 하늘
그래 너는 친구 내 손을 잡아
그래 네가 없으면 있을 곳은 없어
투명한 세계에서 함께 사랑한다면―.
되풀이되는
플래시백・매미소리・두 번 다신 돌아오지 않을 너
영원히 찢어져가는 같이 맞췄던 키홀더
여름이 사라지게 한 하얀 피부의 소녀에게
서글플 정도로 사로잡히고 싶어
투명한 너는 나를 가리켰어―.`},38916:{title:`妄想税`,nicoUrl:`http://www.nicovideo.jp/watch/sm21764582`,original:`あの子もいいな　あの子もいいな
頭の中で　イイコトしてる
あなたはそれで満足ですか？
叶えたいとは思いませんか？
あの子でいいや　あの子でいいや
妥協大好き　飲む針千本
あなたはそれで満足ですか？
叶えたいとは思いませんか？
納めましょう妄想税
皆様の暮らしを豊かにするために
叶えたいを現実に
今、未来を買い戻せ
アレしたい病も　欲しがりも
さぁ、痛い のその向こうへ
そう、汚い妄想は 汚いお金で　解決させましょう
明日はきっと　明日はきっと
僕が世界の中心なので
あなたはそれで満足ですか？
叶えたいとは思いませんか？
あなたのための　あなたのための
愛しき制度　優しい義務化
満足ですが、中には「NO!」と声を荒げる
馬鹿も居るのです
納めましょう妄想税
皆様の暮らしを豊かにするために
叶わないよ　払わなきゃ
ほら"したい分"を借り入れろ
ほろ苦いもんだ　現実は
さぁ、痛いのその向こうへ
そう、汚い妄想は 汚いお金で　解決させましょう
君が願うことも　君が想う人も
君が憎む過去も　思い通りだよ
君が欲しい顔も　君が欲しい胸も
払えば叶うので「約束だよ」
納めましょう妄想税
我々の暮らしを豊かにするために
叶えたいを現実に
今、未来を買い戻せ
アレしたい病も　欲しがりも
さぁ、痛い のその向こうへ
叶わないよ　払ったって
全部Lieさ　大嘘だ
どうも39ました　もういいよ
この紙切れは　僕のもんだ
そう、汚い妄想は 汚いお金で　解決させましょう`,korean:`저 아이도 좋고 저 아이도 좋다며
머릿속에서 좋은 일을 하는
당신은 그걸로 만족하십니까?
이루고 싶다고는 생각하지 않나요?
저 아이면 좋겠고 저 아이도 좋겠어
타협을 좋아해서 삼킨 바늘 천개
당신은 그걸로 만족하십니까?
이루고 싶다고는 생각하지 않나요?
거둬들일게요, 망상세
여러분의 삶을 풍요롭게 만들기 위해
이루고 싶은 것들을 현실로
지금, 미래를 되사보세요
제멋대로인 버릇도 원하는 것도
자, 아픔의 그 너머에
그래, 더러운 망상은 더러운 돈으로 해결하세요
내일은 반드시 내일은 반드시
내가 세상의 중심이 될테니
당신은 그걸로 만족하십니까?
이루고 싶다고는 생각하지 않나요?
당신을 위한 당신을 위한
사랑스런 제도 상냥하게 의무화
만족합니다만, 그 중에는「NO!」라고 목소리를 높인
바보도 있었죠
거둬들일게요, 망상세
여러분의 삶을 풍요롭게 만들기 위해
이루어지지 않아요 돈을 내지 않으면
자, "원하는 만큼"을 빌리세요
씁쓸한 거야 현실은
자, 아픔의 그 너머에
그래, 더러운 망상은 더러운 돈으로 해결하세요
당신이 바랐던 것들도, 당신이 생각한 사람도
당신이 미워했던 과거도 생각대로 될 수 있어요
당신이 원하는 얼굴도, 당신이 원하는 가슴도
돈을 내면 이루어져 「약속이니까요」
거둬들일게요, 망상세
우리들의 삶을 풍요롭게 만들기 위해
이루고 싶은 것들을 현실로
지금, 미래를 되사보세요
제멋대로인 버릇도 원하는 것도
자, 아픔의 그 너머에
이뤄지지 않아, 돈을 내봤자
전부 Lie야, 전부 거짓말이라고
정말 고마웠어, 이제는 됐어
이 종이 조각들은 다 내거야
그래, 더러운 망상은 더러운 돈으로 해결해`},7801:{title:`Calc.`,nicoUrl:`http://www.nicovideo.jp/watch/sm12050471`,original:`すれ違いは結局運命で
全ては筋書き通りだって
悲しみを紛らわせるほど
僕は強くないから
弾き出した答えの全てが
一つ二つ犠牲を伴って
また一歩踏み出す勇気を
奪い取ってゆく
いつか君に捧げた歌
今じゃ哀しいだけの愛の歌
風に吹かれ飛んでゆけ
僕らが出会えたあの夏の日まで
巡り会いも結局運命で
全ては筋書き通りだって
都合良く考えられたら
寂しくはないのかな
弾き出した答えの全てが
一つ二つ矛盾を伴って
向こう側へと続く道を
消し去ってゆく
いつか君に捧げた歌
今じゃ哀しいだけの愛の歌
風に吹かれ飛んでゆけ
僕らが出会えたあの夏の日まで
過去も未来も無くなれば
僕も自由に飛び立てるかな
感情一つ消せるのなら
「好き」を消せば楽になれるかな
君の耳を、目を、心を
通り抜けたモノ全てを
いつか知ることが出来たら
次はちゃんと君を愛せるかな`,korean:`엇갈리는 건 결국 운명이고
모든 것은 짜여진 각본대로라며
슬픔을 달랠 수 있을 정도로
난 강하지 않으니까
이끌어낸 답의 모든 것이
하나 둘 희생을 요구하고
다시 한 걸음 내딛을 용기를
빼앗아가고 있어
언젠가 너에게 바쳤던 노래
지금은 서글플 뿐인 사랑의 노래
바람에 휘날려 날아가라
우리들이 만났던 그 여름날까지
만나는 것도 결국 운명이고
모든 것은 짜여진 각본대로라며
속 편하게 생각할 수 있다면
외롭지는 않으려나
이끌어낸 답의 모든 것이
하나 둘 모순을 품고서
건너편으로 이어지는 길을
없애고 있어
언젠가 너에게 바쳤던 노래
지금은 서글플 뿐인 사랑의 노래
바람에 휘날려 날아가라
우리들이 만났던 그 여름날까지
과거도 미래도 없어진다면
나도 자유롭게 날아오를 수 있을까
감정을 하나 지울 수 있다면
「사랑」을 없앤다면 편해질 수 있을까
너의 귀를, 눈을, 마음을
스쳐지나나간 것들 전부를
언젠가 알 수 있게 된다면
다음엔 제대로 너를 사랑할 테니까`},18479:{title:`独りんぼエンヴィー`,nicoUrl:`http://www.nicovideo.jp/watch/sm19466301`,original:`悪戯は　知らん顔で
言い訳は　涙を使って
寂しいな　遊びたいな
蜂蜜みたいに　どろどろ
あなたにも　あなたにも
私はさ　必要ないでしょ
世の中に　けんもほろろ
楽しそうな　お祭りね
さあ
あんよ　あんよ　こっちおいで
手を叩いて　歩け　らったった
嫌んよ　嫌んよ　そっぽ向いて
今日も私は　悪い子　要らん子
夢見ては　極彩色
覚めて見る　ドス黒い両手
私だけ　劈く
楽しそうな　歌声ね
さあ
今夜　今夜　あの場所へ
皆で行こう　走れ　らったった
良いな　良いな　羨めば
楽しく踊る　気ままな知らぬ子
いちにのさんしで　かくれんぼ
ひろくん　はるちゃん　みつけた
いきをきらしては　おにごっこ
きみに　つかまっちゃった
さあ
あんよ　あんよ　こっちおいで
手を叩いて　歩け　らったった
震える一歩　踏み出して
独りに　ばいばい
ねぇ
愛よ　愛よ　こっちおいで
手を開いて　触れる　あっちっち
良いの？　良いの？　目を明けた
今日も明日も　みんなと遊ぼう`,korean:`장난을 모르는 얼굴로
변명은 눈물을 이용해서
쓸쓸한 걸 놀고 싶은 걸
벌꿀과 같이 질척질척
당신에게도 당신에게도
나 같은 건 필요 없잖아
세상 속에 너무도 쓸쓸히
즐거워 보이는 축제네
자
한 발 한 발씩 이리 와
손뼉을 치며 걸어봐 랏탓타
싫어 싫어 외면하며
오늘도 나는 나쁜 아이 필요없는 아이
꿈을 꿀 때는 극채색
깨어나서 본 시커먼 양손
나만이 먹먹한
즐거워 보이는 노랫소리네
자
오늘밤 오늘밤 저곳으로
모두 가자 달려봐 랏탓타
좋겠네 좋겠네 부러워하면
즐겁게 춤추는 제멋대로인 모르는 아이
하나 둘 셋 으로 숨바꼭질
히로군 하루양 찾았다
숨이 끊어질 듯한 숨바꼭질
너에게 잡혀버렸어
자
한 발 한 발씩 이리 와
손뼉을 치며 걸어봐 랏탓타
흔들리는 한 걸음 내딛고서
외톨이에게 바이바이
저기
사랑아 사랑아 이리 와
손을 펴고서 닿아 앗칫치
괜찮아? 괜찮아? 눈을 뜨면
오늘도 내일도 모두 함께 놀자`},1949:{title:`右肩の蝶`,nicoUrl:`http://www.nicovideo.jp/watch/sm6928368`,original:`（右肩に紫蝶々　キスをしたこの部屋の隅で
切ないと云う感情を知る　響くピアノ…）
不協和音
右肩に紫蝶々　キスをしたこの部屋の隅で
切ないと云う感情を知る　響くピアノ　不協和音
悪い夢にうなされた私を早く起こして
どんなことでも始まりは些細なことでしょう？
どこがいいかなんて　聞かれても困る
綺麗な夜に惑わされたまま行方不明だから
長いまつげ　三日月アイラインまぶたに乗せて　光るリップ
右肩に紫蝶々　キスをしたこの部屋の隅で
切ないと云う感情を知る　響くピアノ　不協和音
雨の中で濡れた　髪が異常に冷たくて
寂しさをトイレに吐き出して震えて待ってる
追いかけては逃げるからそれ以上で返して
真剣だから笑うと痛い目に遭うよいい？
赤い爪と　安物の指輪　傷付く度増えるピアス
抱き寄せて　歪んだ体　埋めるのはあなたしかいない
そうでしょう？　わかってるくせに　境界線とっくに越えてる
後悔は死ぬほどしてる　その分だけ快感を呼び覚ます
狂いだした私を止めて　一瞬でラクにしてよ
傷口から溶け出したものは　愛情それとも　Ah…
後悔は死ぬほどしてる　その分だけ快感を呼び覚ます
狂いだした　私を止めて　一瞬でラクにしてよ
抱き寄せて　歪んだ体　埋めるのはあなたしかいない
そうでしょう？　わかってるくせに　境界線とっくに越えてる
右肩に紫蝶々　キスをしたこの部屋の隅で
切ないと云う感情を知る　響くピアノ　不協和音
右肩に紫蝶々　（キスをしたこの部屋の隅で）
切ないという感情を知る　（響くピアノ）
不協和音`,korean:`(오른 어깨의 보랏빛 나비 키스를 했던 이 방 한 구석에서
애절함이란 감정을 알고 울려 퍼지는 피아노…)
불협화음
오른 어깨의 보랏빛 나비 키스를 했던 이 방 한 구석에서
애절함이란 감정을 알고 울려 퍼지는 피아노 불협화음
나쁜 꿈에 시달리고 있는 나를 어서 깨워줘
어떤 일이든지 시작은 사소한 거잖아?
어디가 좋냐는 질문을 들어도 곤란해
아름다운 밤에 현혹된 채로 행방불명 중이니까
긴 속눈썹 초승달 모양의 아이라인을 눈 위에 얹고서 빛나는 입술
오른 어깨의 보랏빛 나비 키스를 했던 이 방 한 구석에서
애절함이란 감정을 알고 울려 퍼지는 피아노 불협화음
빗속에서 젖은 머리가 이상하게 차가워서
외로움을 화장실에 토해내고 떨며 기다리고 있어
뒤쫓아가면 도망칠 테니까 그 이상으로 돌려줘
진심이니까 웃으면 따끔한 맛 좀 볼 줄 알아, 알겠어?
붉은 손톱과 싸구려 반지 상처받을 때마다 늘어나는 피어스
끌어안아줘 뒤틀린 몸을 채울 수 있는 건 너밖에 없어
그렇지? 알고 있으면서 이미 경계선을 넘어있어
후회는 죽을 만큼 하고 있어 그만큼 쾌감을 불러와
미쳐가고 있는 나를 멈춰줘 단숨에 편하게 해줘
상처로부터 흘러나온 건 애정 혹은 Ah…
후회는 죽을 만큼 하고 있어 그만큼 쾌감을 불러와
미쳐가고 있는 나를 멈춰줘 단숨에 편하게 해줘
끌어안아줘 뒤틀린 몸을 채울 수 있는 건 너밖에 없어
그렇지? 알고 있으면서 이미 경계선을 넘어있어
오른 어깨의 보랏빛 나비 키스를 했던 이 방 한 구석에서
애절함이란 감정을 알고 울려 퍼지는 피아노 불협화음
오른 어깨의 보랏빛 나비 (키스를 했던 이 방 한 구석에서)
애절함이란 감정을 알고 (울려 퍼지는 피아노)
불협화음`},13615:{title:`地球最後の告白を`,nicoUrl:`http://www.nicovideo.jp/watch/sm18198019`,original:`そして君が﻿知らずに 幸せな灰になった後で
僕は今更 君が好きだって
「大人になりたくないよ」　なんて大人ぶってさ
駆けた　少年の日
どうやら僕に訪れた　悪戯は
相当タチの悪い　不老不死のおせっかい
神様ステキな　プレゼントをありがとう
なんて　到底　的外れな
幼い冗談の奥に　大事に隠した
片思いは　察してくれないんだ
追い越してく 戻れない憧憬
好きな人に さよならを
いつか見た夕焼けは あんなにキレイだったのに
恋なんて呼ぶには﻿穢れすぎてしまったよ
そして君が﻿知らずに 幸せな灰になった後で
僕は今更 君が好きだったって気付いたよ
百年前の同じ日に　君のおばあちゃんは
同じ事を言ったんだ
君の孫の曾孫の　その最期に
僕はまた一人になる
移ろってく﻿メトロポリスと
君の名に﻿花束を
いつか見た夕焼けは あんなにキレイだったのに
恋なんて呼ぶには﻿穢れすぎてしまったよ
そして﻿血が流れて﻿世界が灰になった後で
僕は今でも﻿ふいに君を思い出すんだ
誰もいない﻿枯れた世界で
悪戯の﻿意味を知ったよ
臆病でも今なら言えるんだ
地球最後の告白を
いつか見た夕焼けは あんなにキレイだったのに
恋なんて呼ぶには﻿遠回りしすぎたよ
そして﻿何もかもが﻿手遅れの灰になった後で
僕は今更﻿君が好きだって
君が好きだったって言えたよ`,korean:`그리고 네가 모르는 사이 행복한 재가 된 뒤에
나는 이제 와서 너를 좋아한다며
「어른이 되고 싶지 않아」 라며 어른스럽게 말해
달려왔던 소년의 하루
아무래도 나를 찾아온 나쁜 장난은
상당히 질 나쁜 불로불사의 쓸데없는 참견
신이시여 멋진 프레젠트 감사합니다
라며 결국 빗나간
유치한 농담 속에 소중하게 숨겨둔
짝사랑은 헤아려주지 않았어
앞질러 가버려 돌아오지 않는 동경
좋아하는 사람에게 작별인사를
언젠가 봤던 저녁노을은 그렇게나 아름다웠는데
사랑이라 부르기에는 더럽혀져버리고 말았어
그리고 네가 모르는 사이 행복한 재가 된 뒤에
나는 이제 와서 너를 좋아했었다는 걸 깨달았어
백 년 전의 같은 날에 네 할머니는
같은 것들을 말했어
네 손자의 증손자의 그 마지막에
나는 다시 혼자가 돼
변해가는 메트로폴리스와
너의 이름에 꽃다발을
언젠가 봤던 저녁노을은 그렇게나 아름다웠는데
사랑이라 부르기에는 더럽혀져버리고 말았어
그리고 피가 흘러 내려 세상이 재가 된 뒤에
나는 아직도 갑자기 네가 떠오르고는 해
아무도 없는 메마른 세상에서
나쁜 장난의 의미를 알았어
겁쟁이라도 지금이라면 말할 수 있어
지구 최후의 고백을
언젠가 봤던 저녁노을은 그렇게나 아름다웠는데
사랑이라 부르기에는 멀리 돌아와버렸어
그리고 모든 것이 손쓸 수 없는 재가 된 뒤에
나는 이제야 너를 좋아한다고
너를 좋아했다고 말할 수 있어`},7319:{title:`1925`,nicoUrl:`http://www.nicovideo.jp/watch/sm8430328`,original:`いたいけなモーション　振り切れるテンション
意外、意外　いけるものね
繰り返す問答　答えなら無用
嫌い、嫌い縛らないで
ひとりぼっちの「ぼっち」を押すの
やめて、よしての妄想で
買えないものなどないのです
転じて言えば何物にも
値段をつけて売るのです
尊徳の感情はないの
ホンノリと少々　チラミセの本性
ズルい、ズルい可愛くない
それならばこうしよう　ズルムケの本性
臭い、臭い　はしたないわ
間違い探しのペアルック
あれとこれとそれとどれ
飽きたらガムを捨てるように
新たな恋を探す道理
パズルの凸凹意外にも
誰とでもハマるようだ
降りしきる雨の中　止まるべき錨を捨て
人生は「コウカイ」という名の船旅だ
遮るものをあげるならば
心と道徳、法律か
お高い壁も遠回りを
したならば ほら
「こんにちは」 1
「アイ」とはなんぞと問われれば
それは「ワタシ」と答えようぞ
ひび割れしにくいだけなので、
ダイヤなどいらないのです`,korean:`순진무구한 모션 높이 치솟는 텐션
의외로, 의외로 할 만하네
되풀이하는 문답 답이라면 필요 없어
싫어, 싫어 얽매지 말아줘
외톨토리의 「작은 점」을 눌러
멈춰, 그만두라는 망상으로
살 수 없는 것 같은 건 없어요
바꿔서 말하면 무엇이든지
값을 매겨서 파는 거에요
덕을 쌓는다는 마음가짐은 없어요
희미하게 조금씩 힐끗 보이는 본성
치사해, 치사해 귀엽지 않아
그렇다면 이렇게 하자 슬쩍 드러내는 본성
구려, 구려 경망스러워
틀린 그림 찾기의 커플룩
저거랑 이거랑 그거랑 어떤 거
싫증나면 껌을 버리듯이
새로운 사랑을 찾을 뿐이야
퍼즐의 울퉁불퉁함은 의외로
누구와도 잘 맞는 것 같아
퍼부어대는 비 속 멈춰야할 닻을 버려
인생은 「후회」라는 이름의 항해야
가로막는 것들을 꼽아본다면
마음과 도덕, 법률일까
높은 벽도 빙 돌아서
가보면 자 봐
「안녕하세요」
「사랑」이란 게 뭐냐고 물어본다면
그건 「나」라고 대답해줄게
깨뜨리기 힘들 뿐이라서,
다이아몬드 같은 건 필요 없어요`},248865:{title:`ジェヘナ`,nicoUrl:`http://www.nicovideo.jp/watch/sm35507640`,original:`なあ　元気？　調子はどうだい？
ああ　もうね　そういうの辞めたんだ
うん　なんか　もう回復の見込みは無いそうなんだ
何も聞かないでくれ
後悔　値踏み　談笑会
介護　悦　共有もサレンダーだ
はい　そうです　正真正銘　僕のせいだった
よくある話
単純明快をモノにしたくて
斯くあるべきという理想を殺して
もう散々だって逃げる勇気も無い
はやく　もっと　堕ちて
「生きていたいよ」
毎夜　喉を塞ぐ透明の概要
肺を蝕む実在も
理不尽も　孤独も　恨まなくていい
それら全て意味は無いんだ
僕らは生きるしかないんだ
おい　お前　そっちはどうだい？
ああ　まだ　そんなことやってんだ
そういや　付き合ってた子とはどうなったんだ？
何も言わないでくれ
将来　妬み　敗北感
ワイヤレス　首も吊れないな
はい　恐悦　大変　身に染みるお話でした
満たされたかい？
真っ黒く濁って割れた心を
アルコールで消毒して眠る
もう暗澹たる大河の水になって
もっと　もっと　もっと　もっと　堕ちて
「生きていたいよ」
毎夜　喉を掴む空気も未来も
内臓を騙る肉塊も
幸せも　宇宙も　疑わなくていい
それら全て変わらないんだ
僕らは知らなくていいんだ
「生きていたいよ」
なんでか分からないけど
「生きていたいよ」
DNAという聖書
本能も恐怖も恨まなくていい
どうせ何も変わらないんだ
「生きていたいよ」
なんの希望も無いけど
「生きていたいよ」
本能は赤く脈打つの
「生きていたいよ」
「生きてたくないよ」
本当に残念だけど
僕らは生きるしかないんだ
騙してごめんよ
言えなくてごめんよ
そして本当に悲しいけれど
苦しみだけが絆なんだ`,korean:`있지 잘 지내? 컨디션은 어때?
아아 이제 그런 건 그만뒀어
응 뭔가 이제 회복될 가망은 없다는 듯해
아무것도 묻지 말아줘
후회 평가 담소회
간병 기쁨 공유도 서렌더야
맞아 그래 틀림없이 분명 내 탓이었던
흔해빠진 이야기
단순명쾌하게 만들고 싶어서
이렇게 있어야 한다는 이상을 죽이고
이젠 엉망진창이라 도망칠 용기도 없어
어서 좀 더 떨어져
「살고 싶어」
매일 밤 목을 틀어막는 투명한 개요
폐를 좀먹는 실재도
불합리도 고독도 원망하지 않아도 돼
그것들 모두 의미는 없어
우린 살아갈 수밖에 없어
야 너 그쪽은 어때?
아아 아직 그런 일을 하고 있어
그럼 사귀던 애랑은 어떻게 됐어?
아무 말도 하지 말아줘
장래 질투 패배감
와이어리스 목도 맬 수 없어
네 감사합니다 대단히 뼈에 사무치는 이야기였습니다
만족했으려나?
새까맣게 흐려져 갈라진 마음을
알코올로 소독하고서 잠들어
이제 암담한 대하의 물이 되어
좀 더 좀 더 좀 더 좀 더 떨어져
「살고 싶어」
매일 밤 목을 움켜쥐는 공기도 미래도
내장을 속이는 고깃덩이도
행복도 우주도 의심하지 않아도 돼
그것들 모두 변하지 않아
우린 몰라도 괜찮아
「살고 싶어」
왜인지는 모르겠지만
「살고 싶어」
DNA라는 이름의 성서
본능도 공포도 원망하지 않아도 돼
어차피 아무것도 변하지 않아
「살고 싶어」
아무런 희망도 없지만
「살고 싶어」
본능은 붉게 맥박치고 있어
「살고 싶어」
「살고 싶지 않아」
정말로 유감이지만
우린 살아갈 수밖에 없어
속여서 미안해
말하지 않아서 미안해
그리고 정말 슬프지만
오직 고통만이 유대야`},153260:{title:`彗星ハネムーン`,nicoUrl:`http://www.nicovideo.jp/watch/sm30978393`,original:`キラキラ光る流星群 ＼流星群／
わたし想うわウォーアイニー ＼ウォーアイニー／
星のまにまに逃避行
嗚呼、そんなストーリーも悪くないのさ
ネオンの街からプレビュー ＼プレビュー／
月世界までウォンビーロン ＼ウォンビーロン／
あの星の名も忘れたの
満つ月の飛行
彗星ハネムーン
あなたとランデヴ
恋しているのさふたり
愛してモナムール
いっそ、ふたりきり
どっか遠くへいこうか
曖昧なエアライン
言葉はいらない
やっと出逢えたあなたと
星巡り繰り返し
目指すは宇宙の終着点さ
アハハーン　アハハーン　あははん
アハハーン　アハハーン　うぉおお
小天体のライナー
その数回転のあいだ
運命星も越えた
愛の瞬きがプレイバック
環状線が絆いだ
あなたは終点ライダー
ロマンス飛行を今
動かない信号の赤色 ＼赤色／
月世界までウォーアイニー ＼ウォーアイニー／
モスクワの海が旅の終わり
そこでお別れさ
彗星ハネムーン
あなたとランデヴ
恋しているのさふたり
愛してモナムール
由縁なんてなくても
いいよ遠くへいこうか
彗星ハネムーン
果てまでランデヴ
そうさ今だけはふたり
ねえきいてモナムール
片道切符でもいいですよ？
夜が明けたら何処へいこうか？
永久に出逢えぬあなたと
星巡り繰り返し
目指すは夢の出発点さ
アハハーン　アハハーン　あははん
アハハーン　アハハーン　うぉおお`,korean:`반짝반짝 빛나는 유성군 ＼유성군／
저는 떠올려요 워 아이 니 ＼워 아이 니／
별이 이끄는대로 도피행
아아, 그런 스토리도 나쁘지 않은걸
네온의 거리에서 프리뷰 ＼프리뷰／
달나라까지 원 비 롱 1 ＼원 비 롱／
그 별의 이름도 잊어버렸어
차오르는 달의 비행
혜성 허니문
당신과 랑데부
사랑하고 있는 거야 두 사람
사랑하고 몬 아모르 2
차라리, 둘이서만
어딘가 먼 곳으로 떠날까
애매한 에어라인
말은 필요 없어
겨우 만난 당신과
별은 맴돌고 되풀이해
목표는 우주의 종착점이야
아하하ーㅇ 아하하ーㅇ 아하항
아하하ーㅇ 아하하ーㅇ 우오오오
소천체의 라이너
그 몇 번의 회전동안
운명성도 넘었어
사랑의 깜빡거림이 플레이 백
환상선을 끊을 수 없어
당신은 종점 라이더
로맨스 비행을 지금
움직이지 않는 신호의 빨간색 ＼빨간색／
달나라까지 워 아이 니 ＼워 아이 니／
모스크바의 바다가 여행의 끝
거기서 작별이야
혜성 허니문
당신과 랑데부
사랑하고 있는 거야 둘은
사랑하고 몬 아모르
이유 따위는 없어도
좋아 먼 곳으로 떠날까
혜성 허니문
끝까지 랑데부
그래 지금만은 둘뿐
저기 들어줘 몬 아모르
편도 표라도 괜찮다구?
밤이 밝는 다면 어디로 갈까?
영원히 만나지 않는 당신과
별은 맴돌고 되풀이해
목표는 꿈의 출발점이야
아하하ーㅇ 아하하ーㅇ 아하항
아하하ーㅇ 아하하ーㅇ 우오오오`},23473:{title:`透明エレジー`,nicoUrl:`http://www.nicovideo.jp/watch/sm20132624`,original:`最上階に君が一人　揺れる影が　ずっと　ずっと
「ずっと、僕らの愛はもう見つかりはしないでしょう」
言葉を飲み込む音　息を止めた　街中に一人
暮れた夜を混ぜては　喉の奥に　今　落としてゆく
昨日の事は忘れました
明日の事も思い？出せ？なくて？
あぁ　もう　痛い　痛いなんて　声は　確かに届いてたんです
君が　「嫌い」 きらい なんて　言葉　錆付いて聞こえないや
愛？　のない？　痛い 容態 ようたい 唄も色も　まだ六十八夜の
そう、これでお別れなんだ　僕が　君に　送る
最上階から見た景色　落ちる影が　ずっと　ずっと
「ずっと僕らの声も、もう聞こえてはいないでしょう？」
言葉の錆びてく音 霧のかかる心の奥底
朝焼け色の中に 君は一人 また透けてくだけ
鼓動の音は一つ限り
閉め切った部屋の中で響く
言葉も出ない　出ないような　僕は確かにここにいたんです
君を　見ない　見ないなんて　今も染み付いて離れないよ
もう痛い　痛い 容態 ようだい 耳の奥で　まだあの日の言葉が
あぁこれでお別れなんて　そんな　君の声も
ねぇ
あの日願った言葉がもう　耳に染み込んじゃって
気持ちも切って「バイバイバイ」
何を欲しがったんだっけ？
塵も積もって　何年間　僕が　君が　僕が捨てちゃったんです
まだ　あぁ
心の暗い暗い奥の　底にほんとは隠してたんです
今じゃ遅い　遅いなんて　今更知っちゃったんだ
あぁ　もう　嫌い　嫌いなんだ　君も　僕も　全部　全部　全部
「透けて消えてなくなって」
言葉も出ない　出ないような　声が確かに響いてたんです
今も嫌い　嫌いなんて　言葉近すぎて聞こえないや
もう痛い　痛い 容態 ようだい 唄も　色も　まだ六十八夜の
そう、これでお別れなんだ　僕が　君に　送る
響く夜空に溶ける　透明哀歌`,korean:`최상층에서 너 혼자 흔들리는 그림자가 계속 계속
「계속, 우리들의 사랑은 이제 볼 수 없는 거겠지」
말을 삼키는 소리 숨을 멈춘 거리에 홀로
날이 저문 밤을 뒤섞어 목 안으로 지금 떨어뜨려
어제의 일은 잊어버렸어
내일의 일도 생각? 나지? 않아?
아아 이제 아파 아프다는 목소리는 분명히 전해졌어
네가 「싫어」 싫다는 말은 녹슬어서 들리지 않아
사랑? 이 없는? 아픈 상태 노래도 색도 아직 예순여덟 번째 밤의
그래, 이걸로 헤어지는 거야 내가 너에게 보내
최상층에서 바라본 풍경 떨어지는 그림자가 계속 계속
「계속 우리들의 목소리도, 더 이상 들리지 않겠지?」
말이 녹스는 소리 안개가 끼어있는 마음 속 깊은 곳
아침노을 빛 속에 너는 홀로 또다시 투명해져만 가고
고동소리는 한 번일 뿐
닫았던 방안에서 울려 퍼져
말도 나오지 않아 나오지 않는 듯해 나는 분명히 이곳에 있었어
너를 보지 않아 보지 않으려 해도 지금도 물들어 떨어지지 않아
이제 아파 아픈 모습 귓속에서 아직도 그 날의 말이
아아 이것으로 헤어지는 거라니 그런 너의 목소리도
저기
그 날 빌었던 말이 이미 귀에 스며들어버려서
마음을 감추며 「바이 바이 바이」
무엇을 바랬던 걸까?
먼지도 쌓이고 몇 년간 내가 네가 내가 버렸던 거야
아직 아아
마음의 어두운 어두운 구석에 사실은 숨기고 있던 거야
지금은 늦었 늦었다는 걸 이제야 알게 된 거야
아아 이젠 싫어 싫다고 너도 나도 전부 전부 전부
「투명해져 사라져버렸어」
말도 나오지 않아 나오지 않는 듯해 목소리가 분명히 울렸어
지금도 싫어 싫어한다는 말이 너무나 가까워서 들리지 않아
이제 아파 아픈 모습 노래도 색도 아직 예순여덟 번째의 밤
그래, 이걸로 헤어지는 거야 내가 너에게 보내
울려 퍼지며 밤하늘에 녹아드는 투명 엘레지`},306287:{title:`1000年生きてる`,nicoUrl:`http://www.nicovideo.jp/watch/sm37944844`,original:`あー決まった言葉垂れてまたヒューマン
ちょっと素敵な晒し者ね
はした命眺めて 全てを無視した
額縁の中で1000年生きてるのさ
知らない 偉い人が 石に文字彫って 祈って
気の狂った 誰かがホワイトを塗りたくった
ガラクタの上で くどいプロポーズを待って
あつい口づけを 交わすとき 鳴りひびくクラクション
狂ったフリでごまかしていこうぜ
骨も残らぬパパママよ
ラッタッタ 口ずさんだ歌の名を知りたくて
まつり上げては落としたヒューマン
ちょっと皮肉なオクシモロン
ねぇ 斜の斜に構えて 全てを無視した
あなたの気持ちが1000年生きてるのさ
左利きの直し方も 消えない傷のえぐり方も
恐怖って感情の消し方も忘れたらしいし
進化か 退化か 分からないが
顔も見られず殺せるらしい
荒屋の生活は 思い出すだけ 無駄らしい
狂ったフリでごまかしていこうぜ
ちょっと笑える話をしよう あっはっは
泣き腫らしたあの日とは お別れね
曲がって歩いて転げたヒューマン
ちょっと皮肉なアディショナルタイム
あなたの気持ちに賭けてみたいのさ
一生このまま尻尾の皮一枚で 繋がれた奴隷か？
喉元に噛み付く牙はまだあるかい？
残り時間の少ないヒューマン
見ててあげるわ楽しませて
生き汚く生きて 何かを創ったら
あなたの気持ちが1000年生きられる
かも
しれないから`,korean:`아ー 정해진 말을 늘어뜨리고서, 다시 휴먼
아주 멋진 구경거리네
다른 생명을 바라보며, 모든 걸 무시했어
액자 속에서 1000년 동안 살아온 거야
모르는 훌륭한 사람이, 돌에 글자를 새기며 기도하고
미쳐버린 누군가가 화이트를 마구 칠해댔어
잡동사니 위에서 느끼한 프로포즈를 기다리며
뜨거운 입맞춤을 나눌 때, 울려 퍼지던 경적
미친 척을 하며 얼버무리자
뼈도 남지 않은 아빠, 엄마야
랏탓타, 흥얼거렸던 노래의 제목을 알고 싶어서
추켜세우더니 떨어뜨리는 휴먼
조금 얄궃은 옥시모론 1
있지, 비스듬하게 자리잡고서, 모든 걸 무시했어
당신의 감정이 1000년 동안 살아온 거야
왼손잡이를 고치는 법도, 지워지지 않을 상처를 도려내는 법도
공포라는 감정을 없애는 법도 잊어버린 것 같아
진화인지 퇴화인진 모르겠지만
얼굴도 안 보고 죽일 수 있을 것 같아
폐가에서의 생활은 생각할수록 무의미한 것 같아
미친 척을 하며 얼버무리자
좀 웃기는 이야기를 하자, 아하하
울다가 눈이 부었던 그 날과는 작별이네
휘청휘청 걷다가 넘어졌던 휴먼
조금 얄궃은 어디서녈 타임
당신의 감정에 걸어보고 싶어
평생 이대로 꼬릿가죽 한 장에 얽매인 노예인 걸까?
목구멍을 물어뜯을 어금니는 아직 있어?
시간이 얼마 남지 않은, 적은 휴먼
봐줄 테니까 즐겁게 해줘
더럽게 살아가며, 무언가를 만들어낸다면
당신의 감정이 1000년은 살아남을
지도
모르니까`},18718:{title:`ギガンティックO.T.N`,nicoUrl:`http://www.nicovideo.jp/watch/sm19532707`,original:`存外　見掛け倒しな
虚勢張ってる　ロマンス
組み替えちゃって　遺伝子
オンリー　ロンリー　エマージェンシー
トゥケトゥケな　電波に乗った　感情論
僕の　アッピル*　見逃さないでよ
やだ　やだ　やだ　やだ
人間なんて　だれだって
こういうのが　好きなんだって
一人善がり　オーガズミネイション
溢れて　ドヴァ　ドヴァ
年季入りなあざとさ　「好き」の塗りたくり
決めるぜ　僕の8点　ラヴヴァリガルマンダ
膨らんじゃった　やばおぴ加減
最高潮なのをくれてやる！
好きって言葉で　嬲って
迎え撃つから君の　アイデンティティティティーン
侮らないで　夢見がちボーイ
意外とありなんだって
気付いて　妄想フラストレイション
毛頭暴走止まらない　ギガンティック
よそ見　厳禁　見てててて　ね？
3\xA02\xA01 で目覚めて　恋に落ちたりなんかして
わし掴んで　シークレット　あ、なんだ　やっぱり単純で
僕に　とって　僕が　揺るぎない　絶対王政
だからね　君　だって　僕が　大好きでしょ？
見せたげる　聖域　僕だけの　領域
息遣い　ドキドキ　優しくして　baka
山盛りな　あいうぉんちゅ
アガちゃって　恥じらっちゃって
狂っちゃえば　イージーモード
油断大敵　マジモード
ワンタッチで　リッチな　ビッチ　ドロリッチ
とろとろに溶かして　愛 need you?
誤算過ぎた　僕のエラートラップ
なめないで　ここは
限界突破　ラブゲーム
加速しちゃって　やばおぴ加減
最高超なのを見せてやれ！
駆け引き上手な　僕がルール
狙い撃ち君を　プラマイプラスで
引き返せない　二人だけの秘密
意外とありかもなんて
気付いた？　罪作りラブポーション
一切合切とめどない　ギガンティック
目移りなんて　許さない　ね？
おちんとはギガンティックO.T.Nの略称である
主に△○□×などで取り扱われており、男女兼用である
最近では取り外しが可能なものや携帯型など
ありとあらゆる種類のおちんが流通してきているが
取り外し型のおちんを取り外したまま紛失するケースも少なくないため
しっかりとロックをかけておくことをお勧めする
なお、いわゆる性的な象徴としてのおちんとは
全くの別物であるため注意が必要
また、以上の文章はすべて適当である♂
膨らんじゃった　やばおぴ加減
最高潮なのをくれてやる！
好きって言葉で　嬲って
迎え撃つから君の　アイデンティティティティーン
侮らないで　夢見がちボーイ
意外とありなんだって
気付いて　妄想フラストレイション
毛頭暴走止まらない　ギガンティック
指きり　げんまん　嘘ついたら
40口径（フォーティー）ピストル　乱れ撃ち`,korean:`의외로 보기만 그럴듯한
허세 부리는 로맨스
다시 조합한 유전자
온리 론리 이머전시
짜릿짜릿한 전파에 탄 감정론
나의 어필* 놓치지 말아줘
싫어 싫어 싫어 싫어
인간이라면 누구라도
이런 것들을 좋아한다구
혼자 만족하는 오가즈미네이션
넘쳐흘러 계속 계속
내공 담긴 악랄함에 「좋아해」를 마구 칠해
결정했어 나의 8점 러브 발라가르만다
불룩해졌어 위태로울 정도로
최고조인 걸 줘버리겠어!
좋아한다는 말로 희롱하고
맞받아칠테니까 너의 아이덴티티티틴
얕보지 말라고 상상하는 보이
의외로 실재한다구
눈치채줘 망상 프러스트레이션
조금도 폭주를 멈추지 않는 기간틱
한눈팔기 엄금 봐줘줘줘줘 응?
3\xA02\xA01에 눈을 뜨고 사랑에 빠지기도 하면서
나를 붙잡고 시크릿 아, 뭐야 역시 단순하네
나에게 있어 나는 흔들리지 않는 절대왕정
그러니까 너도 내가 정말 좋다는 거지?
보여 줄게 성역을 나만의 영역
숨결은 두근두근 상냥하게 해줘 babo
산더미 같은 아이 원 츄
들떠버려서 부끄러워져버려서
미치고 나면 이지 모드
방심은 금물 진짜 모드
원터치로 리치한 빗치 도로리치
흐물흐물하게 녹아내려서 사랑 need you?
잘못 계산한 나의 에러 트랩
핥으면 안돼 여기는
한계돌파 러브 게임
가속해버렸어 위태로울 정도로
최고조인 걸 보여달라구!
밀고 당기기를 잘하는 내가 룰
저격한 너를 플러스 마이너스 플러스로
되돌릴 수 없는 두 사람만의 비밀
의외로 있구나 라니
눈치챘어? 죄를 짓는 러브 포션
남김없이 전부 끝이 없는 기간틱
한눈팔기 같은 건 용서 못 해 응?
오친이란 기간틱 O.T.N의 약칭이다
주로 △○□× 등으로 이루어져 있으며, 남녀 겸용이다
최근에는 탈부착이 가능한 것이나 휴대형 등
다양한 종류의 오친이 유통되고 있으나
탈부착 형식의 오친을 떼어냈다가 분실하는 케이스가 적지 않으니
단단히 락을 걸어두는 것을 추천한다
또, 소위 말하는 성적인 상징으로서의 오친은
전혀 다른 물건이므로 주의가 요구된다
또한 이상의 문장은 전부 적당히 적은 것이다♂
불룩해졌어 위태로울 정도로
최고조인 걸 줘버리겠어!
좋아한다는 말로 희롱하고
맞받아칠테니까 너의 아이덴티티티틴
얕보지 말라고 상상하는 보이
의외로 실재한다구
눈치채줘 망상 프러스트레이션
조금도 폭주를 멈추지 않는 기간틱
새끼손가락 걸고 약속 거짓말하면
40구경 권총으로 쏴 줄테니까`},1358:{title:`悪ノ召使`,nicoUrl:`http://www.nicovideo.jp/watch/sm3133304`,original:`君は王女　僕は召使
運命分かつ　哀れな双子
君を守る　その為ならば
僕は悪にだってなってやる
期待の中僕らは生まれた
祝福するは教会の鐘
大人たちの勝手な都合で
僕らの未来は二つに裂けた
たとえ世界の全てが
君の敵になろうとも
僕が君を守るから
君はそこで笑っていて
君は王女　僕は召使
運命分かつ　哀れな双子
君を守る　その為ならば
僕は悪にだってなってやる
隣の国へ出かけたときに
街で見かけた緑のあの娘
その優しげな声と笑顔に
一目で僕は恋に落ちました
だけど王女があの娘のこと
消してほしいと願うなら
僕はそれに応えよう
どうして？涙が止まらない
君は王女　僕は召使
運命分かつ　狂おしき双子
「今日のおやつはブリオッシュだよ」
君は笑う　無邪気に笑う
もうすぐこの国は終わるだろう
怒れる国民たちの手で
これが報いだというのならば
僕はあえて　それに逆らおう
「ほら僕の服を貸してあげる」
「これを着てすぐお逃げなさい」
「大丈夫僕らは双子だよ」
「きっとだれにもわからないさ」
僕は王女　君は逃亡者
運命分かつ　悲しき双子
君を悪だというのならば
僕だって同じ　血が流れてる
むかしむかしあるところに
悪逆非道の王国の
頂点に君臨してた
とても可愛い僕の姉弟
ついにその時はやってきて　(たとえ世界の全てが)
終わりを告げる鐘が鳴る　(君の敵になろうとも)
民衆などには目もくれず　(僕が君を守るから)
君は私の口癖を言う　(君はどこかで笑っていて)
君は王女　僕は召使
運命分かつ　哀れな双子
君を守る　その為ならば
僕は悪にだってなってやる
もしも生まれ変われるならば
その時はまた遊んでね`,korean:`너는 왕녀 나는 하인
운명이 나눠진 불쌍한 쌍둥이
너를 지키기 위해서라면
나는 악이라도 되어주겠어
기대 속에서 우리들은 태어났어
축복하는 교회의 종소리
어른들의 제멋대로인 사정으로
우리들의 미래는 둘로 갈라졌어
비록 세계의 모든 것이
너의 적이 된다고 해도
내가 너를 지킬 테니까
너는 거기에서 웃고 있어줘
너는 왕녀 나는 하인
운명이 나눠진 불쌍한 쌍둥이
너를 지키기 위해서라면
나는 악이라도 되어주겠어
이웃나라에 갔을 때에
거리에서 발견한 녹색의 그 아가씨
그 상냥한 목소리와 웃는 얼굴에
첫눈에 저는 사랑에 빠졌습니다
하지만 왕녀가 그 아가씨를
없애줬으면 한다고 바란다면
나는 그것에 응하겠어
어째서지? 눈물이 멈추지 않아
너는 왕녀 나는 하인
운명이 나눠진 미쳐버린 쌍둥이
「오늘의 간식은 브리오슈야」
너는 웃어 천진난만하게 웃어
이제 곧 이 나라는 끝나겠지
분노한 국민들의 손에
이것이 업보라고 한다면
나는 감히 그것을 거스르겠어
「자 내 옷을 빌려줄게」
「이걸 입고 당장 도망가」
「괜찮아 우리들은 쌍둥이야」
「분명히 아무도 모를 거야」
나는 왕녀 너는 도망자
운명이 나눠진 서글픈 쌍둥이
너를 악이라고 한다면
나도 같은 피가 흐르고 있어
옛날 옛적 어느 곳에
악역비도한 왕국의
정점에 군림했던
너무나 귀여운 나의 누이
마침내 그때는 다가와 (비록 세계의 모든 것이)
끝을 알리는 종이 울려 (너의 적이 된다고 해도)
민중 따위에겐 눈도 주지 않고 (내가 너를 지킬 테니까)
너는 나의 말버릇을 말해 (너는 어딘가에서 웃고 있어줘)
너는 왕녀 나는 하인
운명이 나눠진 불쌍한 쌍둥이
너를 지키기 위해서라면
나는 악이라도 되어주겠어
만일 다시 태어날 수 있다면
그때는 다시 놀자`},150978:{title:`雨とペトラ`,nicoUrl:`http://www.nicovideo.jp/watch/sm30789907`,original:`誰かが言った　いつか空は灰になって落ちるって
妄想の世の中で　日々を喰らっている
境界線を引いてしまうのも　共感覚のせいにして
街の灯の海で　居場所を探している
何処へ行くにも　この足は退屈に染まって動かない
少しだけ先の景色が見たいだけなのにな
雨が降ったら　きっと　頬を濡らしてしまう
枯れてしまった　色ですら　愛しくなるのに
目を瞑ったら　もっと　遠く霞んでしまう
煩くなった雨の音　笑い飛ばしてくれ！
誰かが言った　いつか溜息は夜に化けて歌を歌う
妄想の世の中で　日々を喰らっている
優しい嘘をなぞったせいで　離れる声に気付かない
溶けた月が足下に落ちて　静かに揺れていた
夜が降ったら　きっと　今日を責めてしまう
満たされない 日々の底で　夢を見ているだけ
目を逸らしても　ずっと　後悔と哀の隙間
取り残されてしまう前に　手を伸ばしてくれ
雨が降ったら　きっと
湿るアスファルトを背に映して俯いた
独りぼっちで　また　明日に期待をして
雨が降ったら　きっと　頬を濡らしてしまう
枯れてしまった　色ですら　愛しくなるのに
目を瞑ったら　もっと　遠く霞んでしまう
煩くなった雨の音　笑い飛ばしてくれ！`,korean:`누군가 말했어 언젠가 하늘은 재가 되어 떨어진다고
망상의 세상 속에서 하루하루를 보내고 있어
경계선을 긋게 되어버리는 것도 공감각의 탓으로 돌리고서
거리의 등불의 바다에서 있을 곳을 찾고 있어
어디로 가려해도 이 발은 무료에 물들어 움직이지 않아
조금이라도 앞의 경치를 보고 싶었을 뿐인데 말이야
비가 오면 꼭 볼을 적셔버리게 돼
말라붙은 색들조차도 사랑스럽게 되는데
눈을 감으면 좀 더 멀리 흐릿해져버려
시끄러워진 빗소리 웃어넘겨버려!
누군가가 말했어 언젠가 탄식은 밤으로 변해 노래를 부른다고
망상의 세상 속에서 하루하루를 보내고 있어
착한 거짓말을 따라했던 탓에 떠나는 목소리를 눈치 채지 못해
녹아내린 달이 발밑에 떨어져서 조용히 흔들리고 있었어
밤이 오면 꼭 오늘을 탓해버리게 돼
충족되지 않는 날들 속에서 꿈을 꾸고 있을 뿐이야
눈을 피해 봐도 계속 후회와 슬픔 사이
남겨져버리기 전에 손을 뻗어줘
비가 오면 꼭
젖은 아스팔트를 등에 비추며 고개숙였어
나 혼자 또 다시 내일에 기대를 해
비가 오면 꼭 볼을 적셔버리게 돼
말라붙은 색들조차도 사랑스럽게 되는데
눈을 감으면 좀 더 멀리 흐릿해져버려
시끄러워진 빗소리 웃어넘겨버려!`},377317:{title:`アイデンティティ`,nicoUrl:`http://www.nicovideo.jp/watch/sm39875801`,original:`あ、ちょっと君に伝えたい
何かがあったような
けったい真逆の踊るベール
サカサマだと知って
好意とは魅惑のプログラム
ただ差し詰めここから行き着くは愛
アイデンティティ　それは嗜好のアイデンティティ
アイデンティティ　唸れ　君一人のせい
まだ捨てないで待って　それは一つ二つのデスティニー
繋げてハッピー　落ちる　流れ星と歪なあの星
重なる面影に寄り添う　そっと君に寄り添う
弾けだす視界　胸に飛び込むハート　光るあなたのアイデンティティ
難儀プライド飛び込めデンジャラス　さっと羽ばたく強気な狂気と
そんで裏切り　お涙頂戴
ランブラララto足取りデンジャラス　背後隠れた二人にフォーカス
やっと見つけた　不思議の正体
きっと恋とは真逆のプログラム
ただ差し詰めここから行き着くは
アイデンティティ　それは希望のアイデンティティ
アイデンティティ　唸れ　君一人のせい
まだ捨てないで待って　それは一つ二つのデスティニー
すぐさまハッピー　落ちる　流れ星と歪なあの星
重なる面影に寄り添う　そっと君に寄り添う
弾けだす視界　胸に飛び込むハート　刻むあなたのアイデンティティ`,korean:`아, 잠깐 너에게 전하고 싶은
뭔가 있었던 것 같아
난조, 정반대로 춤추는 베일
거꾸로란 걸 깨달아
호의라는 건 매혹의 프로그램
그저 막다른 길, 지금부터 향할 곳은 사랑
아이덴티티 그것은 기호의 아이덴티티
아이덴티티 신음해, 너 하나 때문에
아직 버리지 마, 기다려줘, 그건 한 두 개의 데스티니
이어줘 해피, 떨어지는 별똥별과 일그러진 저 별
겹쳐지는 모습에 기대, 살며시 너에게 기대
튀어나오는 시야, 가슴에 뛰어드는 하트, 빛나는 당신의 아이덴티티
성가신 프라이드, 뛰어들어 데인저러스, 잽싸게 날갯짓하는 강한 광기와
그리고 배신, 눈물을 주세요
난무 라라라 to 발걸음 데인저러스, 배후를 숨긴 두 사람에게 포커스
드디어 찾아낸 신비함의 정체
분명 사랑과는 정반대인 프로그램
그저 막다른 길, 지금부터 향할 곳은
아이덴티티 그것은 희망의 아이덴티티
아이덴티티 신음해, 너 하나 때문에
아직 버리지 마, 기다려줘, 그건 한 두 개의 데스티니
곧바로 해피, 떨어지는 별똥별과 일그러진 저 별
겹쳐지는 모습에 기대, 살며시 너에게 기대
튀어나오는 시야, 가슴에 뛰어드는 하트, 새기는 당신의 아이덴티티`},24149:{title:`ブリキノダンス`,nicoUrl:`http://www.nicovideo.jp/watch/sm20296308`,original:`さあ、憐れんで、血統書　持ち寄って反教典
沈んだ唱導　腹這い幻聴 謁見　席巻　妄信症
踊れ酔え孕め アヴァターラ新大系
斜めの幻聴 錻力と宗教 ラル・ラリ・唱えろ生
まあ、逆らって新王都 くぐもった脳系統
墓掘れ説法 釈迦釈迦善行 六感・訥喊・竜胆・錠
どれどれ、震え 蔑んで新大系
欺瞞の延長 詭弁の劣等 ドグ・ラグ・叶えろ
不気味な手、此処に在り
理性の目、　咽び泣き
踵返せ遠くに
偲ぶ君の瞳を
さあ、皆舞いな、空洞で サンスクリット求道系
抉り抜いた鼓動 咲かせ咲かせ
さあ、剽悍な双眸を エーカム、そうさ。　先頭に
真っ赤に濡れた空、踵鳴らせ
嗚呼、漠然と運命星　重度に負った嗤鳴に
優劣等無いさ　回れ踊れ
もう、漠然と　九番目が龍を薙ぐ
パッパラ・ラル・ラリ、ブリキノダンス
さあ、微笑んで急展開 ナラシンハ流体系
積もった信仰　惜別劣等 怨恨　霊堂　脳震盪
パラパラ狂え アヴァターラ半酩酊
次第に昏倒　劣悪情動 崇めろバララーマ
死んでる龍が吼える バガヴァッド・ギーターで
張り詰め心臓　押し引け問答 無に帰す桃源郷
ドウドウ唸れ アヴァターラ封筒へ
クリシュナ誘導　アルジュナ引導 ドグ・ラグ・祝えや
不気味な手、誠なり
理解などとうに無き、
鬼神討てよ遠くに、
潜む影の手引きを
さあ皆舞な、衝動で サンスクリット求道系
雑多に暮れた日々 廃れ、廃れ
さあ、剽悍な双眸で サプタの脳が正統系
真っ赤に塗れた空 響け響け
嗚呼、六芒と流線型 王族嫌悪は衝動性
ピンチにヒットな祝詞 ハバケ・ルドレ
もう、漠然と 九番目が狂を急ぐ
巷で噂の、ブリキノダンス
さあ、皆舞いな、空洞で サンスクリット求道系
抉り抜いた鼓動 咲かせ燃やせ
さあ、剽悍な双眸を エーカム、そうさ。先頭で
全く似て、鼓動がダンス
王手を盗って遠雷帝 サンスクリット求道系
妄想信者踊る。 酷く脆く
もう、漠然と 九番目が盲如く
御手々を拝借、ブリキノダンス`,korean:`자, 연민하며, 혈통서 가지고 모이면 반교전
가라앉은 창도 엎드려 기는 환청 알현 석권 망신증
춤춰라 취해라 잉태해라 아바타라 1 신대계
삐딱한 환청 양철과 종교 라루・라리・주창해라 생
뭐, 거슬러서 신왕도 뿌옇게 흐린 뇌계통
무덤을 파는 설법 석가 부처 선행 육감・눌함 2 ・용담・자물쇠
어디 어디, 떨거라 업신여기는 신대계
기만의 연장 궤변의 열등 도그・래그・이뤄져라
섬뜩한 손, 여기에 있어
이성의 눈, 흐느껴 울고
발길을 돌려 먼 곳으로
그리운 너의 눈동자를
자, 모두 춤춰라, 공동에서 산스크리트 구도계
도려내 파올린 고동을 피워라 피워라
자, 사나운 두 눈을 에캄 3 , 그래. 선두에
새빨갛게 물든 하늘, 발소리를 울려라
아아, 막연한 운명의 별, 중증으로 지게 된 치명에
우열 같은 건 없으니 돌아라 춤춰라
벌써, 막연한 아홉 번째가 용을 쓰러뜨려
팟파라・라루・라리, 양철의 댄스
자, 미소짓고서 급전개 나라심하 4 유체계
쌓인 신앙 석별 열등 원한 영당 뇌진탕
훌훌 미쳐라 아바타라 반명정
점점 혼도 열악 정동 숭상하라 발라라마 5
죽어있는 용이 짖어 바가바드 기타 6
긴장한 심장 억눌린 문답 무로 돌아가는 도원향
당당하게 으르렁대라 아바타라 봉투에
크리슈나Krishna: 힌두교 신화의 영웅신. 유도 아르주나 7 인도 도그・래그・축하하라
불길한 손, 진실이 되라
이해 같은 건 이미 없다,
귀신을 토벌해 멀리
숨어있는 그림자의 안내를
자 모두 춤춰라, 충동적으로 산스크리트 구도계
잡다하게 저무는 날들 스러져, 스러져
자, 사나운 두 눈으로 사프타 8 의 뇌가 정통계
새빨갛게 물든 하늘 울려 퍼져라 울려 퍼져라
아아, 육망과 유선형 왕족 혐오는 충동성
핀치에 히트인 축문 하바케・루도레
이제, 막연한 아홉 번째가 광을 서둘러
항간에 소문인, 양철의 댄스
자, 모두 춤춰라, 공동에서 산스크리트 구도계
도려내 파올린 고동을 피워라 불태워라
자, 사나운 두 눈을 에캄, 그래. 선두에
정말 닮은, 고동이 댄스
장군을 뺏은 원뢰제 산스크리트 구도계
망상 신자 춤추자. 호되게 비참하게
이제, 막연한 아홉 번째가 장님과 같이
두 손을 맞추며, 양철의 댄스`},35603:{title:`ビバハピ`,nicoUrl:`http://www.nicovideo.jp/watch/sm21443197`,original:`「アア・・・マイクOK　いっくよー！」
ミニスカートで襲撃だ！（キュン）　ギャップ萌えして衝撃だ！（キュン）
恋の妄想　回路暴走　デマ デマ ホラ（ブーブー）
「だ、だ、だ、だ、大好き」　告ってちょーだいよ（ハイ　ハイ）
だっちゅーけどクールにルーズビート聴かせて　バリバリチューン
切なくても　やるせなくても
（カバディ、カバディ・・・Fight!）「もぅ！」
あの娘になんて　なれないから
（カバディ、カバディ・・・Fight!）
ありのままの自分を　愛せれば Que sera sera
今はひとりぼっちの　君に歌をあげる 「ハイ！どうぞ」
ビビビビビ・・・
ビバ！ ビバ！ ハッピー (chu lu chu chu)
ビバ！ ビバ！ ハッピー (chu lu chu chu)
イヤイヤ　争いはしない主義
No No Non Non
ビバ！ ビバ！ ハッピー (chu lu chu chu)
ビバ！ ビバ！ ハッピー (chu lu chu chu)
ポロポロ　涙して
一夜一夜に独り言
M. I. K. U.
叱られても　せかされても
（カバディ、カバディ・・・）「うわあぁ！」
ダッシュで結果　求め過ぎよ
（カバディ、カバディ・・・Fight!）
”常識” はいつまでも　大人達のスラング
無意識の宇宙から　君に届くサイン 「ハイ！」
ビビビビビ・・・
ビバ！ ビバ！ ハッピー (chu lu chu chu)
ビバ！ ビバ！ ハッピー (chu lu chu chu)
クタクタ　睡眠は8時間
イェ・イェ・イェイ・イェイ
ビバ！ ビバ！ ハッピー (chu lu chu chu)
ビバ！ ビバ！ ハッピー (chu lu chu chu)
あれこれしたいけど 「したい！」
I my me mine キリキリ舞い
「ハッピーに振る舞う君が好きだよ」
ちょっと純情なピーポー　チャンス到来も撃沈
中途半端なお説教キタ「そんなに世間は甘くない！ だから・・・」
&#＊¥;$※?◎× 「やめて！」
スルーでアバターにチェンジ！
バーチャル・ビーナス　ブースト Bass で Born　「ニャン！」
ビバ！・・・ハッピー
イヤイヤ　争いはしない主義
No No Non Non
ビバ！ ビバ！ ハッピー (chu lu chu chu)
ビバ！ ビバ！ ハッピー (chu lu chu chu)
ポロポロ　涙して
「そんなに世間は甘くない！」
ビバ！`,korean:`「아아… 마이크 OK 간다!」
미니스커트로 습격이다! (큥) 갭모에로 충격이다! (큥)
사랑의 망상 회로폭주 헛소문 헛소문 과장 (부우 부우)
「정, 정, 정, 정, 정말 좋아해」 고백해 줘 (네 네)
라고 해도 쿨하게 루즈한 비트 들려 줘 휘리리릭 튠
힘들어진대도 안타까워져도
(카바디, 카바디… Fight!) 「정말!」
저 아이처럼 될 순 없으니까
(카바디, 카바디… Fight!)
있는 그대로의 자신을 사랑할 수 있다면 Que sera sera
지금은 혼자인 너에게 노래를 줄게 「자! 여기」
비비비비비…
비바! 비바! 해피 (chu lu chu chu)
비바! 비바! 해피 (chu lu chu chu)
싫어 싫어 싸움은 안하는 주의
No No Non Non
비바! 비바! 해피 (chu lu chu chu)
비바! 비바! 해피 (chu lu chu chu)
뚝 뚝 눈물 흘리면서
매일 밤마다 혼잣말
M.I.K.U.
꾸중 들어도 재촉 받아도
(카바디, 카바디…) 「우와아아!」
너무 대쉬로 결과만을 원하고 있다구
(카바디, 카바디… Fight!)
“상식”은 언제까지나 어른들의 슬랭
무의식의 우주로부터 너에게 닿는 사인 「자!」
비비비비비…
비바! 비바! 해피 (chu lu chu chu)
비바! 비바! 해피 (chu lu chu chu)
나른나른 수면은 여덟 시간
예・예・예이・예이
비바! 비바! 해피 (chu lu chu chu)
비바! 비바! 해피 (chu lu chu chu)
이것저것 하고 싶지만 「하고 싶어!」
I my me mine 당황해 버려
「해피하게 행동하는 네가 좋아.」
조금 순진한 피플 찬스의 도래도 격침
어중간한 설교가 시작됐어 「그렇게 세상은 호락호락하지 않아! 그러니까…」
&#＊¥;$※?◎× 「그만해!」
무시하고 아바타로 체인지!
버츄얼・비너스 부스트 Bass로 Born 「냥!」
비바! …해피
싫어 싫어 싸움은 안하는 주의
No No Non Non
비바! 비바! 해피 (chu lu chu chu)
비바! 비바! 해피 (chu lu chu chu)
뚝 뚝 눈물 흘리면서
「그렇게 세상은 호락호락하지 않아!」
비바!`},156462:{title:`はやくそれになりたい！`,nicoUrl:`http://www.nicovideo.jp/watch/sm31192903`,original:`ホップステップジャンプ！(はーい！)
ジャンプ&ジャンプ！(わああい！)
1.2.3でテッテレー！
(よいしょ！いっせーの うーなー！はじまるぞー！)
ボクらもっと歌おう　夢色をメロディへ
"いつかきっと"想うハート
声に出して どぅーまいべすと！(シュピーン！)
あれれ？困った時は 星を見上げてごらん
虹の筆でなぞればボクだけの地図に
ジャジャジャジャン(ジャジャーン♪)
ナナ何？ナナなりたい？ ナ何になりたい？(あいわなびー！)
ナナ何？ナナなりたい？ ワクワクしちゃうね さぁ出発！(よっしゃいくぞー！)
ボクらいつだって夢を見ているのさ(るんるん！)
やっほー！準備はいい？いっせーの！
あいわなびー！ほらあいわなびー！
歌おう！魔法の合言葉
とびだせ未来 さぁホップステップジャンプ！ふーっ！
ボクら誰にも止めらんない(うなーっ！)
あいわなびー！もっと！あいわなびー！
キラリ単純明快だね！
キミと歌おう！これからのあいわなびー！
ほら今こそ！夢奏でようよ
ホップステップジャンプ！(わお！)
ジャンプ&ジャンプ！(ちゅるーん)
1.2.3で優勝！(おっけー！)
(そいや！それそれ！はっ！あそーれ！はーどっこい！)
ボクらもっと願おう ロマンティックをリリックへ
"いつかきっと"想う今日を
一歩ずつね ごーまいうぇい！(ズガーン！)
そんな時もあるよね
わかんないだらけでも(わかんないよ～)
信じてるよ涙よりも似合うのは笑顔
ジャジャジャジャン(ジャジャーン！)
事実は小説より奇なり
いわば甘くて刺激的なテイスト？(うまうま)
涙の跡には虹がかかるからさ(でしょ？んふふんっ♪)
(いっくぞおー！)
あいわなびー！ほらあいわなびー！
歌おう！魔法の合言葉
怖くないよ さぁホップステップジャンプ！やーっ！
小さな勇気に実っていく！(なんだとー！？)
あいわなびー！もっと！あいわなびー！
ピカリ勇往邁進だね！
はじめまして？これからもよろしくね？
どちらもっと！夢咲かせにいこう！
ホップステップジャンプ！(ふー！)
ジャンプ&ジャンプ！(ふーう♪)
1.2.3で(よいしょ！)ひぃふぅみぃよぉ Oh イェイ！(ふわふわ！)
もっかいジャンプ！(それ！)
ジャンプ&ジャンプ！(うひゃー！)
1.2.3で優勝！(はい優勝！)
(うあああ！最高ー！バキューン！ ねぇ、マスター。いいこいいこ！)
(今だ！ウナウナビーム！！ちゅどーん！)
(始まるぞ！準備はいい？ いっくよー！)
いつかの未来　あの空色に
恋焦がれないように 前を向いて
さぁホップステップジャンプ！よぉし！
どんな夢だって 優勝だね！(ね？)
あいわなびー！もっと！あいわなびー！
ニコリ天真爛漫だね！
キミと歌おう！これからのあいわなびー！
ほら今を抱きしめて(ぎゅーっ！)
あいわなびー！ほらあいわなびー！
歌おう！魔法の合言葉
とびだせ未来 さぁホップステップジャンプ！キャッホゥ！
絶対に誰にも邪魔させない！(べーえっ！)
拝啓、どこかの 人 君 に この声が届きますように
ほら歌おう！これからもあいわなびー！
もっと！はやくそれになれますように
(うわぁあ！はーはっはっはー！はい！がんばろうなぎ♪ うーせんきゅー！)`,korean:`홉 스텝 점프! (하-이!)
점프 & 점프! (와아아이!)
1.2.3에 텟테레ー!
(어영차! 하나 둘, 우ー나ー! 시작한다ー!)
우리 좀 더 노래하자, 꿈빛을 멜로디에
“언젠가는 꼭” 생각하는 하트
목소리 높혀, 두 마이 베스트! (슈핑!)
어라라? 곤란할 때는 별을 올려다봐
무지개붓으로 덧칠하면, 나만의 지도로
짜자자잔 (짜자안♪)
뭐뭐뭐가? 되되되고 싶어? 뭐뭐가 되고 싶어? (아이 워너 비!)
뭐뭐뭐가? 되되되고 싶어? 두근두근하네, 자, 출발! (자 가자ー!)
우리는 언제나 꿈을 꾸고 있는 거야 (룬룬!)
얏호ー! 준비됐어? 하나 둘!
아이 워너 비! 자, 아이 워너 비!
노래하자! 마법의 암호
뛰쳐나가 미래, 자, 홉 스텝 점프! 후웃!
우린 아무도 멈출 수 없어 (우나앗!)
아이 워너 비! 좀 더! 아이 워너 비!
반짝, 단순명쾌하네!
너와 노래할께! 앞으로의 아이 워너 비!
자, 지금이야말로! 꿈을 연주하자
홉 스텝 점프! (와오!)
점프 & 점프! (츄룽ー)
1.2.3에 우승! (오케이!)
(영차ー! 그래그래! 핫! 아 그래! 하ー이영차!)
우리 좀 더 바라자, 로맨틱을 리릭으로
“언젠가는 꼭” 떠올려 오늘을
한 걸음씩 고 마이 웨이! (두둥!)
그럴 때도 있지
모르는 것 투성이더라도 (모르겠어~)
믿고 있어, 눈물보다 어울리는 건 미소
짜자자잔 (짜자안!)
사실은 소설보다 이상해
말하자면 달콤하고 자극적인 테이스트? (맛있어)
눈물 자국에는 무지개가 걸릴 테니까 (그치? 우후훗♪)
(갑니다ー!)
아이 워너 비! 자, 아이 워너 비!
노래하자! 마법의 암호
무섭지 않아, 자, 홉 스텝 점프! 하앗!
작은 용기로 열매를 맺어! (뭐라고ー!?)
아이 워너 비! 좀 더! 아이 워너 비!
번쩍, 용왕매진이네!
처음 뵙겠습니다? 앞으로도 잘 부탁해?
뭐가 됐든 좀 더! 꿈을 피우러 가자!
홉 스텝 점프! (후ー!)
점프 & 점프! (후우우♪)
1.2.3에 (어영차!) 하나 둘 셋 넷 Oh 예이! (푹신푹신!)
한 번 더 점프! (그래!)
점프 & 점프! (우햐ー!)
1.2.3에 우승! (자, 우승!)
(우아아아! 최고ー! 빵야! 있지, 마스터. 착하지 착해!)
(지금이다! 우나우나 빔!! 슈웅!)
(시작한다! 준비는 됐어? 간다ー!)
언젠가의 미래, 저 하늘의 색에
애태워지지 않도록 앞을 향해
자, 홉 스텝 점프! 좋아!
어떤 꿈이든지 우승이네! (그치?)
아이 워너 비! 좀 더! 아이 워너 비!
방긋, 천진난만하네!
너와 노래할께! 앞으로의 아이 워너 비!
자, 지금을 끌어안아줘 (꽈악!)
아이 워너 비! 자, 아이 워너 비!
노래하자! 마법의 암호
뛰쳐나가 미래, 자, 홉 스텝 점프! 꺗후우!
절대로 아무도 방해할 수 없어! (메ー롱!)
친애하는 어딘가의 사람 너 에게, 이 목소리가 닿을 수 있기를
자, 노래하자! 앞으로도 아이 워너 비!
좀 더! 빨리 그게 될 수 있기를
(우와아아! 하ー핫핫하ー! 하이! 힘내장어♪ 우ー 땡큐!)`},387848:{title:`魔法少女とチョコレゐト`,nicoUrl:`http://www.nicovideo.jp/watch/sm40089113`,original:`幽閉 利口 逝く前に
ユーヘイじゃ利口に難儀ダーリン
幽閉 ストップ 知ってないし
勘弁にしといてなんて惨忍
人様願う欠片のアイロニ
だれもが願う無機質なような
一足先に始めてたいような
先が見えないヴァージンハッピーショー
無いの新たにお願い1つ
愛も変わらずおまけにワーニング ワーニング
無いのあなたにお願い1つ
張り詰めた思い込め
レフトサイド ライトサイド
歯をむき出して パッパッパ
照れくさいね
レフトサイド ライトサイド
歯を突き出して パッパッパッ HAHA
You are KING
You are KING
無邪気に遊ぶ 期待期待のダーリンダーリン
健気に笑う 痛い痛いの消える
無様に〇ねる 苦い思いも無くなって
ラララブウ ラッタッタ
嫌い嫌いの最低泣いてダウン
毎度新たにお願い1つ
愛も変わらずピックアップのワーニング ワーニング
無いのあなたにお願い1つ
張り詰めた思い込め
レフトサイド　ライトサイド
歯をむき出して パッパッパ
邪魔くさいね
レフトサイド ライトサイド
歯を突き出して パッパッパッ HAHA
You are KING
You are KING
You are KING`,korean:`유폐, 영리, 죽기 전에
You, hey론 영리하게 고생 달링
유폐, 스톱, 알지도 못 해
용서해두라고 하라니, 잔인해
사람들이 원하는 조각의 아이러니
누구나 바라는 무기질과도 같은
한발 앞서 시작하고 싶은 듯한
앞이 보이지 않는 버진 해피 쇼
없는 걸 새롭게 하나 부탁해
사랑도 변함없이 덤으로 워닝, 워닝
없는 걸 당신에게 하나 부탁해
얼어붙은 굳은 결심
레프트 사이드, 라이트 사이드
이빨을 드러내고서, 팟팟파
부끄럽네
레프트 사이드, 라이트 사이드
이빨을 내밀고서, 팟팟팟 HAHA
You are KING
You are KING
천진난만하게 노는, 기대 기대의 달링 달링
씩씩하게 웃어, 아픈 건 아픈 건 날아가
꼴사납게 〇을 만한, 언짢은 마음도 사라져
러러러브 랏탓타
정말 싫다며 최악, 울며 다운
매번 새롭게 하나 부탁해
사랑도 변함없이 픽업의 워닝, 워닝
없는 걸 당신에게 하나 부탁해
얼어붙은 굳은 결심
레프트 사이드, 라이트 사이드
이빨을 드러내고서, 팟팟파
거추장스러워
레프트 사이드, 라이트 사이드
이빨을 내밀고서, 팟팟팟 HAHA
You are KING
You are KING
You are KING`}},Nu=`https://vocadb.net/api`,Pu=`vocadb-cover:`;function Fu(e){return e.vocadbId?`vocadb-${e.vocadbId}`:`${e.id||e.title}::${e.producer}`}function Iu(e){return`${Pu}${String(Fu(e)).toLowerCase()}`}function Lu(e){return e&&(e.urlOriginal||e.urlThumb||e.urlSmallThumb||e.urlTinyThumb)||null}function Ru(e){try{let t=localStorage.getItem(Iu(e));return t?JSON.parse(t)?.coverUrl??null:void 0}catch{return}}function zu(e,t){try{localStorage.setItem(Iu(e),JSON.stringify({coverUrl:t,cachedAt:new Date().toISOString()}))}catch{}}async function Bu(e){let t=await fetch(e);if(!t.ok)throw Error(`Request failed: ${t.status}`);return t.json()}async function Vu(e){return e.vocadbId?Bu(`${Nu}/songs/${e.vocadbId}?fields=MainPicture,Artists,Names,PVs&lang=Romaji`):null}async function Hu(e){let t=await Bu(`${Nu}/songs?query=${encodeURIComponent(e.vocadbQuery||`${e.title} ${e.producer}`)}&fields=MainPicture,Artists,PVs&nameMatchMode=Auto&lang=Romaji&maxEntries=5`);return Array.isArray(t?.items)?t.items:[]}async function Uu(e){let t=Ru(e);if(t!==void 0)return t;try{let t=Lu((await Vu(e))?.mainPicture),n=t?[]:await Hu(e),r=t||n.map(e=>Lu(e.mainPicture)).find(Boolean)||null;return zu(e,r),r}catch(t){return console.warn(`Could not fetch VocaDB cover`,e.title,t),null}}async function Wu(e){return await Promise.all(e.map(async e=>({...e,coverUrl:e.coverUrl||await Uu(e)||``})))}function Z(e){return new Intl.NumberFormat(`en-US`).format(e)}function Gu(e){return new Intl.DateTimeFormat(`en`,{year:`numeric`,month:`short`,day:`2-digit`}).format(new Date(`${e}T00:00:00`))}function Ku(e){return String(Math.round(e))}function qu({song:e,character:t}){return(0,V.jsxs)(`div`,{className:`song-cover-placeholder`,style:{background:`linear-gradient(135deg, ${t.color} 0%, #ffffff 45%, ${t.accentColor} 100%)`},children:[(0,V.jsx)(`span`,{className:`cover-prism cover-prism-a`}),(0,V.jsx)(`span`,{className:`cover-prism cover-prism-b`}),(0,V.jsx)(`span`,{className:`cover-ring`}),(0,V.jsxs)(`div`,{className:`relative z-10 px-8 text-center`,children:[(0,V.jsx)(`p`,{className:`text-4xl font-black uppercase leading-none text-slate-900 drop-shadow-[0_2px_0_rgba(255,255,255,0.6)]`,children:e.title}),(0,V.jsx)(`p`,{className:`mt-4 text-sm font-black uppercase tracking-normal text-slate-700`,children:e.producer})]})]})}function Ju({song:e,character:t,showVocaloids:n=!1}){return(0,V.jsxs)(X.section,{className:`song-cover-stage absolute bottom-[6.2rem] right-8 top-[6.2rem] z-20 w-[40%]`,initial:{opacity:0,x:120},animate:{opacity:1,x:0},transition:{delay:.18,duration:.48,ease:[.22,1,.36,1]},children:[(0,V.jsx)(`div`,{className:`song-cover-dark-panel absolute inset-x-5 bottom-6 top-16`}),(0,V.jsx)(`div`,{className:`absolute right-1 top-0 h-28 w-28 rotate-45 border-[1.4rem] border-white/30`}),(0,V.jsx)(`div`,{className:`absolute bottom-10 left-0 h-1.5 w-[31rem] -rotate-[18deg] bg-white/35`}),(0,V.jsx)(Nc,{mode:`sync`,initial:!1,children:(0,V.jsxs)(X.div,{className:`song-cover-pair absolute inset-0 z-10 flex h-full flex-col items-center justify-center`,initial:{opacity:0,x:34,rotate:3,scale:.97},animate:{opacity:1,x:0,rotate:-3,scale:1},exit:{opacity:0,x:-28,rotate:-6,scale:.98},transition:{duration:.24,ease:[.22,1,.36,1]},children:[(0,V.jsx)(`div`,{className:`song-cover-frame`,children:e.coverUrl?(0,V.jsx)(`img`,{className:`h-full w-full object-cover`,src:e.coverUrl,alt:`${e.title} cover`,draggable:`false`}):(0,V.jsx)(qu,{song:e,character:t})}),(0,V.jsxs)(`div`,{className:`song-detail-panel absolute bottom-2 left-0 right-0 z-20`,children:[(0,V.jsx)(`p`,{className:`song-detail-kicker`,children:e.vocaloidLabel||`Song Select`}),(0,V.jsx)(`h2`,{children:e.title}),(0,V.jsxs)(`p`,{className:`song-detail-producer`,children:[`Music & Lyrics by `,e.producer]}),(0,V.jsxs)(`div`,{className:`song-detail-stats`,children:[(0,V.jsxs)(`span`,{children:[`★ `,Ku(e.preference),` / 10`]}),(0,V.jsx)(`span`,{children:Gu(e.publishDate)}),(0,V.jsxs)(`span`,{children:[Z(e.views),` views`]}),e.views>=1e7&&(0,V.jsxs)(`span`,{className:`song-myth-badge`,children:[(0,V.jsx)(`i`,{className:`song-crown-icon`,"aria-hidden":`true`}),`VOCALOID 神話入り (10 million views)`]})]}),e.nicoUrl&&(0,V.jsx)(`a`,{className:`song-nico-link`,href:e.nicoUrl,target:`_blank`,rel:`noreferrer`,children:`Open on NicoNico`})]})]},e.id)})]})}function Yu(e){return(e.lyrics?.text||``).split(`
`).map(e=>e.trim()).filter(Boolean)}function Xu(e){return(e.lyrics?.koreanText||``).split(`
`).map(e=>e.trim()).filter(Boolean)}function Zu({song:e,mode:t}){let n=Yu(e),r=Xu(e);return e.lyricsStatus===`missing`||!n.length?(0,V.jsx)(`p`,{className:`lyrics-card-empty`,children:`No local lyrics found for this track yet.`}):t===`ko`?r.length?(0,V.jsx)(`div`,{className:`lyrics-card-lines`,children:r.map((t,n)=>(0,V.jsx)(`p`,{children:t},`${e.id}-ko-${n}`))}):(0,V.jsx)(`p`,{className:`lyrics-card-empty`,children:`No Korean translation found for this track yet.`}):(0,V.jsx)(`div`,{className:`lyrics-card-lines`,children:n.map((t,n)=>(0,V.jsx)(`p`,{children:t},`${e.id}-ja-${n}`))})}function Qu({song:e,character:t,onClose:n}){let[r,i]=(0,S.useState)(`ja`);return(0,S.useEffect)(()=>{i(`ja`)},[e?.id]),e?(0,V.jsxs)(X.aside,{className:`song-lyrics-card`,style:{"--song-color":t.color,"--song-accent":t.accentColor},initial:{opacity:0,y:24,scale:.96,filter:`blur(4px)`},animate:{opacity:1,y:0,scale:1,filter:`blur(0px)`},exit:{opacity:0,y:18,scale:.97,filter:`blur(4px)`},transition:{duration:.22},children:[(0,V.jsxs)(`div`,{className:`lyrics-card-header`,children:[(0,V.jsxs)(`div`,{children:[(0,V.jsx)(`p`,{children:`LYRICS`}),(0,V.jsx)(`h3`,{children:e.title})]}),(0,V.jsx)(`button`,{type:`button`,className:`lyrics-card-close`,onClick:n,"aria-label":`Close lyrics`,children:`X`})]}),(0,V.jsxs)(`div`,{className:`lyrics-card-tabs`,role:`tablist`,"aria-label":`Lyrics language`,children:[(0,V.jsx)(`button`,{type:`button`,className:r===`ja`?`is-active`:``,onClick:()=>i(`ja`),children:`Original`}),(0,V.jsx)(`button`,{type:`button`,className:r===`ko`?`is-active`:``,onClick:()=>i(`ko`),children:`Korean`})]}),(0,V.jsx)(`div`,{className:`lyrics-card-scroll`,children:(0,V.jsx)(Zu,{song:e,mode:r})})]}):null}function $u(e){return e.replaceAll(`-`,`.`)}function ed(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${Math.round(e/1e3)}K`:`${e}`}function td(e){return String(Math.round(e))}function nd({song:e,character:t}){return e.coverUrl?(0,V.jsx)(`img`,{className:`song-row-thumb-image`,src:e.coverUrl,alt:``}):(0,V.jsx)(`div`,{className:`song-row-thumb-placeholder`,style:{background:`linear-gradient(135deg, ${t.color}, ${t.accentColor})`},children:(0,V.jsx)(`span`,{children:e.title.slice(0,2)})})}function rd({song:e,index:t,arcOffset:n=0,edgeOpacity:r=1,character:i,showVocaloids:a=!1,selected:o,previewed:s,compactSelection:c=!1,onClick:l,onDoubleClick:u,onMouseEnter:d,onMouseLeave:f}){let p=o&&!c,m=n+(p?12:s?10:0),h=p?1.06:s?1.1:1;return(0,V.jsxs)(X.button,{type:`button`,layout:!c,className:`song-row ${o?`is-selected`:``} ${s?`is-previewed`:``}`,style:{"--song-color":i.color,"--song-accent":i.accentColor},initial:{opacity:o?1:r,x:m,scale:h,rotate:0},animate:{opacity:o?1:r,x:m,scale:h,rotate:0},whileHover:c?void 0:{scale:o?1.12:1.14},transition:c?{duration:.08,ease:`linear`}:{layout:{type:`spring`,stiffness:300,damping:34,mass:.82},type:`spring`,stiffness:360,damping:34,mass:.82},onClick:l,onDoubleClick:u,onFocus:d,onBlur:f,onMouseEnter:d,onMouseLeave:f,onPointerEnter:d,onPointerLeave:f,children:[o&&(0,V.jsx)(`span`,{className:`song-row-heart`,"aria-hidden":`true`}),(0,V.jsx)(`span`,{className:`song-row-index`,children:String(t+1).padStart(2,`0`)}),(0,V.jsx)(nd,{song:e,character:i}),(0,V.jsxs)(`span`,{className:`song-row-main`,children:[(0,V.jsx)(`span`,{className:`song-row-title`,children:e.title}),(0,V.jsxs)(`span`,{className:`song-row-meta`,children:[e.producer,a&&e.vocaloidLabel&&(0,V.jsx)(`b`,{className:`song-row-vocaloids`,children:e.vocaloidLabel}),(0,V.jsx)(`b`,{children:$u(e.publishDate)}),` `,(0,V.jsxs)(`b`,{children:[ed(e.views),` views`]})]})]}),(0,V.jsx)(`span`,{className:`song-score-badge`,children:(0,V.jsx)(`span`,{children:td(e.preference)})})]})}var id={preference:`Preference`,date:`Post Date`,views:`Views`},ad=[`preference`,`date`,`views`];function od(e){return id[e]||id.preference}function sd({sortMode:e,onSortChange:t}){return(0,V.jsxs)(`div`,{className:`song-sort-tabs flex items-center gap-2`,children:[(0,V.jsx)(`span`,{className:`song-sort-caption`,children:`Sort`}),ad.map(n=>(0,V.jsx)(X.button,{type:`button`,className:`song-sort-tab ${e===n?`is-active`:``}`,onClick:()=>t(n),whileTap:{scale:.96},children:id[n]},n))]})}function cd(e,t,n=``){let r=t.find(t=>e?.[t]!==void 0&&e?.[t]!==null);return r?e[r]:n}function ld(e,t=0){if(typeof e==`number`&&Number.isFinite(e))return e;if(typeof e==`string`){let n=Number(e.replaceAll(`,`,``));return Number.isFinite(n)?n:t}return t}function ud(e,t,n){let r=cd(e,[`id`,`songId`,`slug`]);return r?String(r):`${n}-${cd(e,[`title`,`name`,`songTitle`],`song-${t+1}`)}-${t}`.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/(^-|-$)/g,``)}var dd=new Map(Ou.map(e=>[e.id,e.displayName]));function fd(e,t,n){let r=cd(e,[`title`,`name`,`songTitle`],`Untitled Song`),i=cd(e,[`producer`,`artist`,`artists`,`producerName`,`musicProducer`],`Unknown Producer`),a=cd(e,[`publishDate`,`publishedAt`,`publishedDate`,`releaseDate`,`date`],`1970-01-01`),o=ld(cd(e,[`views`,`viewCount`,`totalViews`,`niconicoViews`,`youtubeViews`],0)),s=ld(cd(e,[`preference`,`preferenceScore`,`score`,`rating`],0)),c=cd(e,[`coverUrl`,`cover`,`thumbnailUrl`,`imageUrl`,`artworkUrl`],``),l=cd(e,[`vocadbId`,`vocaDbId`],null),u=Mu[String(l)]||null,d=Array.isArray(e.vocaloids)?e.vocaloids:[n],f=d.map(e=>dd.get(e)).filter(Boolean);return{...e,id:ud(e,t,n),title:String(r),producer:Array.isArray(i)?i.join(`, `):String(i),vocaloids:d,vocaloidLabel:f.length?`Feat. ${f.join(`, `)}`:``,preference:s,publishDate:String(a),views:o,vocadbQuery:cd(e,[`vocadbQuery`],`${r} ${i}`),coverUrl:c||``,vocadbId:l,lyrics:u?{text:u.original||``,koreanText:u.korean||``,source:`Local Excel`}:null,lyricsStatus:u?.original?`ready`:`missing`}}var pd={id:`all`,displayName:`All Songs`,japaneseName:``,color:`#35e3ff`,accentColor:`#ff35a8`};function md(){let e=new Map;return Object.entries(ku).forEach(([t,n])=>{n.forEach(n=>{let r=String(n.vocadbId||n.id),i=e.get(r);if(i){e.set(r,{...i,vocaloids:Array.from(new Set([...i.vocaloids||[],...n.vocaloids||[t]]))});return}e.set(r,{...n,vocaloids:Array.isArray(n.vocaloids)?n.vocaloids:[t]})})}),Array.from(e.values())}function hd(e){return(t,n)=>e===`date`?new Date(n.publishDate)-new Date(t.publishDate):e===`views`?n.views-t.views:n.preference-t.preference}function gd({characterId:e,onBack:t}){let n=e===`all`,r=n?pd:Ou.find(t=>t.id===e)||Ou[0],i=(0,S.useMemo)(()=>(n?md():ku[e]||[]).map((t,n)=>fd(t,n,e)),[e,n]),[a,o]=(0,S.useState)(i),[s,c]=(0,S.useState)(i[0]?.id),[l,u]=(0,S.useState)(null),[d,f]=(0,S.useState)(null),[p,m]=(0,S.useState)(`preference`),[h,g]=(0,S.useState)(!0),[_,v]=(0,S.useState)(!1),y=(0,S.useRef)(0),b=(0,S.useRef)(0),x=(0,S.useRef)(null),C=(0,S.useRef)([]),w=(0,S.useRef)(0);(0,S.useEffect)(()=>{o(i),c(i[0]?.id),u(null),f(null)},[i]);let T=(0,S.useMemo)(()=>[...a].sort(hd(p)),[a,p]),ee=Math.max(0,T.findIndex(e=>e.id===s)),te=T[ee]||T[0],E=Math.max(0,Math.min(ee-4,Math.max(0,T.length-9))),ne=T.slice(E,E+9),re=E>0,ie=E+ne.length<T.length,ae=T.find(e=>e.id===d)||null,oe=ne.map(e=>e.id).join(`|`),se=(0,S.useCallback)(()=>{w.current+=1,C.current.forEach(e=>window.clearTimeout(e)),C.current=[]},[]),D=(0,S.useCallback)(()=>{y.current=0,b.current=0,x.current&&=(window.clearTimeout(x.current),null)},[]);(0,S.useEffect)(()=>{se(),D(),v(!1)},[i,se,D]),(0,S.useEffect)(()=>{let e=ne.filter(e=>!e.coverUrl);if(!e.length)return;let t=!1;return Wu(e).then(e=>{if(t)return;let n=new Map(e.map(e=>[e.id,e]));o(e=>e.map(e=>{let t=n.get(e.id);return t?{...e,coverUrl:t.coverUrl}:e}))}),()=>{t=!0}},[oe]);let O=(0,S.useCallback)(e=>{_||(m(e),g(!1),window.requestAnimationFrame(()=>g(!0)))},[_]),k=(0,S.useCallback)(()=>{O(ad[(ad.indexOf(p)+1)%ad.length])},[O,p]),ce=(0,S.useCallback)(()=>{if(!n||_||C.current.length||T.length<2)return;se(),D();let e=w.current;f(null),u(null),v(!0);let t=Math.floor(Math.random()*T.length),r=34+Math.floor(Math.random()*12),i=0;Array.from({length:r}).forEach((n,a)=>{let o=a/Math.max(1,r-1),s=38+Math.round(o**2.2*155);i+=s;let l=window.setTimeout(()=>{e===w.current&&(c(T[a===r-1?t:(ee+a+1)%T.length].id),a===r-1&&(v(!1),C.current=[]))},i);C.current.push(l)})},[se,D,n,_,ee,T]),le=(0,S.useCallback)(e=>{_||!T.length||(c(t=>T[(Math.max(0,T.findIndex(e=>e.id===t))+e+T.length)%T.length].id),u(null))},[_,T]),ue=(0,S.useCallback)(()=>{if(x.current)return;let e=()=>{if(!b.current||_){x.current=null;return}let t=b.current>0?1:-1;b.current-=t,le(t),x.current=window.setTimeout(()=>{x.current=null,e()},54)};e()},[_,le]),de=(0,S.useCallback)(e=>{_||(c(e.id),f(e.id))},[_]),fe=(0,S.useCallback)(e=>{if(e.preventDefault(),!_){for(y.current+=e.deltaMode===1?e.deltaY*16:e.deltaY;Math.abs(y.current)>=42&&Math.abs(b.current)<8;){let e=y.current>0?1:-1;b.current&&Math.sign(b.current)!==e&&(b.current=0),b.current+=e,y.current-=e*42}ue()}},[ue,_]);(0,S.useEffect)(()=>()=>{se(),D()},[se,D]);let A=(0,S.useCallback)(()=>{te&&!_&&f(te.id)},[_,te]);return(0,S.useEffect)(()=>{let e=e=>{if(e.key===`Escape`){if(e.preventDefault(),d){f(null);return}t()}if(e.key===`ArrowDown`&&(e.preventDefault(),le(1)),e.key===`ArrowUp`&&(e.preventDefault(),le(-1)),e.key===`Enter`&&(e.preventDefault(),A()),e.key.toLowerCase()===`t`){if(e.preventDefault(),_)return;k()}};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[k,_,d,t,A,le]),(0,V.jsxs)(`main`,{className:`song-select-screen relative h-screen w-screen min-w-[1180px] overflow-hidden font-['Arial','Noto_Sans_KR',sans-serif] text-white`,style:{"--song-screen-color":r.color,"--song-screen-accent":r.accentColor},children:[(0,V.jsxs)(X.div,{className:`song-bg absolute inset-0`,initial:{opacity:0},animate:{opacity:1},transition:{duration:.4},children:[(0,V.jsx)(`div`,{className:`song-bg-cover`,style:{backgroundImage:te?.coverUrl?`url(${te.coverUrl})`:`none`}}),(0,V.jsx)(`div`,{className:`song-bg-grid`}),(0,V.jsx)(`div`,{className:`song-bg-prism song-bg-prism-a`}),(0,V.jsx)(`div`,{className:`song-bg-prism song-bg-prism-b`})]}),(0,V.jsxs)(`header`,{className:`absolute left-7 right-7 top-5 z-30 flex items-start justify-between`,children:[(0,V.jsxs)(`div`,{children:[(0,V.jsxs)(X.div,{className:`song-header-title`,initial:{opacity:0,x:-30},animate:{opacity:1,x:0},transition:{duration:.35},children:[(0,V.jsx)(`span`,{children:r.displayName}),r.japaneseName&&(0,V.jsx)(`b`,{children:r.japaneseName})]}),(0,V.jsx)(Nc,{mode:`wait`,children:h&&(0,V.jsxs)(X.p,{className:`song-sort-signal`,initial:{opacity:0,x:-18,filter:`blur(4px)`},animate:{opacity:1,x:0,filter:`blur(0px)`},exit:{opacity:0,x:16,filter:`blur(4px)`},transition:{duration:.18},children:[`SORT: `,p===`date`?`DATE`:p.toUpperCase()]},p)})]}),(0,V.jsxs)(`div`,{className:`song-header-actions`,children:[n&&(0,V.jsx)(`button`,{type:`button`,className:`song-random-button ${_?`is-spinning`:``}`,disabled:_||T.length<2,onClick:ce,children:_?`Selecting...`:`Random Select`}),(0,V.jsx)(sd,{sortMode:p,onSortChange:O})]})]}),(0,V.jsx)(`section`,{className:`absolute bottom-[5.85rem] left-28 top-[6rem] z-20 w-[55%]`,onWheel:fe,children:(0,V.jsx)(X.div,{layout:!0,className:`song-row-window flex h-full flex-col justify-center gap-[0.42rem] ${_?`is-compact-selecting is-randomizing`:``} ${re?`has-top-fade`:``} ${ie?`has-bottom-fade`:``}`,children:ne.map((e,t)=>{let i=e.id===te?.id,a=e.id===l&&!i,o=E+t,s=t/Math.max(1,ne.length-1),c=re&&t<2?.34+t*.33:1,d=ne.length-1-t,f=ie&&d<2?.34+d*.33:1;return(0,V.jsx)(rd,{arcOffset:Math.round(Math.sin(s*Math.PI)*-34),character:r,edgeOpacity:Math.min(c,f),index:o,showVocaloids:n,song:e,selected:i,previewed:a,compactSelection:_,onClick:()=>de(e),onDoubleClick:()=>de(e),onMouseEnter:()=>u(e.id),onMouseLeave:()=>u(null)},e.id)})})}),te&&(0,V.jsx)(Ju,{song:te,character:r,showVocaloids:n}),(0,V.jsx)(Nc,{children:ae&&(0,V.jsx)(Qu,{song:ae,character:r,onClose:()=>f(null)})}),(0,V.jsxs)(X.section,{className:`song-control-bar absolute bottom-0 left-0 right-0 z-40`,initial:{y:120},animate:{y:0},transition:{delay:.28,duration:.5,ease:[.22,1,.36,1]},children:[(0,V.jsx)(`div`,{className:`h-6 bg-black/40 backdrop-blur-sm`}),(0,V.jsxs)(`div`,{className:`relative flex h-[5.15rem] items-center overflow-hidden px-8`,children:[(0,V.jsx)(`div`,{className:`song-control-sheen`}),(0,V.jsx)(`button`,{type:`button`,className:`song-back-button`,onClick:t,children:`Back`}),(0,V.jsx)(`h1`,{className:`ml-6 text-5xl font-black uppercase tracking-normal drop-shadow-[0_4px_0_rgba(0,0,0,0.45)]`,children:`SONG SELECT`}),(0,V.jsxs)(`div`,{className:`ml-auto flex items-center gap-3`,children:[(0,V.jsx)(`kbd`,{className:`hint-key song-hint-key`,children:`Esc`}),(0,V.jsx)(`span`,{className:`hint-label`,children:`Back`}),(0,V.jsx)(`kbd`,{className:`hint-key song-hint-key`,children:`T`}),(0,V.jsx)(`span`,{className:`hint-label`,children:od(p)}),(0,V.jsx)(`kbd`,{className:`hint-key song-hint-key`,children:`Enter`}),(0,V.jsx)(`span`,{className:`hint-label`,children:`Select`})]})]})]})]})}function _d(){let[e,t]=(0,S.useState)(`character-select`),[n,r]=(0,S.useState)(`miku`);return e===`song-select`?(0,V.jsx)(gd,{characterId:n,onBack:()=>t(`character-select`)}):(0,V.jsx)(ju,{selectedCharacterId:n,onOpenCharacter:e=>{r(e),t(`song-select`)},onOpenAllSongs:()=>{r(`all`),t(`song-select`)}})}(0,xu.createRoot)(document.getElementById(`root`)).render((0,V.jsx)(S.StrictMode,{children:(0,V.jsx)(_d,{})}));