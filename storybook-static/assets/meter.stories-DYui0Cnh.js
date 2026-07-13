import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Mt as r,Pt as i,Qt as a,V as o,ct as s,f as c,g as l,it as u,jt as d,mn as f,ot as p,un as m,vn as h}from"./iframe-BFeAFGjO.js";import{Q as g,an as _,n as v,on as y,r as b,t as x}from"./create-runtime-stories-CeLcMLNt.js";function S(e,n){t(n,!0);var s=k(),c=r(s);T(c,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<div class="flex w-full max-w-md flex-col gap-2">
  <div class="flex items-center justify-between typo-sm text-foreground">
    <span>Storage used</span>
    <span class="tabular-nums text-muted-foreground">{args.value} / {args.max}</span>
  </div>
  <Meter.Root {...args} />
</div>`}}});var l=i(c,2);T(l,{name:`Low`,args:{value:24,"aria-label":`Battery level`},parameters:{__svelteCsf:{rawCode:`<div class="flex w-full max-w-md flex-col gap-2">
  <div class="flex items-center justify-between typo-sm text-foreground">
    <span>Storage used</span>
    <span class="tabular-nums text-muted-foreground">{args.value} / {args.max}</span>
  </div>
  <Meter.Root {...args} />
</div>`}}});var u=i(l,2);T(u,{name:`Full`,args:{value:100,"aria-label":`Memory used`},parameters:{__svelteCsf:{rawCode:`<div class="flex w-full max-w-md flex-col gap-2">
  <div class="flex items-center justify-between typo-sm text-foreground">
    <span>Storage used</span>
    <span class="tabular-nums text-muted-foreground">{args.value} / {args.max}</span>
  </div>
  <Meter.Root {...args} />
</div>`}}}),T(i(u,2),{name:`Custom Indicator`,asChild:!0,children:(e,t)=>{var n=O();o(i(d(n),2),()=>g.Root,(e,t)=>{t(e,{value:42,"aria-label":`CPU load`,children:(e,t)=>{p(e,D())},$$slots:{default:!0}})}),m(n),p(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex w-full max-w-md flex-col gap-2">
  <div class="flex items-center justify-between typo-sm text-foreground">
    <span>CPU load</span>
    <span class="tabular-nums text-muted-foreground">42%</span>
  </div>
  <Meter.Root value={42} aria-label="CPU load">
    <div
      class="h-full w-full rounded-full bg-tertiary transition-transform duration-300 ease-out"
      style="transform: translateX(-58%)"
    ></div>
  </Meter.Root>
</div>`}}}),p(e,s),a()}var C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{h(),y(),b(),c(),v(),C=(e,t=f)=>{var r=E(),a=d(r),s=i(d(a),2),c=d(s);m(s),m(a),o(i(a,2),()=>g.Root,(e,n)=>{n(e,l(t))}),m(r),n(()=>u(c,`${t().value??``} / ${t().max??``}`)),p(e,r)},w={title:`Meter`,component:g.Root,render:C,args:{value:64,min:0,max:100,"aria-label":`Storage used`},argTypes:{value:{control:`number`},min:{control:`number`},max:{control:`number`}}},{Story:T}=_(w),E=s(`<div class="flex w-full max-w-md flex-col gap-2"><div class="flex items-center justify-between typo-sm text-foreground"><span>Storage used</span> <span class="tabular-nums text-muted-foreground"> </span></div> <!></div>`),D=s(`<div class="h-full w-full rounded-full bg-tertiary transition-transform duration-300 ease-out" style="transform: translateX(-58%)"></div>`),O=s(`<div class="flex w-full max-w-md flex-col gap-2"><div class="flex items-center justify-between typo-sm text-foreground"><span>CPU load</span> <span class="tabular-nums text-muted-foreground">42%</span></div> <!></div>`),k=s(`<!> <!> <!> <!>`,1),S.__docgen={data:[],name:`meter.stories.svelte`},A=x(S,w),j=[`Default`,`Low`,`Full`,`CustomIndicator`],M={...A.Default,tags:[`svelte-csf-v5`]},N={...A.Low,tags:[`svelte-csf-v5`]},P={...A.Full,tags:[`svelte-csf-v5`]},F={...A.CustomIndicator,tags:[`svelte-csf-v5`]}}))();export{F as CustomIndicator,M as Default,P as Full,N as Low,j as __namedExportsOrder,w as default};