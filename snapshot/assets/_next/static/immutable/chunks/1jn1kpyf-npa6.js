(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,264734,t=>{"use strict";function e(t,e,i){return Math.max(t,Math.min(e,i))}var i=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(t){if(!this.isRunning)return;let i=!1;if(this.duration&&this.easing){this.currentTime+=t;let r=e(0,this.currentTime/this.duration,1),o=(i=r>=1)?1:this.easing(r);this.value=this.from+(this.to-this.from)*o}else if(this.lerp){var r,o,s,n;this.value=(r=this.value,o=this.to,s=60*this.lerp,(1-(n=1-Math.exp(-s*t)))*r+n*o),Math.round(this.value)===this.to&&(this.value=this.to,i=!0)}else this.value=this.to,i=!0;i&&this.stop(),this.onUpdate?.(this.value,i)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:i,duration:r,easing:o,onStart:s,onUpdate:n}){this.from=this.value=t,this.to=e,this.lerp=i,this.duration=r,this.easing=o,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=n}},r=class{constructor(t,e,{autoResize:i=!0,debounce:r=250}={}){if(this.wrapper=t,this.content=e,i){var o;let t;this.debouncedResize=(o=this.resize,function(...e){let i=this;clearTimeout(t),t=setTimeout(()=>{t=void 0,o.apply(i,e)},r)}),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)}this.resize()}width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},o=class{events={};emit(t,...e){let i=this.events[t]||[];for(let t=0,r=i.length;t<r;t++)i[t]?.(...e)}on(t,e){return this.events[t]?.push(e)||(this.events[t]=[e]),()=>{this.events[t]=this.events[t]?.filter(t=>e!==t)}}off(t,e){this.events[t]=this.events[t]?.filter(t=>e!==t)}destroy(){this.events={}}},s=100/6,n={passive:!1},l=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t,this.options=e,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,n),this.element.addEventListener("touchstart",this.onTouchStart,n),this.element.addEventListener("touchmove",this.onTouchMove,n),this.element.addEventListener("touchend",this.onTouchEnd,n)}touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new o;on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,n),this.element.removeEventListener("touchstart",this.onTouchStart,n),this.element.removeEventListener("touchmove",this.onTouchMove,n),this.element.removeEventListener("touchend",this.onTouchEnd,n)}onTouchStart=t=>{let{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})};onTouchMove=t=>{let{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t,r=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:r,y:o},this.emitter.emit("scroll",{deltaX:r,deltaY:o,event:t})};onTouchEnd=t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})};onWheel=t=>{let{deltaX:e,deltaY:i,deltaMode:r}=t,o=1===r?s:2===r?this.window.width:1,n=1===r?s:2===r?this.window.height:1;e*=o,i*=n,e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:t})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},a=t=>Math.min(1,1.001-Math.pow(2,-10*t)),c=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;isTouching;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new i;emitter=new o;dimensions;virtualScroll;constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:i=t,smoothWheel:o=!0,syncTouch:s=!1,syncTouchLerp:n=.075,touchInertiaExponent:c=1.7,duration:h,easing:u,lerp:p=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:v="horizontal"===f?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:g=1,autoResize:w=!0,prevent:y,virtualScroll:S,overscroll:x=!0,autoRaf:b=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:R=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:L=C,stopInertiaOnNavigate:z=!1}={}){window.lenisVersion="1.3.17",t&&t!==document.documentElement||(t=window),"number"==typeof h&&"function"!=typeof u?u=a:"function"==typeof u&&"number"!=typeof h&&(h=1),this.options={wrapper:t,content:e,eventsTarget:i,smoothWheel:o,syncTouch:s,syncTouchLerp:n,touchInertiaExponent:c,duration:h,easing:u,lerp:p,infinite:d,gestureOrientation:v,orientation:f,touchMultiplier:m,wheelMultiplier:g,autoResize:w,prevent:y,virtualScroll:S,overscroll:x,autoRaf:b,anchors:T,autoToggle:E,allowNestedScroll:R,naiveDimensions:L,stopInertiaOnNavigate:z},this.dimensions=new r(t,e,{autoResize:w}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new l(i,{touchMultiplier:m,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd,{passive:!0})),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||"smooth"!==this.isScrolling&&!1!==this.isScrolling||t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName.includes("overflow")&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().filter(t=>t instanceof HTMLAnchorElement&&t.getAttribute("href"));if(this.options.anchors){let t=e.find(t=>t.getAttribute("href")?.includes("#"));if(t){let e=t.getAttribute("href");if(e){let t="object"==typeof this.options.anchors&&this.options.anchors?this.options.anchors:void 0,i=`#${e.split("#")[1]}`;this.scrollTo(i,t)}}}this.options.stopInertiaOnNavigate&&e.find(t=>t.host===window.location.host)&&this.reset()};onPointerDown=t=>{1===t.button&&this.reset()};onVirtualScroll=t=>{if("function"==typeof this.options.virtualScroll&&!1===this.options.virtualScroll(t))return;let{deltaX:e,deltaY:i,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:i,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),s=r.type.includes("wheel");this.isTouching="touchstart"===r.type||"touchmove"===r.type;let n=0===e&&0===i;if(this.options.syncTouch&&o&&"touchstart"===r.type&&n&&!this.isStopped&&!this.isLocked)return void this.reset();let l="vertical"===this.options.gestureOrientation&&0===i||"horizontal"===this.options.gestureOrientation&&0===e;if(n||l)return;let a=r.composedPath();a=a.slice(0,a.indexOf(this.rootElement));let c=this.options.prevent;if(a.find(t=>t instanceof HTMLElement&&("function"==typeof c&&c?.(t)||t.hasAttribute?.("data-lenis-prevent")||o&&t.hasAttribute?.("data-lenis-prevent-touch")||s&&t.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.checkNestedScroll(t,{deltaX:e,deltaY:i}))))return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&o||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),r.lenisStopPropagation=!0;return}let h=i;"both"===this.options.gestureOrientation?h=Math.abs(i)>Math.abs(e)?i:e:"horizontal"===this.options.gestureOrientation&&(h=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||0===this.animatedScroll&&i>0||this.animatedScroll===this.limit&&i<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let u=o&&this.options.syncTouch,p=o&&"touchend"===r.type;p&&(h=Math.sign(this.velocity)*Math.pow(Math.abs(this.velocity),this.options.touchInertiaExponent)),this.scrollTo(this.targetScroll+h,{programmatic:!1,...u?{lerp:p?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(null!==this._resetVelocityTimeout&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(!1===this.isScrolling||"native"===this.isScrolling){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),0!==this.velocity&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle)return void this.rootElement.style.removeProperty("overflow");this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle)return void this.rootElement.style.setProperty("overflow","clip");this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=t=>{let e=t-(this.time||t);this.time=t,this.animate.advance(.001*e),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(t,{offset:i=0,immediate:r=!1,lock:o=!1,programmatic:s=!0,lerp:n=s?this.options.lerp:void 0,duration:l=s?this.options.duration:void 0,easing:c=s?this.options.easing:void 0,onStart:h,onComplete:u,force:p=!1,userData:d}={}){if(!this.isStopped&&!this.isLocked||p){if("string"==typeof t&&["top","left","start","#"].includes(t))t=0;else if("string"==typeof t&&["bottom","right","end"].includes(t))t=this.limit;else{let e;if("string"==typeof t?(e=document.querySelector(t))||("#top"===t?t=0:console.warn("Lenis: Target not found",t)):t instanceof HTMLElement&&t?.nodeType&&(e=t),e){if(this.options.wrapper!==window){let t=this.rootElement.getBoundingClientRect();i-=this.isHorizontal?t.left:t.top}let r=e.getBoundingClientRect();t=(this.isHorizontal?r.left:r.top)+this.animatedScroll}}if("number"==typeof t){if(t+=i,t=Math.round(t),this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let e=t-this.animatedScroll;e>this.limit/2?t-=this.limit:e<-this.limit/2&&(t+=this.limit)}}else t=e(0,t,this.limit);if(t===this.targetScroll){h?.(this),u?.(this);return}if(this.userData=d??{},r){this.animatedScroll=this.targetScroll=t,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=t),"number"==typeof l&&"function"!=typeof c?c=a:"function"==typeof c&&"number"!=typeof l&&(l=1),this.animate.fromTo(this.animatedScroll,t,{duration:l,easing:c,lerp:n,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",h?.(this)},onUpdate:(t,e)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=t-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=t,this.setScroll(this.scroll),s&&(this.targetScroll=t),e||this.emit(),e&&(this.reset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}checkNestedScroll(t,{deltaX:e,deltaY:i}){let r,o,s,n,l,a,c,h,u,p,d,f,v,m,g=Date.now(),w=t._lenis??={},y=this.options.gestureOrientation;if(g-(w.time??0)>2e3){w.time=Date.now();let e=window.getComputedStyle(t);w.computedStyle=e;let i=e.overflowX,u=e.overflowY;if(r=["auto","overlay","scroll"].includes(i),o=["auto","overlay","scroll"].includes(u),w.hasOverflowX=r,w.hasOverflowY=o,!r&&!o||"vertical"===y&&!o||"horizontal"===y&&!r)return!1;l=t.scrollWidth,a=t.scrollHeight,c=t.clientWidth,h=t.clientHeight,s=l>c,n=a>h,w.isScrollableX=s,w.isScrollableY=n,w.scrollWidth=l,w.scrollHeight=a,w.clientWidth=c,w.clientHeight=h}else s=w.isScrollableX,n=w.isScrollableY,r=w.hasOverflowX,o=w.hasOverflowY,l=w.scrollWidth,a=w.scrollHeight,c=w.clientWidth,h=w.clientHeight;if(!r&&!o||!s&&!n||"vertical"===y&&(!o||!n)||"horizontal"===y&&(!r||!s)||("horizontal"===y?u="x":"vertical"===y?u="y":(0!==e&&r&&s&&(u="x"),0!==i&&o&&n&&(u="y")),!u))return!1;if("x"===u)p=t.scrollLeft,d=l-c,f=e,v=r,m=s;else{if("y"!==u)return!1;p=t.scrollTop,d=a-h,f=i,v=o,m=n}return(f>0?p<d:p>0)&&v&&m}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return"horizontal"===this.options.orientation}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){var t;return this.options.infinite?(this.animatedScroll%(t=this.limit)+t)%t:this.animatedScroll}get progress(){return 0===this.limit?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return"smooth"===this.isScrolling}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),"smooth"===this.isScrolling&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}},h=t.i(158351),u=t.i(10426),p=(0,h.createContext)(null),d=new class{constructor(t){this.state=t}listeners=[];set(t){for(let e of(this.state=t,this.listeners))e(this.state)}subscribe(t){return this.listeners=[...this.listeners,t],()=>{this.listeners=this.listeners.filter(e=>e!==t)}}get(){return this.state}}(null),f=(0,h.forwardRef)(({children:t,root:e=!1,options:i={},autoRaf:r=!0,...o},s)=>{let n=(0,h.useRef)(null),l=(0,h.useRef)(null),[a,f]=(0,h.useState)(void 0);(0,h.useImperativeHandle)(s,()=>({wrapper:n.current,content:l.current,lenis:a}),[a]),(0,h.useEffect)(()=>{let t=new c({...i,...n.current&&l.current&&{wrapper:n.current,content:l.current},autoRaf:i?.autoRaf??r});return f(t),()=>{t.destroy(),f(void 0)}},[e,JSON.stringify({...i,wrapper:null,content:null})]);let v=(0,h.useRef)([]),m=(0,h.useCallback)((t,e)=>{v.current.push({callback:t,priority:e}),v.current.sort((t,e)=>t.priority-e.priority)},[]),g=(0,h.useCallback)(t=>{v.current=v.current.filter(e=>e.callback!==t)},[]);return((0,h.useEffect)(()=>{if(e&&a)return d.set({lenis:a,addCallback:m,removeCallback:g}),()=>d.set(null)},[e,a,m,g]),(0,h.useEffect)(()=>{if(!a)return;let t=t=>{for(let e=0;e<v.current.length;e++)v.current[e]?.callback(t)};return a.on("scroll",t),()=>{a.off("scroll",t)}},[a]),t)?(0,u.jsx)(p.Provider,{value:{lenis:a,addCallback:m,removeCallback:g},children:e&&"asChild"!==e?t:(0,u.jsx)("div",{ref:n,...o,children:(0,u.jsx)("div",{ref:l,children:t})})}):null}),v={};t.s(["U",0,f,"x",0,function(t,e=[],i=0){let r=(0,h.useContext)(p),o=function(t){let[e,i]=(0,h.useState)(t.get());return(0,h.useEffect)(()=>t.subscribe(t=>i(t)),[t]),e}(d),{lenis:s,addCallback:n,removeCallback:l}=r??o??v;return(0,h.useEffect)(()=>{if(t&&n&&l&&s)return n(t,i),t(s),()=>{l(t)}},[s,n,l,i,...e]),s}],264734)},529915,(t,e,i)=>{"use strict";t.i(146330),Object.defineProperty(i,"__esModule",{value:!0});var r={default:function(){return g},useLinkStatus:function(){return y}};for(var o in r)Object.defineProperty(i,o,{enumerable:!0,get:r[o]});let s=t.r(56421),n=t.r(10426),l=s._(t.r(158351)),a=t.r(158845),c=t.r(827230),h=t.r(393952),u=t.r(208317),p=t.r(833302),d=t.r(280319),f=t.r(135322),v=t.r(305422),m=t.r(179647);function g(e){var i;let r,o,s,[g,y]=(0,l.useOptimistic)(f.IDLE_LINK_STATUS),S=(0,l.useRef)(null),{href:x,as:b,children:T,prefetch:E=null,passHref:R,replace:C,shallow:L,scroll:z,onClick:N,onMouseEnter:_,onTouchStart:O,legacyBehavior:k=!1,onNavigate:M,transitionTypes:P,ref:U,unstable_dynamicOnHover:D,...W}=e;r=T,k&&("string"==typeof r||"number"==typeof r)&&(r=(0,n.jsx)("a",{children:r}));let A=l.default.useContext(c.AppRouterContext),H=!1!==E,F=!1===E?"none":!0===E?"full":"auto",B="none"!==F?"auto"===F?m.FetchStrategy.PPR:m.FetchStrategy.Full:m.FetchStrategy.PPR,j="string"==typeof(i=b||x)?i:(0,a.formatUrl)(i);if(k){if(r?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");o=l.default.Children.only(r)}let I=k?o&&"object"==typeof o&&o.ref:U,$,V=l.default.useCallback(t=>(null!==A&&(S.current=(0,f.mountLinkInstance)(t,j,A,B,H,y,$)),()=>{S.current&&((0,f.unmountLinkForCurrentNavigation)(S.current),S.current=null),(0,f.unmountPrefetchableInstance)(t)}),[H,j,A,B,y,$]),K={ref:(0,h.useMergedRef)(V,I),onClick(e){k||"function"!=typeof N||N(e),k&&o.props&&"function"==typeof o.props.onClick&&o.props.onClick(e),!A||e.defaultPrevented||function(e,i,r,o,s,n,l,a="none"){if("u">typeof window){let c,{nodeName:h}=e.currentTarget;if("A"===h.toUpperCase()&&((c=e.currentTarget.getAttribute("target"))&&"_self"!==c||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.nativeEvent&&2===e.nativeEvent.which)||e.currentTarget.hasAttribute("download"))return;if(!(0,v.isLocalURL)(i)){o&&(e.preventDefault(),location.replace(i));return}if(e.preventDefault(),n){let t=!1;if(n({preventDefault:()=>{t=!0}}),t)return}let{navigate:u}=t.r(956456);u(i,o?"replace":"push",!1===s?d.ScrollBehavior.NoScroll:d.ScrollBehavior.Default,r.current,l,a)}}(e,j,S,C,z,M,P,F)},onMouseEnter(t){k||"function"!=typeof _||_(t),k&&o.props&&"function"==typeof o.props.onMouseEnter&&o.props.onMouseEnter(t),A&&H&&(0,f.onNavigationIntent)(t.currentTarget,!0===D)},onTouchStart:function(t){k||"function"!=typeof O||O(t),k&&o.props&&"function"==typeof o.props.onTouchStart&&o.props.onTouchStart(t),A&&H&&(0,f.onNavigationIntent)(t.currentTarget,!0===D)}};return(0,u.isAbsoluteUrl)(j)?K.href=j:k&&!R&&("a"!==o.type||"href"in o.props)||(K.href=(0,p.addBasePath)(j)),s=k?l.default.cloneElement(o,K):(0,n.jsx)("a",{...W,...K,children:r}),(0,n.jsx)(w.Provider,{value:g,children:s})}let w=(0,l.createContext)(f.IDLE_LINK_STATUS),y=()=>(0,l.useContext)(w);("function"==typeof i.default||"object"==typeof i.default&&null!==i.default)&&void 0===i.default.__esModule&&(Object.defineProperty(i.default,"__esModule",{value:!0}),Object.assign(i.default,i),e.exports=i.default)},393952,(t,e,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"useMergedRef",{enumerable:!0,get:function(){return o}});let r=t.r(158351);function o(t,e){let i=(0,r.useRef)(null),o=(0,r.useRef)(null);return(0,r.useCallback)(r=>{if(null===r){let t=i.current;t&&(i.current=null,t());let e=o.current;e&&(o.current=null,e())}else t&&(i.current=s(t,r)),e&&(o.current=s(e,r))},[t,e])}function s(t,e){if("function"!=typeof t)return t.current=e,()=>{t.current=null};{let i=t(e);return"function"==typeof i?i:()=>t(null)}}("function"==typeof i.default||"object"==typeof i.default&&null!==i.default)&&void 0===i.default.__esModule&&(Object.defineProperty(i.default,"__esModule",{value:!0}),Object.assign(i.default,i),e.exports=i.default)},158845,(t,e,i)=>{"use strict";t.i(146330),Object.defineProperty(i,"__esModule",{value:!0});var r={formatUrl:function(){return l},formatWithValidation:function(){return c},urlObjectKeys:function(){return a}};for(var o in r)Object.defineProperty(i,o,{enumerable:!0,get:r[o]});let s=t.r(56421)._(t.r(719811)),n=/https?|ftp|gopher|file/;function l(t){let{auth:e,hostname:i}=t,r=t.protocol||"",o=t.pathname||"",l=t.hash||"",a=t.query||"",c=!1;e=e?encodeURIComponent(e).replace(/%3A/i,":")+"@":"",t.host?c=e+t.host:i&&(c=e+(~i.indexOf(":")?`[${i}]`:i),t.port&&(c+=":"+t.port)),a&&"object"==typeof a&&(a=String(s.urlQueryToSearchParams(a)));let h=t.search||a&&`?${a}`||"";return r&&!r.endsWith(":")&&(r+=":"),t.slashes||(!r||n.test(r))&&!1!==c?(c="//"+(c||""),o&&"/"!==o[0]&&(o="/"+o)):c||(c=""),l&&"#"!==l[0]&&(l="#"+l),h&&"?"!==h[0]&&(h="?"+h),o=o.replace(/[?#]/g,encodeURIComponent),h=h.replace("#","%23"),`${r}${c}${o}${h}${l}`}let a=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(t){return l(t)}},305422,(t,e,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"isLocalURL",{enumerable:!0,get:function(){return s}});let r=t.r(208317),o=t.r(720733);function s(t){if(!(0,r.isAbsoluteUrl)(t))return!0;try{let e=(0,r.getLocationOrigin)(),i=new URL(t,e);return i.origin===e&&(0,o.hasBasePath)(i.pathname)}catch(t){return!1}}},208317,(t,e,i)=>{"use strict";t.i(146330),Object.defineProperty(i,"__esModule",{value:!0});var r={DecodeError:function(){return g},MiddlewareNotFoundError:function(){return x},MissingStaticPage:function(){return S},NormalizeError:function(){return w},PageNotFoundError:function(){return y},SP:function(){return v},ST:function(){return m},WEB_VITALS:function(){return s},execOnce:function(){return n},getDisplayName:function(){return u},getLocationOrigin:function(){return c},getURL:function(){return h},isAbsoluteUrl:function(){return a},isResSent:function(){return p},loadGetInitialProps:function(){return f},normalizeRepeatedSlashes:function(){return d},stringifyError:function(){return b}};for(var o in r)Object.defineProperty(i,o,{enumerable:!0,get:r[o]});let s=["CLS","FCP","INP","LCP","TTFB"];function n(t){let e,i=!1;return(...r)=>(i||(i=!0,e=t(...r)),e)}let l=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,a=t=>{let e=t.charCodeAt(0);return!!(e>=65&&e<=90||e>=97&&e<=122)&&l.test(t)};function c(){let{protocol:t,hostname:e,port:i}=window.location;return`${t}//${e}${i?":"+i:""}`}function h(){let{href:t}=window.location,e=c();return t.substring(e.length)}function u(t){return"string"==typeof t?t:t.displayName||t.name||"Unknown"}function p(t){return t.finished||t.headersSent}function d(t){let e=t.split("?");return e[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(e[1]?`?${e.slice(1).join("?")}`:"")}async function f(t,e){let i=e.res||e.ctx&&e.ctx.res;if(!t.getInitialProps)return e.ctx&&e.Component?{pageProps:await f(e.Component,e.ctx)}:{};let r=await t.getInitialProps(e);if(i&&p(i))return r;if(!r)throw Error(`"${u(t)}.getInitialProps()" should resolve to an object. But found "${r}" instead.`);return r}let v="u">typeof performance,m=v&&["mark","measure","getEntriesByName"].every(t=>"function"==typeof performance[t]);class g extends Error{}class w extends Error{}class y extends Error{constructor(t){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${t}`}}class S extends Error{constructor(t,e){super(),this.message=`Failed to load static file for page: ${t} ${e}`}}class x extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function b(t){return JSON.stringify({message:t.message,stack:t.stack})}},716200,(t,e,i)=>{e.exports=t.r(25663)},65743,t=>{"use strict";t.s(["f",0,{offsetY:0}])},4538,t=>{"use strict";var e=t.i(730296);let i=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,r=`
precision highp float;

uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uA;
uniform vec2 uB;
uniform float uForce;
uniform float uRadius;
uniform float uAspect;

varying vec2 vUv;

void main() {
  vec4 s = texture2D(uState, vUv);
  float n =
    texture2D(uState, vUv + vec2(uTexel.x, 0.0)).r +
    texture2D(uState, vUv - vec2(uTexel.x, 0.0)).r +
    texture2D(uState, vUv + vec2(0.0, uTexel.y)).r +
    texture2D(uState, vUv - vec2(0.0, uTexel.y)).r;

  float next = (n * 0.5 - s.g) * 0.976;

  vec2 k = vec2(uAspect, 1.0);
  vec2 pa = (vUv - uA) * k;
  vec2 ba = (uB - uA) * k;
  float t = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  float d = length(pa - ba * t);
  next += uForce * (1.0 - smoothstep(0.0, uRadius, d));

  gl_FragColor = vec4(clamp(next, -2.0, 2.0), s.r, 0.0, 1.0);
}`;t.s(["f",0,class{targets;scene=new e.P6;camera=new e.Sc(-1,1,1,-1,0,1);material;aspect=0;width;constructor({width:t=320,radius:o=.018}={}){this.width=t,this.targets=[this.createTarget(1,1),this.createTarget(1,1)],this.material=new e.Zg({vertexShader:i,fragmentShader:r,uniforms:{uState:{value:null},uTexel:{value:new e.wq},uA:{value:new e.wq},uB:{value:new e.wq},uForce:{value:0},uRadius:{value:o},uAspect:{value:1}},depthTest:!1,depthWrite:!1}),this.scene.add(new e.kE(new e.CQ(2,2),this.material))}get texture(){return this.targets[0].texture}set radius(t){this.material.uniforms.uRadius.value=t}resize(t,e=this.width){if(.01>Math.abs(t-this.aspect)&&e===this.width)return;this.aspect=t,this.width=e;let i=Math.max(64,Math.round(e/t));this.targets.forEach(t=>t.dispose()),this.targets=[this.createTarget(e,i),this.createTarget(e,i)];let r=this.material.uniforms;r.uTexel.value.set(1/e,1/i),r.uAspect.value=t}step(t,e,i,r){let o=this.material.uniforms;o.uState.value=this.targets[0].texture,o.uA.value.copy(e),o.uB.value.copy(i),o.uForce.value=r;let s=t.getRenderTarget();t.setRenderTarget(this.targets[1]),t.render(this.scene,this.camera),t.setRenderTarget(s),this.targets.reverse()}dispose(){this.targets.forEach(t=>t.dispose()),this.material.dispose()}createTarget(t,i){return new e.qL(t,i,{type:e.HN,format:e.W1,minFilter:e.VV,magFilter:e.VV,depthBuffer:!1,stencilBuffer:!1})}}],4538)},441716,t=>{"use strict";var e=t.i(158351),i=t.i(951116);t.s(["f",0,function(){return(0,e.useSyncExternalStore)(i.K,i.e,()=>!0)}])},951116,t=>{"use strict";let e=null,i=new Set;function r(){if(null!==e)return e;try{let t=document.createElement("canvas"),i=t.getContext("webgl2")??t.getContext("webgl");e=!!i,i?.getExtension("WEBGL_lose_context")?.loseContext()}catch{e=!1}return e}t.s(["e",0,r,"J",0,function(){!1===e&&"glFailed"in document.documentElement.dataset||(e=!1,document.documentElement.dataset.glFailed="",i.forEach(t=>t()))},"K",0,function(t){return i.add(t),()=>{i.delete(t)}},"M",0,function(){return!r()||"glFailed"in document.documentElement.dataset}])},439936,t=>{"use strict";let e="CRZ.STUDIO",i=[...e],r="/fonts/SwitzerBold.woff",o="CRZ Wordmark",s=null;t.s(["m",0,o,"J",0,r,"Z",0,i,"K",0,"[data-gl-wordmark]","t",0,e,"u",0,-.05,"L",0,function(){return s??=new FontFace(o,`url(${r})`).load().then(t=>{document.fonts.add(t)}).catch(t=>{throw s=null,t})},"e",0,function(){let t=document.createElement("canvas").getContext("2d");t.font=`1000px "${o}"`;let r=i.map((i,r)=>{let o;return o=e.slice(0,r+1),t.measureText(o).width-t.measureText(i).width+-50*r}),s=t.measureText(i[0]),n=t.measureText(i[i.length-1]),l=-s.actualBoundingBoxLeft,a=r[r.length-1]+n.actualBoundingBoxRight,c=t.measureText(e).actualBoundingBoxDescent,h=t.measureText("H").actualBoundingBoxAscent,u=document.createElement("span");u.style.cssText=`position:absolute;visibility:hidden;white-space:nowrap;font:1000px/1 "${o}"`,u.textContent=i[0];let p=document.createElement("span");p.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline",u.appendChild(p),document.body.appendChild(u);let d=p.offsetTop;return u.remove(),{offsets:r.map(t=>t/1e3),inkLeft:l/1e3,inkWidth:(a-l)/1e3,descent:c/1e3,baseline:d/1e3,capHeight:h/1e3}},"B",0,function(t){let e=document.createElement("div");e.style.cssText=`position:absolute;visibility:hidden;width:var(${t})`,document.body.appendChild(e);let i=e.getBoundingClientRect().width;return e.remove(),i}])},166156,t=>{"use strict";let e=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,i=`
float mHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float mNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = mHash(i);
  float b = mHash(i + vec2(1.0, 0.0));
  float c = mHash(i + vec2(0.0, 1.0));
  float d = mHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

const mat2 M_ROT = mat2(1.6, 1.2, -1.2, 1.6);

float mFbm3(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * mNoise(p);
    p = M_ROT * p;
    a *= 0.5;
  }
  return v;
}

float mFbm4(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * mNoise(p);
    p = M_ROT * p;
    a *= 0.4;
  }
  return v;
}

vec2 mWarp(vec2 p, float t) {
  return vec2(
    mFbm3(p + vec2(0.0, 0.0) + t * vec2(0.31, 0.17)),
    mFbm3(p + vec2(5.2, 1.3) - t * vec2(0.23, 0.29))
  );
}

float mHeight(vec2 p, vec2 w, float t) {
  return mFbm4(p + 1.9 * w + vec2(t * 0.11, -t * 0.07));
}

vec3 mEnv(vec3 r) {
  float sky = smoothstep(-0.6, 1.0, r.y);
  float env = mix(0.02, 0.16, sky * sky);
  float stripH = exp(-pow((r.y - 0.45) * 9.0, 2.0)) * smoothstep(1.0, 0.1, abs(r.x + 0.1));
  float stripV = exp(-pow((r.x - 0.62) * 11.0, 2.0)) * smoothstep(0.9, -0.2, r.y);
  env += stripH * 1.0 + stripV * 0.5;
  vec3 L = normalize(vec3(-0.45, 0.65, 0.62));
  env += pow(max(dot(r, L), 0.0), 90.0) * 2.2;
  return vec3(env) * vec3(0.93, 0.96, 1.0);
}

vec3 mIridescence(float phase) {
  return 0.5 + 0.5 * cos(6.28318 * (phase + vec3(0.0, 0.33, 0.67)));
}

vec3 mercury(vec2 p, float t, vec3 extra, vec2 disp, float sheen) {
  vec2 w = mWarp(p, t);
  float e = 0.004;
  float h = mHeight(p, w, t) + extra.x;
  float hx = mHeight(p + vec2(e, 0.0), w, t) + extra.y;
  float hy = mHeight(p + vec2(0.0, e), w, t) + extra.z;

  vec3 n = normalize(vec3((h - hx) / e * 0.65, (h - hy) / e * 0.65, 1.0));
  vec3 v = vec3(0.0, 0.0, -1.0);
  vec3 nR = normalize(n + vec3(disp, 0.0));
  vec3 nB = normalize(n - vec3(disp, 0.0));

  vec3 col = vec3(
    mEnv(reflect(v, nR)).r,
    mEnv(reflect(v, n)).g,
    mEnv(reflect(v, nB)).b
  );

  float film = clamp(abs(sheen), 0.0, 1.0);
  col = mix(col, col * mIridescence(sheen * 1.5 + h) * 1.6, film);

  float fresnel = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);
  col += fresnel * 0.35;
  col *= mix(0.6, 1.05, smoothstep(0.2, 0.7, h));
  return col;
}
`,r=`
precision highp float;

uniform float uTime;
uniform float uAspect;
uniform sampler2D uRipple;
uniform float uRippleAmp;
uniform sampler2D uText;
uniform float uTextOpacity;
uniform float uTextRefract;
uniform float uDispersion;
uniform float uSheen;
uniform float uWarp;
uniform float uWarpDrift;

varying vec2 vUv;

${i}

void main() {
  vec2 scale = vec2(uAspect, 1.0) * 0.8;
  vec2 p = (vUv - 0.5) * scale;

  vec2 duv = vec2(0.004) / scale;
  vec3 raw = vec3(
    texture2D(uRipple, vUv).r,
    texture2D(uRipple, vUv + vec2(duv.x, 0.0)).r,
    texture2D(uRipple, vUv + vec2(0.0, duv.y)).r
  );

  vec2 flow = vUv * vec2(5.0, 12.0);
  vec2 warp = (vec2(
    mNoise(flow + uWarpDrift),
    mNoise(flow + vec2(17.3, 4.1) - uWarpDrift)
  ) - 0.5) * uWarp;

  p += warp * 0.16 * scale;

  vec2 slope = vec2(raw.x - raw.y, raw.x - raw.z);
  vec3 col = mercury(
    p,
    uTime,
    raw * uRippleAmp,
    slope * uDispersion + warp * 0.12,
    raw.x * uSheen + length(warp) * 0.06
  );

  float vig = smoothstep(1.25, 0.35, length((vUv - 0.5) * vec2(uAspect * 0.8, 1.0)));
  col *= mix(0.55, 1.0, vig);
  col *= mix(0.55, 1.0, smoothstep(0.0, 0.45, vUv.y));

  col = col / (1.0 + col * 0.35);
  vec2 bend = slope * uTextRefract;
  vec2 melt = warp * 0.07;
  vec3 text = vec3(
    texture2D(uText, vUv + bend * 1.6 + melt).a,
    texture2D(uText, vUv + bend + melt * 0.78).a,
    texture2D(uText, vUv + bend * 0.4 + melt * 0.56).a
  ) * uTextOpacity;
  col = mix(col, vec3(1.0), text);

  col += (mHash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) / 255.0;

  gl_FragColor = vec4(col, 1.0);
}
`;t.s(["T",0,r,"C",0,i,"G",0,e])}]);