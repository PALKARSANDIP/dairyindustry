"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[6654],{64509:(e,t,o)=>{o.d(t,{$n:()=>tC,$w:()=>t8,A3:()=>I,AM:()=>oE,B3:()=>v,BJ:()=>oP,CA:()=>tl,Cy:()=>tT,D0:()=>N,DP:()=>Z,DZ:()=>tD,Dr:()=>rR,EY:()=>tm,EZ:()=>t5,Ex:()=>tv,GD:()=>oh,GE:()=>tf,JU:()=>e6,KC:()=>T,M4:()=>Q,Ml:()=>y,NP:()=>U,Nj:()=>rk,PR:()=>L,Pm:()=>D,Q3:()=>z,QY:()=>E,Qx:()=>w,Sc:()=>t_,U1:()=>A,W1:()=>r$,WE:()=>R,WP:()=>of,Wd:()=>ol,XS:()=>oo,Xy:()=>eo,Z4:()=>oi,ZL:()=>op,Zp:()=>tz,aY:()=>et,az:()=>th,bz:()=>Y,cF:()=>P,cV:()=>tG,cZ:()=>K,dO:()=>oU,dU:()=>t9,eu:()=>ti,fs:()=>o0,g5:()=>tj,gK:()=>e2,jt:()=>en,ks:()=>ro,l6:()=>oJ,l_:()=>e1,m_:()=>rp,mc:()=>tJ,nY:()=>S,oz:()=>rz,q4:()=>C,qW:()=>rm,rX:()=>rI,sU:()=>x,sb:()=>j,so:()=>ty,sx:()=>oA,u4:()=>t6,vE:()=>ru,wb:()=>rA,wj:()=>ox,xA:()=>tB,y$:()=>tk,zd:()=>k});var r=o(56555),n=o(95155),i=o(11748),a=o(12115),d=o(60308),l=o(37849),s=o(50475),c=o(95392),u=o(58146),f=o(88334),p=o(14492),h=o(26497),g=o(70189),m=o(47650),b=o(88106);let v=r.B3,w=(0,r.me)(),y=[],x={},$={card:{initial:{scale:.97,willChange:"transform"},hidden:{opacity:0},visible:{opacity:1,transition:{when:"beforeChildren",duration:.1}},scaleIn:{scale:1},scaleOut:{scale:.97}},children:{hidden:{opacity:0},visible:{opacity:1}},transition:{type:"spring",visualDuration:.2,bounce:.25}};function k(e){return S(e)||R(e)}function j(e){return e instanceof Node&&e.nodeType===Node.ELEMENT_NODE}function S(e){return j(e)&&"A"===e.nodeName}function I(e){return j(e)&&"INPUT"===e.nodeName}function R(e){return j(e)&&"BUTTON"===e.nodeName}function C(e){return j(e)&&"SELECT"===e.nodeName}function E(e){return j(e)&&"TEXTAREA"===e.nodeName}function z(e,t){return e.contains(t)||e===t}function N(e){return 0===e?0:`${e/16}rem`}function A(e,t,o){return(t?.map(o)||[]).map((t,o)=>0===o?t:{[`@media screen and (min-width: ${e[o-1]}px)`]:t})}function _(e,t){return void 0===e?t||y:Array.isArray(e)?e:[e]}function W(e,t,o=y){if(!Array.isArray(o))throw Error("the property must be array of numbers");if(0===o.length)return null;let{media:n,space:i}=(0,r.JW)(e);return A(n,o,e=>{var o;return o=N(i[e]),t.reduce((e,t)=>(e[t]=o,e),{})})}function M(e,t){let{$size:o,$weight:n}=t,{font:i,media:a}=(0,r.JW)(t.theme),{family:d,sizes:l,weights:s}=i[e],c=n&&s[n]||s.regular,u=l[2],f={position:"relative",fontFamily:d,fontWeight:`${c}`,padding:"1px 0",margin:0,"&:before":{content:'""',display:"block",height:0},"&:after":{content:'""',display:"block",height:0},"& > code, & > span":{display:"block"},"&:not([hidden])":{display:"block"}};return o?[f,...A(a,o,e=>(function(e){let{ascenderHeight:t,descenderHeight:o,fontSize:r,iconSize:n,letterSpacing:i,lineHeight:a}=e,d=t+o,l=a-d,s=2*Math.floor(1.125*r/2)+1;return{fontSize:N(r),lineHeight:`calc(${a} / ${r})`,letterSpacing:N(i),transform:`translateY(${N(o)})`,"&:before":{marginTop:`calc(${N(0-d)} - 1px)`},"&:after":{marginBottom:"-1px"},"& svg:not([data-sanity-icon])":{fontSize:`calc(${s} / 16 * 1rem)`,margin:N((l-s)/2)},"& [data-sanity-icon]":{fontSize:`calc(${n} / 16 * 1rem)`,margin:N((l-n)/2)}}})(l[e]||u))]:(M.warned||(console.warn("No size specified for responsive font",{fontKey:e,$size:o,props:t,base:f}),M.warned=!0),[f])}function H(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$align,e=>({textAlign:e}))}function T(e,t){let o,r=(0,i.c)(3);r[0]!==t||r[1]!==e?(o=()=>[_(e,t),JSON.stringify(e??t)],r[0]=t,r[1]=e,r[2]=o):o=r[2];let[n,d]=(0,a.useState)(o),[l,s]=n,c=JSON.stringify(e??t);return c!==s&&d([_(e,t),c]),l}function L(e,t,o){let r,n,d,l=(0,i.c)(9),s=void 0===t?F:t;l[0]!==o||l[1]!==s||l[2]!==e?(r=t=>{if(!e)return;let r=t.target;if(!(r instanceof Node))return;let n=o?.();if(!n||n.contains(r)){for(let e of s().flat())if(e&&(r===e||e.contains(r)))return;e(t)}},l[0]=o,l[1]=s,l[2]=e,l[3]=r):r=l[3];let c=(0,b.J)(r),u=!!e;l[4]!==u||l[5]!==c?(n=()=>{if(!u)return;let e=e=>c(e);return document.addEventListener("mousedown",e),()=>{document.removeEventListener("mousedown",e)}},l[4]=u,l[5]=c,l[6]=n):n=l[6],l[7]!==u?(d=[u],l[7]=u,l[8]=d):d=l[8],(0,a.useEffect)(n,d),(0,a.useDebugValue)(e?"MouseDown On":"MouseDown Off")}function F(){return y}function J(e,t){let o,r,n=(0,i.c)(4);n[0]!==t||n[1]!==e?(o=()=>{e.current?.setCustomValidity(t||"")},r=[t,e],n[0]=t,n[1]=e,n[2]=o,n[3]=r):(o=n[2],r=n[3]),(0,a.useEffect)(o,r)}let O="u">typeof document&&"u">typeof window&&window.ResizeObserver?window.ResizeObserver:g.tb,B=function(){let e=new WeakMap,t=new WeakMap;return{subscribe(o,r){let n=t.get(o)||[],i=e.get(o);return t.has(o)||(t.set(o,n),i=({subscribe(e,t){let o=new O(([e])=>{t({_contentRect:e.contentRect,border:{width:e.borderBoxSize[0].inlineSize,height:e.borderBoxSize[0].blockSize},content:{width:e.contentRect.width,height:e.contentRect.height}})});return o.observe(e),()=>{o.unobserve(e),o.disconnect()}}}).subscribe(o,e=>{for(let t of n)t(e)})),n.push(r),()=>{let e=n.indexOf(r);e>-1&&n.splice(e,1),0===n.length&&i&&i()}}}}();function P(e){let t,o,r=(0,i.c)(3),[n,d]=(0,a.useState)(null);return r[0]!==e?(t=()=>{if(e)return B.subscribe(e,d)},o=[e],r[0]=e,r[1]=t,r[2]=o):(t=r[1],o=r[2]),(0,a.useEffect)(t,o),n}function D(e){let t,o,r,n=(0,i.c)(5);n[0]!==e?(t=t=>e(t),n[0]=e,n[1]=t):t=n[1];let d=(0,b.J)(t);n[2]!==d?(o=()=>{let e=e=>d(e);return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},n[2]=d,n[3]=o):o=n[3],n[4]===Symbol.for("react.memo_cache_sentinel")?(r=[],n[4]=r):r=n[4],(0,a.useEffect)(o,r)}function V(e,t){let o,r,n=(0,i.c)(4);return(0,a.useDebugValue)(e),n[0]!==e?(o=t=>{let o=window.matchMedia(e);return o.addEventListener("change",t),()=>o.removeEventListener("change",t)},n[0]=e,n[1]=o):o=n[1],n[2]!==e?(r=()=>window.matchMedia(e).matches,n[2]=e,n[3]=r):r=n[3],(0,a.useSyncExternalStore)(o,r,t)}let G=function(){if("u">typeof globalThis)return globalThis;if("u">typeof window)return window;if("u">typeof self)return self;if("u">typeof global)return global;throw Error("@sanity/ui: could not locate global scope")}();function Y(e,t){let o=Symbol.for(e);return typeof document>"u"?(0,a.createContext)(t):(G[o]=G[o]||(0,a.createContext)(t),G[o])}let X=Y("@sanity/ui/context/theme",null);function U(e){let t,o,l,s,c=(0,i.c)(15),u=(0,a.useContext)(X),{children:f}=e,p=e.scheme??(u?.scheme||"light"),h=e.theme??(u?.theme||null),g=e.tone??(u?.tone||"default");e:{let e;if(!h){t=null;break e}c[0]!==h||c[1]!==p||c[2]!==g?(e={version:0,theme:h,scheme:p,tone:g},c[0]=h,c[1]=p,c[2]=g,c[3]=e):e=c[3],t=e}let m=t;t:{let e;if(!h){o=null;break t}c[4]!==h||c[5]!==p||c[6]!==g?(e=(0,r.sR)(h,p,g),c[4]=h,c[5]=p,c[6]=g,c[7]=e):e=c[7],o=e}let b=o;if(!b){let e;return c[8]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)("pre",{children:'ThemeProvider: no "theme" property provided'}),c[8]=e):e=c[8],e}return c[9]!==f||c[10]!==b?(l=(0,n.jsx)(d.NP,{theme:b,children:f}),c[9]=f,c[10]=b,c[11]=l):l=c[11],c[12]!==l||c[13]!==m?(s=(0,n.jsx)(X.Provider,{value:m,children:l}),c[12]=l,c[13]=m,c[14]=s):s=c[14],s}function q(){let e=(0,a.useContext)(X);if(!e)throw Error("useRootTheme(): missing context value");return e}function K(e){let t,o=(0,i.c)(5),{children:r,scheme:a,tone:d}=e,l=q(),s=a||l.scheme;return o[0]!==r||o[1]!==l.theme||o[2]!==s||o[3]!==d?(t=(0,n.jsx)(U,{scheme:s,theme:l.theme,tone:d,children:r}),o[0]=r,o[1]=l.theme,o[2]=s,o[3]=d,o[4]=t):t=o[4],t}function Z(){return(0,d.DP)()}function Q(){let e,t=(0,i.c)(2),o=(0,d.DP)();return t[0]!==o?(e=(0,r.JW)(o),t[0]=o,t[1]=e):e=t[1],e}function ee(){return 0}function et(){let e,t=(0,i.c)(2),{media:o}=Q();t[0]!==o?(e=function(e){let t,o=e.length,r=()=>{if(!t){t=[];for(let n=o;n>-1;n-=1){var r;let o=0===(r=n)?`screen and (max-width: ${e[r]-1}px)`:r===e.length?`screen and (min-width: ${e[r-1]}px)`:`screen and (min-width: ${e[r-1]}px) and (max-width: ${e[r]-1}px)`;t.push({index:n,mq:window.matchMedia(o)})}}return t};return{getSnapshot:()=>{for(let{index:e,mq:t}of r())if(t.matches)return e;return 0},subscribe:e=>{let t=[];for(let{mq:o}of r()){let r=()=>{o.matches&&e()};o.addEventListener("change",r),t.push(()=>o.removeEventListener("change",r))}return()=>{for(let e of t)e()}}}}(o),t[0]=o,t[1]=e):e=t[1];let r=e;return(0,a.useSyncExternalStore)(r.subscribe,r.getSnapshot,ee)}function eo(e){return V("(prefers-color-scheme: dark)",void 0===e?er:e)}function er(){return!1}function en(e){return V("(prefers-reduced-motion: reduce)",void 0===e?ei:e)}function ei(){return!1}function ea(e){let{card:t,media:o}=(0,r.JW)(e.theme),n=`${t.border?.width??1}px solid var(--card-border-color)`;return A(o,e.$border,e=>e?{"&&":{border:n}}:{"&&":{border:0}})}function ed(e){let{card:t,media:o}=(0,r.JW)(e.theme),n=`${t.border?.width??1}px solid var(--card-border-color)`;return A(o,e.$borderTop,e=>e?{"&&":{borderTop:n}}:{"&&":{borderTop:0}})}function el(e){let{card:t,media:o}=(0,r.JW)(e.theme),n=`${t.border?.width??1}px solid var(--card-border-color)`;return A(o,e.$borderRight,e=>e?{"&&":{borderRight:n}}:{"&&":{borderRight:0}})}function es(e){let{card:t,media:o}=(0,r.JW)(e.theme),n=`${t.border?.width??1}px solid var(--card-border-color)`;return A(o,e.$borderBottom,e=>e?{"&&":{borderBottom:n}}:{"&&":{borderBottom:0}})}function ec(e){let{card:t,media:o}=(0,r.JW)(e.theme),n=`${t.border?.width??1}px solid var(--card-border-color)`;return A(o,e.$borderLeft,e=>e?{"&&":{borderLeft:n}}:{"&&":{borderLeft:0}})}U.displayName="ThemeProvider",K.displayName="ThemeColorProvider";let eu={'&[data-as="ul"],&[data-as="ol"]':{listStyle:"none"}},ef={content:"content-box",border:"border-box"},ep={stretch:"stretch",fill:"100%"};function eh(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$display,e=>({"&:not([hidden])":{display:e}}))}function eg(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$sizing,e=>({boxSizing:ef[e]}))}function em(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$height,e=>({height:ep[e]}))}function eb(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$overflow,e=>({overflow:e}))}let ev={minWidth:0,minHeight:0};function ew(){return[ev,ey]}function ey(e){let{media:t}=(0,r.JW)(e.theme);return e.$flex?A(t,e.$flex,e=>({flex:`${e}`})):y}let ex={"&&:not([hidden])":{display:"flex"}};function e$(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$align,e=>({alignItems:e}))}function ek(e){let{media:t,space:o}=(0,r.JW)(e.theme);return A(t,e.$gap,e=>({gap:e?N(o[e]):void 0}))}function ej(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$wrap,e=>({flexWrap:e}))}function eS(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$justify,e=>({justifyContent:e}))}function eI(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$direction,e=>({flexDirection:e}))}function eR(e){return`inset 0 0 0 ${e.width}px ${e.color}`}function eC(e){let{base:t,border:o,focusRing:r}=e,n=r.offset+r.width,i=0-r.offset,a=t?t.bg:"var(--card-bg-color)";return[i>0&&`inset 0 0 0 ${i}px var(--card-focus-ring-color)`,o&&eR(o),i<0&&`0 0 0 ${0-i}px ${a}`,n>0&&`0 0 0 ${n}px var(--card-focus-ring-color)`].filter(Boolean).join(",")}let eE={auto:"auto",full:"1 / -1"},ez={auto:"auto",full:"1 / -1"};function eN(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$row,e=>"number"==typeof e?{gridRow:`span ${e} / span ${e}`}:{gridRow:eE[e]})}function eA(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$rowStart,e=>({gridRowStart:`${e}`}))}function e_(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$rowEnd,e=>({gridRowEnd:`${e}`}))}function eW(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$column,e=>"number"==typeof e?{gridColumn:`span ${e} / span ${e}`}:{gridColumn:ez[e]})}function eM(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$columnStart,e=>({gridColumnStart:`${e}`}))}function eH(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$columnEnd,e=>({gridColumnEnd:`${e}`}))}let eT={"&&:not([hidden])":{display:"grid"},'&[data-as="ul"],&[data-as="ol"]':{listStyle:"none"}},eL={auto:"auto",min:"min-content",max:"max-content",fr:"minmax(0, 1fr)"},eF={auto:"auto",min:"min-content",max:"max-content",fr:"minmax(0, 1fr)"};function eJ(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$autoFlow,e=>({gridAutoFlow:e}))}function eO(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$autoRows,e=>({gridAutoRows:e&&eF[e]}))}function eB(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$autoCols,e=>({gridAutoColumns:e&&eL[e]}))}function eP(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$columns,e=>({gridTemplateColumns:e&&`repeat(${e},minmax(0,1fr));`}))}function eD(e){let{media:t}=(0,r.JW)(e.theme);return A(t,e.$rows,e=>({gridTemplateRows:e&&`repeat(${e},minmax(0,1fr));`}))}function eV(e){let{media:t,space:o}=(0,r.JW)(e.theme);return A(t,e.$gap,e=>({gridGap:e?N(o[e]):void 0}))}function eG(e){let{media:t,space:o}=(0,r.JW)(e.theme);return A(t,e.$gapX,e=>({columnGap:e?N(o[e]):void 0}))}function eY(e){let{media:t,space:o}=(0,r.JW)(e.theme);return A(t,e.$gapY,e=>({rowGap:e?N(o[e]):void 0}))}function eX(e){let{$fontSize:t,$iconLeft:o,$iconRight:n,$padding:i,$space:a}=e,{font:d,media:l,space:s}=(0,r.JW)(e.theme),c=Math.max(i.length,a.length,t.length),u=[],f=[],p=[];for(let e=0;e<c;e+=1)p[e]=void 0===t[e]?p[e-1]:t[e],u[e]=void 0===i[e]?u[e-1]:i[e],f[e]=void 0===a[e]?f[e-1]:a[e];return A(l,u,(e,t)=>{let r=d.text.sizes[p[t]]||d.text.sizes[2],i=r.lineHeight-r.ascenderHeight-r.descenderHeight,a=s[u[t]],l=s[f[t]],c={paddingTop:N(a-r.ascenderHeight),paddingRight:N(a),paddingBottom:N(a-r.descenderHeight),paddingLeft:N(a)};return n&&(c.paddingRight=N(a+i+l)),o&&(c.paddingLeft=N(a+i+l)),c})}function eU(e){return eX({...e,$iconRight:!0})}let eq=(0,d.AH)`
  &:not([hidden]) {
    display: flex;
  }

  align-items: center;
