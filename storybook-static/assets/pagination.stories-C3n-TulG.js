import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,J as r,Mt as i,Pt as a,Qt as o,U as s,V as c,ct as l,f as u,ft as d,it as f,jt as p,ln as m,lt as h,mn as g,ot as _,st as v,un as y,vn as b,yt as x}from"./iframe-BFeAFGjO.js";import{K as S,an as C,n as w,on as T,r as E,t as D}from"./create-runtime-stories-CeLcMLNt.js";function O(e,l){t(l,!0);var u=V(),h=i(u);N(h,{name:`Default`,asChild:!0,children:(e,t)=>{var n=v(),r=i(n);{let e=(e,t)=>{let n=()=>t?.().pages;var r=L(),o=i(r);c(o,()=>S.PrevButton,(e,t)=>{t(e,{"aria-label":`Previous page`,children:(e,t)=>{k(e)},$$slots:{default:!0}})});var s=a(o,2);j(s,n),c(a(s,2),()=>S.NextButton,(e,t)=>{t(e,{"aria-label":`Next page`,children:(e,t)=>{A(e)},$$slots:{default:!0}})}),_(e,r)};c(r,()=>S.Root,(t,n)=>{n(t,{count:100,perPage:10,page:4,children:e,$$slots:{default:!0}})})}_(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Pagination.Root count={100} perPage={10} page={4}>
  {#snippet children({ pages })}
    <Pagination.PrevButton aria-label="Previous page"
      >{@render previousIcon()}</Pagination.PrevButton
    >
    {@render PageList(pages)}
    <Pagination.NextButton aria-label="Next page"
      >{@render nextIcon()}</Pagination.NextButton
    >
  {/snippet}
</Pagination.Root>`}}});var g=a(h,2);N(g,{name:`Compact`,asChild:!0,children:(e,t)=>{var r=v(),o=i(r);{let e=(e,t)=>{let r=()=>t?.().pages,o=()=>t?.().range;var s=R(),l=i(s),u=p(l);c(u,()=>S.PrevButton,(e,t)=>{t(e,{"aria-label":`Previous page`,children:(e,t)=>{k(e)},$$slots:{default:!0}})});var d=a(u,2);j(d,r),c(a(d,2),()=>S.NextButton,(e,t)=>{t(e,{"aria-label":`Next page`,children:(e,t)=>{A(e)},$$slots:{default:!0}})}),y(l);var m=a(l,2),h=p(m);y(m),n(()=>f(h,`Showing ${o().start??``}-${o().end??``} of 64`)),_(e,s)};c(o,()=>S.Root,(t,n)=>{n(t,{count:64,perPage:8,page:1,siblingCount:0,children:e,$$slots:{default:!0}})})}_(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Pagination.Root count={64} perPage={8} page={1} siblingCount={0}>
  {#snippet children({ pages, range })}
    <div class="flex items-center gap-2">
      <Pagination.PrevButton aria-label="Previous page"
        >{@render previousIcon()}</Pagination.PrevButton
      >
      {@render PageList(pages)}
      <Pagination.NextButton aria-label="Next page"
        >{@render nextIcon()}</Pagination.NextButton
      >
    </div>
    <p class="typo-label text-muted-foreground">
      Showing {range.start}-{range.end} of 64
    </p>
  {/snippet}
</Pagination.Root>`}}}),N(a(g,2),{name:`Custom Classes`,asChild:!0,children:(e,t)=>{var o=v(),l=i(o);{let e=(e,t)=>{let o=()=>t?.().pages;var l=B(),u=p(l);c(u,()=>S.PrevButton,(e,t)=>{t(e,{class:`bg-transparent`,"aria-label":`Previous page`,children:(e,t)=>{k(e)},$$slots:{default:!0}})});var h=a(u,2);s(h,21,o,e=>e.key,(e,t)=>{var a=v(),o=i(a),s=e=>{_(e,z())},l=e=>{var r=v();c(i(r),()=>S.Page,(e,r)=>{r(e,{get page(){return x(t)},class:`rounded-full`,children:(e,r)=>{m();var i=d();n(()=>f(i,x(t).value)),_(e,i)},$$slots:{default:!0}})}),_(e,r)};r(o,e=>{x(t).type===`ellipsis`?e(s):e(l,-1)}),_(e,a)}),y(h),c(a(h,2),()=>S.NextButton,(e,t)=>{t(e,{class:`bg-transparent`,"aria-label":`Next page`,children:(e,t)=>{A(e)},$$slots:{default:!0}})}),y(l),_(e,l)};c(l,()=>S.Root,(t,n)=>{n(t,{count:45,perPage:5,page:5,class:`rounded-lg border-2 border-border bg-background p-4`,children:e,$$slots:{default:!0}})})}_(e,o)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Pagination.Root
  count={45}
  perPage={5}
  page={5}
  class="rounded-lg border-2 border-border bg-background p-4"
>
  {#snippet children({ pages })}
    <div class="flex flex-wrap items-center gap-2">
      <Pagination.PrevButton class="bg-transparent" aria-label="Previous page"
        >{@render previousIcon()}</Pagination.PrevButton
      >
      <div class="flex items-center gap-1">
        {#each pages as page (page.key)}
          {#if page.type === "ellipsis"}
            <span class="px-2 text-muted-foreground">...</span>
          {:else}
            <Pagination.Page {page} class="rounded-full"
              >{page.value}</Pagination.Page
            >
          {/if}
        {/each}
      </div>
      <Pagination.NextButton class="bg-transparent" aria-label="Next page"
        >{@render nextIcon()}</Pagination.NextButton
      >
    </div>
  {/snippet}
</Pagination.Root>`}}}),_(e,u),o()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;e((()=>{b(),T(),E(),u(),w(),k=e=>{_(e,P())},A=e=>{_(e,F())},j=(e,t=g)=>{var a=v();c(i(a),()=>S.Pages,(e,a)=>{a(e,{children:(e,a)=>{var o=v();s(i(o),17,t,e=>e.key,(e,t)=>{var a=v(),o=i(a),s=e=>{_(e,I())},l=e=>{var r=v();c(i(r),()=>S.Page,(e,r)=>{r(e,{get page(){return x(t)},children:(e,r)=>{m();var i=d();n(()=>f(i,x(t).value)),_(e,i)},$$slots:{default:!0}})}),_(e,r)};r(o,e=>{x(t).type===`ellipsis`?e(s):e(l,-1)}),_(e,a)}),_(e,o)},$$slots:{default:!0}})}),_(e,a)},M={title:`Pagination`,component:S.Root},{Story:N}=C(M),P=h(`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m12.5 15-5-5 5-5"></path></svg>`),F=h(`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m7.5 5 5 5-5 5"></path></svg>`),I=l(`<span class="inline-flex size-10 select-none items-center justify-center typo-sm text-muted-foreground">...</span>`),L=l(`<!> <!> <!>`,1),R=l(`<div class="flex items-center gap-2"><!> <!> <!></div> <p class="typo-label text-muted-foreground"> </p>`,1),z=l(`<span class="px-2 text-muted-foreground">...</span>`),B=l(`<div class="flex flex-wrap items-center gap-2"><!> <div class="flex items-center gap-1"></div> <!></div>`),V=l(`<!> <!> <!>`,1),O.__docgen={data:[],name:`pagination.stories.svelte`},H=D(O,M),U=[`Default`,`Compact`,`CustomClasses`],W={...H.Default,tags:[`svelte-csf-v5`]},G={...H.Compact,tags:[`svelte-csf-v5`]},K={...H.CustomClasses,tags:[`svelte-csf-v5`]}}))();export{G as Compact,K as CustomClasses,W as Default,U as __namedExportsOrder,M as default};