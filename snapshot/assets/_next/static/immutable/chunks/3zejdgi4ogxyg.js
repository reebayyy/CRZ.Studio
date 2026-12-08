(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,537398,e=>{"use strict";var t=e.i(10426),r=e.i(158351),i=e.i(35259),n=e.i(335798),l=e.i(661056),o=e.i(245811);i.f.registerPlugin(n.f,l.f),e.s(["BlurReveal",0,function({text:e,as:n="p",id:a,className:u,delay:c=0}){let s=(0,r.useRef)(null),f=e.split(/\s+/).filter(Boolean);return(0,l.f)(()=>{let e=s.current;if(!e||(0,o.d)())return;let t=e.querySelectorAll("[data-reveal-word]");i.f.fromTo(t,{autoAlpha:0,filter:"blur(8px)",yPercent:35},{autoAlpha:1,filter:"blur(0px)",yPercent:0,duration:1,ease:"power3.out",stagger:.035,delay:c,clearProps:"filter,transform",scrollTrigger:{trigger:e,start:"top 85%",once:!0}})},{scope:s,dependencies:[e]}),(0,t.jsx)(n,{ref:s,id:a,className:u,children:f.map((e,i)=>(0,t.jsxs)(r.Fragment,{children:[(0,t.jsx)("span",{"data-reveal-word":!0,className:"inline-block will-change-transform",children:e}),i<f.length-1?" ":""]},i))})}])},12636,e=>{"use strict";var t=e.i(10426),r=e.i(158351),i=e.i(35259),n=e.i(245811),l=e.i(165328),o=e.i(439936),a=e.i(166156);let u=`
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,c=`
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uFill;
uniform vec4 uBand;
uniform vec2 uPointer;
uniform float uPush;
uniform float uRing;
uniform sampler2D uMask;
uniform sampler2D uSoft;
varying vec2 vUv;

${a.C}

float ripple(vec2 px) {
  vec2 d = (px - uPointer) / uRes.y;
  float r = length(d);
  float bump = exp(-r * r * 22.0) * uPush;
  float ring = sin(r * 34.0 - uRing * 10.0) * exp(-r * 4.5) * uPush * 0.6;
  return bump + ring;
}

float bevel(vec2 uv) {
  float s = texture2D(uSoft, uv).r;
  return s * s * (3.0 - 2.0 * s);
}

void main() {
  vec2 px = vUv * uRes;
  vec2 texel = 1.0 / uRes;
  vec2 p = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 0.55;

  float e = 2.0;
  float bx = bevel(vUv + vec2(texel.x * e, 0.0)) - bevel(vUv - vec2(texel.x * e, 0.0));
  float by = bevel(vUv + vec2(0.0, texel.y * e)) - bevel(vUv - vec2(0.0, texel.y * e));
  float rx = ripple(px + vec2(e, 0.0)) - ripple(px - vec2(e, 0.0));
  float ry = ripple(px + vec2(0.0, e)) - ripple(px - vec2(0.0, e));

  vec2 w = mWarp(p * 2.2, uTime);
  float ne = 0.004;
  float h = mHeight(p * 2.2, w, uTime);
  float nx = mHeight(p * 2.2 + vec2(ne, 0.0), w, uTime) - h;
  float ny = mHeight(p * 2.2 + vec2(0.0, ne), w, uTime) - h;

  vec2 slope = vec2(nx, ny) / ne * 0.35 + vec2(bx, by) * 3.2 + vec2(rx, ry) * 1.6;
  vec3 n = normalize(vec3(-slope, 1.0));

  vec2 bend = n.xy * 0.012 + vec2(rx, ry) * 0.02;
  float mask = texture2D(uMask, vUv + bend).r;

  float local = (vUv.y - uBand.x) / (uBand.y - uBand.x);
  float wave = sin(vUv.x * 26.0 + uTime * 5.0) * 0.035 + sin(vUv.x * 9.0 - uTime * 3.0) * 0.025;
  float level = uFill * 1.25 - 0.1 + wave * (1.0 - smoothstep(0.85, 1.0, uFill));
  float poured = 1.0 - smoothstep(level - 0.015, level + 0.015, local);
  float alpha = mask * poured;

  vec3 v = vec3(0.0, 0.0, -1.0);
  vec2 disp = vec2(rx, ry) * 0.6 + vec2(bx, by) * 0.4;
  vec3 nR = normalize(n + vec3(disp, 0.0));
  vec3 nB = normalize(n - vec3(disp, 0.0));
  vec3 col = vec3(
    mEnv(reflect(v, nR)).r,
    mEnv(reflect(v, n)).g,
    mEnv(reflect(v, nB)).b
  );
  col = col * 2.1 + 0.14;
  float film = clamp(length(vec2(rx, ry)) * 6.0, 0.0, 0.8);
  col = mix(col, col * mIridescence(h * 2.0 + uTime * 0.1) * 1.5, film);
  float fresnel = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.0);
  col += fresnel * 0.5;
  float lip = smoothstep(level - 0.06, level, local) * (1.0 - smoothstep(0.9, 1.0, uFill));
  col += lip * 0.6;

  gl_FragColor = vec4(col * alpha, alpha);
}`,s={duration:2.2,ease:"power2.inOut"};function f(e,t,r,i){let n=document.createElement("canvas");n.width=Math.round((e.width+2*r)*t),n.height=Math.round((e.height+2*r)*t);let l=n.getContext("2d");return l.fillStyle="#000",l.fillRect(0,0,n.width,n.height),i&&(l.filter=`blur(${i*t}px)`),l.fillStyle="#fff",l.font=`${e.size*t}px "${o.m}"`,l.textBaseline="alphabetic",e.letters.forEach(i=>{l.fillText(i.char,(i.left+r)*t,(e.baseline+r)*t)}),n}function m(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:null}function v(e,t,r){e.activeTexture(e.TEXTURE0+t);let i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),i}e.s(["FooterWordmark",0,function(){let e=(0,r.useRef)(null),o=(0,r.useRef)(null),a=(0,r.useRef)(!1),h=(0,r.useCallback)(()=>e.current?.setAttribute("data-fallback",""),[]),d=(0,l.e)(e,h);return(0,r.useEffect)(()=>{let t=e.current,r=o.current;if(!d||!t||!r)return;let l=(0,n.d)(),p=Math.min(window.devicePixelRatio,2),g=.35*d.height;r.width=Math.round((d.width+2*g)*p),r.height=Math.round((d.height+2*g)*p),Object.assign(r.style,{left:`${-g}px`,top:`${-g}px`,width:`${d.width+2*g}px`,height:`${d.height+2*g}px`});let x=r.getContext("webgl",{alpha:!0,premultipliedAlpha:!0}),T=x&&m(x,x.VERTEX_SHADER,u),w=x&&m(x,x.FRAGMENT_SHADER,c);if(!x||!T||!w)return void h();let E=x.createProgram();x.attachShader(E,T),x.attachShader(E,w),x.linkProgram(E),x.useProgram(E);let b=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,b),x.bufferData(x.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),x.STATIC_DRAW);let R=x.getAttribLocation(E,"position");x.enableVertexAttribArray(R),x.vertexAttribPointer(R,2,x.FLOAT,!1,0,0);let y=v(x,0,f(d,p,g,0)),U=v(x,1,f(d,p,g,.035*d.size)),A=g/(d.height+2*g);x.uniform1i(x.getUniformLocation(E,"uMask"),0),x.uniform1i(x.getUniformLocation(E,"uSoft"),1),x.uniform2f(x.getUniformLocation(E,"uRes"),r.width,r.height),x.uniform4f(x.getUniformLocation(E,"uBand"),A,1-A,0,0);let P={time:x.getUniformLocation(E,"uTime"),fill:x.getUniformLocation(E,"uFill"),pointer:x.getUniformLocation(E,"uPointer"),push:x.getUniformLocation(E,"uPush"),ring:x.getUniformLocation(E,"uRing")},S={fill:l||a.current?1:0,push:0,ring:0,time:0,x:-1e4,y:-1e4,lastX:0,lastY:0},L=!1,_=!1,B=performance.now(),D=e=>{let t=Math.hypot(e.clientX-S.lastX,e.clientY-S.lastY);if(S.lastX=e.clientX,S.lastY=e.clientY,!L||l)return;let i=r.getBoundingClientRect(),n=(e.clientX-i.left)*p,o=(i.bottom-e.clientY)*p;n<0||o<0||n>r.width||o>r.height||(Math.hypot(n-S.x,o-S.y)>140*p&&(S.ring=0),S.x=n,S.y=o,S.push=Math.min(1,S.push+.012*t))},I=()=>{if(!L||_)return;let e=performance.now(),t=Math.min(.05,(e-B)/1e3);B=e,l||(S.time+=.35*t),S.push*=Math.exp(-(1.6*t)),S.ring+=t,x.viewport(0,0,r.width,r.height),x.uniform1f(P.time,S.time),x.uniform1f(P.fill,S.fill),x.uniform2f(P.pointer,S.x,S.y),x.uniform1f(P.push,S.push),x.uniform1f(P.ring,S.ring),x.drawArrays(x.TRIANGLES,0,3)},F=e=>{e.preventDefault(),_=!0,h()},M=new IntersectionObserver(([e])=>{L=e.isIntersecting,B=performance.now()});M.observe(t);let k=new IntersectionObserver(([e])=>{e.isIntersecting&&!a.current&&(a.current=!0,k.disconnect(),l||i.f.to(S,{fill:1,...s}))},{threshold:.6});return a.current||k.observe(t),r.addEventListener("webglcontextlost",F),window.addEventListener("pointermove",D,{passive:!0}),i.f.ticker.add(I),()=>{i.f.ticker.remove(I),i.f.killTweensOf(S),S.fill<1&&(a.current=!1),r.removeEventListener("webglcontextlost",F),window.removeEventListener("pointermove",D),M.disconnect(),k.disconnect(),x.deleteTexture(y),x.deleteTexture(U),x.deleteBuffer(b),x.deleteProgram(E),x.deleteShader(T),x.deleteShader(w)}},[d,h]),(0,t.jsxs)("div",{ref:e,"aria-hidden":"true",className:"group relative aspect-[1360/177.454] w-full",style:d?{aspectRatio:"auto",height:d.height}:void 0,children:[(0,t.jsx)("canvas",{ref:o,className:"pointer-events-none absolute group-data-fallback:hidden"}),d&&(0,t.jsx)(l.s,{fit:d,className:"text-paper invisible group-data-fallback:visible"})]})}],12636)},729961,e=>{"use strict";var t=e.i(158351),r=e.i(716200),i=e.i(35259),n=e.i(65743);e.s(["StackController",0,function(){let e=(0,r.usePathname)();return(0,t.useEffect)(()=>{let e=document.documentElement,t=document.getElementById("site-footer"),r=document.querySelector("[data-liquid]"),l=document.querySelector("[data-site-nav]");if(!t||!r||!l)return;let o="",a=null,u=()=>{let i=t.getBoundingClientRect().top,u=i<window.innerHeight;if(u){let e=Math.max(0,i),t=`closer:${e.toFixed(1)}`;t!==o&&(o=t,r.style.zIndex="15",r.style.transform=`translate3d(0,${e}px,0)`,n.f.offsetY=e)}else"hero"!==o&&(o="hero",r.style.zIndex="",r.style.transform="",n.f.offsetY=0);u!==a&&(a=u,e.toggleAttribute("data-nav-away",a),l.inert=a)};return i.f.ticker.add(u),()=>{i.f.ticker.remove(u),e.removeAttribute("data-nav-away"),l.inert=!1,r.style.zIndex="",r.style.transform="",n.f.offsetY=0}},[e]),null}])},97153,e=>{"use strict";var t=e.i(10426),r=e.i(158351),i=e.i(821242);let n=new Intl.DateTimeFormat("en-US",{timeZone:i.c,hour:"numeric",minute:"2-digit",hour12:!0});function l(){let e=new Date,t=n.format(e).toLowerCase();return`${t} ${(0,i.L)(e)}`}function o(e){let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)}e.s(["StudioTime",0,function({className:e}){let i=(0,r.useSyncExternalStore)(o,l,()=>null);return(0,t.jsx)("p",{className:e,children:i??" "})}])},165328,e=>{"use strict";var t=e.i(10426),r=e.i(158351),i=e.i(439936),n=e.i(551360);e.s(["s",0,function({fit:e,className:r}){return e.letters.map((l,o)=>(0,t.jsx)("span",{"aria-hidden":"true",className:(0,n.f)("absolute whitespace-pre",r),style:{left:l.left,top:l.top,fontFamily:`"${i.m}"`,fontSize:e.size,lineHeight:1},children:l.char},o))},"e",0,function(e,t){let[n,l]=(0,r.useState)(null);return(0,r.useEffect)(()=>{let r=e.current;if(!r)return;let n=null,o=!0,a=()=>{var e,t;let a,u,c;if(!n||!o||!r.clientWidth)return;let s=(e=n,a=(t=r.clientWidth)/e.inkWidth,c=(u=e.capHeight*a)-e.baseline*a,{size:a,width:t,height:u,baseline:u,letters:i.Z.map((t,r)=>({char:t,left:(e.offsets[r]-e.inkLeft)*a,top:c}))});l(e=>e?.width===s.width?e:s)},u=new ResizeObserver(a);return(0,i.L)().then(()=>{o&&(n=(0,i.e)(),u.observe(r),a())}).catch(()=>t?.()),()=>{o=!1,u.disconnect()}},[e,t]),n}])},821242,e=>{"use strict";let t=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",timeZoneName:"shortOffset"});function r(e=new Date){return"GMT-5"===t.formatToParts(e).find(e=>"timeZoneName"===e.type)?.value?"CT":"ET"}e.s(["c",0,"America/Bogota","L",0,r,"a",0,function(e=new Date){return"CT"===r(e)?"Central Time":"Eastern Time"}])}]);