`;function eK(){return eq}function eZ(e){let{$scheme:t,$tone:o,$weight:n}=e,{color:i,font:a}=(0,r.JW)(e.theme);return(0,d.AH)`
    appearance: none;
    background: none;
    border: 0;
    border-radius: 0;
    outline: none;
    width: 100%;
    box-sizing: border-box;
    font-family: ${a.text.family};
    font-weight: ${n&&a.text.weights[n]||a.text.weights.regular};
    margin: 0;
    position: relative;
    z-index: 1;
    display: block;

    /* NOTE: This is a hack to disable Chrome’s autofill styles */
    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-text-fill-color: var(--input-fg-color) !important;
      transition: background-color 5000s;
      transition-delay: 86400s /* 24h */;
    }

    /* &:is(textarea) */
    &[data-as='textarea'] {
      resize: none;
    }

    color: var(--input-fg-color);

    &::placeholder {
      color: var(--input-placeholder-color);
    }

    &[data-scheme='${t}'][data-tone='${o}'] {
      --input-fg-color: ${i.input.default.enabled.fg};
      --input-placeholder-color: ${i.input.default.enabled.placeholder};

      /* enabled */
      &:not(:invalid):not(:disabled):not(:read-only) {
        --input-fg-color: ${i.input.default.enabled.fg};
        --input-placeholder-color: ${i.input.default.enabled.placeholder};
      }

      /* disabled */
      &:not(:invalid):disabled {
        --input-fg-color: ${i.input.default.disabled.fg};
        --input-placeholder-color: ${i.input.default.disabled.placeholder};
      }

      /* invalid */
      &:invalid {
        --input-fg-color: ${i.input.invalid.enabled.fg};
        --input-placeholder-color: ${i.input.invalid.enabled.placeholder};
      }

      /* readOnly */
      &:read-only {
        --input-fg-color: ${i.input.default.readOnly.fg};
        --input-placeholder-color: ${i.input.default.readOnly.placeholder};
      }
    }
  `}function eQ(e){let{font:t,media:o}=(0,r.JW)(e.theme);return A(o,e.$fontSize,e=>{let o=t.text.sizes[e]||t.text.sizes[2];return{fontSize:N(o.fontSize),lineHeight:`${o.lineHeight/o.fontSize}`}})}function e0(e){let{$hasPrefix:t,$hasSuffix:o,$scheme:n,$tone:i,$unstableDisableFocusRing:a}=e,{color:l,input:s}=(0,r.JW)(e.theme);return(0,d.AH)`
    --input-box-shadow: none;

    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: block;
    pointer-events: none;
    z-index: 0;

    background-color: var(--card-bg-color);
    box-shadow: var(--input-box-shadow);

    border-top-left-radius: ${t?0:void 0};
    border-bottom-left-radius: ${t?0:void 0};
    border-top-right-radius: ${o?0:void 0};
    border-bottom-right-radius: ${o?0:void 0};

    &[data-scheme='${n}'][data-tone='${i}'] {
      --card-bg-color: ${l.input.default.enabled.bg};
      --card-fg-color: ${l.input.default.enabled.fg};

      /* enabled */
      *:not(:disabled) + &[data-border] {
        --input-box-shadow: ${eR({color:l.input.default.enabled.border,width:s.border.width})};
      }

      /* invalid */
      *:not(:disabled):invalid + & {
        --card-bg-color: ${l.input.invalid.enabled.bg};
        --card-fg-color: ${l.input.invalid.enabled.fg};

        &[data-border] {
          --input-box-shadow: ${eR({color:l.input.invalid.enabled.border,width:s.border.width})};
        }
      }

      /* focused */
      *:not(:disabled):focus + & {
        &[data-border] {
          --input-box-shadow: ${a?void 0:eC({border:{color:l.input.default.enabled.border,width:s.border.width},focusRing:s.text.focusRing})};
        }

        &:not([data-border]) {
          --input-box-shadow: ${a?void 0:eC({focusRing:s.text.focusRing})};
        }
      }

      /* disabled */
      *:not(:invalid):disabled + & {
        --card-bg-color: ${l.input.default.disabled.bg} !important;
        --card-fg-color: ${l.input.default.disabled.fg} !important;
        --card-icon-color: ${l.input.default.disabled.fg} !important;

        &[data-border] {
          --input-box-shadow: ${eR({color:l.input.default.disabled.border,width:s.border.width})};
        }
      }

      *:invalid:disabled + & {
        --card-bg-color: ${l.input.invalid.disabled.bg} !important;
        --card-fg-color: ${l.input.invalid.disabled.fg} !important;
        --card-icon-color: ${l.input.invalid.disabled.fg} !important;

        &[data-border] {
          --input-box-shadow: ${eR({color:l.input.invalid.disabled.border,width:s.border.width})};
        }
      }

      /* readOnly */
      *:not(:invalid):read-only + & {
        --card-bg-color: ${l.input.default.readOnly.bg} !important;
        --card-fg-color: ${l.input.default.readOnly.fg} !important;
      }

      *:invalid:read-only + & {
        --card-bg-color: ${l.input.invalid.readOnly.bg} !important;
        --card-fg-color: ${l.input.invalid.readOnly.fg} !important;
      }

      /* hovered */
      @media (hover: hover) {
        *:not(:disabled):not(:read-only):not(:invalid):hover + & {
          --card-bg-color: ${l.input.default.hovered.bg};
          --card-fg-color: ${l.input.default.hovered.fg};
        }

        *:invalid:not(:disabled):not(:read-only):hover + & {
          --card-bg-color: ${l.input.invalid.hovered.bg};
          --card-fg-color: ${l.input.invalid.hovered.fg};
        }

        *:not(:disabled):not(:read-only):not(:invalid):not(:focus):hover + &[data-border] {
          --input-box-shadow: ${eR({color:l.input.default.hovered.border,width:s.border.width})};
        }

        *:invalid:not(:disabled):not(:read-only):not(:focus):hover + &[data-border] {
          --input-box-shadow: ${eR({color:l.input.invalid.hovered.border,width:s.border.width})};
        }
      }
    }
  `}function e1(e){let{theme:t}=e;return[W(t,["padding"],e.$padding),W(t,["paddingLeft","paddingRight"],e.$paddingX),W(t,["paddingTop","paddingBottom"],e.$paddingY),W(t,["paddingTop"],e.$paddingTop),W(t,["paddingRight"],e.$paddingRight),W(t,["paddingBottom"],e.$paddingBottom),W(t,["paddingLeft"],e.$paddingLeft)].filter(Boolean)}function e2(e){let{media:t,radius:o}=(0,r.JW)(e.theme);return A(t,e.$radius,e=>{let t=0;return"number"==typeof e&&(t=N(o[e])),"full"===e&&(t="9999px"),{borderRadius:t}})}function e4(e,t){return`${e.map(N).join(" ")} ${t}`}let e3=d.I4.span.withConfig({displayName:"SpanWithTextOverflow",componentId:"sc-ol2i3b-0"})`display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;overflow:clip;`,e5=d.I4.div.withConfig({displayName:"StyledLabel",componentId:"sc-1luap7z-0"})(function(e){return M("label",e)},H,function(e){let{$accent:t,$muted:o}=e,{font:n}=(0,r.JW)(e.theme);return(0,d.AH)`
    text-transform: uppercase;

    ${t&&(0,d.AH)`
      color: var(--card-accent-fg-color);
    `}

    ${o&&(0,d.AH)`
      color: var(--card-muted-fg-color);
    `}

    & code {
      font-family: ${n.code.family};
      border-radius: 1px;
    }

    & a {
      text-decoration: none;
      border-radius: 1px;
    }

    & svg {
      /* Certain popular CSS libraries changes the defaults for SVG display */
      /* Make sure SVGs are rendered as inline elements */
      display: inline;
    }

    & [data-sanity-icon] {
      vertical-align: baseline;
    }
  `}),e6=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p=(0,i.c)(22);p[0]!==e?({accent:o,align:r,children:a,muted:l,size:s,textOverflow:c,weight:u,...d}=e,p[0]=e,p[1]=o,p[2]=r,p[3]=a,p[4]=d,p[5]=l,p[6]=s,p[7]=c,p[8]=u):(o=p[1],r=p[2],a=p[3],d=p[4],l=p[5],s=p[6],c=p[7],u=p[8]);let h=void 0!==l&&l,g=void 0===s?2:s,m=a;if("ellipsis"===c){let e;p[9]!==m?(e=(0,n.jsx)(e3,{children:m}),p[9]=m,p[10]=e):e=p[10],m=e}else{let e;p[11]!==m?(e=(0,n.jsx)("span",{children:m}),p[11]=m,p[12]=e):e=p[12],m=e}let b=T(r),v=T(g);return p[13]!==o||p[14]!==m||p[15]!==h||p[16]!==t||p[17]!==d||p[18]!==b||p[19]!==v||p[20]!==u?(f=(0,n.jsx)(e5,{"data-ui":"Label",...d,$accent:o,$align:b,$muted:h,$size:v,$weight:u,ref:t,children:m}),p[13]=o,p[14]=m,p[15]=h,p[16]=t,p[17]=d,p[18]=b,p[19]=v,p[20]=u,p[21]=f):f=p[21],f});e6.displayName="ForwardRef(Label)";let e7={root:function(e){let{$color:t}=e,{avatar:o}=(0,r.JW)(e.theme);return{"--avatar-bg-color":`var(--card-avatar-${t}-bg-color)`,"--avatar-fg-color":`var(--card-avatar-${t}-fg-color)`,backgroundColor:"var(--avatar-bg-color)",position:"relative",boxSizing:"border-box",userSelect:"none",boxShadow:"0 0 0 1px var(--card-bg-color)",'&[data-status="inactive"]':{opacity:"0.5"},"&>svg":{"&:not([hidden])":{display:"block"}},'&[data-as="button"]':{WebkitFontSmoothing:"inherit",appearance:"none",margin:0,padding:0,border:0,font:"inherit",color:"inherit",outline:"none","&:focus":{boxShadow:eC({focusRing:o.focusRing})},"&:focus:not(:focus-visible)":{boxShadow:"none"}}}},arrow:function(){return{position:"absolute",boxSizing:"border-box",zIndex:"0",opacity:"0",transition:"all 0.2s linear",transform:"rotate(-90deg) translate3d(0, 6px, 0)",left:0,right:0,top:0,bottom:0,"& > svg":{width:"11px",height:"7px",position:"absolute",top:"-5px",left:"50%",transform:"translateX(-6px)","&:not([hidden])":{display:"block"}},"[data-arrow-position='inside'] > &":{transform:"rotate(-90deg) translate3d(0, 6px, 0)",opacity:"0"},"[data-arrow-position='top'] > &":{opacity:"1",transform:"rotate(0deg)"},"[data-arrow-position='bottom'] > &":{opacity:"1",transform:"rotate(-180deg)"}}},bgStroke:function(){return{strokeWidth:"4px",stroke:"var(--card-bg-color)"}},stroke:function(){return{strokeWidth:"2px",stroke:"var(--avatar-bg-color)",'[data-status="editing"] &':{strokeDasharray:"2 4",strokeLinecap:"round"}}},initials:function(){return{width:"100%",height:"100%",color:"var(--avatar-fg-color)",alignItems:"center",justifyContent:"center",textTransform:"uppercase",textAlign:"center",borderRadius:"50%","&:not([hidden])":{display:"flex"}}},image:function(){return{position:"relative"}}},e8=d.I4.div.withConfig({displayName:"StyledAvatar",componentId:"sc-1rj7kl0-0"})(function(e){let{avatar:t,media:o}=(0,r.JW)(e.theme);return A(o,e.$size,e=>{let o=t.sizes[e]||t.sizes[0];return{width:N(o.size),height:N(o.size),borderRadius:N(o.size/2),"&>svg":{width:N(o.size),height:N(o.size),borderRadius:N(o.size/2)}}})},e7.root),e9=d.I4.div.withConfig({displayName:"Arrow",componentId:"sc-1rj7kl0-1"})(e7.arrow),te=d.I4.ellipse.withConfig({displayName:"BgStroke",componentId:"sc-1rj7kl0-2"})(e7.bgStroke),tt=d.I4.ellipse.withConfig({displayName:"Stroke",componentId:"sc-1rj7kl0-3"})(e7.stroke),to=d.I4.div.withConfig({displayName:"Initials",componentId:"sc-1rj7kl0-4"})(e7.initials),tr=(0,d.I4)(e6).withConfig({displayName:"InitialsLabel",componentId:"sc-1rj7kl0-5"})({color:"inherit"}),tn=d.I4.svg.withConfig({displayName:"AvatarImage",componentId:"sc-1rj7kl0-6"})(e7.image),ti=(0,a.forwardRef)(function(e,t){let o,r,d,s,c,u,f,p,h,g,m,b,v,w,y,x,$,k,j,S,I,R,C=(0,i.c)(52);C[0]!==e?({__unstable_hideInnerStroke:o,as:s,color:h,src:p,title:b,initials:c,onImageLoadError:u,arrowPosition:d,animateArrowFrom:r,status:g,size:m,...f}=e,C[0]=e,C[1]=o,C[2]=r,C[3]=d,C[4]=s,C[5]=c,C[6]=u,C[7]=f,C[8]=p,C[9]=h,C[10]=g,C[11]=m,C[12]=b):(o=C[1],r=C[2],d=C[3],s=C[4],c=C[5],u=C[6],f=C[7],p=C[8],h=C[9],g=C[10],m=C[11],b=C[12]);let E=void 0===h?"gray":h,z=void 0===g?"online":g,N=void 0===m?1:m,{avatar:A}=Q(),_=l.isValidElementType(s)?s:"div",W=T(N),M=(A.sizes[W[0]]||A.sizes[0]).size,H=M/2,L=(0,a.useId)(),[F,J]=(0,a.useState)(r||d||"inside"),[O,B]=(0,a.useState)(!1),P=`avatar-image-${L}`;C[13]!==F||C[14]!==d?(v=()=>{if(F===d)return;let e=requestAnimationFrame(()=>J(d));return()=>cancelAnimationFrame(e)},w=[F,d],C[13]=F,C[14]=d,C[15]=v,C[16]=w):(v=C[15],w=C[16]),(0,a.useEffect)(v,w),C[17]!==p?(y=()=>{p&&B(!1)},x=[p],C[17]=p,C[18]=y,C[19]=x):(y=C[18],x=C[19]),(0,a.useEffect)(y,x),C[20]!==u?($=()=>{B(!0),u&&u(Error("Avatar: the image failed to load"))},C[20]=u,C[21]=$):$=C[21];let D=$;C[22]!==W?(k=W.map(ta),C[22]=W,C[23]=k):k=C[23];let V=k,G="string"==typeof _?_:void 0;return C[24]!==E?(j=(0,n.jsx)(e9,{children:(0,n.jsx)("svg",{width:"11",height:"7",viewBox:"0 0 11 7",fill:"none",children:(0,n.jsx)("path",{d:"M6.67948 1.50115L11 7L0 7L4.32052 1.50115C4.92109 0.736796 6.07891 0.736795 6.67948 1.50115Z",fill:E})})}),C[24]=E,C[25]=j):j=C[25],C[26]!==o||C[27]!==H||C[28]!==M||C[29]!==D||C[30]!==O||C[31]!==P||C[32]!==p?(S=!O&&p&&(0,n.jsxs)(tn,{viewBox:`0 0 ${M} ${M}`,fill:"none",children:[(0,n.jsx)("defs",{children:(0,n.jsx)("pattern",{id:P,patternContentUnits:"objectBoundingBox",width:"1",height:"1",children:(0,n.jsx)("image",{href:p,width:"1",height:"1",onError:D})})}),(0,n.jsx)("circle",{cx:H,cy:H,r:H,fill:`url(#${P})`}),!o&&(0,n.jsx)(te,{cx:H,cy:H,rx:H,ry:H,vectorEffect:"non-scaling-stroke"}),(0,n.jsx)(tt,{cx:H,cy:H,rx:H,ry:H,vectorEffect:"non-scaling-stroke"})]}),C[26]=o,C[27]=H,C[28]=M,C[29]=D,C[30]=O,C[31]=P,C[32]=p,C[33]=S):S=C[33],C[34]!==O||C[35]!==c||C[36]!==V||C[37]!==p?(I=(O||!p)&&c&&(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(to,{children:(0,n.jsx)(tr,{forwardedAs:"span",size:V,weight:"medium",children:c})})}),C[34]=O,C[35]=c,C[36]=V,C[37]=p,C[38]=I):I=C[38],C[39]!==F||C[40]!==_||C[41]!==E||C[42]!==t||C[43]!==f||C[44]!==W||C[45]!==z||C[46]!==j||C[47]!==S||C[48]!==I||C[49]!==G||C[50]!==b?(R=(0,n.jsxs)(e8,{as:_,"data-as":G,"data-ui":"Avatar",...f,$color:E,$size:W,"aria-label":b,"data-arrow-position":F,"data-status":z,ref:t,title:b,children:[j,S,I]}),C[39]=F,C[40]=_,C[41]=E,C[42]=t,C[43]=f,C[44]=W,C[45]=z,C[46]=j,C[47]=S,C[48]=I,C[49]=G,C[50]=b,C[51]=R):R=C[51],R});function ta(e){return 1===e?1:2===e?3:5*(3===e)}ti.displayName="ForwardRef(Avatar)";let td=d.I4.div.withConfig({displayName:"StyledAvatarCounter",componentId:"sc-1ydx86y-0"})(function(e){let{avatar:t,media:o}=(0,r.JW)(e.theme);return A(o,e.$size,e=>{let o=t.sizes[e];return o?{borderRadius:N(o.size/2),minWidth:N(o.size),height:N(o.size)}:x})},function(e){let{space:t}=(0,r.JW)(e.theme);return(0,d.AH)`
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    user-select: none;
    color: inherit;
    color: var(--card-fg-color);
    background: var(--card-bg-color);
    box-shadow:
      0 0 0 1px var(--card-bg-color),
      inset 0 0 0 1px var(--card-hairline-hard-color);
    padding: 0 ${N(t[2])};

    &:not([hidden]) {
      display: flex;
    }
  `}),tl=(0,a.forwardRef)(function(e,t){let o,r,a,d=(0,i.c)(9),{count:l,size:s}=e,c=T(void 0===s?1:s);d[0]!==c?(o=c.map(ts),d[0]=c,d[1]=o):o=d[1];let u=o;return d[2]!==l||d[3]!==u?(r=(0,n.jsx)(e6,{as:"span",size:u,weight:"medium",children:l}),d[2]=l,d[3]=u,d[4]=r):r=d[4],d[5]!==t||d[6]!==c||d[7]!==r?(a=(0,n.jsx)(td,{$size:c,"data-ui":"AvatarCounter",ref:t,children:r}),d[5]=t,d[6]=c,d[7]=r,d[8]=a):a=d[8],a});function ts(e){return 1===e?1:2===e?3:5*(3===e)}tl.displayName="ForwardRef(AvatarCounter)";let tc=(0,d.AH)`
  white-space: nowrap;

  & > div {
    vertical-align: top;

    &:not([hidden]) {
      display: inline-block;
    }
  }
`,tu=d.I4.div.withConfig({displayName:"StyledAvatarStack",componentId:"sc-cysmbb-0"})(function(e){let{avatar:t,media:o}=(0,r.JW)(e.theme);return A(o,e.$size,e=>{let o=t.sizes[e];return o?{"& > div + div":{marginLeft:N(o.distance)}}:x})},function(){return tc}),tf=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p=(0,i.c)(22);p[0]!==e?({children:o,maxLength:d,size:l,...r}=e,p[0]=e,p[1]=o,p[2]=r,p[3]=d,p[4]=l):(o=p[1],r=p[2],d=p[3],l=p[4]);let h=void 0===d?4:d,g=void 0===l?1:l,m=a.Children.toArray(o).filter(a.isValidElement),b=Math.max(h,0),v=T(g),w=m.length,y=w-(b-1),x=y>1?m.slice(y,w):m;p[5]!==w||p[6]!==v?(s=0===w&&(0,n.jsx)("div",{children:(0,n.jsx)(tl,{count:w,size:v})}),p[5]=w,p[6]=v,p[7]=s):s=p[7],p[8]!==y||p[9]!==w||p[10]!==v?(c=0!==w&&y>1&&(0,n.jsx)("div",{children:(0,n.jsx)(tl,{count:y,size:v})}),p[8]=y,p[9]=w,p[10]=v,p[11]=c):c=p[11],p[12]!==v?(u=(e,t)=>(0,n.jsx)("div",{children:(0,a.cloneElement)(e,{size:v})},String(t)),p[12]=v,p[13]=u):u=p[13];let $=x.map(u);return p[14]!==tu||p[15]!==t||p[16]!==r||p[17]!==v||p[18]!==s||p[19]!==c||p[20]!==$?(f=(0,n.jsxs)(tu,{"data-ui":"AvatarStack",...r,ref:t,$size:v,children:[s,c,$]}),p[14]=tu,p[15]=t,p[16]=r,p[17]=v,p[18]=s,p[19]=c,p[20]=$,p[21]=f):f=p[21],f});tf.displayName="ForwardRef(AvatarStack)";let tp=d.I4.div.withConfig({displayName:"StyledBox",componentId:"sc-1hhky9f-0"})(function(){return eu},ew,function(){return[eg,em,eb,eh]},function(){return[eN,eA,e_,eW,eM,eH]},function(e){let{theme:t}=e;return[W(t,["margin"],e.$margin),W(t,["marginLeft","marginRight"],e.$marginX),W(t,["marginTop","marginBottom"],e.$marginY),W(t,["marginTop"],e.$marginTop),W(t,["marginRight"],e.$marginRight),W(t,["marginBottom"],e.$marginBottom),W(t,["marginLeft"],e.$marginLeft)].filter(Boolean)},e1),th=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p,h,g,m,b,v,w,y,x,$,k,j,S,I,R,C,E,z,N,A=(0,i.c)(59);A[0]!==e?({as:R,column:o,columnStart:a,columnEnd:r,display:C,flex:d,height:l,margin:E,marginX:p,marginY:h,marginTop:f,marginRight:u,marginBottom:s,marginLeft:c,overflow:g,padding:z,paddingX:y,paddingY:x,paddingTop:w,paddingRight:v,paddingBottom:m,paddingLeft:b,row:k,rowStart:S,rowEnd:j,sizing:I,...$}=e,A[0]=e,A[1]=o,A[2]=r,A[3]=a,A[4]=d,A[5]=l,A[6]=s,A[7]=c,A[8]=u,A[9]=f,A[10]=p,A[11]=h,A[12]=g,A[13]=m,A[14]=b,A[15]=v,A[16]=w,A[17]=y,A[18]=x,A[19]=$,A[20]=k,A[21]=j,A[22]=S,A[23]=I,A[24]=R,A[25]=C,A[26]=E,A[27]=z):(o=A[1],r=A[2],a=A[3],d=A[4],l=A[5],s=A[6],c=A[7],u=A[8],f=A[9],p=A[10],h=A[11],g=A[12],m=A[13],b=A[14],v=A[15],w=A[16],y=A[17],x=A[18],$=A[19],k=A[20],j=A[21],S=A[22],I=A[23],R=A[24],C=A[25],E=A[26],z=A[27]);let _=void 0===R?"div":R,W=void 0===C?"block":C,M=void 0===E?0:E,H=void 0===z?0:z,L="string"==typeof _?_:void 0,F=T(o),J=T(a),O=T(r),B=T(W),P=T(d),D=T(l),V=T(M),G=T(p),Y=T(h),X=T(f),U=T(u),q=T(s),K=T(c),Z=T(g),Q=T(H),ee=T(y),et=T(x),eo=T(w),er=T(v),en=T(m),ei=T(b),ea=T(k),ed=T(S),el=T(j),es=T(I);return A[28]!==_||A[29]!==e.children||A[30]!==t||A[31]!==$||A[32]!==D||A[33]!==V||A[34]!==G||A[35]!==Y||A[36]!==X||A[37]!==U||A[38]!==q||A[39]!==K||A[40]!==Z||A[41]!==Q||A[42]!==ee||A[43]!==et||A[44]!==eo||A[45]!==er||A[46]!==en||A[47]!==ei||A[48]!==ea||A[49]!==ed||A[50]!==el||A[51]!==es||A[52]!==L||A[53]!==F||A[54]!==J||A[55]!==O||A[56]!==B||A[57]!==P?(N=(0,n.jsx)(tp,{"data-as":L,"data-ui":"Box",...$,$column:F,$columnStart:J,$columnEnd:O,$display:B,$flex:P,$height:D,$margin:V,$marginX:G,$marginY:Y,$marginTop:X,$marginRight:U,$marginBottom:q,$marginLeft:K,$overflow:Z,$padding:Q,$paddingX:ee,$paddingY:et,$paddingTop:eo,$paddingRight:er,$paddingBottom:en,$paddingLeft:ei,$row:ea,$rowStart:ed,$rowEnd:el,$sizing:es,as:_,ref:t,children:e.children}),A[28]=_,A[29]=e.children,A[30]=t,A[31]=$,A[32]=D,A[33]=V,A[34]=G,A[35]=Y,A[36]=X,A[37]=U,A[38]=q,A[39]=K,A[40]=Z,A[41]=Q,A[42]=ee,A[43]=et,A[44]=eo,A[45]=er,A[46]=en,A[47]=ei,A[48]=ea,A[49]=ed,A[50]=el,A[51]=es,A[52]=L,A[53]=F,A[54]=J,A[55]=O,A[56]=B,A[57]=P,A[58]=N):N=A[58],N});th.displayName="ForwardRef(Box)";let tg=d.I4.div.withConfig({displayName:"StyledText",componentId:"sc-11ov82j-0"})(function(e){return M("text",e)},H,function(e){let{$accent:t,$muted:o}=e,{font:n}=(0,r.JW)(e.theme);return(0,d.AH)`
    color: var(--card-fg-color);

    ${t&&(0,d.AH)`
      color: var(--card-accent-fg-color);
    `}

    ${o&&(0,d.AH)`
      color: var(--card-muted-fg-color);
    `}

    & code {
      font-family: ${n.code.family};
      border-radius: 1px;
      background-color: var(--card-code-bg-color);
      color: var(--card-code-fg-color);
    }

    & a {
      text-decoration: none;
      border-radius: 1px;
      color: var(--card-link-color);
      outline: none;

      @media (hover: hover) {
        &:hover {
          text-decoration: underline;
        }
      }

      &:focus {
        box-shadow:
          0 0 0 1px var(--card-bg-color),
          0 0 0 3px var(--card-focus-ring-color);
      }

      &:focus:not(:focus-visible) {
        box-shadow: none;
      }
    }

    & strong {
      font-weight: ${n.text.weights.bold};
    }

    & svg {
      /* Certain popular CSS libraries changes the defaults for SVG display */
      /* Make sure SVGs are rendered as inline elements */
      display: inline;
    }

    & [data-sanity-icon] {
      vertical-align: baseline;
      color: var(--card-icon-color);

      & path {
        vector-effect: non-scaling-stroke !important;
      }
    }
  `}),tm=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p,h=(0,i.c)(22);h[0]!==e?({accent:d,align:o,children:r,muted:l,size:s,textOverflow:c,weight:u,...a}=e,h[0]=e,h[1]=o,h[2]=r,h[3]=a,h[4]=d,h[5]=l,h[6]=s,h[7]=c,h[8]=u):(o=h[1],r=h[2],a=h[3],d=h[4],l=h[5],s=h[6],c=h[7],u=h[8]);let g=void 0!==d&&d,m=void 0!==l&&l,b=void 0===s?2:s,v=r;if("ellipsis"===c){let e;h[9]!==v?(e=(0,n.jsx)(e3,{children:v}),h[9]=v,h[10]=e):e=h[10],v=e}let w=T(o),y=T(b);return h[11]!==v?(f=(0,n.jsx)("span",{children:v}),h[11]=v,h[12]=f):f=h[12],h[13]!==g||h[14]!==m||h[15]!==t||h[16]!==a||h[17]!==w||h[18]!==y||h[19]!==f||h[20]!==u?(p=(0,n.jsx)(tg,{"data-ui":"Text",...a,$accent:g,$align:w,$muted:m,ref:t,$size:y,$weight:u,children:f}),h[13]=g,h[14]=m,h[15]=t,h[16]=a,h[17]=w,h[18]=y,h[19]=f,h[20]=u,h[21]=p):p=h[21],p});tm.displayName="ForwardRef(Text)";let tb=(0,d.I4)(th).withConfig({displayName:"StyledBadge",componentId:"sc-5u140l-0"})(e2,function(e){let{$tone:t}=e;return{"--card-bg-color":`var(--card-badge-${t}-bg-color)`,"--card-fg-color":`var(--card-badge-${t}-fg-color)`,backgroundColor:"var(--card-bg-color)",cursor:"default","&:not([hidden])":{display:"inline-block",verticalAlign:"top"}}}),tv=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f=(0,i.c)(17);if(f[0]!==e){let{children:t,fontSize:n,mode:i,padding:c,radius:u,tone:p,...h}=e;o=t,a=n,d=c,l=u,s=p,r=h,f[0]=e,f[1]=o,f[2]=r,f[3]=a,f[4]=d,f[5]=l,f[6]=s}else o=f[1],r=f[2],a=f[3],d=f[4],l=f[5],s=f[6];let p=void 0===a?1:a,h=void 0===d?1:d,g=void 0===s?"default":s,m=T(void 0===l?"full":l),b=T(h);return f[7]!==o||f[8]!==p?(c=(0,n.jsx)(tm,{size:p,children:o}),f[7]=o,f[8]=p,f[9]=c):c=f[9],f[10]!==t||f[11]!==r||f[12]!==m||f[13]!==b||f[14]!==c||f[15]!==g?(u=(0,n.jsx)(tb,{"data-ui":"Badge",...r,$tone:g,$radius:m,padding:b,ref:t,children:c}),f[10]=t,f[11]=r,f[12]=m,f[13]=b,f[14]=c,f[15]=g,f[16]=u):u=f[16],u});tv.displayName="ForwardRef(Badge)";let tw=(0,d.I4)(th).withConfig({displayName:"StyledFlex",componentId:"sc-oxesg3-0"})(ew,function(){return[ex,e$,ek,ej,eS,eI]}),ty=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f=(0,i.c)(17);f[0]!==e?({align:o,as:r,direction:s,gap:a,justify:d,wrap:c,...l}=e,f[0]=e,f[1]=o,f[2]=r,f[3]=a,f[4]=d,f[5]=l,f[6]=s,f[7]=c):(o=f[1],r=f[2],a=f[3],d=f[4],l=f[5],s=f[6],c=f[7]);let p=void 0===s?"row":s,h=T(o),g=T(p),m=T(a),b=T(d),v=T(c);return f[8]!==r||f[9]!==t||f[10]!==l||f[11]!==h||f[12]!==g||f[13]!==m||f[14]!==b||f[15]!==v?(u=(0,n.jsx)(tw,{"data-ui":"Flex",...l,$align:h,$direction:g,$gap:m,$justify:b,$wrap:v,forwardedAs:r,ref:t}),f[8]=r,f[9]=t,f[10]=l,f[11]=h,f[12]=g,f[13]=m,f[14]=b,f[15]=v,f[16]=u):u=f[16],u});ty.displayName="ForwardRef(Flex)";let tx=(0,d.i7)`
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
`,t$=(0,d.I4)(tm).withConfig({displayName:"StyledSpinner",componentId:"sc-124hnd0-0"})`& > span > svg{animation:${tx} 500ms linear infinite;}`,tk=(0,a.forwardRef)(function(e,t){let o,r,a=(0,i.c)(4);return a[0]===Symbol.for("react.memo_cache_sentinel")?(o=(0,n.jsx)(c.Nl1,{}),a[0]=o):o=a[0],a[1]!==e||a[2]!==t?(r=(0,n.jsx)(t$,{"data-ui":"Spinner",...e,ref:t,children:o}),a[1]=e,a[2]=t,a[3]=r):r=a[3],r});function tj(e,t,o=!1){return{"--card-backdrop-color":e.backdrop,"--card-focus-ring-color":e.focusRing,"--card-shadow-outline-color":e.shadow.outline,"--card-shadow-umbra-color":e.shadow.umbra,"--card-shadow-penumbra-color":e.shadow.penumbra,"--card-shadow-ambient-color":e.shadow.ambient,"--card-accent-fg-color":t.accent.fg,"--card-avatar-gray-bg-color":t.avatar.gray.bg,"--card-avatar-gray-fg-color":t.avatar.gray.fg,"--card-avatar-blue-bg-color":t.avatar.blue.bg,"--card-avatar-blue-fg-color":t.avatar.blue.fg,"--card-avatar-purple-bg-color":t.avatar.purple.bg,"--card-avatar-purple-fg-color":t.avatar.purple.fg,"--card-avatar-magenta-bg-color":t.avatar.magenta.bg,"--card-avatar-magenta-fg-color":t.avatar.magenta.fg,"--card-avatar-red-bg-color":t.avatar.red.bg,"--card-avatar-red-fg-color":t.avatar.red.fg,"--card-avatar-orange-bg-color":t.avatar.orange.bg,"--card-avatar-orange-fg-color":t.avatar.orange.fg,"--card-avatar-yellow-bg-color":t.avatar.yellow.bg,"--card-avatar-yellow-fg-color":t.avatar.yellow.fg,"--card-avatar-green-bg-color":t.avatar.green.bg,"--card-avatar-green-fg-color":t.avatar.green.fg,"--card-avatar-cyan-bg-color":t.avatar.cyan.bg,"--card-avatar-cyan-fg-color":t.avatar.cyan.fg,"--card-bg-color":t.bg,"--card-bg-image":o?`repeating-conic-gradient(${t.bg} 0% 25%, ${t.muted.bg} 0% 50%)`:void 0,"--card-border-color":t.border,"--card-badge-default-bg-color":t.badge.default.bg,"--card-badge-default-dot-color":t.badge.default.dot,"--card-badge-default-fg-color":t.badge.default.fg,"--card-badge-default-icon-color":t.badge.default.icon,"--card-badge-neutral-bg-color":t.badge.neutral?.bg,"--card-badge-neutral-dot-color":t.badge.neutral?.dot,"--card-badge-neutral-fg-color":t.badge.neutral?.fg,"--card-badge-neutral-icon-color":t.badge.neutral?.icon,"--card-badge-primary-bg-color":t.badge.primary.bg,"--card-badge-primary-dot-color":t.badge.primary.dot,"--card-badge-primary-fg-color":t.badge.primary.fg,"--card-badge-primary-icon-color":t.badge.primary.icon,"--card-badge-suggest-bg-color":t.badge.suggest?.bg,"--card-badge-suggest-dot-color":t.badge.suggest?.dot,"--card-badge-suggest-fg-color":t.badge.suggest?.fg,"--card-badge-suggest-icon-color":t.badge.suggest?.icon,"--card-badge-positive-bg-color":t.badge.positive.bg,"--card-badge-positive-dot-color":t.badge.positive.dot,"--card-badge-positive-fg-color":t.badge.positive.fg,"--card-badge-positive-icon-color":t.badge.positive.icon,"--card-badge-caution-bg-color":t.badge.caution.bg,"--card-badge-caution-dot-color":t.badge.caution.dot,"--card-badge-caution-fg-color":t.badge.caution.fg,"--card-badge-caution-icon-color":t.badge.caution.icon,"--card-badge-critical-bg-color":t.badge.critical.bg,"--card-badge-critical-dot-color":t.badge.critical.dot,"--card-badge-critical-fg-color":t.badge.critical.fg,"--card-badge-critical-icon-color":t.badge.critical.icon,"--card-code-bg-color":t.code.bg,"--card-code-fg-color":t.code.fg,"--card-fg-color":t.fg,"--card-icon-color":t.icon,"--card-kbd-bg-color":t.kbd.bg,"--card-kbd-border-color":t.kbd.border,"--card-kbd-fg-color":t.kbd.fg,"--card-link-fg-color":t.link.fg,"--card-muted-bg-color":t.muted.bg,"--card-muted-fg-color":t.muted.fg,"--card-skeleton-color-from":t.skeleton.from,"--card-skeleton-color-to":t.skeleton.to,"--card-bg2-color":t.muted.bg,"--card-link-color":t.link.fg,"--card-hairline-soft-color":t.border,"--card-hairline-hard-color":t.border}}function tS(...e){return e.filter(Boolean).join(",")}tk.displayName="ForwardRef(Spinner)";let tI=d.I4.button.withConfig({displayName:"StyledButton",componentId:"sc-aaekt4-0"})(e2,function(e){let{$width:t}=e,{style:o}=(0,r.JW)(e.theme);return(0,d.AH)`
    ${o?.button};

    -webkit-font-smoothing: inherit;
    appearance: none;
    display: inline-flex;
    align-items: center;
    font: inherit;
    border: 0;
    outline: none;
    user-select: none;
    text-decoration: none;
    border: 0;
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    white-space: nowrap;
    text-align: left;
    position: relative;
    vertical-align: top;

    ${"fill"===t&&(0,d.AH)`
      width: -moz-available;
      width: -webkit-fill-available;
      width: stretch;
    `}

    & > span {
      display: block;
      flex: 1;
      min-width: 0;
      border-radius: inherit;
    }

    &::-moz-focus-inner {
      border: 0;
      padding: 0;
    }
  `},function(e){let{$mode:t}=e,{button:o,color:n,style:i}=(0,r.JW)(e.theme),a="ghost"===e.$mode,d=n.button[t]||n.button.default,l=d[e.$tone]||d.default,s={width:o.border.width,color:"var(--card-border-color)"},c=void 0;return[tj(n,l.enabled),{backgroundColor:"var(--card-bg-color)",color:"var(--card-fg-color)",boxShadow:eR(s),'&:disabled, &[data-disabled="true"]':tj(n,l.disabled),"&:not([data-disabled='true'])":{boxShadow:tS(eR(s),a?c:void 0),"&:focus":{boxShadow:eC({base:n,border:{width:2,color:n.bg},focusRing:o.focusRing})},"&:focus:not(:focus-visible)":{boxShadow:tS(eR(s),a?c:void 0)},"@media (hover: hover)":{"&:hover":tj(n,l.hovered),"&:active":tj(n,l.pressed),"&[data-hovered]":tj(n,l.hovered)},"&[data-selected]":tj(n,l.pressed)}},i?.button?.root].filter(Boolean)}),tR=d.I4.div.withConfig({displayName:"LoadingBox",componentId:"sc-aaekt4-1"})`position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;background-color:var(--card-bg-color);border-radius:inherit;z-index:1;box-shadow:inherit;`,tC=(0,a.forwardRef)(function(e,t){let o,r,d,l,c,u,f,p,h,g,m,b,v,w,y,x,$,k,j,S,I,R,C,E,z,N,A,_,W,M,H,L=(0,i.c)(66);L[0]!==e?({children:d,disabled:l,fontSize:w,icon:o,iconRight:r,justify:y,loading:c,mode:x,padding:$,paddingX:g,paddingY:m,paddingTop:h,paddingBottom:u,paddingLeft:f,paddingRight:p,radius:k,selected:v,space:j,text:C,textAlign:E,textWeight:z,tone:S,type:I,muted:R,width:N,...b}=e,L[0]=e,L[1]=o,L[2]=r,L[3]=d,L[4]=l,L[5]=c,L[6]=u,L[7]=f,L[8]=p,L[9]=h,L[10]=g,L[11]=m,L[12]=b,L[13]=v,L[14]=w,L[15]=y,L[16]=x,L[17]=$,L[18]=k,L[19]=j,L[20]=S,L[21]=I,L[22]=R,L[23]=C,L[24]=E,L[25]=z,L[26]=N):(o=L[1],r=L[2],d=L[3],l=L[4],c=L[5],u=L[6],f=L[7],p=L[8],h=L[9],g=L[10],m=L[11],b=L[12],v=L[13],w=L[14],y=L[15],x=L[16],$=L[17],k=L[18],j=L[19],S=L[20],I=L[21],R=L[22],C=L[23],E=L[24],z=L[25],N=L[26]);let F=void 0===w?1:w,J=void 0===y?"center":y,O=void 0===x?"default":x,B=void 0===$?3:$,P=void 0===k?2:k,D=void 0===j?3:j,V=void 0===S?"default":S,G=void 0===I?"button":I,Y=void 0!==R&&R,{button:X}=Q(),U=T(J),q=T(B),K=T(g),Z=T(m),ee=T(h),et=T(u),eo=T(f),er=T(p),en=T(P),ei=T(D);L[27]!==q||L[28]!==et||L[29]!==eo||L[30]!==er||L[31]!==ee||L[32]!==K||L[33]!==Z?(A={padding:q,paddingX:K,paddingY:Z,paddingTop:ee,paddingBottom:et,paddingLeft:eo,paddingRight:er},L[27]=q,L[28]=et,L[29]=eo,L[30]=er,L[31]=ee,L[32]=K,L[33]=Z,L[34]=A):A=L[34];let ea=A,ed=!!(c||l),el=v?"":void 0,es=!!(c||l);return L[35]!==c?(_=!!c&&(0,n.jsx)(tR,{children:(0,n.jsx)(tk,{})}),L[35]=c,L[36]=_):_=L[36],L[37]!==o||L[38]!==r||L[39]!==ea||L[40]!==X||L[41]!==F||L[42]!==U||L[43]!==Y||L[44]!==ei||L[45]!==C||L[46]!==E||L[47]!==z?(W=(o||C||r)&&(0,n.jsx)(th,{as:"span",...ea,children:(0,n.jsxs)(ty,{as:"span",justify:U,gap:ei,children:[o&&(0,n.jsxs)(tm,{size:F,children:[(0,a.isValidElement)(o)&&o,(0,s.isValidElementType)(o)&&(0,n.jsx)(o,{})]}),C&&(0,n.jsx)(th,{children:(0,n.jsx)(tm,{muted:Y,align:E,size:F,textOverflow:"ellipsis",weight:z??X.textWeight,children:C})}),r&&(0,n.jsxs)(tm,{size:F,children:[(0,a.isValidElement)(r)&&r,(0,s.isValidElementType)(r)&&(0,n.jsx)(r,{})]})]})}),L[37]=o,L[38]=r,L[39]=ea,L[40]=X,L[41]=F,L[42]=U,L[43]=Y,L[44]=ei,L[45]=C,L[46]=E,L[47]=z,L[48]=W):W=L[48],L[49]!==ea||L[50]!==d?(M=d&&(0,n.jsx)(th,{as:"span",...ea,children:d}),L[49]=ea,L[50]=d,L[51]=M):M=L[51],L[52]!==O||L[53]!==en||L[54]!==t||L[55]!==b||L[56]!==ed||L[57]!==el||L[58]!==es||L[59]!==_||L[60]!==W||L[61]!==M||L[62]!==V||L[63]!==G||L[64]!==N?(H=(0,n.jsxs)(tI,{"data-ui":"Button",...b,$mode:O,$radius:en,$tone:V,"data-disabled":ed,"data-selected":el,disabled:es,ref:t,type:G,$width:N,children:[_,W,M]}),L[52]=O,L[53]=en,L[54]=t,L[55]=b,L[56]=ed,L[57]=el,L[58]=es,L[59]=_,L[60]=W,L[61]=M,L[62]=V,L[63]=G,L[64]=N,L[65]=H):H=L[65],H});tC.displayName="ForwardRef(Button)";let tE=(0,d.I4)(th).withConfig({displayName:"StyledCard",componentId:"sc-osnro2-0"})(function(){return[ea,ed,el,es,ec]},e2,function(e){let{card:t,media:o,shadow:n}=(0,r.JW)(e.theme);return A(o,e.$shadow,e=>(function(e,t=1){if(!e)return x;let o=`0 0 0 ${N(t)} var(--card-shadow-outline-color)`,r=e4(e.umbra,"var(--card-shadow-umbra-color)"),n=e4(e.penumbra,"var(--card-shadow-penumbra-color)"),i=e4(e.ambient,"var(--card-shadow-ambient-color)");return{boxShadow:`${o}, ${r}, ${n}, ${i}`}})(n[e],t.shadow.outline))},function(e){return[function(e){let{$checkered:t}=e,{space:o}=(0,r.JW)(e.theme);return(0,d.AH)`
    ${t&&(0,d.AH)`
      background-size: ${o[3]}px ${o[3]}px;
      background-position: 50% 50%;
      background-image: var(--card-bg-image);
    `}

    &[data-as='button'] {
      -webkit-font-smoothing: inherit;
      appearance: none;
      outline: none;
      font: inherit;
      text-align: inherit;
      border: 0;
      width: -moz-available;
      width: -webkit-fill-available;
      width: stretch;
    }

    /* &:is(a) */
    &[data-as='a'] {
      outline: none;
      text-decoration: none;
    }

    /* &:is(pre) */
    &[data-as='pre'] {
      font: inherit;
    }
  `}(e),function(e){let{$checkered:t,$focusRing:o,$muted:n}=e,{card:i,color:a,style:l}=(0,r.JW)(e.theme),s={width:i.border.width,color:"var(--card-border-color)"};return(0,d.AH)`
    color-scheme: ${a._dark?"dark":"light"};

    ${tj(a,a,t)}

    background-color: ${n?"var(--card-muted-bg-color)":"var(--card-bg-color)"};
    color: var(--card-fg-color);

    /* &:is(button) */
    &[data-as='button'] {
      --card-focus-ring-box-shadow: none;

      cursor: default;
      box-shadow: var(--card-focus-ring-box-shadow);

      &:disabled {
        ${tj(a,a.selectable.default.disabled,t)}
      }

      &:not(:disabled) {
        &[data-pressed] {
          ${tj(a,a.selectable.default.pressed,t)}
        }

        &[data-selected] {
          ${tj(a,a.selectable.default.selected,t)}
        }

        @media (hover: hover) {
          &:not([data-pressed]):not([data-selected]) {
            &[data-hovered],
            &:hover {
              ${tj(a,a.selectable.default.hovered,t)}
            }

            &:active {
              ${tj(a,a.selectable.default.pressed,t)}
            }
          }
        }

        &:focus-visible {
          --card-focus-ring-box-shadow: ${o?eC({base:a,border:s,focusRing:i.focusRing}):void 0};
        }
      }
    }

    /* &:is(a) */
    &[data-as='a'] {
      cursor: pointer;
      box-shadow: var(--card-focus-ring-box-shadow);

      &[data-disabled] {
        ${tj(a,a.selectable.default.disabled,t)}
      }

      &:not([data-disabled]) {
        &[data-pressed] {
          ${tj(a,a.selectable.default.pressed,t)}
        }

        &[data-selected] {
          ${tj(a,a.selectable.default.selected,t)}
        }

        @media (hover: hover) {
          &:not([data-pressed]):not([data-selected]) {
            &[data-hovered],
            &:hover {
              ${tj(a,a.selectable.default.hovered,t)}
            }

            &:active {
              ${tj(a,a.selectable.default.pressed,t)}
            }
          }
        }

        &:focus-visible {
          --card-focus-ring-box-shadow: ${o?eC({base:a,border:s,focusRing:i.focusRing}):void 0};
        }
      }
    }

    ${l?.card?.root}
  `}(e)]}),tz=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,c,u,f,p,h,g,m,b,v,w,y,x,$,k=(0,i.c)(42);k[0]!==e?({__unstable_checkered:b,__unstable_focusRing:v,as:o,border:r,borderTop:c,borderRight:l,borderBottom:a,borderLeft:d,muted:u,pressed:f,radius:w,scheme:h,selected:g,shadow:m,tone:y,...p}=e,k[0]=e,k[1]=o,k[2]=r,k[3]=a,k[4]=d,k[5]=l,k[6]=c,k[7]=u,k[8]=f,k[9]=p,k[10]=h,k[11]=g,k[12]=m,k[13]=b,k[14]=v,k[15]=w,k[16]=y):(o=k[1],r=k[2],a=k[3],d=k[4],l=k[5],c=k[6],u=k[7],f=k[8],p=k[9],h=k[10],g=k[11],m=k[12],b=k[13],v=k[14],w=k[15],y=k[16]);let j=void 0!==b&&b,S=void 0!==v&&v,I=void 0===w?0:w,R=void 0===y?"default":y,C=(0,s.isValidElementType)(o)?o:"div",E=q(),z="inherit"===R?E.tone:R,N="string"==typeof C?C:void 0,A=E.scheme,_=T(r),W=T(c),M=T(l),H=T(a),L=T(d),F=T(I),J=T(m),O=j?"":void 0,B=f?"":void 0,P=g?"":void 0;return k[17]!==C||k[18]!==j||k[19]!==S||k[20]!==u||k[21]!==t||k[22]!==p||k[23]!==E.scheme||k[24]!==g||k[25]!==L||k[26]!==F||k[27]!==J||k[28]!==O||k[29]!==B||k[30]!==P||k[31]!==N||k[32]!==_||k[33]!==W||k[34]!==M||k[35]!==H||k[36]!==z?(x=(0,n.jsx)(tE,{"data-as":N,"data-scheme":A,"data-ui":"Card","data-tone":z,...p,$border:_,$borderTop:W,$borderRight:M,$borderBottom:H,$borderLeft:L,$checkered:j,$focusRing:S,$muted:u,$radius:F,$shadow:J,$tone:z,"data-checkered":O,"data-pressed":B,"data-selected":P,forwardedAs:C,ref:t,selected:g}),k[17]=C,k[18]=j,k[19]=S,k[20]=u,k[21]=t,k[22]=p,k[23]=E.scheme,k[24]=g,k[25]=L,k[26]=F,k[27]=J,k[28]=O,k[29]=B,k[30]=P,k[31]=N,k[32]=_,k[33]=W,k[34]=M,k[35]=H,k[36]=z,k[37]=x):x=k[37],k[38]!==h||k[39]!==x||k[40]!==z?($=(0,n.jsx)(K,{scheme:h,tone:z,children:x}),k[38]=h,k[39]=x,k[40]=z,k[41]=$):$=k[41],$});tz.displayName="ForwardRef(Card)";let tN=d.I4.div.withConfig({displayName:"StyledCheckbox",componentId:"sc-1l5mt2l-0"})(function(){return(0,d.AH)`
    position: relative;
    display: inline-block;
  `}),tA=d.I4.input.withConfig({displayName:"Input",componentId:"sc-1l5mt2l-1"})(function(e){let{color:t,input:o,radius:n}=(0,r.JW)(e.theme),{focusRing:i}=o.checkbox;return(0,d.AH)`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    outline: none;
    opacity: 0;
    z-index: 1;
    padding: 0;
    margin: 0;

    & + span {
      position: relative;
      display: block;
      height: ${N(o.checkbox.size)};
      width: ${N(o.checkbox.size)};
      box-sizing: border-box;
      box-shadow: ${eR({color:t.input.default.enabled.border,width:o.border.width})};
      border-radius: ${N(n[2])};
      line-height: 1;
      background-color: ${t.input.default.enabled.bg};

      & > svg {
        display: block;
        position: absolute;
        opacity: 0;
        height: 100%;
        width: 100%;

        & > path {
          vector-effect: non-scaling-stroke;
          stroke-width: 1.5px !important;
        }
      }
    }

    &:checked + span {
      background: ${t.input.default.enabled.fg};
      box-shadow: ${eR({color:t.input.default.enabled.fg,width:o.border.width})};
      color: ${t.input.default.enabled.bg};
    }

    /* focus */
    &:not(:disabled):focus:focus-visible + span {
      box-shadow: ${eC({focusRing:i})};
    }

    /* focus when checked - uses a different offset */
    &:not(:disabled):focus:focus-visible&:checked + span {
      box-shadow: ${eC({focusRing:{width:1,offset:1}})};
    }

    &[data-error] + span {
      background-color: ${t.input.invalid.enabled.border};
      box-shadow: ${eR({width:o.border.width,color:t.input.invalid.enabled.muted.bg})};
      color: ${t.input.default.disabled.fg};
    }
    &[data-error]&:checked + span {
      background-color: ${t.input.invalid.enabled.muted.bg};
      color: ${t.input.default.enabled.bg};
    }
    &[data-error]&:checked&:not(:disabled):focus:focus-visible + span {
      box-shadow: ${eC({border:{width:o.border.width,color:t.input.invalid.readOnly.muted.bg},focusRing:{width:1,offset:1}})};
    }

    &:disabled + span {
      background-color: ${t.input.default.disabled.bg};
      box-shadow: ${eR({width:o.border.width,color:t.input.default.disabled.border})};
      color: ${t.input.default.disabled.fg};
    }
    &:disabled&:checked + span {
      background-color: ${t.input.default.disabled.muted.bg};
    }

    &[data-read-only] + span {
      background-color: ${t.input.default.readOnly.bg};
      box-shadow: ${eR({width:o.border.width,color:t.input.default.readOnly.border})};
      color: ${t.input.default.readOnly.fg};
    }

    &[data-read-only]&:checked + span {
      background-color: ${t.input.default.readOnly.muted.bg};
    }

    &:checked + span > svg:first-child {
      opacity: 1;
    }
    &:indeterminate + span > svg:last-child {
      opacity: 1;
    }
  `}),t_=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,u,f,p,h,g,m,b,v,w,y=(0,i.c)(25);y[0]!==e?({checked:o,className:r,disabled:l,indeterminate:s,customValidity:d,readOnly:u,style:p,...f}=e,y[0]=e,y[1]=o,y[2]=r,y[3]=d,y[4]=l,y[5]=s,y[6]=u,y[7]=f,y[8]=p):(o=y[1],r=y[2],d=y[3],l=y[4],s=y[5],u=y[6],f=y[7],p=y[8]);let x=(0,a.useRef)(null);y[9]===Symbol.for("react.memo_cache_sentinel")?(h=()=>x.current,y[9]=h):h=y[9],(0,a.useImperativeHandle)(t,h),y[10]!==s?(g=()=>{x.current&&(x.current.indeterminate=s||!1)},m=[s],y[10]=s,y[11]=g,y[12]=m):(g=y[11],m=y[12]),(0,a.useEffect)(g,m),J(x,d);let $=!l&&u?"":void 0,k=d?"":void 0,j=l||u;return y[13]!==o||y[14]!==u||y[15]!==f||y[16]!==$||y[17]!==k||y[18]!==j?(b=(0,n.jsx)(tA,{"data-read-only":$,"data-error":k,...f,checked:o,disabled:j,type:"checkbox",readOnly:u,ref:x}),y[13]=o,y[14]=u,y[15]=f,y[16]=$,y[17]=k,y[18]=j,y[19]=b):b=y[19],y[20]===Symbol.for("react.memo_cache_sentinel")?(v=(0,n.jsxs)("span",{children:[(0,n.jsx)(c.Nrt,{}),(0,n.jsx)(c.YPx,{})]}),y[20]=v):v=y[20],y[21]!==r||y[22]!==p||y[23]!==b?(w=(0,n.jsxs)(tN,{className:r,"data-ui":"Checkbox",style:p,children:[b,v]}),y[21]=r,y[22]=p,y[23]=b,y[24]=w):w=y[24],w});function tW({theme:e}){let{color:{syntax:t}}=(0,r.JW)(e);return{"&.atrule":{color:t.atrule},"&.attr-name":{color:t.attrName},"&.attr-value":{color:t.attrValue},"&.attribute":{color:t.attribute},"&.boolean":{color:t.boolean},"&.builtin":{color:t.builtin},"&.cdata":{color:t.cdata},"&.char":{color:t.char},"&.class":{color:t.class},"&.class-name":{color:t.className},"&.comment":{color:t.comment},"&.constant":{color:t.constant},"&.deleted":{color:t.deleted},"&.doctype":{color:t.doctype},"&.entity":{color:t.entity},"&.function":{color:t.function},"&.hexcode":{color:t.hexcode},"&.id":{color:t.id},"&.important":{color:t.important},"&.inserted":{color:t.inserted},"&.keyword":{color:t.keyword},"&.number":{color:t.number},"&.operator":{color:t.operator},"&.prolog":{color:t.prolog},"&.property":{color:t.property},"&.pseudo-class":{color:t.pseudoClass},"&.pseudo-element":{color:t.pseudoElement},"&.punctuation":{color:t.punctuation},"&.regex":{color:t.regex},"&.selector":{color:t.selector},"&.string":{color:t.string},"&.symbol":{color:t.symbol},"&.tag":{color:t.tag},"&.unit":{color:t.unit},"&.url":{color:t.url},"&.variable":{color:t.variable}}}t_.displayName="ForwardRef(Checkbox)";let tM=(0,a.lazy)(()=>o.e(1931).then(o.bind(o,51931))),tH=d.I4.pre.withConfig({displayName:"StyledCode",componentId:"sc-4dymyn-0"})(function(){return(0,d.AH)`
    color: var(--card-code-fg-color);

    & code {
      font-family: inherit;

      &.refractor .token {
        ${tW}
      }
    }

    & a {
      color: inherit;
      text-decoration: underline;
      border-radius: 1px;
    }

    & svg {
      /* Certain popular CSS libraries changes the defaults for SVG display */
      /* Make sure SVGs are rendered as inline elements */
      display: inline;
    }

    & [data-sanity-icon] {
      vertical-align: baseline;
    }
  `},function(e){return M("code",e)}),tT=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h=(0,i.c)(20);h[0]!==e?({children:o,language:r,size:l,weight:s,...d}=e,h[0]=e,h[1]=o,h[2]=r,h[3]=d,h[4]=l,h[5]=s):(o=h[1],r=h[2],d=h[3],l=h[4],s=h[5]);let g=T(void 0===l?2:l);return h[6]!==o?(c=(0,n.jsx)("code",{children:o}),h[6]=o,h[7]=c):c=h[7],h[8]!==o||h[9]!==r?(u=(0,n.jsx)(tM,{language:r,value:o}),h[8]=o,h[9]=r,h[10]=u):u=h[10],h[11]!==c||h[12]!==u?(f=(0,n.jsx)(a.Suspense,{fallback:c,children:u}),h[11]=c,h[12]=u,h[13]=f):f=h[13],h[14]!==t||h[15]!==d||h[16]!==g||h[17]!==f||h[18]!==s?(p=(0,n.jsx)(tH,{"data-ui":"Code",...d,$size:g,$weight:s,ref:t,children:f}),h[14]=t,h[15]=d,h[16]=g,h[17]=f,h[18]=s,h[19]=p):p=h[19],p});tT.displayName="ForwardRef(Code)";let tL={width:"100%",margin:"0 auto"},tF=(0,d.I4)(th).withConfig({displayName:"StyledContainer",componentId:"sc-wyroop-0"})(function(){return tL},function(e){let{container:t,media:o}=(0,r.JW)(e.theme);return A(o,e.$width,e=>({maxWidth:"auto"===e?"none":N(t[e])}))}),tJ=(0,a.forwardRef)(function(e,t){let o,r,a,d,l=(0,i.c)(9);l[0]!==e?({as:o,width:a,...r}=e,l[0]=e,l[1]=o,l[2]=r,l[3]=a):(o=l[1],r=l[2],a=l[3]);let s=T(void 0===a?2:a);return l[4]!==o||l[5]!==t||l[6]!==r||l[7]!==s?(d=(0,n.jsx)(tF,{"data-ui":"Container",...r,$width:s,forwardedAs:o,ref:t}),l[4]=o,l[5]=t,l[6]=r,l[7]=s,l[8]=d):d=l[8],d});tJ.displayName="ForwardRef(Container)";let tO=(0,d.I4)(th).withConfig({displayName:"StyledGrid",componentId:"sc-v8t8oz-0"})(function(){return[eT,eJ,eO,eB,eP,eD,eV,eG,eY]}),tB=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p,h,g,m=(0,i.c)(26);m[0]!==e?({as:o,autoRows:d,autoCols:r,autoFlow:a,columns:s,gap:c,gapX:u,gapY:f,rows:h,children:l,...p}=e,m[0]=e,m[1]=o,m[2]=r,m[3]=a,m[4]=d,m[5]=l,m[6]=s,m[7]=c,m[8]=u,m[9]=f,m[10]=p,m[11]=h):(o=m[1],r=m[2],a=m[3],d=m[4],l=m[5],s=m[6],c=m[7],u=m[8],f=m[9],p=m[10],h=m[11]);let b="string"==typeof o?o:void 0,v=T(d),w=T(r),y=T(a),x=T(s),$=T(c),k=T(u),j=T(f),S=T(h);return m[12]!==o||m[13]!==l||m[14]!==t||m[15]!==p||m[16]!==b||m[17]!==v||m[18]!==w||m[19]!==y||m[20]!==x||m[21]!==$||m[22]!==k||m[23]!==j||m[24]!==S?(g=(0,n.jsx)(tO,{"data-as":b,"data-ui":"Grid",...p,$autoRows:v,$autoCols:w,$autoFlow:y,$columns:x,$gap:$,$gapX:k,$gapY:j,$rows:S,forwardedAs:o,ref:t,children:l}),m[12]=o,m[13]=l,m[14]=t,m[15]=p,m[16]=b,m[17]=v,m[18]=w,m[19]=y,m[20]=x,m[21]=$,m[22]=k,m[23]=j,m[24]=S,m[25]=g):g=m[25],g});tB.displayName="ForwardRef(Grid)";let tP=d.I4.div.withConfig({displayName:"StyledHeading",componentId:"sc-137lwim-0"})(function(e){let{$accent:t,$muted:o}=e,{font:n}=(0,r.JW)(e.theme);return(0,d.AH)`
    ${t&&(0,d.AH)`
      color: var(--card-accent-fg-color);
    `}

    ${o&&(0,d.AH)`
      color: var(--card-muted-fg-color);
    `}

    & code {
      font-family: ${n.code.family};
      border-radius: 1px;
    }

    & a {
      text-decoration: none;
      border-radius: 1px;
      color: var(--card-link-color);
      outline: none;

      @media (hover: hover) {
        &:hover {
          text-decoration: underline;
        }
      }

      &:focus {
        box-shadow:
          0 0 0 1px var(--card-bg-color),
          0 0 0 3px var(--card-focus-ring-color);
      }

      &:focus:not(:focus-visible) {
        box-shadow: none;
      }
    }

    & strong {
      font-weight: ${n.heading.weights.bold};
    }

    & svg {
      /* Certain popular CSS libraries changes the defaults for SVG display */
      /* Make sure SVGs are rendered as inline elements */
      display: inline;
    }

    & [data-sanity-icon] {
      vertical-align: baseline;
    }
  `},H,function(e){return M("heading",e)}),tD=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p,h=(0,i.c)(22);h[0]!==e?({accent:d,align:o,children:r,muted:l,size:s,textOverflow:c,weight:u,...a}=e,h[0]=e,h[1]=o,h[2]=r,h[3]=a,h[4]=d,h[5]=l,h[6]=s,h[7]=c,h[8]=u):(o=h[1],r=h[2],a=h[3],d=h[4],l=h[5],s=h[6],c=h[7],u=h[8]);let g=void 0!==d&&d,m=void 0!==l&&l,b=void 0===s?2:s,v=r;if("ellipsis"===c){let e;h[9]!==v?(e=(0,n.jsx)(e3,{children:v}),h[9]=v,h[10]=e):e=h[10],v=e}let w=T(o),y=T(b);return h[11]!==v?(f=(0,n.jsx)("span",{children:v}),h[11]=v,h[12]=f):f=h[12],h[13]!==g||h[14]!==m||h[15]!==t||h[16]!==a||h[17]!==w||h[18]!==y||h[19]!==f||h[20]!==u?(p=(0,n.jsx)(tP,{"data-ui":"Heading",...a,$accent:g,$align:w,$muted:m,$size:y,$weight:u,ref:t,children:f}),h[13]=g,h[14]=m,h[15]=t,h[16]=a,h[17]=w,h[18]=y,h[19]=f,h[20]=u,h[21]=p):p=h[21],p});tD.displayName="ForwardRef(Heading)";let tV=(0,d.I4)(th).withConfig({displayName:"StyledInline",componentId:"sc-1pkiy6j-0"})(function(){return{lineHeight:"0","&&:not([hidden])":{display:"block"},"& > div":{display:"inline-block",verticalAlign:"middle"}}},function(e){let{media:t,space:o}=(0,r.JW)(e.theme);return A(t,e.$space,e=>{let t=N(.5===e?o[1]/2:o[e]);return{margin:`-${t} 0 0 -${t}`,"& > div":{padding:`${t} 0 0 ${t}`}}})}),tG=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u=(0,i.c)(13);u[0]!==e?({as:o,children:r,space:l,...d}=e,u[0]=e,u[1]=o,u[2]=r,u[3]=d,u[4]=l):(o=u[1],r=u[2],d=u[3],l=u[4]),u[5]!==r?(s=a.Children.map(r,tY),u[5]=r,u[6]=s):s=u[6];let f=s,p=T(l);return u[7]!==o||u[8]!==f||u[9]!==d||u[10]!==p||u[11]!==t?(c=(0,n.jsx)(tV,{"data-ui":"Inline",...d,$space:p,forwardedAs:o,ref:t,children:f}),u[7]=o,u[8]=f,u[9]=d,u[10]=p,u[11]=t,u[12]=c):c=u[12],c});function tY(e){return e&&(0,n.jsx)("div",{children:e})}tG.displayName="ForwardRef(Inline)";let tX=d.I4.kbd.withConfig({displayName:"StyledKBD",componentId:"sc-1w7yd8w-0"})(e2,function(){return(0,d.AH)`
    --card-bg-color: var(--card-kbd-bg-color);
    --card-border-color: var(--card-kbd-border-color);
    --card-fg-color: var(--card-kbd-fg-color);

    box-shadow: inset 0 0 0 1px var(--card-border-color);
    background: var(--card-bg-color);
    font: inherit;

    vertical-align: top;

    &:not([hidden]) {
      display: inline-block;
    }
  `}),tU=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f=(0,i.c)(17);f[0]!==e?({children:o,fontSize:a,padding:d,radius:l,...r}=e,f[0]=e,f[1]=o,f[2]=r,f[3]=a,f[4]=d,f[5]=l):(o=f[1],r=f[2],a=f[3],d=f[4],l=f[5]);let p=void 0===a?0:a,h=void 0===d?1:d,g=T(void 0===l?2:l);return f[6]!==o||f[7]!==p?(s=(0,n.jsx)(tm,{as:"span",size:p,weight:"semibold",children:o}),f[6]=o,f[7]=p,f[8]=s):s=f[8],f[9]!==h||f[10]!==s?(c=(0,n.jsx)(th,{as:"span",padding:h,children:s}),f[9]=h,f[10]=s,f[11]=c):c=f[11],f[12]!==t||f[13]!==r||f[14]!==g||f[15]!==c?(u=(0,n.jsx)(tX,{"data-ui":"KBD",...r,$radius:g,ref:t,children:c}),f[12]=t,f[13]=r,f[14]=g,f[15]=c,f[16]=u):u=f[16],u});tU.displayName="ForwardRef(KBD)";let tq={name:"@sanity/ui/origin",fn({middlewareData:e,placement:t,rects:o}){let[r]=t.split("-"),n=o.floating.width,i=o.floating.height,a=e.shift?.x||0,d=e.shift?.y||0;if(n<=0||i<=0)return{};let{originX:l,originY:s}=["bottom","top"].includes(r)?{originX:tK(.5-a/n,0,1),originY:+("bottom"!==r)}:{originX:+("left"===r),originY:tK(.5-d/i,0,1)};return{data:{originX:l,originY:s}}}};function tK(e,t,o){return Math.min(Math.max(e,t),o)}function tZ(e,t,o){let r=t.x-e.x,n=t.y-e.y;return tQ(e,t,Math.min(1,o/Math.sqrt(r*r+n*n)))}function tQ(e,t,o){return{x:e.x+(t.x-e.x)*o,y:e.y+(t.y-e.y)*o}}let t0=d.I4.div.withConfig({displayName:"StyledArrow",componentId:"sc-12vzy6c-0"})(({$w:e})=>(0,d.AH)`
    position: absolute;
    width: ${e}px;
    height: ${e}px;

    :empty + & {
      display: none;
    }

    & > svg {
      display: block;
      line-height: 0;
      transform-origin: ${e/2}px ${e/2}px;
    }

    [data-placement^='top'] > & {
      bottom: -${e}px;

      & > svg {
        transform: rotate(0);
      }
    }

    [data-placement^='right'] > & {
      left: -${e}px;

      & > svg {
        transform: rotate(90deg);
      }
    }

    [data-placement^='left'] > & {
      right: -${e}px;

      & > svg {
        transform: rotate(-90deg);
      }
    }

    [data-placement^='bottom'] > & {
      top: -${e}px;

      & > svg {
        transform: rotate(180deg);
      }
    }
  `),t1=d.I4.path.withConfig({displayName:"StrokePath",componentId:"sc-12vzy6c-1"})`stroke:var(--card-shadow-outline-color);`,t2=d.I4.path.withConfig({displayName:"ShapePath",componentId:"sc-12vzy6c-2"})`fill:var(--card-bg-color);`,t4=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p,h=(0,i.c)(29);h[0]!==e?({width:d,height:o,radius:a,...r}=e,h[0]=e,h[1]=o,h[2]=r,h[3]=a,h[4]=d):(o=h[1],r=h[2],a=h[3],d=h[4]);let g=void 0===a?0:a,{card:m}=Q(),b=m.shadow.outline,v=d/2;h[5]!==v||h[6]!==o||h[7]!==g||h[8]!==d?(l=(function(e){let t=e.length,o=[];for(let r=0;r<t;r+=1){let t=e[r],n=e[r-1],i=e[r+1];if(n&&t.radius){let e=tZ(t,n,t.radius),r=tZ(t,i,t.radius),a=tQ(e,t,.5),d=tQ(t,r,.5);o.push({type:"point",...e}),o.push({type:"curve",curveEnd:r,startControl:a,endControl:d})}else o.push({type:"point",...t})}return o})([{x:0,y:0},{x:g,y:0,radius:g},{x:v,y:o-1,radius:g},{x:d-g,y:0,radius:g},{x:d,y:0}]).map((e,t)=>"point"===e.type?`${0===t?"M":"L"} ${e.x} ${e.y}`:"curve"===e.type?`C ${e.startControl.x} ${e.startControl.y} ${e.endControl.x} ${e.endControl.y} ${e.curveEnd.x} ${e.curveEnd.y}`:"").join(" "),h[5]=v,h[6]=o,h[7]=g,h[8]=d,h[9]=l):l=h[9];let w=l,y=`${w}`,x=`${w} M ${d} -1 M 0 -1 Z`,$=`0 0 ${d} ${d}`;h[10]!==b||h[11]!==d?(s=(0,n.jsx)("mask",{id:"stroke-mask",children:(0,n.jsx)("rect",{x:0,y:b,width:d,height:d,fill:"white"})}),h[10]=b,h[11]=d,h[12]=s):s=h[12];let k=2*b;return h[13]!==y||h[14]!==k?(c=(0,n.jsx)(t1,{d:y,mask:"url(#stroke-mask)",strokeWidth:k}),h[13]=y,h[14]=k,h[15]=c):c=h[15],h[16]!==x?(u=(0,n.jsx)(t2,{d:x}),h[16]=x,h[17]=u):u=h[17],h[18]!==$||h[19]!==s||h[20]!==c||h[21]!==u||h[22]!==d?(f=(0,n.jsxs)("svg",{width:d,height:d,viewBox:$,children:[s,c,u]}),h[18]=$,h[19]=s,h[20]=c,h[21]=u,h[22]=d,h[23]=f):f=h[23],h[24]!==t||h[25]!==r||h[26]!==f||h[27]!==d?(p=(0,n.jsx)(t0,{...r,$w:d,ref:t,children:f}),h[24]=t,h[25]=r,h[26]=f,h[27]=d,h[28]=p):p=h[28],p});t4.displayName="ForwardRef(Arrow)";let t3=Y("@sanity/ui/context/boundaryElement",null);function t5(e){let t,o,r=(0,i.c)(5),{children:a,element:d}=e;r[0]!==d?(t={version:0,element:d},r[0]=d,r[1]=t):t=r[1];let l=t;return r[2]!==a||r[3]!==l?(o=(0,n.jsx)(t3.Provider,{value:l,children:a}),r[2]=a,r[3]=l,r[4]=o):o=r[4],o}function t6(e){return!!(e&&"object"==typeof e&&!Array.isArray(e))}t5.displayName="BoundaryElementProvider";let t7={version:0,element:null};function t8(){let e=(0,a.useContext)(t3);if(e&&(!t6(e)||0!==e.version))throw Error("useBoundaryElement(): the context value is not compatible");return e||t7}let t9=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p=(0,i.c)(18),h=Q();p[0]!==e?({children:r,media:o,...d}=e,p[0]=e,p[1]=o,p[2]=r,p[3]=d):(o=p[1],r=p[2],d=p[3]);let g=o??h.media,[m,b]=(0,a.useState)(null),v=P(m)?.border.width??window.innerWidth;if(p[4]!==g||p[5]!==v){let e=function(e,t){let o=[];for(let r=0;r<e.length;r+=1)e[r]>t&&o.push(r);return o}(g,v);l=e.length?e.join(" "):void 0,p[4]=g,p[5]=v,p[6]=l}else l=p[6];let w=l;if(p[7]!==g||p[8]!==v){let e=function(e,t){let o=[];for(let r=0;r<e.length;r+=1)e[r]<=t&&o.push(r);return o}(g,v);s=e.length?e.join(" "):void 0,p[7]=g,p[8]=v,p[9]=s}else s=p[9];let y=s;return p[10]!==m?(c=()=>m,u=[m],p[10]=m,p[11]=c,p[12]=u):(c=p[11],u=p[12]),(0,a.useImperativeHandle)(t,c,u),p[13]!==r||p[14]!==w||p[15]!==y||p[16]!==d?(f=(0,n.jsx)("div",{"data-ui":"ElementQuery",...d,"data-eq-max":w,"data-eq-min":y,ref:b,children:r}),p[13]=r,p[14]=w,p[15]=y,p[16]=d,p[17]=f):f=p[17],f});function oe(e){if(!t6(e)||0!==e.version)throw Error("the context value is not compatible");if(!e)throw Error("components using `useLayer()` should be wrapped in a <LayerProvider>.");if(0===e.version)return e;throw Error("could not get layer context")}t9.displayName="ForwardRef(ElementQuery)";let ot=Y("@sanity/ui/context/layer",null);function oo(e){let t,o,r,d,l,s,c,u=(0,i.c)(19),{children:f,zOffset:p}=e,h=(0,a.useContext)(ot);u[0]!==h?(t=h&&oe(h),u[0]=h,u[1]=t):t=u[1];let g=t,m=g?.registerChild,b=(g?.level??0)+1,v=T(void 0===p?0:p),w=v.length-1,y=Math.min(et(),w),x=g?g.zIndex+v[y]:v[y];u[2]===Symbol.for("react.memo_cache_sentinel")?(o={},u[2]=o):o=u[2];let[,$]=(0,a.useState)(o),[k,j]=(0,a.useState)(0),S=0===k;u[3]!==m||u[4]!==$?(r=e=>{let t=m?.(e);return void 0!==e?$(t=>{let o=t[e]??0,r={...t,[e]:o+1};return j(Object.keys(r).length),r}):j(on),()=>{void 0!==e?$(t=>{let o={...t};return 1===o[e]?(delete o[e],j(Object.keys(o).length)):o[e]=o[e]-1,o}):j(or),t?.()}},u[3]=m,u[4]=$,u[5]=r):r=u[5];let I=r;u[6]!==b||u[7]!==m?(d=()=>m?.(b),l=[b,m],u[6]=b,u[7]=m,u[8]=d,u[9]=l):(d=u[8],l=u[9]),(0,a.useEffect)(d,l),u[10]!==S||u[11]!==b||u[12]!==I||u[13]!==k||u[14]!==x?(s={version:0,isTopLayer:S,level:b,registerChild:I,size:k,zIndex:x},u[10]=S,u[11]=b,u[12]=I,u[13]=k,u[14]=x,u[15]=s):s=u[15];let R=s;return u[16]!==f||u[17]!==R?(c=(0,n.jsx)(ot.Provider,{value:R,children:f}),u[16]=f,u[17]=R,u[18]=c):c=u[18],c}function or(e){return e-1}function on(e){return e+1}function oi(){let e=(0,i.c)(2),t=(0,a.useContext)(ot);if(!t)throw Error("useLayer(): missing context value");try{let o;return e[0]!==t?(o=oe(t),e[0]=t,e[1]=o):o=e[1],o}catch(e){throw e instanceof Error?Error(`useLayer(): ${e.message}`):Error(`useLayer(): ${e}`)}}oo.displayName="LayerProvider";let oa=d.I4.div.withConfig({displayName:"StyledLayer",componentId:"sc-16kojrv-0"})({position:"relative"}),od=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h,g,m=(0,i.c)(22);m[0]!==e?({children:o,onActivate:r,onFocus:d,style:s,...l}=e,m[0]=e,m[1]=o,m[2]=r,m[3]=d,m[4]=l,m[5]=s):(o=m[1],r=m[2],d=m[3],l=m[4],s=m[5]);let b=void 0===s?x:s,{zIndex:v,isTopLayer:w}=oi(),y=(0,a.useRef)(null),$=(0,a.useRef)(null),k=(0,a.useRef)(w);m[6]===Symbol.for("react.memo_cache_sentinel")?(c=()=>$.current,m[6]=c):c=m[6],(0,a.useImperativeHandle)(t,c),m[7]!==w||m[8]!==r?(u=()=>{k.current!==w&&w&&r?.({activeElement:y.current}),k.current=w},f=[w,r],m[7]=w,m[8]=r,m[9]=u,m[10]=f):(u=m[9],f=m[10]),(0,a.useEffect)(u,f),m[11]!==w||m[12]!==d?(p=e=>{d?.(e);let t=$.current,o=document.activeElement;!w||!t||!o||j(o)&&z(t,o)&&(y.current=o)},m[11]=w,m[12]=d,m[13]=p):p=m[13];let S=p;return m[14]!==b||m[15]!==v?(h={...b,zIndex:v},m[14]=b,m[15]=v,m[16]=h):h=m[16],m[17]!==o||m[18]!==S||m[19]!==l||m[20]!==h?(g=(0,n.jsx)(oa,{...l,"data-ui":"Layer",onFocus:S,ref:$,style:h,children:o}),m[17]=o,m[18]=S,m[19]=l,m[20]=h,m[21]=g):g=m[21],g}),ol=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s=(0,i.c)(11);s[0]!==e?({children:o,zOffset:a,...r}=e,s[0]=e,s[1]=o,s[2]=r,s[3]=a):(o=s[1],r=s[2],a=s[3]);let c=void 0===a?1:a;return s[4]!==o||s[5]!==t||s[6]!==r?(d=(0,n.jsx)(od,{...r,ref:t,children:o}),s[4]=o,s[5]=t,s[6]=r,s[7]=d):d=s[7],s[8]!==d||s[9]!==c?(l=(0,n.jsx)(oo,{zOffset:c,children:d}),s[8]=d,s[9]=c,s[10]=l):l=s[10],l});ol.displayName="ForwardRef(Layer)";let os="@sanity/ui/context/portal",oc=Symbol.for(`${os}/element`);G[oc]=null;let ou=Y(os,{version:0,boundaryElement:null,get element(){return typeof document>"u"?null:(G[oc]||(G[oc]=document.createElement("div"),G[oc].setAttribute("data-portal",""),document.body.appendChild(G[oc])),G[oc])}});function of(){let e=(0,a.useContext)(ou);if(!e)throw Error("usePortal(): missing context value");if(!t6(e)||0!==e.version)throw Error("usePortal(): the context value is not compatible");return e}function op(e){let t,o=(0,i.c)(3),{children:r,__unstable_name:n}=e,a=of(),d=(n?a.elements&&a.elements[n]:a.element)||a.elements?.default;return d?(o[0]!==r||o[1]!==d?(t=(0,m.createPortal)(r,d),o[0]=r,o[1]=d,o[2]=t):t=o[2],t):null}function oh(e){let t,o,r=(0,i.c)(7),{boundaryElement:d,children:l,element:s,__unstable_elements:c}=e,u=function(e){let t=(0,a.useRef)(e);return function(e,t){if(!e||!t)return e===t;let o=Object.keys(e),r=Object.keys(t);return o.length===r.length&&o.every(o=>e[o]===t[o])}(t.current,e)||(t.current=e),t.current}(c),f=(0,a.useSyncExternalStore)(ob,om,og),p=d||null,h=s||f;r[0]!==u||r[1]!==p||r[2]!==h?(t={version:0,boundaryElement:p,element:h,elements:u},r[0]=u,r[1]=p,r[2]=h,r[3]=t):t=r[3];let g=t;return r[4]!==l||r[5]!==g?(o=(0,n.jsx)(ou.Provider,{value:g,children:l}),r[4]=l,r[5]=g,r[6]=o):o=r[6],o}function og(){return null}function om(){return document.body}op.displayName="Portal",oh.displayName="PortalProvider";let ob=()=>()=>{},ov=d.I4.div.withConfig({displayName:"StyledSrOnly",componentId:"sc-mubr0c-0"})`display:block;width:0;height:0;position:absolute;overflow:hidden;overflow:clip;`;(0,a.forwardRef)(function(e,t){let o,r=(0,i.c)(4),{as:a,children:d}=e;return r[0]!==a||r[1]!==d||r[2]!==t?(o=(0,n.jsx)(ov,{"aria-hidden":!0,as:a,"data-ui":"SrOnly",ref:t,children:d}),r[0]=a,r[1]=d,r[2]=t,r[3]=o):o=r[3],o}).displayName="ForwardRef(SrOnly)";let ow=d.I4.div.withConfig({displayName:"StyledVirtualList",componentId:"sc-dlqsj4-0"})`position:relative;`,oy=d.I4.div.withConfig({displayName:"ItemWrapper",componentId:"sc-dlqsj4-1"})`position:absolute;left:0;right:0;`,ox=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h,g,m,b,v,w,y,x,$,k,j=(0,i.c)(56);j[0]!==e?({as:s,gap:c,getItemKey:o,items:u,onChange:r,renderItem:d,...l}=e,j[0]=e,j[1]=o,j[2]=r,j[3]=d,j[4]=l,j[5]=s,j[6]=c,j[7]=u):(o=j[1],r=j[2],d=j[3],l=j[4],s=j[5],c=j[6],u=j[7]);let S=void 0===s?"div":s,I=void 0===c?0:c;j[8]!==u?(f=void 0===u?[]:u,j[8]=u,j[9]=f):f=j[9];let R=f,{space:C}=Q(),E=(0,a.useRef)(null),z=(0,a.useRef)(null),[N,A]=(0,a.useState)(0),[_,W]=(0,a.useState)(0),[M,H]=(0,a.useState)(-1);j[10]===Symbol.for("react.memo_cache_sentinel")?(p=()=>E.current,j[10]=p):p=j[10],(0,a.useImperativeHandle)(t,p),j[11]===Symbol.for("react.memo_cache_sentinel")?(h=()=>{if(!z.current)return;let e=z.current.firstChild;e instanceof HTMLElement&&H(e.offsetHeight)},j[11]=h):h=j[11],j[12]!==d?(g=[d],j[12]=d,j[13]=g):g=j[13],(0,a.useEffect)(h,g),j[14]===Symbol.for("react.memo_cache_sentinel")?(m=()=>{if(!E.current)return;let e=function(e){let t=e;for(;t&&!function(e){if(!(e instanceof Element))return!1;let t=window.getComputedStyle(e);return t.overflowX.includes("auto")||t.overflowX.includes("scroll")||t.overflowY.includes("auto")||t.overflowY.includes("scroll")}(t);)t=t.parentNode;return t}(E.current.parentNode);if(e){if(!(e instanceof HTMLElement))return;let t=()=>{A(e.scrollTop)};e.addEventListener("scroll",t,{passive:!0});let o=new O(e=>{W(e[0].contentRect.height)});return o.observe(e),t(),()=>{e.removeEventListener("scroll",t),o.unobserve(e),o.disconnect()}}let t=()=>{A(window.scrollY)},o=()=>{W(window.innerHeight)};return window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",o),W(window.innerHeight),t(),()=>{window.removeEventListener("scroll",t),window.removeEventListener("resize",o)}},b=[],j[14]=m,j[15]=b):(m=j[14],b=j[15]),(0,a.useEffect)(m,b);let T=R.length,L=M?T*(M+C[I])-C[I]:0,F=L?Math.max(Math.floor(N/L*T)-2,0):0,J=L?Math.ceil((N+_)/L*T)+1:0;j[16]!==F||j[17]!==I||j[18]!==M||j[19]!==r||j[20]!==_||j[21]!==N||j[22]!==C||j[23]!==J?(w=()=>{r&&r({fromIndex:F,gap:C[I],itemHeight:M,scrollHeight:_,scrollTop:N,toIndex:J})},v=[F,I,M,r,_,N,C,J],j[16]=F,j[17]=I,j[18]=M,j[19]=r,j[20]=_,j[21]=N,j[22]=C,j[23]=J,j[24]=v,j[25]=w):(v=j[24],w=j[25]),(0,a.useEffect)(w,v);e:{let e;if(!d||0===R.length){y=null;break e}if(-1===M){let e,t;j[26]!==R[0]||j[27]!==d?(e=d(R[0]),j[26]=R[0],j[27]=d,j[28]=e):e=j[28],j[29]!==e?(t=[(0,n.jsx)(oy,{children:e},0)],j[29]=e,j[30]=t):t=j[30],y=t;break e}if(j[31]!==F||j[32]!==I||j[33]!==o||j[34]!==M||j[35]!==R||j[36]!==d||j[37]!==C||j[38]!==J){let t;j[40]!==F||j[41]!==I||j[42]!==o||j[43]!==M||j[44]!==d||j[45]!==C?(t=(e,t)=>{let r=F+t,i=d(e),a=o?o(e,r):r;return(0,n.jsx)(oy,{style:{top:r*(M+C[I])},children:i},a)},j[40]=F,j[41]=I,j[42]=o,j[43]=M,j[44]=d,j[45]=C,j[46]=t):t=j[46],e=R.slice(F,J).map(t),j[31]=F,j[32]=I,j[33]=o,j[34]=M,j[35]=R,j[36]=d,j[37]=C,j[38]=J,j[39]=e}else e=j[39];y=e}let B=y;j[47]!==L?(x={height:L},j[47]=L,j[48]=x):x=j[48];let P=x;return j[49]!==B||j[50]!==P?($=(0,n.jsx)("div",{ref:z,style:P,children:B}),j[49]=B,j[50]=P,j[51]=$):$=j[51],j[52]!==S||j[53]!==l||j[54]!==$?(k=(0,n.jsx)(ow,{as:S,"data-ui":"VirtualList",...l,ref:E,children:$}),j[52]=S,j[53]=l,j[54]=$,j[55]=k):k=j[55],k});function o$(e){let t=Object.getOwnPropertyDescriptor(e.props,"ref")?.get,o=t&&"isReactWarning"in t&&t.isReactWarning;return o?e.ref:(o=(t=Object.getOwnPropertyDescriptor(e,"ref")?.get)&&"isReactWarning"in t&&t.isReactWarning)?e.props.ref:e.props.ref||e.ref}ox.displayName="ForwardRef(VirtualList)";let ok=[0,0,0,0],oj={top:["bottom","left","right"],"top-start":["bottom-start","left-start","right-start"],"top-end":["bottom-end","left-end","right-end"],bottom:["top","left","right"],"bottom-start":["top-start","left-start","right-start"],"bottom-end":["top-end","left-end","right-end"],left:["right","top","bottom"],"left-start":["right-start","top-start","bottom-start"],"left-end":["right-end","top-end","bottom-end"],right:["left","top","bottom"],"right-start":["left-start","top-start","bottom-start"],"right-end":["left-end","top-end","bottom-end"]},oS=(0,d.I4)(p.P.create(tz)).withConfig({displayName:"MotionCard",componentId:"sc-ihg31s-0"})`&:not([hidden]){display:flex;}flex-direction:column;width:max-content;min-width:min-content;will-change:transform;`,oI=(0,d.I4)(p.P.create(ty)).withConfig({displayName:"MotionFlex",componentId:"sc-ihg31s-1"})`will-change:opacity;`,oR=(0,a.memo)((0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p,h,g,m,b,v,w,y,x,k,j,S,I,R,C,E,z,N,A,_,W,M,H=(0,i.c)(66);H[0]!==e?({__unstable_margins:c,animate:o,arrow:r,arrowRef:a,arrowX:d,arrowY:l,children:s,padding:h,placement:g,originX:u,originY:f,overflow:p,radius:m,scheme:v,shadow:w,strategy:y,style:x,tone:k,width:j,x:S,y:I,...b}=e,H[0]=e,H[1]=o,H[2]=r,H[3]=a,H[4]=d,H[5]=l,H[6]=s,H[7]=c,H[8]=u,H[9]=f,H[10]=p,H[11]=h,H[12]=g,H[13]=m,H[14]=b,H[15]=v,H[16]=w,H[17]=y,H[18]=x,H[19]=k,H[20]=j,H[21]=S,H[22]=I):(o=H[1],r=H[2],a=H[3],d=H[4],l=H[5],s=H[6],c=H[7],u=H[8],f=H[9],p=H[10],h=H[11],g=H[12],m=H[13],b=H[14],v=H[15],w=H[16],y=H[17],x=H[18],k=H[19],j=H[20],S=H[21],I=H[22]);let{zIndex:T}=oi(),L=c||ok,F=(S??0)+L[3],J=(I??0)+L[0],O=o?"transform":void 0;H[23]!==u||H[24]!==f||H[25]!==y||H[26]!==x||H[27]!==O||H[28]!==j||H[29]!==F||H[30]!==J||H[31]!==T?(R={left:F,originX:u,originY:f,position:y,top:J,width:j,zIndex:T,willChange:O,...x},H[23]=u,H[24]=f,H[25]=y,H[26]=x,H[27]=O,H[28]=j,H[29]=F,H[30]=J,H[31]=T,H[32]=R):R=H[32];let B=R,P=null!==d?d:void 0,D=null!==l?l:void 0;H[33]!==P||H[34]!==D?(C={left:P,top:D,right:void 0,bottom:void 0},H[33]=P,H[34]=D,H[35]=C):C=H[35];let V=C,G=b;return H[36]!==o?(E=o?["hidden","initial"]:void 0,H[36]=o,H[37]=E):E=H[37],H[38]!==o?(z=o?["visible","scaleIn"]:void 0,H[38]=o,H[39]=z):z=H[39],H[40]!==o?(N=o?["hidden","scaleOut"]:void 0,H[40]=o,H[41]=N):N=H[41],H[42]!==s||H[43]!==h?(A=(0,n.jsx)(ty,{direction:"column",flex:1,padding:h,children:s}),H[42]=s,H[43]=h,H[44]=A):A=H[44],H[45]!==p||H[46]!==A?(_=(0,n.jsx)(oI,{"data-ui":"Popover__wrapper",direction:"column",flex:1,overflow:p,variants:$.children,transition:$.transition,children:A}),H[45]=p,H[46]=A,H[47]=_):_=H[47],H[48]!==r||H[49]!==a||H[50]!==V?(W=r&&(0,n.jsx)(t4,{ref:a,style:V,width:19,height:8,radius:2}),H[48]=r,H[49]=a,H[50]=V,H[51]=W):W=H[51],H[52]!==g||H[53]!==m||H[54]!==t||H[55]!==B||H[56]!==v||H[57]!==w||H[58]!==_||H[59]!==W||H[60]!==G||H[61]!==E||H[62]!==z||H[63]!==N||H[64]!==k?(M=(0,n.jsxs)(oS,{"data-ui":"Popover",...G,"data-placement":g,radius:m,ref:t,scheme:v,shadow:w,sizing:"border",style:B,tone:k,variants:$.card,transition:$.transition,initial:E,animate:z,exit:N,children:[_,W]}),H[52]=g,H[53]=m,H[54]=t,H[55]=B,H[56]=v,H[57]=w,H[58]=_,H[59]=W,H[60]=G,H[61]=E,H[62]=z,H[63]=N,H[64]=k,H[65]=M):M=H[65],M}));oR.displayName="Memo(ForwardRef(PopoverCard))";let oC=()=>{let e,t=(0,i.c)(2),{zIndex:o}=oi();return t[0]!==o?(e=(0,n.jsx)("div",{style:{height:"100vh",inset:0,position:"fixed",width:"100vw",zIndex:o}}),t[0]=o,t[1]=e):e=t[1],e},oE=(0,a.memo)((0,a.forwardRef)(function(e,t){let{container:o,layer:r}=Q(),i=t8(),{__unstable_margins:d=ok,animate:l=!1,arrow:s=!1,boundaryElement:c=i.element,children:p,constrainSize:g=!1,content:m,disabled:b,fallbackPlacements:v=e.fallbackPlacements??oj[e.placement??"bottom"],matchReferenceWidth:w,floatingBoundary:y=e.boundaryElement??i.element,modal:x,onActivate:$,open:k,overflow:j="hidden",padding:S,placement:I="bottom",placementStrategy:R="flip",portal:C,preventOverflow:E=!0,radius:z=3,referenceBoundary:N=e.boundaryElement??i.element,referenceElement:A,scheme:_,shadow:W=3,tone:M="inherit",width:H="auto",zOffset:L=r.popover.zOffset,updateRef:F,...J}=e,O=!en()&&l,B=P(c)?.border,D=T(S),V=T(z),G=T(W),Y=T(H),X=T(L),U=(0,a.useRef)(null),q=(0,a.useRef)(null),K="viewport";(0,a.useImperativeHandle)(t,()=>U.current);let Z=et(),ee=g||E?B?.width:void 0,eo=function(e){let{container:t,mediaIndex:o,width:r}=e,n=r[o],i=void 0===n?r[r.length-1]:n;return"number"==typeof i?t[i]:void 0}({container:o,mediaIndex:Z,width:Y}),er=(0,a.useRef)(eo);(0,a.useEffect)(()=>{er.current=eo},[eo]);let ei=function(e){let{boundaryWidth:t,currentWidth:o}=e;if(void 0!==o||void 0!==t)return Math.min(o??1/0,(t||1/0)-8)}({boundaryWidth:ee,currentWidth:eo}),ea=(0,a.useRef)(ei);(0,a.useEffect)(()=>{ea.current=ei},[ei]);let ed=(0,a.useRef)(void 0);(0,a.useEffect)(()=>{let e=U.current;if(!k||!e)return;let t=ed.current;w?void 0!==t&&(e.style.width=`${t}px`):void 0!==eo&&(e.style.width=`${eo}px`),"number"==typeof ei&&(e.style.maxWidth=`${ei}px`)},[eo,w,ei,k]);let el=(0,a.useMemo)(()=>{let e=[];return(g||E)&&("autoPlacement"===R?e.push((0,f.RK)({allowedPlacements:[I].concat(v)})):e.push((0,f.UU)({boundary:y||void 0,fallbackPlacements:v,padding:4,rootBoundary:K}))),e.push((0,f.cY)({mainAxis:4})),(g||w)&&e.push(function(e){let{apply:t,margins:o,padding:r=0}=e;return{name:"@sanity/ui/size",async fn(n){let{elements:i,placement:a,platform:d,rects:l}=n,{floating:s,reference:c}=l,f=await (0,u.__)(n,{altBoundary:!0,boundary:e.boundaryElement||void 0,elementContext:"floating",padding:r,rootBoundary:"viewport"}),p=1/0,h=1/0,g=s.width,m=s.height;a.includes("top")&&(p=g-(f.left+f.right),h=m-f.top),a.includes("right")&&(p=g-f.right,h=m-(f.top+f.bottom)),a.includes("bottom")&&(p=g-(f.left+f.right),h=m-f.bottom),a.includes("left")&&(p=g-f.left,h=m-(f.top+f.bottom)),t({availableWidth:p-o[1]-o[3],availableHeight:h-o[0]-o[2],elements:i,referenceWidth:c.width-o[1]-o[3]});let b=await d.getDimensions(i.floating),v=b.height;return g!==b.width||m!==v?{reset:{rects:!0}}:{}}}}({apply({availableWidth:e,availableHeight:t,elements:o,referenceWidth:r}){ed.current=r;let n=er.current,i=ea.current;w?o.floating.style.width=`${r}px`:void 0!==n&&(o.floating.style.width=`${n}px`),g&&(o.floating.style.maxWidth=`${Math.min(e,i??1/0)}px`,o.floating.style.maxHeight=`${t}px`)},boundaryElement:y||void 0,margins:d,padding:4})),E&&e.push((0,f.BN)({boundary:y||void 0,rootBoundary:K,padding:4})),s&&e.push((0,f.UE)({element:q,padding:4})),O&&e.push(tq),e.push((0,f.jD)({boundary:N||void 0,padding:4,strategy:"referenceHidden"})),e},[O,s,g,v,I,R,y,d,w,E,N]),{x:es,y:ec,middlewareData:eu,placement:ef,refs:ep,strategy:eh,update:eg}=(0,f.we)({middleware:el,placement:I,whileElementsMounted:u.ll,elements:A?{reference:A}:void 0}),em=eu.hide?.referenceHidden,eb=eu.arrow?.x,ev=eu.arrow?.y,ew=eu["@sanity/ui/origin"]?.originX,ey=eu["@sanity/ui/origin"]?.originY,ex=(0,a.useCallback)(e=>{q.current=e},[]),e$=(0,a.useCallback)(e=>{U.current=e,ep.setFloating(e)},[ep]),ek=(0,a.useCallback)(e=>{ep.setReference(e);let t=o$(p);"function"==typeof t?t(e):t&&(t.current=e)},[p,ep]),ej=(0,a.useMemo)(()=>A?p:p?(0,a.cloneElement)(p,{ref:ek}):null,[p,A,ek]);if((0,a.useEffect)(()=>{F&&("function"==typeof F?F(eg):F&&(F.current=eg))},[eg,F]),b)return p||(0,n.jsx)(n.Fragment,{});let eS=(0,n.jsxs)(oo,{zOffset:X,children:[x&&(0,n.jsx)(oC,{}),(0,n.jsx)(oR,{...J,__unstable_margins:d,animate:O,arrow:s,arrowRef:ex,arrowX:eb,arrowY:ev,hidden:em,overflow:j,padding:D,placement:ef,radius:V,ref:e$,scheme:_,shadow:G,originX:ew,originY:ey,strategy:eh,tone:M,width:w?ed.current:eo,x:es,y:ec,children:m})]}),eI=k&&(C?(0,n.jsx)(op,{__unstable_name:"string"==typeof C?C:void 0,children:eS}):eS);return(0,n.jsxs)(n.Fragment,{children:[O?(0,n.jsx)(h.N,{children:eI}):eI,ej]})}));oE.displayName="Memo(ForwardRef(Popover))";let oz=d.I4.div.withConfig({displayName:"StyledRadio",componentId:"sc-ccrwkf-0"})(function(){return(0,d.AH)`
    position: relative;

    &:not([hidden]) {
      display: inline-block;
    }

    &[data-read-only] {
      outline: 1px solid red;
    }
  `}),oN=d.I4.input.withConfig({displayName:"Input",componentId:"sc-ccrwkf-1"})(function(e){let{color:t,input:o}=(0,r.JW)(e.theme),n=(o.radio.size-o.radio.markSize)/2;return(0,d.AH)`
    appearance: none;
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
    height: 100%;
    width: 100%;
    outline: none;
    z-index: 1;
    padding: 0;
    margin: 0;
    border-radius: ${N(o.radio.size/2)};
    border: none;

    /* enabled */
    & + span {
      display: block;
      position: relative;
      height: ${N(o.radio.size)};
      width: ${N(o.radio.size)};
      border-radius: ${N(o.radio.size/2)};
      background: ${t.input.default.enabled.bg};
      box-shadow: ${eR({color:t.input.default.enabled.border,width:o.border.width})};

      &::after {
        content: '';
        position: absolute;
        top: ${N(n)};
        left: ${N(n)};
        height: ${N(o.radio.markSize)};
        width: ${N(o.radio.markSize)};
        border-radius: ${N(o.radio.markSize/2)};
        background: ${t.input.default.enabled.fg};
        opacity: 0;
      }
    }

    /* focused */
    &:not(:disabled):focus + span {
      box-shadow: ${eC({border:{width:o.border.width,color:t.input.default.enabled.border},focusRing:o.radio.focusRing})};
    }

    &:not(:disabled):focus:not(:focus-visible) + span {
      box-shadow: ${eR({color:t.input.default.enabled.border,width:o.border.width})};
    }

    &:checked + span::after {
      opacity: 1;
    }

    /* customValidity */
    &[data-error] + span {
      background-color: ${t.input.invalid.enabled.border};
      box-shadow: ${eR({width:o.border.width,color:t.input.invalid.enabled.muted.bg})};
      &::after {
        background: ${t.input.invalid.enabled.muted.bg};
      }
    }

    /* read only */
    &[data-read-only] + span {
      box-shadow: 0 0 0 1px ${t.input.default.readOnly.border};
      background: ${t.input.default.readOnly.bg};

      &::after {
        background: ${t.input.default.readOnly.border};
      }
    }

    /* disabled */
    &:not([data-read-only]):disabled + span {
      box-shadow: 0 0 0 1px ${t.input.default.disabled.border};
      background: ${t.input.default.disabled.bg};

      &::after {
        background: ${t.input.default.disabled.border};
      }
    }
  `}),oA=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h,g=(0,i.c)(19);g[0]!==e?({className:o,disabled:d,style:c,customValidity:r,readOnly:l,...s}=e,g[0]=e,g[1]=o,g[2]=r,g[3]=d,g[4]=l,g[5]=s,g[6]=c):(o=g[1],r=g[2],d=g[3],l=g[4],s=g[5],c=g[6]);let m=(0,a.useRef)(null);g[7]===Symbol.for("react.memo_cache_sentinel")?(u=()=>m.current,g[7]=u):u=g[7],(0,a.useImperativeHandle)(t,u),J(m,r);let b=!d&&l?"":void 0,v=r?"":void 0,w=d||l;return g[8]!==l||g[9]!==s||g[10]!==b||g[11]!==v||g[12]!==w?(f=(0,n.jsx)(oN,{"data-read-only":b,"data-error":v,...s,disabled:w,readOnly:l,ref:m,type:"radio"}),g[8]=l,g[9]=s,g[10]=b,g[11]=v,g[12]=w,g[13]=f):f=g[13],g[14]===Symbol.for("react.memo_cache_sentinel")?(p=(0,n.jsx)("span",{}),g[14]=p):p=g[14],g[15]!==o||g[16]!==c||g[17]!==f?(h=(0,n.jsxs)(oz,{className:o,"data-ui":"Radio",style:c,children:[f,p]}),g[15]=o,g[16]=c,g[17]=f,g[18]=h):h=g[18],h});function o_(e){let{font:t}=(0,r.JW)(e.theme);return(0,d.AH)`
    -webkit-font-smoothing: antialiased;
    appearance: none;
    border: 0;
    font-family: ${t.text.family};
    color: inherit;
    width: 100%;
    outline: none;
    margin: 0;

    &:disabled {
      opacity: 1;
    }
  `}function oW(e){let{color:t,input:o}=(0,r.JW)(e.theme);return(0,d.AH)`
    /* enabled */
    background-color: ${t.input.default.enabled.bg};
    color: ${t.input.default.enabled.fg};
    box-shadow: ${eR({color:t.input.default.enabled.border,width:o.border.width})};

    /* hovered */
    @media (hover: hover) {
      &:not(:disabled):hover {
        background-color: ${t.input.default.hovered.bg};
        color: ${t.input.default.hovered.fg};
        box-shadow: ${eR({color:t.input.default.hovered.border,width:o.border.width})};
      }
    }

    /* focused */
    &:not(:disabled):focus {
      box-shadow: ${eC({border:{width:o.border.width,color:t.input.default.enabled.border},focusRing:o.select.focusRing})};
    }

    /* read-only */
    &[data-read-only] {
      background-color: ${t.input.default.readOnly.bg};
      color: ${t.input.default.readOnly.fg};
      box-shadow: ${eR({color:t.input.default.readOnly.border,width:o.border.width})};
    }

    /* disabled */
    &:not([data-read-only]):disabled {
      background-color: ${t.input.default.disabled.bg};
      color: ${t.input.default.disabled.fg};
      box-shadow: ${eR({color:t.input.default.disabled.border,width:o.border.width})};
    }
  `}function oM(e){let{$fontSize:t}=e,{font:o,media:n}=(0,r.JW)(e.theme);return A(n,t,e=>{var t;return{fontSize:N((t=o.text.sizes[e]||o.text.sizes[2]).fontSize),lineHeight:`${N(t.lineHeight)}`}})}oA.displayName="ForwardRef(Radio)";let oH={root:function(){return(0,d.AH)`
    position: relative;
    width: -moz-available;
    width: -webkit-fill-available;
    width: stretch;

    &:not([hidden]) {
      display: inline-block;
    }
  `},input:function(){return[e2,o_,oW,oM,eU]},iconBox:function(e){let{color:t}=(0,r.JW)(e.theme);return(0,d.AH)`
    pointer-events: none;
    position: absolute;
    top: 0;
    right: 0;

    /* enabled */
    --card-fg-color: ${t.input.default.enabled.fg};

    /* hover */
    @media (hover: hover) {
      select:not(disabled):not(:read-only):hover + && {
        --card-fg-color: ${t.input.default.hovered.fg};
      }
    }

    /* disabled */
    select:disabled + && {
      --card-fg-color: ${t.input.default.disabled.fg};
    }

    /* read-only */
    select[data-read-only] + && {
      --card-fg-color: ${t.input.default.readOnly.fg};
    }
  `}},oT=d.I4.div.withConfig({displayName:"StyledSelect",componentId:"sc-5mxno7-0"})(oH.root),oL=d.I4.select.withConfig({displayName:"Input",componentId:"sc-5mxno7-1"})(oH.input),oF=(0,d.I4)(th).withConfig({displayName:"IconBox",componentId:"sc-5mxno7-2"})(oH.iconBox),oJ=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,u,f,p,h,g,m,b,v,w,y,x=(0,i.c)(29);x[0]!==e?({children:o,customValidity:r,disabled:d,fontSize:u,padding:f,radius:p,readOnly:l,space:h,...s}=e,x[0]=e,x[1]=o,x[2]=r,x[3]=d,x[4]=l,x[5]=s,x[6]=u,x[7]=f,x[8]=p,x[9]=h):(o=x[1],r=x[2],d=x[3],l=x[4],s=x[5],u=x[6],f=x[7],p=x[8],h=x[9]);let $=void 0===u?2:u,k=void 0===f?3:f,j=void 0===p?2:p,S=void 0===h?3:h,I=(0,a.useRef)(null);x[10]===Symbol.for("react.memo_cache_sentinel")?(g=()=>I.current,x[10]=g):g=x[10],(0,a.useImperativeHandle)(t,g),J(I,r);let R=!d&&l?"":void 0,C=T($),E=T(k),z=T(j),N=T(S),A=d||l;return x[11]!==o||x[12]!==s||x[13]!==A||x[14]!==R||x[15]!==C||x[16]!==E||x[17]!==z||x[18]!==N?(m=(0,n.jsx)(oL,{"data-read-only":R,"data-ui":"Select",...s,$fontSize:C,$padding:E,$radius:z,$space:N,disabled:A,ref:I,children:o}),x[11]=o,x[12]=s,x[13]=A,x[14]=R,x[15]=C,x[16]=E,x[17]=z,x[18]=N,x[19]=m):m=x[19],x[20]===Symbol.for("react.memo_cache_sentinel")?(b=(0,n.jsx)(c.D3D,{}),x[20]=b):b=x[20],x[21]!==$?(v=(0,n.jsx)(tm,{size:$,children:b}),x[21]=$,x[22]=v):v=x[22],x[23]!==k||x[24]!==v?(w=(0,n.jsx)(oF,{padding:k,children:v}),x[23]=k,x[24]=v,x[25]=w):w=x[25],x[26]!==m||x[27]!==w?(y=(0,n.jsxs)(oT,{"data-ui":"Select",children:[m,w]}),x[26]=m,x[27]=w,x[28]=y):y=x[28],y});oJ.displayName="ForwardRef(Select)";let oO={"&&:not([hidden])":{display:"grid"},'&[data-as="ul"],&[data-as="ol"]':{listStyle:"none"},gridTemplateColumns:"minmax(0, 1fr)",gridAutoRows:"min-content"},oB=(0,d.I4)(th).withConfig({displayName:"StyledStack",componentId:"sc-8dpfq2-0"})(function(){return oO},function(e){let{media:t,space:o}=(0,r.JW)(e.theme);return A(t,e.$space,e=>({gridGap:N(o[e])}))}),oP=(0,a.forwardRef)(function(e,t){let o,r,a,d,l=(0,i.c)(10);l[0]!==e?({as:o,space:a,...r}=e,l[0]=e,l[1]=o,l[2]=r,l[3]=a):(o=l[1],r=l[2],a=l[3]);let s="string"==typeof o?o:void 0,c=T(a);return l[4]!==o||l[5]!==t||l[6]!==r||l[7]!==s||l[8]!==c?(d=(0,n.jsx)(oB,{"data-as":s,"data-ui":"Stack",...r,$space:c,forwardedAs:o,ref:t}),l[4]=o,l[5]=t,l[6]=r,l[7]=s,l[8]=c,l[9]=d):d=l[9],d});oP.displayName="ForwardRef(Stack)";let oD=d.I4.span.withConfig({displayName:"StyledSwitch",componentId:"sc-dw1foe-0"})(function(){return(0,d.AH)`
    position: relative;
    &:not([hidden]) {
      display: inline-block;
    }
  `}),oV=d.I4.input.withConfig({displayName:"Input",componentId:"sc-dw1foe-1"})(function(){return(0,d.AH)`
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    opacity: 0;
    height: 100%;
    width: 100%;
    outline: none;
    padding: 0;
    margin: 0;

    /* Place the input element above the representation element */
    z-index: 1;
  `}),oG=d.I4.span.withConfig({displayName:"Representation",componentId:"sc-dw1foe-2"})(function(e){let{color:t,input:o}=(0,r.JW)(e.theme);return(0,d.AH)`
    --switch-bg-color: ${t.input.default.enabled.border};
    --switch-fg-color: ${t.input.default.enabled.bg};
    --switch-box-shadow: none;

    &:not([hidden]) {
      display: block;
    }
    position: relative;
    width: ${N(o.switch.width)};
    height: ${N(o.switch.height)};
    border-radius: ${N(o.switch.height/2)};

    /* Make sure it’s not possible to interact with the wrapper element */
    pointer-events: none;

    &:after {
      content: '';
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1;
      box-shadow: var(--switch-box-shadow);
      border-radius: inherit;
    }

    /* Focus styles */
    input:focus + && {
      --switch-box-shadow: ${eC({focusRing:o.switch.focusRing})};
    }

    input:focus:not(:focus-visible) + && {
      --switch-box-shadow: none;
    }

    input:checked + && {
      --switch-bg-color: ${t.input.default.enabled.fg};
      --switch-fg-color: ${t.input.default.enabled.bg};
    }

    @media (hover: hover) {
      input:not(:disabled):hover + && {
        --switch-bg-color: ${t.input.default.hovered.border};
        --switch-fg-color: ${t.input.default.hovered.bg};
      }

      input:not(:disabled):checked:hover + && {
        --switch-bg-color: ${t.input.default.enabled.fg};
        --switch-fg-color: ${t.input.default.enabled.bg};
      }
    }

    input:not([data-read-only]):disabled + && {
      --switch-bg-color: ${t.input.default.disabled.border};
      --switch-fg-color: ${t.input.default.disabled.bg};
    }

    input[data-read-only]:disabled + && {
      --switch-bg-color: ${t.input.default.readOnly.border};
      --switch-fg-color: ${t.input.default.readOnly.bg};
    }

    input:checked[data-read-only]:disabled + && {
      --switch-bg-color: ${t.input.default.readOnly.fg};
      --switch-fg-color: ${t.input.default.readOnly.bg};
    }
  `}),oY=d.I4.span.withConfig({displayName:"Track",componentId:"sc-dw1foe-3"})(function(e){let{input:t}=(0,r.JW)(e.theme);return(0,d.AH)`
    &:not([hidden]) {
      display: block;
    }
    background-color: var(--switch-bg-color);
    position: absolute;
    left: 0;
    top: 0;
    width: ${N(t.switch.width)};
    height: ${N(t.switch.height)};
    border-radius: ${N(t.switch.height/2)};
  `}),oX=d.I4.span.withConfig({displayName:"Thumb",componentId:"sc-dw1foe-4"})(function(e){let{$indeterminate:t}=e,{input:o}=(0,r.JW)(e.theme),n=o.switch.width,i=o.switch.height,a=o.switch.padding,l=i-2*o.switch.padding,s=n-2*a-l,c=n/2-l/2-a,u=!0!==t&&!0===e.$checked;return(0,d.AH)`
    &:not([hidden]) {
      display: block;
    }
    position: absolute;
    left: ${N(a)};
    top: ${N(a)};
    height: ${N(l)};
    width: ${N(l)};
    border-radius: ${N(l/2)};
    transition-property: transform;
    transition-duration: ${o.switch.transitionDurationMs}ms;
    transition-timing-function: ${o.switch.transitionTimingFunction};
    background: var(--switch-fg-color);
    transform: translate3d(0, 0, 0);
    box-shadow: 0px 1px 0px 0px rgba(0, 0, 0, 0.05);

    ${u&&(0,d.AH)`
      transform: translate3d(${s}px, 0, 0);
    `}

    ${t&&(0,d.AH)`
      transform: translate3d(${c}px, 0, 0);
    `}
  `}),oU=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h,g,m,b,v,w=(0,i.c)(26);w[0]!==e?({checked:o,className:r,disabled:d,indeterminate:l,readOnly:s,style:u,...c}=e,w[0]=e,w[1]=o,w[2]=r,w[3]=d,w[4]=l,w[5]=s,w[6]=c,w[7]=u):(o=w[1],r=w[2],d=w[3],l=w[4],s=w[5],c=w[6],u=w[7]);let y=(0,a.useRef)(null);w[8]===Symbol.for("react.memo_cache_sentinel")?(f=()=>y.current,w[8]=f):f=w[8],(0,a.useImperativeHandle)(t,f),w[9]!==l?(p=()=>{y.current&&(y.current.indeterminate=l||!1)},h=[l],w[9]=l,w[10]=p,w[11]=h):(p=w[10],h=w[11]),(0,a.useEffect)(p,h);let x=!d&&s?"":void 0,$=!0!==l&&o,k=d||s;return w[12]!==c||w[13]!==x||w[14]!==$||w[15]!==k?(g=(0,n.jsx)(oV,{"data-read-only":x,...c,checked:$,disabled:k,type:"checkbox",ref:y}),w[12]=c,w[13]=x,w[14]=$,w[15]=k,w[16]=g):g=w[16],w[17]===Symbol.for("react.memo_cache_sentinel")?(m=(0,n.jsx)(oY,{}),w[17]=m):m=w[17],w[18]!==o||w[19]!==l?(b=(0,n.jsxs)(oG,{"aria-hidden":!0,"data-name":"representation",children:[m,(0,n.jsx)(oX,{$checked:o,$indeterminate:l})]}),w[18]=o,w[19]=l,w[20]=b):b=w[20],w[21]!==r||w[22]!==u||w[23]!==g||w[24]!==b?(v=(0,n.jsxs)(oD,{className:r,"data-ui":"Switch",style:u,children:[g,b]}),w[21]=r,w[22]=u,w[23]=g,w[24]=b,w[25]=v):v=w[25],v});oU.displayName="ForwardRef(Switch)";let oq=d.I4.span.withConfig({displayName:"StyledTextArea",componentId:"sc-1d6h1o8-0"})(eK),oK=d.I4.span.withConfig({displayName:"InputRoot",componentId:"sc-1d6h1o8-1"})`flex:1;min-width:0;display:block;position:relative;`,oZ=d.I4.textarea.withConfig({displayName:"Input",componentId:"sc-1d6h1o8-2"})(eX,eZ,eQ),oQ=d.I4.div.withConfig({displayName:"Presentation",componentId:"sc-1d6h1o8-3"})(e2,e0),o0=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h,g,m,b,v=(0,i.c)(29);v[0]!==e?({border:l,customValidity:r,disabled:s,fontSize:c,padding:u,radius:f,weight:p,__unstable_disableFocusRing:o,...d}=e,v[0]=e,v[1]=o,v[2]=r,v[3]=d,v[4]=l,v[5]=s,v[6]=c,v[7]=u,v[8]=f,v[9]=p):(o=v[1],r=v[2],d=v[3],l=v[4],s=v[5],c=v[6],u=v[7],f=v[8],p=v[9]);let w=void 0===l||l,y=void 0!==s&&s,x=void 0===c?2:c,$=void 0===u?3:u,k=void 0===f?2:f,j=(0,a.useRef)(null),S=q();v[10]===Symbol.for("react.memo_cache_sentinel")?(h=()=>j.current,v[10]=h):h=v[10],(0,a.useImperativeHandle)(t,h),J(j,r);let I=S.scheme,R=S.tone,C=T(x),E=T($),z=S.scheme,N=T(0);v[11]!==y||v[12]!==d||v[13]!==S.scheme||v[14]!==S.tone||v[15]!==N||v[16]!==C||v[17]!==E||v[18]!==p?(g=(0,n.jsx)(oZ,{"data-as":"textarea","data-scheme":I,"data-tone":R,...d,$fontSize:C,$padding:E,$scheme:z,$space:N,$tone:S.tone,$weight:p,disabled:y,ref:j}),v[11]=y,v[12]=d,v[13]=S.scheme,v[14]=S.tone,v[15]=N,v[16]=C,v[17]=E,v[18]=p,v[19]=g):g=v[19];let A=T(k),_=w?"":void 0;return v[20]!==o||v[21]!==S.scheme||v[22]!==S.tone||v[23]!==A||v[24]!==_?(m=(0,n.jsx)(oQ,{$radius:A,$unstableDisableFocusRing:o,$scheme:S.scheme,$tone:S.tone,"data-border":_,"data-scheme":S.scheme,"data-tone":S.tone}),v[20]=o,v[21]=S.scheme,v[22]=S.tone,v[23]=A,v[24]=_,v[25]=m):m=v[25],v[26]!==g||v[27]!==m?(b=(0,n.jsx)(oq,{"data-ui":"TextArea",children:(0,n.jsxs)(oK,{children:[g,m]})}),v[26]=g,v[27]=m,v[28]=b):b=v[28],b});o0.displayName="ForwardRef(TextArea)";let o1={zIndex:2},o2=(0,d.I4)(tz).attrs({forwardedAs:"span"}).withConfig({displayName:"StyledTextInput",componentId:"sc-h62wco-0"})(eK),o4=d.I4.span.withConfig({displayName:"InputRoot",componentId:"sc-h62wco-1"})`flex:1;min-width:0;display:block;position:relative;`,o3=(0,d.I4)(tz).attrs({forwardedAs:"span"}).withConfig({displayName:"Prefix",componentId:"sc-h62wco-2"})`border-top-right-radius:0;border-bottom-right-radius:0;& > span{display:block;margin:-1px;}`,o5=(0,d.I4)(tz).attrs({forwardedAs:"span"}).withConfig({displayName:"Suffix",componentId:"sc-h62wco-3"})`border-top-left-radius:0;border-bottom-left-radius:0;& > span{display:block;margin:-1px;}`,o6=d.I4.input.withConfig({displayName:"Input",componentId:"sc-h62wco-4"})(eX,eZ,eQ),o7=d.I4.span.withConfig({displayName:"Presentation",componentId:"sc-h62wco-5"})(e2,e0),o8=(0,d.I4)(th).withConfig({displayName:"LeftBox",componentId:"sc-h62wco-6"})`position:absolute;top:0;left:0;`,o9=(0,d.I4)(th).withConfig({displayName:"RightBox",componentId:"sc-h62wco-7"})`position:absolute;top:0;right:0;`,re=(0,d.I4)(tz).withConfig({displayName:"RightCard",componentId:"sc-h62wco-8"})`background-color:transparent;position:absolute;top:0;right:0;`,rt=(0,d.I4)(tC).withConfig({displayName:"TextInputClearButton",componentId:"sc-h62wco-9"})({"&:not([hidden])":{display:"block"}}),ro=(0,a.forwardRef)(function(e,t){let o,r,d,l,u,f,p,h,g,m,b,v,w,y,$,k,j,S,I,R,C,E,z,N,A,_,W,M,H,L,F,O=(0,i.c)(84);O[0]!==e?({__unstable_disableFocusRing:d,border:b,clearButton:l,disabled:v,fontSize:w,icon:o,iconRight:r,onClear:f,padding:y,prefix:p,radius:$,readOnly:h,space:k,suffix:m,customValidity:u,type:j,weight:S,...g}=e,O[0]=e,O[1]=o,O[2]=r,O[3]=d,O[4]=l,O[5]=u,O[6]=f,O[7]=p,O[8]=h,O[9]=g,O[10]=m,O[11]=b,O[12]=v,O[13]=w,O[14]=y,O[15]=$,O[16]=k,O[17]=j,O[18]=S):(o=O[1],r=O[2],d=O[3],l=O[4],u=O[5],f=O[6],p=O[7],h=O[8],g=O[9],m=O[10],b=O[11],v=O[12],w=O[13],y=O[14],$=O[15],k=O[16],j=O[17],S=O[18]);let B=void 0===b||b,P=void 0!==v&&v,D=void 0===w?2:w,V=void 0===y?3:y,G=void 0===$?2:$,Y=void 0===k?3:k,X=void 0===j?"text":j,U=(0,a.useRef)(null),K=q(),Z=T(D),Q=T(V),ee=T(G),et=T(Y),eo=!!l,er=!!o,en=!!r,ei=!!m,ea=!!p;O[19]===Symbol.for("react.memo_cache_sentinel")?(I=()=>U.current,O[19]=I):I=O[19],(0,a.useImperativeHandle)(t,I),J(U,u),O[20]!==f?(R=e=>{e.preventDefault(),e.stopPropagation(),f&&f(),U.current?.focus()},O[20]=f,O[21]=R):R=O[21];let ed=R;O[22]!==p||O[23]!==ee?(C=p&&(0,n.jsx)(o3,{borderTop:!0,borderLeft:!0,borderBottom:!0,radius:ee,sizing:"border",tone:"inherit",children:(0,n.jsx)("span",{children:p})}),O[22]=p,O[23]=ee,O[24]=C):C=O[24];let el=C,es=B?"":void 0;O[25]!==o||O[26]!==Z||O[27]!==Q?(E=o&&(0,n.jsx)(o8,{padding:Q,children:(0,n.jsxs)(tm,{size:Z,children:[(0,a.isValidElement)(o)&&o,(0,s.isValidElementType)(o)&&(0,n.jsx)(o,{})]})}),O[25]=o,O[26]=Z,O[27]=Q,O[28]=E):E=O[28],O[29]!==eo||O[30]!==r||O[31]!==Z||O[32]!==Q?(z=!eo&&r&&(0,n.jsx)(o9,{padding:Q,children:(0,n.jsxs)(tm,{size:Z,children:[(0,a.isValidElement)(r)&&r,(0,s.isValidElementType)(r)&&(0,n.jsx)(r,{})]})}),O[29]=eo,O[30]=r,O[31]=Z,O[32]=Q,O[33]=z):z=O[33],O[34]!==ea||O[35]!==ei||O[36]!==d||O[37]!==ee||O[38]!==K.scheme||O[39]!==K.tone||O[40]!==es||O[41]!==E||O[42]!==z?(N=(0,n.jsxs)(o7,{$hasPrefix:ea,$unstableDisableFocusRing:d,$hasSuffix:ei,$radius:ee,$scheme:K.scheme,$tone:K.tone,"data-border":es,"data-scheme":K.scheme,"data-tone":K.tone,children:[E,z]}),O[34]=ea,O[35]=ei,O[36]=d,O[37]=ee,O[38]=K.scheme,O[39]=K.tone,O[40]=es,O[41]=E,O[42]=z,O[43]=N):N=O[43];let ec=N;O[44]!==Q?(A=Q.map(rn),O[44]=Q,O[45]=A):A=O[45];let eu=A;O[46]!==Q?(_=Q.map(ri),O[46]=Q,O[47]=_):_=O[47];let ef=_,ep="object"==typeof l?l:x;O[48]!==l||O[49]!==eu||O[50]!==ef||O[51]!==ep||O[52]!==u||O[53]!==P||O[54]!==Z||O[55]!==ed||O[56]!==ee||O[57]!==h?(W=!P&&!h&&l&&(0,n.jsx)(re,{forwardedAs:"span",padding:eu,style:o1,tone:u?"critical":"inherit",children:(0,n.jsx)(rt,{"aria-label":"Clear","data-qa":"clear-button",fontSize:Z,icon:c.USm,mode:"bleed",padding:ef,radius:ee,...ep,onClick:ed,onMouseDown:rr})}),O[48]=l,O[49]=eu,O[50]=ef,O[51]=ep,O[52]=u,O[53]=P,O[54]=Z,O[55]=ed,O[56]=ee,O[57]=h,O[58]=W):W=O[58];let eh=W;O[59]!==ee||O[60]!==m?(M=m&&(0,n.jsx)(o5,{borderTop:!0,borderRight:!0,borderBottom:!0,radius:ee,sizing:"border",tone:"inherit",children:(0,n.jsx)("span",{children:m})}),O[59]=ee,O[60]=m,O[61]=M):M=O[61];let eg=M,em=en||eo;return O[62]!==er||O[63]!==P||O[64]!==Z||O[65]!==Q||O[66]!==h||O[67]!==g||O[68]!==K.scheme||O[69]!==K.tone||O[70]!==et||O[71]!==em||O[72]!==X||O[73]!==S?(H=(0,n.jsx)(o6,{"data-as":"input","data-scheme":K.scheme,"data-tone":K.tone,...g,$fontSize:Z,$iconLeft:er,$iconRight:em,$padding:Q,$scheme:K.scheme,$space:et,$tone:K.tone,$weight:S,disabled:P,readOnly:h,ref:U,type:X}),O[62]=er,O[63]=P,O[64]=Z,O[65]=Q,O[66]=h,O[67]=g,O[68]=K.scheme,O[69]=K.tone,O[70]=et,O[71]=em,O[72]=X,O[73]=S,O[74]=H):H=O[74],O[75]!==eh||O[76]!==ec||O[77]!==H?(L=(0,n.jsxs)(o4,{children:[H,ec,eh]}),O[75]=eh,O[76]=ec,O[77]=H,O[78]=L):L=O[78],O[79]!==el||O[80]!==K.tone||O[81]!==eg||O[82]!==L?(F=(0,n.jsxs)(o2,{"data-ui":"TextInput",tone:K.tone,children:[el,L,eg]}),O[79]=el,O[80]=K.tone,O[81]=eg,O[82]=L,O[83]=F):F=O[83],F});function rr(e){e.preventDefault(),e.stopPropagation()}function rn(e){return 0===e?0:1===e||2===e?1:e-2}function ri(e){return 0===e||1===e?0:2===e?1:e-1}function ra(e){let t,o,r=(0,i.c)(3),[n,d]=(0,a.useState)(e),l=(0,a.useRef)(void 0);r[0]===Symbol.for("react.memo_cache_sentinel")?(t=(e,t)=>{let o=()=>{d(e)};if(l.current&&(clearTimeout(l.current),l.current=void 0),!t)return o();l.current=setTimeout(o,t)},r[0]=t):t=r[0];let s=t;return r[1]!==n?(o=[n,s],r[1]=n,r[2]=o):o=r[2],o}ro.displayName="ForwardRef(TextInput)";let rd={top:["top-end","top-start","bottom","left","right"],"top-start":["top","top-end","bottom-start","left-start","right-start"],"top-end":["top","top-start","bottom-end","left-end","right-end"],bottom:["bottom-end","bottom-start","top","left","right"],"bottom-start":["bottom","bottom-end","top-start","left-start","right-start"],"bottom-end":["bottom","bottom-start","top-end","left-end","right-end"],left:["left-end","left-start","right","top","bottom"],"left-start":["left","left-end","right-start","top-start","bottom-start"],"left-end":["left","left-start","right-end","top-end","bottom-end"],right:["right-end","right-start","left","top","bottom"],"right-start":["right","right-end","left-start","top-start","bottom-start"],"right-end":["right","right-start","left-end","top-end","bottom-end"]},rl=(0,d.I4)(p.P.create(tz)).withConfig({displayName:"MotionCard",componentId:"sc-1xn138w-0"})`will-change:transform;`,rs=(0,a.memo)((0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p,h,g,m,b,v,w,y,x,k,j,S,I,R=(0,i.c)(48);R[0]!==e?({animate:o,arrow:r,arrowRef:a,arrowX:d,arrowY:l,children:s,originX:c,originY:u,padding:f,placement:p,radius:h,scheme:m,shadow:b,style:v,...g}=e,R[0]=e,R[1]=o,R[2]=r,R[3]=a,R[4]=d,R[5]=l,R[6]=s,R[7]=c,R[8]=u,R[9]=f,R[10]=p,R[11]=h,R[12]=g,R[13]=m,R[14]=b,R[15]=v):(o=R[1],r=R[2],a=R[3],d=R[4],l=R[5],s=R[6],c=R[7],u=R[8],f=R[9],p=R[10],h=R[11],g=R[12],m=R[13],b=R[14],v=R[15]);let C=o?"transform":void 0;R[16]!==c||R[17]!==u||R[18]!==v||R[19]!==C?(w={originX:c,originY:u,willChange:C,...v},R[16]=c,R[17]=u,R[18]=v,R[19]=C,R[20]=w):w=R[20];let E=w,z=null!==d?d:void 0,N=null!==l?l:void 0;R[21]!==z||R[22]!==N?(y={left:z,top:N,right:void 0,bottom:void 0},R[21]=z,R[22]=N,R[23]=y):y=R[23];let A=y,_=g;return R[24]!==o?(x=o?["hidden","initial"]:void 0,R[24]=o,R[25]=x):x=R[25],R[26]!==o?(k=o?["visible","scaleIn"]:void 0,R[26]=o,R[27]=k):k=R[27],R[28]!==o?(j=o?["hidden","scaleOut"]:void 0,R[28]=o,R[29]=j):j=R[29],R[30]!==r||R[31]!==a||R[32]!==A?(S=r&&(0,n.jsx)(t4,{ref:a,style:A,width:15,height:6,radius:2}),R[30]=r,R[31]=a,R[32]=A,R[33]=S):S=R[33],R[34]!==s||R[35]!==f||R[36]!==p||R[37]!==h||R[38]!==t||R[39]!==E||R[40]!==m||R[41]!==b||R[42]!==_||R[43]!==x||R[44]!==k||R[45]!==j||R[46]!==S?(I=(0,n.jsxs)(rl,{"data-ui":"Tooltip__card",..._,"data-placement":p,padding:f,radius:h,ref:t,scheme:m,shadow:b,style:E,variants:$.card,transition:$.transition,initial:x,animate:k,exit:j,children:[s,S]}),R[34]=s,R[35]=f,R[36]=p,R[37]=h,R[38]=t,R[39]=E,R[40]=m,R[41]=b,R[42]=_,R[43]=x,R[44]=k,R[45]=j,R[46]=S,R[47]=I):I=R[47],I}));rs.displayName="Memo(ForwardRef(TooltipCard))";let rc=Y("@sanity/ui/context/tooltipDelayGroup",null);function ru(e){let t,o,r=(0,i.c)(9),{children:a,delay:d}=e,[l,s]=ra(!1),[c,u]=ra(null),f="number"==typeof d?d:d?.open||0,p="number"==typeof d?d:d?.close||0,h=l?1:f;r[0]!==p||r[1]!==c||r[2]!==s||r[3]!==u||r[4]!==h?(t={setIsGroupActive:s,openTooltipId:c,setOpenTooltipId:u,openDelay:h,closeDelay:p},r[0]=p,r[1]=c,r[2]=s,r[3]=u,r[4]=h,r[5]=t):t=r[5];let g=t;return r[6]!==a||r[7]!==g?(o=(0,n.jsx)(rc.Provider,{value:g,children:a}),r[6]=a,r[7]=g,r[8]=o):o=r[8],o}ru.displayName="TooltipDelayGroupProvider";let rf=(0,d.I4)(ol).withConfig({displayName:"StyledTooltip",componentId:"sc-13f2zvh-0"})`pointer-events:none;`,rp=(0,a.forwardRef)(function(e,t){let o=t8(),{layer:r}=Q(),{animate:d=!1,arrow:l=!1,boundaryElement:s=o?.element,children:c,content:p,disabled:g,fallbackPlacements:m=e.fallbackPlacements??rd[e.placement??"bottom"],padding:v=2,placement:w="bottom",portal:y,radius:x=2,scheme:$,shadow:k=2,zOffset:j=r.tooltip.zOffset,delay:S,...I}=e,R=!en()&&d,C=T(m),E=(0,a.useRef)(null),[z,N]=(0,a.useState)(null),A=(0,a.useRef)(null),_="viewport",[W,M]=(0,a.useState)(0);(0,a.useImperativeHandle)(t,()=>E.current);let H=of(),L="string"==typeof y?H.elements?.[y]||null:H.element,F=(0,a.useMemo)(()=>{let e=[];return e.push((0,f.UU)({boundary:s||void 0,fallbackPlacements:C,padding:4,rootBoundary:_})),e.push((0,f.cY)({mainAxis:4})),e.push((0,f.BN)({boundary:s||void 0,rootBoundary:_,padding:4})),l&&e.push((0,f.UE)({element:A,padding:4})),R&&e.push(tq),e},[R,l,s,C]),{floatingStyles:J,placement:O,middlewareData:B,refs:P,update:D}=(0,f.we)({middleware:F,placement:w,whileElementsMounted:u.ll,elements:{reference:z}}),V=B.arrow?.x,G=B.arrow?.y,Y=B["@sanity/ui/origin"]?.originX,X=B["@sanity/ui/origin"]?.originY,U=(0,a.useId)(),[q,K]=ra(!1),Z=(0,a.useContext)(rc),{setIsGroupActive:ee,setOpenTooltipId:et}=Z||{},eo=q||Z?.openTooltipId===U,er=null!==Z,ei="number"==typeof S?S:S?.open||0,ea="number"==typeof S?S:S?.close||0,ed=er?Z.openDelay:ei,el=er?Z.closeDelay:ea,es=(0,a.useCallback)((e,t)=>{if(er)if(e){let o=t?0:ed;ee?.(e,o),et?.(U,o)}else{let o=el>200?el:200;ee?.(e,o),et?.(null,t?0:el)}else K(e,t?0:e?ed:el)},[er,ed,ee,et,U,el,K]),ec=(0,a.useCallback)(e=>{es(!1),c?.props?.onBlur?.(e)},[c?.props,es]),eu=(0,a.useCallback)(e=>{es(!1,!0),c?.props.onClick?.(e)},[c?.props,es]),ef=(0,a.useCallback)(e=>{es(!1,!0),c?.props.onContextMenu?.(e)},[c?.props,es]),ep=(0,a.useCallback)(e=>{es(!0),c?.props?.onFocus?.(e)},[c?.props,es]),eh=(0,a.useCallback)(e=>{es(!0),c?.props?.onMouseEnter?.(e)},[c?.props,es]),eg=(0,a.useCallback)(e=>{es(!1),c?.props?.onMouseLeave?.(e)},[c?.props,es]);(function(e){let t,o,r,n=(0,i.c)(10),{handleIsOpenChange:d,referenceElement:l,showTooltip:s,isInsideGroup:c}=e;n[0]!==d||n[1]!==l?(t=(e,t)=>{l&&(l===e||e instanceof Node&&l.contains(e)||(d(!1),t()))},n[0]=d,n[1]=l,n[2]=t):t=n[2];let u=(0,b.J)(t);n[3]!==c||n[4]!==u||n[5]!==s?(o=()=>{if(!s||c)return;let e=t=>{u(t.target,()=>window.removeEventListener("mousemove",e))};return window.addEventListener("mousemove",e),()=>window.removeEventListener("mousemove",e)},n[3]=c,n[4]=u,n[5]=s,n[6]=o):o=n[6],n[7]!==c||n[8]!==s?(r=[c,s],n[7]=c,n[8]=s,n[9]=r):r=n[9],(0,a.useEffect)(o,r)})({handleIsOpenChange:es,referenceElement:z,showTooltip:eo,isInsideGroup:er}),(0,a.useEffect)(()=>{g&&eo&&es(!1)},[g,es,eo]),(0,a.useEffect)(()=>{!p&&eo&&es(!1)},[p,es,eo]),(0,a.useEffect)(()=>{if(eo)return window.addEventListener("keydown",e),()=>{window.removeEventListener("keydown",e)};function e(e){"Escape"===e.key&&es(!1,!0)}},[es,eo]),(0,a.useLayoutEffect)(()=>{M(Math.min(...s?[s.offsetWidth]:[],L?.offsetWidth||document.body.offsetWidth)-8)},[s,L]);let em=(0,a.useCallback)(e=>{A.current=e,D()},[D]),eb=(0,a.useCallback)(e=>{E.current=e,P.setFloating(e)},[P]),ev=(0,a.useMemo)(()=>c?(0,a.cloneElement)(c,{onBlur:ec,onFocus:ep,onMouseEnter:eh,onMouseLeave:eg,onClick:eu,onContextMenu:ef,ref:N}):null,[c,ec,eu,ef,ep,eh,eg]);if((0,a.useImperativeHandle)(c?o$(c):null,()=>z,[z]),!ev)return(0,n.jsx)(n.Fragment,{});if(g)return ev;let ew=(0,n.jsx)(rf,{"data-ui":"Tooltip",...I,ref:eb,style:{...J,maxWidth:W>0?`${W}px`:void 0},zOffset:j,children:(0,n.jsx)(rs,{...I,animate:R,arrow:l,arrowRef:em,arrowX:V,arrowY:G,originX:Y,originY:X,padding:v,placement:O,radius:x,ref:eb,scheme:$,shadow:k,children:p})}),ey=eo&&(y?(0,n.jsx)(op,{__unstable_name:"string"==typeof y?y:void 0,children:ew}):ew);return(0,n.jsxs)(n.Fragment,{children:[R?(0,n.jsx)(h.N,{children:ey}):ey,ev]})});rp.displayName="ForwardRef(Tooltip)";let rh=d.I4.kbd.withConfig({displayName:"StyledHotkeys",componentId:"sc-b37mge-0"})`font:inherit;padding:1px;&:not([hidden]){display:block;}`,rg=(0,d.I4)(tU).withConfig({displayName:"Key",componentId:"sc-b37mge-1"})`&:not([hidden]){display:block;}`,rm=(0,a.forwardRef)(function(e,t){let o,r,a,d,l,s,c,u,f,p=(0,i.c)(24);p[0]!==e?({fontSize:o,keys:r,padding:a,radius:d,space:s,...l}=e,p[0]=e,p[1]=o,p[2]=r,p[3]=a,p[4]=d,p[5]=l,p[6]=s):(o=p[1],r=p[2],a=p[3],d=p[4],l=p[5],s=p[6]);let h=T(void 0===s?.5:s);if(!r||0===r.length){let e;return p[7]===Symbol.for("react.memo_cache_sentinel")?(e=(0,n.jsx)(n.Fragment,{}),p[7]=e):e=p[7],e}if(p[8]!==o||p[9]!==r||p[10]!==a||p[11]!==d){let e;p[13]!==o||p[14]!==a||p[15]!==d?(e=(e,t)=>(0,n.jsx)(rg,{fontSize:o,padding:a,radius:d,children:e},t),p[13]=o,p[14]=a,p[15]=d,p[16]=e):e=p[16],c=r.map(e),p[8]=o,p[9]=r,p[10]=a,p[11]=d,p[12]=c}else c=p[12];return p[17]!==h||p[18]!==c?(u=(0,n.jsx)(tG,{as:"span",space:h,children:c}),p[17]=h,p[18]=c,p[19]=u):u=p[19],p[20]!==t||p[21]!==l||p[22]!==u?(f=(0,n.jsx)(rh,{"data-ui":"Hotkeys",...l,ref:t,children:u}),p[20]=t,p[21]=l,p[22]=u,p[23]=f):f=p[23],f});rm.displayName="ForwardRef(Hotkeys)";let rb=Y("@sanity/ui/context/menu",null);function rv(e){return S(e)&&"true"!==e.getAttribute("data-disabled")||R(e)&&!e.disabled}function rw(e){return e.filter(rv)}let ry=[],rx=(0,d.I4)(th).withConfig({displayName:"StyledMenu",componentId:"sc-xt0tnv-0"})`outline:none;overflow:auto;`,r$=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h,g,m,b,v,w,y,x,$,k,j,S,I,R,C=(0,i.c)(50);if(C[0]!==e){let{children:t,focusFirst:n,focusLast:i,onClickOutside:a,onEscape:b,onItemClick:v,onItemSelect:w,onKeyDown:y,originElement:x,padding:$,registerElement:k,shouldFocus:j,space:S,...I}=e;r=t,d=a,l=b,s=v,c=w,u=y,f=x,g=$,p=k,o=j,m=S,h=I,C[0]=e,C[1]=o,C[2]=r,C[3]=d,C[4]=l,C[5]=s,C[6]=c,C[7]=u,C[8]=f,C[9]=p,C[10]=h,C[11]=g,C[12]=m}else o=C[1],r=C[2],d=C[3],l=C[4],s=C[5],c=C[6],u=C[7],f=C[8],p=C[9],h=C[10],g=C[11],m=C[12];let E=void 0===g?1:g,z=void 0===m?1:m,N=o??(e.focusFirst&&"first"||e.focusLast&&"last"||null),A=(0,a.useRef)(null);C[13]===Symbol.for("react.memo_cache_sentinel")?(b=()=>A.current,C[13]=b):b=C[13],(0,a.useImperativeHandle)(t,b);let{isTopLayer:_}=oi();C[14]!==u||C[15]!==f||C[16]!==N?(v={onKeyDown:u,originElement:f,shouldFocus:N,rootElementRef:A},C[14]=u,C[15]=f,C[16]=N,C[17]=v):v=C[17];let{activeElement:W,activeIndex:M,handleItemMouseEnter:H,handleItemMouseLeave:T,handleKeyDown:F,mount:J}=function(e){let{onKeyDown:t,originElement:o,shouldFocus:r,rootElementRef:n}=e,i=(0,a.useRef)([]),[d,l]=(0,a.useState)(-1),s=(0,a.useRef)(d),c=(0,a.useMemo)(()=>i.current[d]||null,[d]),u=!!n.current,f=(0,a.useCallback)(e=>{l(e),s.current=e},[]),p=(0,a.useCallback)((e,t)=>e?(-1===i.current.indexOf(e)&&(i.current.push(e),function(e,t){if(!e)return;let o=new WeakMap;for(let r of t)o.set(r,function(e,t){let o=[],r=t;for(;r!==e;){let t=r.parentElement;if(!t)break;let n=Array.from(t.childNodes).indexOf(r);if(o.unshift(n),t===e)break;r=t}return o}(e,r));t.sort((e,t)=>{let r=o.get(e)||ry,n=o.get(t)||ry,i=Math.max(r.length,n.length);for(let e=0;e<i;e+=1){let t=r[e]||-1,o=n[e]||-1;if(t!==o)return t-o}return 0})}(n.current,i.current)),t&&f(i.current.indexOf(e)),()=>{let t=i.current.indexOf(e);t>-1&&i.current.splice(t,1)}):()=>{},[n,f]),h=(0,a.useCallback)(e=>{if("Tab"===e.key){o&&o.focus();return}if("Home"===e.key){e.preventDefault(),e.stopPropagation();let t=rw(i.current)[0];if(!t)return;f(i.current.indexOf(t));return}if("End"===e.key){e.preventDefault(),e.stopPropagation();let t=rw(i.current),o=t[t.length-1];if(!o)return;f(i.current.indexOf(o));return}if("ArrowUp"===e.key){e.preventDefault(),e.stopPropagation();let t=rw(i.current),o=t.length;if(0===o)return;let r=i.current[s.current],n=t.indexOf(r),a=t[n=(n-1+o)%o];f(i.current.indexOf(a));return}if("ArrowDown"===e.key){e.preventDefault(),e.stopPropagation();let t=rw(i.current),o=t.length;if(0===o)return;let r=i.current[s.current],n=t.indexOf(r),a=t[n=(n+1)%o];f(i.current.indexOf(a));return}t&&t(e)},[t,o,f]),g=(0,a.useCallback)(e=>{let t=e.currentTarget;f(i.current.indexOf(t))},[f]),m=(0,a.useCallback)(()=>{f(-2),n.current?.focus()},[n,f]);return(0,a.useEffect)(()=>{if(!u)return;let e=requestAnimationFrame(()=>{if(-1===d){if("first"===r){let e=rw(i.current)[0];e&&f(i.current.indexOf(e))}if("last"===r){let e=rw(i.current),t=e[e.length-1];t&&f(i.current.indexOf(t))}return}(i.current[d]||null)?.focus()});return()=>cancelAnimationFrame(e)},[d,u,f,r]),{activeElement:c,activeIndex:d,handleItemMouseEnter:g,handleItemMouseLeave:m,handleKeyDown:h,mount:p}}(v),O=(0,a.useRef)(null);C[18]!==p?(w=e=>{O.current&&(O.current(),O.current=null),A.current=e,A.current&&p&&(O.current=p(A.current))},C[18]=p,C[19]=w):w=C[19];let B=w;C[20]!==M||C[21]!==c?(y=()=>{c&&c(M)},x=[M,c],C[20]=M,C[21]=c,C[22]=y,C[23]=x):(y=C[22],x=C[23]),(0,a.useEffect)(y,x),C[24]===Symbol.for("react.memo_cache_sentinel")?($=()=>[A.current],C[24]=$):$=C[24],L(_&&d,$),C[25]!==_||C[26]!==l?(k=e=>{_&&"Escape"===e.key&&(e.stopPropagation(),l&&l())},C[25]=_,C[26]=l,C[27]=k):k=C[27],D(k),C[28]!==W||C[29]!==M||C[30]!==H||C[31]!==T||C[32]!==J||C[33]!==d||C[34]!==l||C[35]!==s||C[36]!==p?(j={version:0,activeElement:W,activeIndex:M,mount:J,onClickOutside:d,onEscape:l,onItemClick:s,onItemMouseEnter:H,onItemMouseLeave:T,registerElement:p,onMouseEnter:H,onMouseLeave:T},C[28]=W,C[29]=M,C[30]=H,C[31]=T,C[32]=J,C[33]=d,C[34]=l,C[35]=s,C[36]=p,C[37]=j):j=C[37];let P=j;return C[38]!==r||C[39]!==z?(S=(0,n.jsx)(oP,{space:z,children:r}),C[38]=r,C[39]=z,C[40]=S):S=C[40],C[41]!==F||C[42]!==B||C[43]!==E||C[44]!==h||C[45]!==S?(I=(0,n.jsx)(rx,{"data-ui":"Menu",...h,onKeyDown:F,padding:E,ref:B,role:"menu",tabIndex:-1,children:S}),C[41]=F,C[42]=B,C[43]=E,C[44]=h,C[45]=S,C[46]=I):I=C[46],C[47]!==I||C[48]!==P?(R=(0,n.jsx)(rb.Provider,{value:P,children:I}),C[47]=I,C[48]=P,C[49]=R):R=C[49],R});r$.displayName="ForwardRef(Menu)";let rk=d.I4.hr.withConfig({displayName:"MenuDivider",componentId:"sc-uhoxwu-0"})`height:1px;border:0;background:var(--card-hairline-soft-color);margin:0;`;rk.displayName="MenuDivider";let rj=(0,d.I4)(th).withConfig({displayName:"Selectable",componentId:"sc-1w01ang-0"})(e2,function(){return(0,d.AH)`
    background-color: inherit;
    color: inherit;

    &[data-as='button'] {
      -webkit-font-smoothing: inherit;
      appearance: none;
      outline: none;
      font: inherit;
      text-align: inherit;
      border: 0;
      width: -moz-available;
      width: -webkit-fill-available;
      width: stretch;
    }

    /* &:is(a) */
    &[data-as='a'] {
      text-decoration: none;
    }
  `},function(e){let{$tone:t}=e,{color:o,style:n}=(0,r.JW)(e.theme),i=o.selectable[t];return(0,d.AH)`
    ${tj(o,i.enabled)}

    background-color: var(--card-bg-color);
    color: var(--card-fg-color);
    outline: none;

    /* &:is(button) */
    &[data-as='button'] {
      &:disabled {
        ${tj(o,i.disabled)}
      }

      &:not(:disabled) {
        &[aria-pressed='true'] {
          ${tj(o,i.pressed)}
        }

        &[data-selected],
        &[aria-selected='true'] > & {
          ${tj(o,i.selected)}
        }

        @media (hover: hover) {
          &:not([data-selected]) {
            &[data-hovered],
            &:hover {
              ${tj(o,i.hovered)}
            }

            &:active {
              ${tj(o,i.pressed)}
            }
          }
        }
      }
    }

    /* &:is(a) */
    &[data-as='a'] {
      &[data-disabled] {
        ${tj(o,i.disabled)}
      }

      &:not([data-disabled]) {
        &[data-pressed] {
          ${tj(o,i.pressed)}
        }

        &[data-selected] {
          ${tj(o,i.selected)}
        }

        @media (hover: hover) {
          &:not([data-selected]) {
            &[data-hovered],
            &:hover {
              ${tj(o,i.hovered)}
            }
            &:active {
              ${tj(o,i.pressed)}
            }
          }
        }
      }
    }

    ${n?.card?.root}
  `});function rS(){let e=(0,a.useContext)(rb);if(!e)throw Error("useMenu(): missing context value");if(!t6(e)||0!==e.version)throw Error("useMenu(): the context value is not compatible");return e}function rI(e){let t,o,r,d,l,u,f,p,h,g,m,b,v,w,y,x,$,k,j,S,I,R,C,E,z,N,A,_,W,M,H,L,F,J,O,B=(0,i.c)(79);B[0]!==e?({as:f,children:o,fontSize:p,icon:t,menu:r,onClick:d,padding:h,popover:l,radius:g,space:m,text:v,tone:b,...u}=e,B[0]=e,B[1]=t,B[2]=o,B[3]=r,B[4]=d,B[5]=l,B[6]=u,B[7]=f,B[8]=p,B[9]=h,B[10]=g,B[11]=m,B[12]=b,B[13]=v):(t=B[1],o=B[2],r=B[3],d=B[4],l=B[5],u=B[6],f=B[7],p=B[8],h=B[9],g=B[10],m=B[11],b=B[12],v=B[13]);let P=void 0===f?"button":f,D=void 0===p?1:p,V=void 0===h?3:h,G=void 0===g?2:g,Y=void 0===m?3:m,X=void 0===b?"default":b,U=rS(),{scheme:K}=q(),{activeElement:Z,mount:Q,onClickOutside:ee,onEscape:et,onItemClick:eo,onItemMouseEnter:er,registerElement:en}=U,ei=er??U.onMouseEnter,[ea,ed]=(0,a.useState)(null),[el,es]=(0,a.useState)(!1),[ec,eu]=(0,a.useState)(null),ef=!!Z&&Z===ea,[ep,eh]=(0,a.useState)(!1);B[14]!==ei?(w=e=>{eh(!1),ei(e),es(!0)},B[14]=ei,B[15]=w):w=B[15];let eg=w;B[16]!==ea?(y=e=>{"ArrowLeft"===e.key&&(e.stopPropagation(),es(!1),requestAnimationFrame(()=>{ea?.focus()}))},B[16]=ea,B[17]=y):y=B[17];let em=y;B[18]!==d?(x=e=>{d?.(e),eu("first"),es(!0)},B[18]=d,B[19]=x):x=B[19];let eb=x;B[20]!==eo?($=()=>{es(!1),eo?.()},B[20]=eo,B[21]=$):$=B[21];let ev=$;B[22]===Symbol.for("react.memo_cache_sentinel")?(k=()=>eh(!0),B[22]=k):k=B[22];let ew=k;B[23]!==Q||B[24]!==ea?(j=()=>Q(ea),S=[Q,ea],B[23]=Q,B[24]=ea,B[25]=j,B[26]=S):(j=B[25],S=B[26]),(0,a.useEffect)(j,S),B[27]!==ef?(I=()=>{ef||es(!1)},R=[ef],B[27]=ef,B[28]=I,B[29]=R):(I=B[28],R=B[29]),(0,a.useEffect)(I,R),B[30]!==el?(C=()=>{el||eh(!1)},E=[el],B[30]=el,B[31]=C,B[32]=E):(C=B[31],E=B[32]),(0,a.useEffect)(C,E),B[33]!==ec?(z=()=>{if(!ec)return;let e=requestAnimationFrame(()=>eu(null));return()=>cancelAnimationFrame(e)},N=[ec],B[33]=ec,B[34]=z,B[35]=N):(z=B[34],N=B[35]),(0,a.useEffect)(z,N),B[36]!==o||B[37]!==ev||B[38]!==em||B[39]!==r||B[40]!==ee||B[41]!==et||B[42]!==en||B[43]!==ec?(A=(0,n.jsx)(r$,{...r,onClickOutside:ee,onEscape:et,onItemClick:ev,onKeyDown:em,onMouseEnter:ew,registerElement:en,shouldFocus:ec,children:o}),B[36]=o,B[37]=ev,B[38]=em,B[39]=r,B[40]=ee,B[41]=et,B[42]=en,B[43]=ec,B[44]=A):A=B[44];let ey=A;B[45]===Symbol.for("react.memo_cache_sentinel")?(_=e=>{let t=e.currentTarget;if(document.activeElement===t&&"ArrowRight"===e.key){eu("first"),es(!0),eh(!0);return}},B[45]=_):_=B[45];let ex=_,e$="button"===P?ep:void 0,ek="button"!==P?ep:void 0,ej=!ep&&ef?"":void 0,eS=T(G),eI="button"===P?"button":void 0;return B[46]!==t||B[47]!==D?(W=t&&(0,n.jsxs)(tm,{size:D,children:[(0,a.isValidElement)(t)&&t,(0,s.isValidElementType)(t)&&(0,n.jsx)(t,{})]}),B[46]=t,B[47]=D,B[48]=W):W=B[48],B[49]!==D||B[50]!==v?(M=(0,n.jsx)(th,{flex:1,children:(0,n.jsx)(tm,{size:D,textOverflow:"ellipsis",weight:"medium",children:v})}),B[49]=D,B[50]=v,B[51]=M):M=B[51],B[52]===Symbol.for("react.memo_cache_sentinel")?(H=(0,n.jsx)(c.vKP,{}),B[52]=H):H=B[52],B[53]!==D?(L=(0,n.jsx)(tm,{size:D,children:H}),B[53]=D,B[54]=L):L=B[54],B[55]!==V||B[56]!==Y||B[57]!==W||B[58]!==M||B[59]!==L?(F=(0,n.jsxs)(ty,{gap:Y,padding:V,children:[W,M,L]}),B[55]=V,B[56]=Y,B[57]=W,B[58]=M,B[59]=L,B[60]=F):F=B[60],B[61]!==P||B[62]!==eb||B[63]!==eg||B[64]!==u||B[65]!==K||B[66]!==e$||B[67]!==ek||B[68]!==ej||B[69]!==eS||B[70]!==eI||B[71]!==F||B[72]!==X?(J=(0,n.jsx)(rj,{"data-as":P,"data-ui":"MenuGroup",forwardedAs:P,...u,"aria-pressed":e$,"data-pressed":ek,"data-selected":ej,$radius:eS,$tone:X,$scheme:K,onClick:eb,onKeyDown:ex,onMouseEnter:eg,ref:ed,tabIndex:-1,type:eI,children:F}),B[61]=P,B[62]=eb,B[63]=eg,B[64]=u,B[65]=K,B[66]=e$,B[67]=ek,B[68]=ej,B[69]=eS,B[70]=eI,B[71]=F,B[72]=X,B[73]=J):J=B[73],B[74]!==ey||B[75]!==el||B[76]!==l||B[77]!==J?(O=(0,n.jsx)(oE,{...l,content:ey,"data-ui":"MenuGroup__popover",open:el,children:J}),B[74]=ey,B[75]=el,B[76]=l,B[77]=J,B[78]=O):O=B[78],O}rj.displayName="Selectable",rI.displayName="MenuGroup";let rR=(0,a.forwardRef)(function(e,t){let o,r,d,l,c,u,f,p,h,g,m,b,v,w,y,x,$,k,j,S,I,R,C,E,z,N,A,_,W,M,H,L,F=(0,i.c)(73);F[0]!==e?({as:x,children:d,disabled:l,fontSize:$,hotkeys:c,icon:o,iconRight:r,onClick:u,padding:k,paddingX:m,paddingY:b,paddingTop:g,paddingRight:h,paddingBottom:f,paddingLeft:p,pressed:v,radius:j,selected:y,space:S,text:R,tone:I,...w}=e,F[0]=e,F[1]=o,F[2]=r,F[3]=d,F[4]=l,F[5]=c,F[6]=u,F[7]=f,F[8]=p,F[9]=h,F[10]=g,F[11]=m,F[12]=b,F[13]=v,F[14]=w,F[15]=y,F[16]=x,F[17]=$,F[18]=k,F[19]=j,F[20]=S,F[21]=I,F[22]=R):(o=F[1],r=F[2],d=F[3],l=F[4],c=F[5],u=F[6],f=F[7],p=F[8],h=F[9],g=F[10],m=F[11],b=F[12],v=F[13],w=F[14],y=F[15],x=F[16],$=F[17],k=F[18],j=F[19],S=F[20],I=F[21],R=F[22]);let J=void 0===x?"button":x,O=void 0===$?1:$,B=void 0===k?3:k,P=void 0===j?2:j,D=void 0===S?3:S,V=void 0===I?"default":I,{scheme:G}=q(),Y=rS(),{activeElement:X,mount:U,onItemClick:K,onItemMouseEnter:Z,onItemMouseLeave:Q}=Y,ee=Z??Y.onMouseEnter,et=Q??Y.onMouseLeave,[eo,er]=(0,a.useState)(null),en=!!X&&X===eo,ei=(0,a.useRef)(null);F[23]===Symbol.for("react.memo_cache_sentinel")?(C=()=>ei.current,F[23]=C):C=F[23],(0,a.useImperativeHandle)(t,C),F[24]!==U||F[25]!==eo||F[26]!==y?(E=()=>U(eo,y),z=[U,eo,y],F[24]=U,F[25]=eo,F[26]=y,F[27]=E,F[28]=z):(E=F[27],z=F[28]),(0,a.useEffect)(E,z),F[29]!==l||F[30]!==u||F[31]!==K?(N=e=>{l||(u&&u(e),K&&K())},F[29]=l,F[30]=u,F[31]=K,F[32]=N):N=F[32];let ea=N;F[33]!==B||F[34]!==f||F[35]!==p||F[36]!==h||F[37]!==g||F[38]!==m||F[39]!==b?(A={padding:B,paddingX:m,paddingY:b,paddingTop:g,paddingRight:h,paddingBottom:f,paddingLeft:p},F[33]=B,F[34]=f,F[35]=p,F[36]=h,F[37]=g,F[38]=m,F[39]=b,F[40]=A):A=F[40];let ed=A,el=T(O);F[41]!==el?(_=el.map(rC),F[41]=el,F[42]=_):_=F[42];let es=_;F[43]===Symbol.for("react.memo_cache_sentinel")?(W=e=>{ei.current=e,er(e)},F[43]=W):W=F[43];let ec=W,eu="button"!==J&&v?"":void 0,ef=en?"":void 0,ep=l?"":void 0,eh=T(P),eg=T(0),em=l?"default":V,eb="button"===J?"button":void 0;return F[44]!==o||F[45]!==r||F[46]!==O||F[47]!==c||F[48]!==es||F[49]!==ed||F[50]!==D||F[51]!==R?(M=(o||R||r)&&(0,n.jsxs)(ty,{as:"span",gap:D,align:"center",...ed,children:[o&&(0,n.jsxs)(tm,{size:O,children:[(0,a.isValidElement)(o)&&o,(0,s.isValidElementType)(o)&&(0,n.jsx)(o,{})]}),R&&(0,n.jsx)(th,{flex:1,children:(0,n.jsx)(tm,{size:O,textOverflow:"ellipsis",weight:"medium",children:R})}),c&&(0,n.jsx)(rm,{fontSize:es,keys:c,style:{marginTop:-4,marginBottom:-4}}),r&&(0,n.jsxs)(tm,{size:O,children:[(0,a.isValidElement)(r)&&r,(0,s.isValidElementType)(r)&&(0,n.jsx)(r,{})]})]}),F[44]=o,F[45]=r,F[46]=O,F[47]=c,F[48]=es,F[49]=ed,F[50]=D,F[51]=R,F[52]=M):M=F[52],F[53]!==d||F[54]!==ed?(H=d&&(0,n.jsx)(th,{as:"span",...ed,children:d}),F[53]=d,F[54]=ed,F[55]=H):H=F[55],F[56]!==J||F[57]!==l||F[58]!==ea||F[59]!==ee||F[60]!==et||F[61]!==w||F[62]!==G||F[63]!==eu||F[64]!==ef||F[65]!==ep||F[66]!==eh||F[67]!==eg||F[68]!==em||F[69]!==eb||F[70]!==M||F[71]!==H?(L=(0,n.jsxs)(rj,{"data-ui":"MenuItem",role:"menuitem",...w,"data-pressed":eu,"data-selected":ef,"data-disabled":ep,forwardedAs:J,$radius:eh,$padding:eg,$tone:em,$scheme:G,disabled:l,onClick:ea,onMouseEnter:ee,onMouseLeave:et,ref:ec,tabIndex:-1,type:eb,children:[M,H]}),F[56]=J,F[57]=l,F[58]=ea,F[59]=ee,F[60]=et,F[61]=w,F[62]=G,F[63]=eu,F[64]=ef,F[65]=ep,F[66]=eh,F[67]=eg,F[68]=em,F[69]=eb,F[70]=M,F[71]=H,F[72]=L):L=F[72],L});function rC(e){return e-1}rR.displayName="ForwardRef(MenuItem)";let rE=(0,d.I4)(tC).withConfig({displayName:"CustomButton",componentId:"sc-1kns779-0"})`max-width:100%;`,rz=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c,u,f,p,h,g,m,b,v,w,y,x=(0,i.c)(30);x[0]!==e?({icon:r,id:d,focused:o,fontSize:p,label:l,onClick:s,onFocus:c,padding:h,selected:f,...u}=e,x[0]=e,x[1]=o,x[2]=r,x[3]=d,x[4]=l,x[5]=s,x[6]=c,x[7]=u,x[8]=f,x[9]=p,x[10]=h):(o=x[1],r=x[2],d=x[3],l=x[4],s=x[5],c=x[6],u=x[7],f=x[8],p=x[9],h=x[10]);let $=void 0===p?1:p,k=void 0===h?2:h,j=(0,a.useRef)(null),S=(0,a.useRef)(!1);x[11]===Symbol.for("react.memo_cache_sentinel")?(g=()=>j.current,x[11]=g):g=x[11],(0,a.useImperativeHandle)(t,g),x[12]===Symbol.for("react.memo_cache_sentinel")?(m=()=>{S.current=!1},x[12]=m):m=x[12];let I=m;x[13]!==c?(b=e=>{S.current=!0,c&&c(e)},x[13]=c,x[14]=b):b=x[14];let R=b;x[15]!==o?(v=()=>{o&&!S.current&&(j.current&&j.current.focus(),S.current=!0)},w=[o],x[15]=o,x[16]=v,x[17]=w):(v=x[16],w=x[17]),(0,a.useEffect)(v,w);let C=f?"true":"false",E=f?0:-1;return x[18]!==$||x[19]!==R||x[20]!==r||x[21]!==d||x[22]!==l||x[23]!==s||x[24]!==k||x[25]!==u||x[26]!==f||x[27]!==C||x[28]!==E?(y=(0,n.jsx)(rE,{"data-ui":"Tab",...u,"aria-selected":C,fontSize:$,icon:r,id:d,mode:"bleed",onClick:s,onBlur:I,onFocus:R,padding:k,ref:j,role:"tab",selected:f,tabIndex:E,text:l,type:"button"}),x[18]=$,x[19]=R,x[20]=r,x[21]=d,x[22]=l,x[23]=s,x[24]=k,x[25]=u,x[26]=f,x[27]=C,x[28]=E,x[29]=y):y=x[29],y});rz.displayName="ForwardRef(Tab)";let rN=(0,d.I4)(tG).withConfig({displayName:"CustomInline",componentId:"sc-5cm04m-0"})`& > div{display:inline-block;vertical-align:middle;max-width:100%;box-sizing:border-box;}`,rA=(0,a.forwardRef)(function(e,t){let o,r,d,l,s,c=(0,i.c)(15);c[0]!==e?({children:o,...r}=e,c[0]=e,c[1]=o,c[2]=r):(o=c[1],r=c[2]);let[u,f]=(0,a.useState)(-1);if(c[3]!==o||c[4]!==u){let e,t=a.Children.toArray(o).filter(a.isValidElement);c[6]!==u?(e=(e,t)=>(0,a.cloneElement)(e,{focused:u===t,key:t,onFocus:()=>f(t)}),c[6]=u,c[7]=e):e=c[7],d=t.map(e),c[3]=o,c[4]=u,c[5]=d}else d=c[5];let p=d,h=p.length;c[8]!==h?(l=e=>{"ArrowLeft"===e.key&&f(e=>(e+h-1)%h),"ArrowRight"===e.key&&f(e=>(e+1)%h)},c[8]=h,c[9]=l):l=c[9];let g=l;return c[10]!==g||c[11]!==t||c[12]!==r||c[13]!==p?(s=(0,n.jsx)(rN,{"data-ui":"TabList",...r,onKeyDown:g,ref:t,role:"tablist",children:p}),c[10]=g,c[11]=t,c[12]=r,c[13]=p,c[14]=s):s=c[14],s});rA.displayName="ForwardRef(TabList)"}}]);