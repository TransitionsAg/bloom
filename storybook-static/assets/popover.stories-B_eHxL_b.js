import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Mt as n,Pt as r,Qt as i,V as a,ct as o,f as s,ft as c,jt as l,ln as u,ot as d,st as f,un as p,vn as m}from"./iframe-BFeAFGjO.js";import{H as h,an as g,n as _,on as v,r as y,t as b}from"./create-runtime-stories-CeLcMLNt.js";function x(e,o){t(o,!0);var s=M(),m=n(s);w(m,{name:`Default`,asChild:!0,children:(e,t)=>{var i=f();a(n(i),()=>h.Root,(e,t)=>{t(e,{children:(e,t)=>{var i=E(),o=n(i);a(o,()=>h.Trigger,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Edit crop`))},$$slots:{default:!0}})}),S(r(o,2)),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Popover.Root>
  <Popover.Trigger>Edit crop</Popover.Trigger>
  {@render Content()}
</Popover.Root>`}}});var g=r(m,2);w(g,{name:`With Overlay`,asChild:!0,children:(e,t)=>{var i=f();a(n(i),()=>h.Root,(e,t)=>{t(e,{children:(e,t)=>{var i=k(),o=n(i);a(o,()=>h.Trigger,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Open details`))},$$slots:{default:!0}})}),a(r(o,2),()=>h.Portal,(e,t)=>{t(e,{children:(e,t)=>{var i=O(),o=n(i);a(o,()=>h.Overlay,(e,t)=>{t(e,{})}),a(r(o,2),()=>h.Content,(e,t)=>{t(e,{sideOffset:8,children:(e,t)=>{var i=D(),o=n(i);a(r(l(o),4),()=>h.Close,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Close`))},$$slots:{default:!0}})}),p(o),a(r(o,2),()=>h.Arrow,(e,t)=>{t(e,{})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Popover.Root>
  <Popover.Trigger>Open details</Popover.Trigger>
  <Popover.Portal>
    <Popover.Overlay />
    <Popover.Content sideOffset={8}>
      <div class="flex max-w-sm flex-col gap-3">
        <h3 class="text-lg font-extrabold">Deployment window</h3>
        <p class="typo-label text-muted-foreground">
          This popover includes an overlay while keeping the same Bits UI content props.
        </p>
        <Popover.Close>Close</Popover.Close>
      </div>
      <Popover.Arrow />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`}}}),w(r(g,2),{name:`Hover`,asChild:!0,children:(e,t)=>{var i=f();a(n(i),()=>h.Root,(e,t)=>{t(e,{children:(e,t)=>{var i=j(),o=n(i);a(o,()=>h.Trigger,(e,t)=>{t(e,{openOnHover:!0,openDelay:200,closeDelay:100,class:`bg-secondary text-secondary-foreground hover:bg-secondary-accent data-[state=open]:bg-secondary-accent`,children:(e,t)=>{u(),d(e,c(`Hover profile`))},$$slots:{default:!0}})}),a(r(o,2),()=>h.Portal,(e,t)=>{t(e,{children:(e,t)=>{var i=f();a(n(i),()=>h.Content,(e,t)=>{t(e,{sideOffset:8,class:`max-w-xs`,children:(e,t)=>{var i=A();a(r(n(i),2),()=>h.Arrow,(e,t)=>{t(e,{})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Popover.Root>
  <Popover.Trigger openOnHover openDelay={200} closeDelay={100} class="bg-secondary text-secondary-foreground hover:bg-secondary-accent data-[state=open]:bg-secondary-accent">
    Hover profile
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content sideOffset={8} class="max-w-xs">
      <div class="flex items-start gap-3">
        <div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-primary-foreground">
          B
        </div>
        <div class="flex flex-col gap-1">
          <h3 class="font-extrabold">Bloom System</h3>
          <p class="typo-label text-muted-foreground">
            Accessible floating content for compact workflows.
          </p>
        </div>
      </div>
      <Popover.Arrow />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`}}}),d(e,s),i()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{m(),v(),y(),s(),_(),S=e=>{var t=f();a(n(t),()=>h.Portal,(e,t)=>{t(e,{children:(e,t)=>{var i=f();a(n(i),()=>h.Content,(e,t)=>{t(e,{sideOffset:8,children:(e,t)=>{var i=T(),o=n(i),s=r(l(o),4),f=l(s);a(f,()=>h.Close,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Cancel`))},$$slots:{default:!0}})}),a(r(f,2),()=>h.Close,(e,t)=>{t(e,{class:`bg-primary text-primary-foreground hover:bg-primary-accent`,children:(e,t)=>{u(),d(e,c(`Apply`))},$$slots:{default:!0}})}),p(s),p(o),a(r(o,2),()=>h.Arrow,(e,t)=>{t(e,{})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,t)},C={title:`Popover`,component:h.Root},{Story:w}=g(C),T=o(`<div class="flex flex-col gap-3"><div><h3 class="text-lg font-extrabold">Crop settings</h3> <p class="typo-label text-muted-foreground">Tune the export area before continuing.</p></div> <div class="grid gap-2 typo-label"><label class="flex items-center justify-between gap-4"><span class="text-muted-foreground">Width</span> <input class="h-10 w-24 rounded border-2 border-border bg-field px-3 text-right text-field-foreground outline-none transition-colors focus-visible:border-primary" type="number" value="1280"/></label> <label class="flex items-center justify-between gap-4"><span class="text-muted-foreground">Height</span> <input class="h-10 w-24 rounded border-2 border-border bg-field px-3 text-right text-field-foreground outline-none transition-colors focus-visible:border-primary" type="number" value="720"/></label></div> <div class="flex justify-end gap-2"><!> <!></div></div> <!>`,1),E=o(`<!> <!>`,1),D=o(`<div class="flex max-w-sm flex-col gap-3"><h3 class="text-lg font-extrabold">Deployment window</h3> <p class="typo-label text-muted-foreground">This popover includes an overlay while keeping the same Bits UI content props.</p> <!></div> <!>`,1),O=o(`<!> <!>`,1),k=o(`<!> <!>`,1),A=o(`<div class="flex items-start gap-3"><div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-primary-foreground">B</div> <div class="flex flex-col gap-1"><h3 class="font-extrabold">Bloom System</h3> <p class="typo-label text-muted-foreground">Accessible floating content for compact workflows.</p></div></div> <!>`,1),j=o(`<!> <!>`,1),M=o(`<!> <!> <!>`,1),x.__docgen={data:[],name:`popover.stories.svelte`},N=b(x,C),P=[`Default`,`WithOverlay`,`Hover`],F={...N.Default,tags:[`svelte-csf-v5`]},I={...N.WithOverlay,tags:[`svelte-csf-v5`]},L={...N.Hover,tags:[`svelte-csf-v5`]}}))();export{F as Default,L as Hover,I as WithOverlay,P as __namedExportsOrder,C as default};