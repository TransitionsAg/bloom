import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Mt as r,Pt as i,Qt as a,U as o,Ut as s,V as c,W as l,ct as u,f as d,fn as f,it as p,jt as m,ln as h,ot as g,st as _,un as v,vn as y,yt as b}from"./iframe-BFeAFGjO.js";import{A as x,an as S,n as C,on as w,r as T,t as E}from"./create-runtime-stories-CeLcMLNt.js";function D(e,s){t(s,!0);var u=H(),d=r(u);M(d,{name:`Default`,asChild:!0,children:(e,t)=>{O(e)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`{@render VerticalArea()}`}}});var f=i(d,2);M(f,{name:`Always Visible`,asChild:!0,children:(e,t)=>{O(e,()=>`always`)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`{@render VerticalArea("always")}`}}});var y=i(f,2);M(y,{name:`Horizontal`,asChild:!0,children:(e,t)=>{var a=_();c(r(a),()=>x.Root,(e,t)=>{t(e,{type:`always`,class:`w-96`,children:(e,t)=>{var a=R(),s=r(a);c(s,()=>x.Viewport,(e,t)=>{t(e,{children:(e,t)=>{var r=L();o(r,21,()=>A,l,(e,t)=>{var r=I(),i=m(r),a=m(i,!0);v(i),h(2),v(r),n(()=>p(a,b(t))),g(e,r)}),v(r),g(e,r)},$$slots:{default:!0}})});var u=i(s,2);c(u,()=>x.Scrollbar,(e,t)=>{t(e,{orientation:`horizontal`,children:(e,t)=>{var n=_();c(r(n),()=>x.Thumb,(e,t)=>{t(e,{})}),g(e,n)},$$slots:{default:!0}})}),c(i(u,2),()=>x.Corner,(e,t)=>{t(e,{})}),g(e,a)},$$slots:{default:!0}})}),g(e,a)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ScrollArea.Root type="always" class="w-96">
  <ScrollArea.Viewport>
    <div class="flex w-max gap-3 p-5">
      {#each columns as column}
        <section class="w-48 rounded border border-border bg-background p-4">
          <h3 class="typo-sm">{column}</h3>
          <p class="mt-2 typo-label text-muted-foreground">
            Status, owner, risks, and handoff notes for this transition stage.
          </p>
        </section>
      {/each}
    </div>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="horizontal">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
  <ScrollArea.Corner />
</ScrollArea.Root>`}}}),M(i(y,2),{name:`Both Directions`,asChild:!0,children:(e,t)=>{var a=_();c(r(a),()=>x.Root,(e,t)=>{t(e,{type:`always`,class:`h-64 w-96`,children:(e,t)=>{var a=V(),s=r(a);c(s,()=>x.Viewport,(e,t)=>{t(e,{children:(e,t)=>{var r=B();o(r,21,()=>k.slice(0,12),l,(e,t,r)=>{var a=z(),o=m(a),s=m(o,!0);v(o);var c=i(o,2),l=m(c);v(c),v(a),n(()=>{p(s,b(t)),p(l,`Stage ${A[r%A.length]??``} includes long-form notes and dependencies.`)}),g(e,a)}),v(r),g(e,r)},$$slots:{default:!0}})});var u=i(s,2);c(u,()=>x.Scrollbar,(e,t)=>{t(e,{orientation:`vertical`,children:(e,t)=>{var n=_();c(r(n),()=>x.Thumb,(e,t)=>{t(e,{})}),g(e,n)},$$slots:{default:!0}})});var d=i(u,2);c(d,()=>x.Scrollbar,(e,t)=>{t(e,{orientation:`horizontal`,children:(e,t)=>{var n=_();c(r(n),()=>x.Thumb,(e,t)=>{t(e,{})}),g(e,n)},$$slots:{default:!0}})}),c(i(d,2),()=>x.Corner,(e,t)=>{t(e,{})}),g(e,a)},$$slots:{default:!0}})}),g(e,a)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ScrollArea.Root type="always" class="h-64 w-96">
  <ScrollArea.Viewport>
    <div class="grid w-[640px] grid-cols-3 gap-3 p-5">
      {#each rows.slice(0, 12) as row, index}
        <div class="rounded border border-border bg-background p-3">
          <p class="typo-sm">{row}</p>
          <p class="mt-1 text-xs font-medium text-muted-foreground">
            Stage {columns[index % columns.length]} includes long-form notes and dependencies.
          </p>
        </div>
      {/each}
    </div>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="vertical">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
  <ScrollArea.Scrollbar orientation="horizontal">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
  <ScrollArea.Corner />
</ScrollArea.Root>`}}}),g(e,u),a()}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;e((()=>{y(),w(),T(),d(),C(),O=(e,t)=>{let a=s(()=>f(t?.(),`hover`));var u=_();c(r(u),()=>x.Root,(e,t)=>{t(e,{get type(){return b(a)},class:`h-72 w-80`,children:(e,t)=>{var a=F(),s=r(a);c(s,()=>x.Viewport,(e,t)=>{t(e,{class:`p-5`,children:(e,t)=>{var r=P(),a=i(m(r),2);o(a,21,()=>k,l,(e,t,r)=>{var a=N(),o=m(a),s=m(o,!0);v(o);var c=i(o,2);c.textContent=`Owner ${r+1} updated dependencies and next actions.`,v(a),n(()=>p(s,b(t))),g(e,a)}),v(a),v(r),g(e,r)},$$slots:{default:!0}})});var u=i(s,2);c(u,()=>x.Scrollbar,(e,t)=>{t(e,{orientation:`vertical`,children:(e,t)=>{var n=_();c(r(n),()=>x.Thumb,(e,t)=>{t(e,{})}),g(e,n)},$$slots:{default:!0}})}),c(i(u,2),()=>x.Corner,(e,t)=>{t(e,{})}),g(e,a)},$$slots:{default:!0}})}),g(e,u)},k=Array.from({length:18},(e,t)=>`Quarterly transition note ${t+1}`),A=[`Discovery`,`Mapping`,`Readiness`,`Sequencing`,`Delivery`,`Review`],j={title:`Scroll Area`,component:x.Root},{Story:M}=S(j),N=u(`<div class="rounded border border-border bg-background p-3"><p class="typo-sm"> </p> <p class="mt-1 text-xs font-medium text-muted-foreground"></p></div>`),P=u(`<div class="space-y-4"><div><h3 class="text-lg font-semibold tracking-[-0.01em]">Transition log</h3> <p class="mt-1 typo-label text-muted-foreground">A compact list of activities with native-feeling scroll behavior.</p></div> <div class="grid gap-2"></div></div>`),F=u(`<!> <!> <!>`,1),I=u(`<section class="w-48 rounded border border-border bg-background p-4"><h3 class="typo-sm"> </h3> <p class="mt-2 typo-label text-muted-foreground">Status, owner, risks, and handoff notes for this transition stage.</p></section>`),L=u(`<div class="flex w-max gap-3 p-5"></div>`),R=u(`<!> <!> <!>`,1),z=u(`<div class="rounded border border-border bg-background p-3"><p class="typo-sm"> </p> <p class="mt-1 text-xs font-medium text-muted-foreground"> </p></div>`),B=u(`<div class="grid w-[640px] grid-cols-3 gap-3 p-5"></div>`),V=u(`<!> <!> <!> <!>`,1),H=u(`<!> <!> <!> <!>`,1),D.__docgen={data:[],name:`scroll-area.stories.svelte`},U=E(D,j),W=[`Default`,`AlwaysVisible`,`Horizontal`,`BothDirections`],G={...U.Default,tags:[`svelte-csf-v5`]},K={...U.AlwaysVisible,tags:[`svelte-csf-v5`]},q={...U.Horizontal,tags:[`svelte-csf-v5`]},J={...U.BothDirections,tags:[`svelte-csf-v5`]}}))();export{K as AlwaysVisible,J as BothDirections,G as Default,q as Horizontal,W as __namedExportsOrder,j as default};