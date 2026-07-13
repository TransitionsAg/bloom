import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,D as n,Et as r,Mt as i,Pt as a,Qt as o,V as s,ct as c,f as l,jt as u,ln as d,lt as f,mn as p,ot as m,st as h,un as g,vn as _}from"./iframe-BFeAFGjO.js";import{an as v,n as y,on as b,r as x,t as S,u as C}from"./create-runtime-stories-CeLcMLNt.js";function w(e,n){t(n,!0);var r=I(),c=i(r);D(c,{name:`Default`,asChild:!0,children:(e,t)=>{var n=h();s(i(n),()=>C.Root,(e,t)=>{t(e,{pressed:!0,children:(e,t)=>{var n=k();T(i(n),()=>`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`),d(),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Toggle.Root pressed={true}>
  {@render icon("M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z")}
  Bold
</Toggle.Root>`}}});var l=a(c,2);D(l,{name:`Icon Only`,asChild:!0,children:(e,t)=>{var n=h();s(i(n),()=>C.Root,(e,t)=>{t(e,{pressed:!0,"aria-label":`Toggle bold`,children:(e,t)=>{T(e,()=>`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Toggle.Root pressed={true} aria-label="Toggle bold">
  {@render icon("M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z")}
</Toggle.Root>`}}});var f=a(l,2);D(f,{name:`States`,asChild:!0,children:(e,t)=>{var n=P(),r=u(n);s(r,()=>C.Root,(e,t)=>{t(e,{pressed:!1,"aria-label":`Bold off`,children:(e,t)=>{var n=A();T(i(n),()=>`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`),d(),m(e,n)},$$slots:{default:!0}})});var o=a(r,2);s(o,()=>C.Root,(e,t)=>{t(e,{pressed:!0,"aria-label":`Bold on`,children:(e,t)=>{var n=j();T(i(n),()=>`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`),d(),m(e,n)},$$slots:{default:!0}})});var c=a(o,2);s(c,()=>C.Root,(e,t)=>{t(e,{disabled:!0,"aria-label":`Bold disabled`,children:(e,t)=>{var n=M();T(i(n),()=>`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`),d(),m(e,n)},$$slots:{default:!0}})}),s(a(c,2),()=>C.Root,(e,t)=>{t(e,{pressed:!0,disabled:!0,"aria-label":`Bold on disabled`,children:(e,t)=>{var n=N();T(i(n),()=>`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`),d(),m(e,n)},$$slots:{default:!0}})}),g(n),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex flex-wrap items-center gap-4 rounded-lg border-2 border-border bg-surface p-6">
  <Toggle.Root pressed={false} aria-label="Bold off">
    {@render icon("M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z")}
    Bold
  </Toggle.Root>
  <Toggle.Root pressed={true} aria-label="Bold on">
    {@render icon("M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z")}
    Bold
  </Toggle.Root>
  <Toggle.Root disabled aria-label="Bold disabled">
    {@render icon("M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z")}
    Bold
  </Toggle.Root>
  <Toggle.Root pressed={true} disabled aria-label="Bold on disabled">
    {@render icon("M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z")}
    Bold
  </Toggle.Root>
</div>`}}}),D(a(f,2),{name:`With Label`,asChild:!0,children:(e,t)=>{var n=F();s(u(n),()=>C.Root,(e,t)=>{t(e,{id:`toggle-email`,"aria-labelledby":`toggle-email-label`,children:(e,t)=>{T(e,()=>`M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z`)},$$slots:{default:!0}})}),d(2),g(n),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-start gap-3">
  <Toggle.Root id="toggle-email" aria-labelledby="toggle-email-label">
    {@render icon("M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z")}
  </Toggle.Root>
  <label for="toggle-email" class="grid gap-1 typo-label leading-none text-foreground">
    <span id="toggle-email-label" class="font-semibold">Email notifications</span>
    <span class="text-muted-foreground">Receive updates via email.</span>
  </label>
</div>`}}}),m(e,r),o()}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;e((()=>{_(),b(),x(),l(),y(),T=(e,t=p)=>{var i=O(),a=u(i);g(i),r(()=>n(a,`d`,t())),m(e,i)},E={title:`Toggle`,component:C.Root,args:{pressed:!1,disabled:!1},argTypes:{pressed:{control:`boolean`},disabled:{control:`boolean`}}},{Story:D}=v(E),O=f(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path></path></svg>`),k=c(`<!> Bold`,1),A=c(`<!> Bold`,1),j=c(`<!> Bold`,1),M=c(`<!> Bold`,1),N=c(`<!> Bold`,1),P=c(`<div class="flex flex-wrap items-center gap-4 rounded-lg border-2 border-border bg-surface p-6"><!> <!> <!> <!></div>`),F=c(`<div class="flex items-start gap-3"><!> <label for="toggle-email" class="grid gap-1 typo-label leading-none text-foreground"><span id="toggle-email-label" class="font-semibold">Email notifications</span> <span class="text-muted-foreground">Receive updates via email.</span></label></div>`),I=c(`<!> <!> <!> <!>`,1),w.__docgen={data:[],name:`toggle.stories.svelte`},L=S(w,E),R=[`Default`,`IconOnly`,`States`,`WithLabel`],z={...L.Default,tags:[`svelte-csf-v5`]},B={...L.IconOnly,tags:[`svelte-csf-v5`]},V={...L.States,tags:[`svelte-csf-v5`]},H={...L.WithLabel,tags:[`svelte-csf-v5`]}}))();export{z as Default,B as IconOnly,V as States,H as WithLabel,R as __namedExportsOrder,E as default};