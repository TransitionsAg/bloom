import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,M as r,Mt as i,N as a,Pt as o,Qt as s,V as c,ct as l,f as u,g as d,jt as f,ln as p,mn as m,ot as h,un as g,vn as _}from"./iframe-BFeAFGjO.js";import{E as v,an as y,n as b,on as x,r as S,t as C}from"./create-runtime-stories-CeLcMLNt.js";function w(e,n){t(n,!0);var r=j(),a=i(r);D(a,{name:`Horizontal`,args:{orientation:`horizontal`},parameters:{__svelteCsf:{rawCode:`<div class={args.orientation === "vertical" ? "h-24" : "w-full max-w-xl"}>
  <Separator.Root {...args} />
</div>`}}});var l=o(a,2);D(l,{name:`Vertical`,args:{orientation:`vertical`},parameters:{__svelteCsf:{rawCode:`<div class={args.orientation === "vertical" ? "h-24" : "w-full max-w-xl"}>
  <Separator.Root {...args} />
</div>`}}});var u=o(l,2);D(u,{name:`Content Sections`,asChild:!0,children:(e,t)=>{var n=k();c(o(f(n),2),()=>v.Root,(e,t)=>{t(e,{class:`my-5`})}),p(2),g(n),h(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="max-w-xl rounded-lg border-2 border-border bg-surface p-6 text-foreground">
  <div class="space-y-1">
    <h3 class="text-lg font-semibold tracking-[-0.02em]">Quarterly transition plan</h3>
    <p class="typo-label text-muted-foreground">
      Separate dense content without adding another container treatment.
    </p>
  </div>
  <Separator.Root class="my-5" />
  <div class="grid gap-3 typo-label">
    <div class="flex items-center justify-between gap-4">
      <span class="font-medium">Baseline assessment</span>
      <span class="text-muted-foreground">Complete</span>
    </div>
    <div class="flex items-center justify-between gap-4">
      <span class="font-medium">Stakeholder review</span>
      <span class="text-muted-foreground">In progress</span>
    </div>
  </div>
</div>`}}}),D(o(u,2),{name:`Inline Navigation`,asChild:!0,children:(e,t)=>{var n=A(),r=o(f(n),2);c(r,()=>v.Root,(e,t)=>{t(e,{orientation:`vertical`})}),c(o(r,4),()=>v.Root,(e,t)=>{t(e,{orientation:`vertical`})}),p(2),g(n),h(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex h-8 items-center gap-4 typo-label text-foreground">
  <a class="font-medium underline-offset-4 hover:underline" href="/">Overview</a>
  <Separator.Root orientation="vertical" />
  <a class="font-medium underline-offset-4 hover:underline" href="/">Docs</a>
  <Separator.Root orientation="vertical" />
  <a class="font-medium underline-offset-4 hover:underline" href="/">Source</a>
</div>`}}}),h(e,r),s()}var T,E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{_(),x(),S(),u(),b(),T=(e,t=m)=>{var i=O();c(f(i),()=>v.Root,(e,n)=>{n(e,d(t))}),g(i),n(()=>r(i,1,a(t().orientation===`vertical`?`h-24`:`w-full max-w-xl`))),h(e,i)},E={title:`Separator`,component:v.Root,render:T,args:{orientation:`horizontal`,decorative:!1},argTypes:{orientation:{control:`select`,options:[`horizontal`,`vertical`]},decorative:{control:`boolean`}}},{Story:D}=y(E),O=l(`<div><!></div>`),k=l(`<div class="max-w-xl rounded-lg border-2 border-border bg-surface p-6 text-foreground"><div class="space-y-1"><h3 class="text-lg font-semibold tracking-[-0.02em]">Quarterly transition plan</h3> <p class="typo-label text-muted-foreground">Separate dense content without adding another container treatment.</p></div> <!> <div class="grid gap-3 typo-label"><div class="flex items-center justify-between gap-4"><span class="font-medium">Baseline assessment</span> <span class="text-muted-foreground">Complete</span></div> <div class="flex items-center justify-between gap-4"><span class="font-medium">Stakeholder review</span> <span class="text-muted-foreground">In progress</span></div></div></div>`),A=l(`<div class="flex h-8 items-center gap-4 typo-label text-foreground"><a class="font-medium underline-offset-4 hover:underline" href="/">Overview</a> <!> <a class="font-medium underline-offset-4 hover:underline" href="/">Docs</a> <!> <a class="font-medium underline-offset-4 hover:underline" href="/">Source</a></div>`),j=l(`<!> <!> <!> <!>`,1),w.__docgen={data:[],name:`separator.stories.svelte`},M=C(w,E),N=[`Horizontal`,`Vertical`,`ContentSections`,`InlineNavigation`],P={...M.Horizontal,tags:[`svelte-csf-v5`]},F={...M.Vertical,tags:[`svelte-csf-v5`]},I={...M.ContentSections,tags:[`svelte-csf-v5`]},L={...M.InlineNavigation,tags:[`svelte-csf-v5`]}}))();export{I as ContentSections,P as Horizontal,L as InlineNavigation,F as Vertical,N as __namedExportsOrder,E as default};