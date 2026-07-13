import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Mt as r,Pt as i,Qt as a,V as o,ct as s,f as c,ft as l,it as u,jt as d,ln as f,mn as p,ot as m,st as h,un as g,vn as _}from"./iframe-BFeAFGjO.js";import{an as v,i as y,n as b,on as x,r as S,t as C}from"./create-runtime-stories-CeLcMLNt.js";function w(e,n){t(n,!0);var s=I(),c=r(s);D(c,{name:`Default`,asChild:!0,children:(e,t)=>{var n=h();o(r(n),()=>y.Provider,(e,t)=>{t(e,{delayDuration:200,children:(e,t)=>{var n=h();o(r(n),()=>y.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=k(),a=r(n);o(a,()=>y.Trigger,(e,t)=>{t(e,{class:`rounded bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-accent hover:text-primary-foreground active:bg-primary-accent`,children:(e,t)=>{f(),m(e,l(`Hover for details`))},$$slots:{default:!0}})}),T(i(a,2),()=>`Bloom tooltip`,()=>`Supplementary context appears without interrupting the task.`),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Tooltip.Provider delayDuration={200}>
  <Tooltip.Root>
    <Tooltip.Trigger class="rounded bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-accent hover:text-primary-foreground active:bg-primary-accent">
      Hover for details
    </Tooltip.Trigger>
    {@render Tip("Bloom tooltip", "Supplementary context appears without interrupting the task.")}
  </Tooltip.Root>
</Tooltip.Provider>`}}});var u=i(c,2);D(u,{name:`Sides`,asChild:!0,children:(e,t)=>{var n=h();o(r(n),()=>y.Provider,(e,t)=>{t(e,{delayDuration:150,children:(e,t)=>{var n=P(),a=i(d(n),2);o(a,()=>y.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=A(),a=r(n);o(a,()=>y.Trigger,(e,t)=>{t(e,{class:`rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground`,children:(e,t)=>{f(),m(e,l(`Top`))},$$slots:{default:!0}})}),o(i(a,2),()=>y.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=h();o(r(n),()=>y.Content,(e,t)=>{t(e,{side:`top`,sideOffset:8,children:(e,t)=>{f(),m(e,l(`Placed above the trigger.`))},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})});var s=i(a,4);o(s,()=>y.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=j(),a=r(n);o(a,()=>y.Trigger,(e,t)=>{t(e,{class:`rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground`,children:(e,t)=>{f(),m(e,l(`Left`))},$$slots:{default:!0}})}),o(i(a,2),()=>y.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=h();o(r(n),()=>y.Content,(e,t)=>{t(e,{side:`left`,sideOffset:8,children:(e,t)=>{f(),m(e,l(`Placed to the left.`))},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})});var c=i(s,4);o(c,()=>y.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=M(),a=r(n);o(a,()=>y.Trigger,(e,t)=>{t(e,{class:`rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground`,children:(e,t)=>{f(),m(e,l(`Right`))},$$slots:{default:!0}})}),o(i(a,2),()=>y.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=h();o(r(n),()=>y.Content,(e,t)=>{t(e,{side:`right`,sideOffset:8,children:(e,t)=>{f(),m(e,l(`Placed to the right.`))},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),o(i(c,4),()=>y.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=N(),a=r(n);o(a,()=>y.Trigger,(e,t)=>{t(e,{class:`rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground`,children:(e,t)=>{f(),m(e,l(`Bottom`))},$$slots:{default:!0}})}),o(i(a,2),()=>y.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=h();o(r(n),()=>y.Content,(e,t)=>{t(e,{side:`bottom`,sideOffset:8,children:(e,t)=>{f(),m(e,l(`Placed below the trigger.`))},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),f(2),g(n),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Tooltip.Provider delayDuration={150}>
  <div class="grid w-fit grid-cols-3 gap-3">
    <div></div>
    <Tooltip.Root>
      <Tooltip.Trigger class="rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground">
        Top
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="top" sideOffset={8}>Placed above the trigger.</Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
    <div></div>

    <Tooltip.Root>
      <Tooltip.Trigger class="rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground">
        Left
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="left" sideOffset={8}>Placed to the left.</Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
    <div class="rounded-lg border-2 border-border bg-background px-6 py-3 text-center typo-sm text-muted-foreground">
      Trigger sides
    </div>
    <Tooltip.Root>
      <Tooltip.Trigger class="rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground">
        Right
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="right" sideOffset={8}>Placed to the right.</Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>

    <div></div>
    <Tooltip.Root>
      <Tooltip.Trigger class="rounded border-2 border-border bg-surface px-4 py-2 typo-sm hover:bg-muted hover:text-foreground">
        Bottom
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="bottom" sideOffset={8}>Placed below the trigger.</Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
    <div></div>
  </div>
</Tooltip.Provider>`}}}),D(i(u,2),{name:`Instant`,asChild:!0,children:(e,t)=>{var n=h();o(r(n),()=>y.Provider,(e,t)=>{t(e,{delayDuration:0,children:(e,t)=>{var n=h();o(r(n),()=>y.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=F(),a=r(n);o(a,()=>y.Trigger,(e,t)=>{t(e,{class:`rounded bg-secondary px-5 py-3 font-semibold text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-secondary-accent hover:text-secondary-foreground`,children:(e,t)=>{f(),m(e,l(`No delay`))},$$slots:{default:!0}})}),T(i(a,2),()=>`Instant tooltip`,()=>`The provider can remove the default hover delay for dense interfaces.`),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Tooltip.Provider delayDuration={0}>
  <Tooltip.Root>
    <Tooltip.Trigger class="rounded bg-secondary px-5 py-3 font-semibold text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-secondary-accent hover:text-secondary-foreground">
      No delay
    </Tooltip.Trigger>
    {@render Tip("Instant tooltip", "The provider can remove the default hover delay for dense interfaces.")}
  </Tooltip.Root>
</Tooltip.Provider>`}}}),m(e,s),a()}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;e((()=>{_(),x(),S(),c(),b(),T=(e,t=p,a=p)=>{var s=h();o(r(s),()=>y.Portal,(e,s)=>{s(e,{children:(e,s)=>{var c=h();o(r(c),()=>y.Content,(e,s)=>{s(e,{sideOffset:8,children:(e,s)=>{var c=O(),l=r(c),f=d(l,!0);g(l);var p=i(l,2),h=d(p,!0);g(p),o(i(p,2),()=>y.Arrow,(e,t)=>{t(e,{width:10,height:5})}),n(()=>{u(f,t()),u(h,a())}),m(e,c)},$$slots:{default:!0}})}),m(e,c)},$$slots:{default:!0}})}),m(e,s)},E={title:`Tooltip`,component:y.Root},{Story:D}=v(E),O=s(`<p class="typo-sm"> </p> <p class="mt-1 text-xs font-medium leading-5 text-muted-foreground"> </p> <!>`,1),k=s(`<!> <!>`,1),A=s(`<!> <!>`,1),j=s(`<!> <!>`,1),M=s(`<!> <!>`,1),N=s(`<!> <!>`,1),P=s(`<div class="grid w-fit grid-cols-3 gap-3"><div></div> <!> <div></div> <!> <div class="rounded-lg border-2 border-border bg-background px-6 py-3 text-center typo-sm text-muted-foreground">Trigger sides</div> <!> <div></div> <!> <div></div></div>`),F=s(`<!> <!>`,1),I=s(`<!> <!> <!>`,1),w.__docgen={data:[],name:`tooltip.stories.svelte`},L=C(w,E),R=[`Default`,`Sides`,`Instant`],z={...L.Default,tags:[`svelte-csf-v5`]},B={...L.Sides,tags:[`svelte-csf-v5`]},V={...L.Instant,tags:[`svelte-csf-v5`]}}))();export{z as Default,V as Instant,B as Sides,R as __namedExportsOrder,E as default};