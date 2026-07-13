import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Gt as n,Mt as r,Pt as i,Qt as a,U as o,V as s,ct as c,f as l,mn as u,ot as d,st as f,vn as p,yt as m}from"./iframe-BFeAFGjO.js";import{Ft as h,P as g,Pt as _,an as v,n as y,on as b,r as x,t as S}from"./create-runtime-stories-CeLcMLNt.js";function C(e,n){t(n,!0);var o=O(),c=r(o);D(c,{name:`Default`,asChild:!0,children:(e,t)=>{var n=f(),i=r(n);{let e=(e,t)=>{T(e,()=>t?.().items)};s(i,()=>g.Root,(t,n)=>{n(t,{value:3,max:5,children:e,$$slots:{default:!0}})})}d(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<RatingGroup.Root value={3} max={5}>
  {#snippet children({ items })}
    {@render ratingItems(items)}
  {/snippet}
</RatingGroup.Root>`}}});var l=i(c,2);D(l,{name:`Half Rating`,asChild:!0,children:(e,t)=>{var n=f(),i=r(n);{let e=(e,t)=>{T(e,()=>t?.().items)};s(i,()=>g.Root,(t,n)=>{n(t,{value:3.5,max:5,allowHalf:!0,children:e,$$slots:{default:!0}})})}d(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<RatingGroup.Root value={3.5} max={5} allowHalf>
  {#snippet children({ items })}
    {@render ratingItems(items)}
  {/snippet}
</RatingGroup.Root>`}}});var u=i(l,2);D(u,{name:`Readonly`,asChild:!0,children:(e,t)=>{var n=f(),i=r(n);{let e=(e,t)=>{T(e,()=>t?.().items)};s(i,()=>g.Root,(t,n)=>{n(t,{value:4,max:5,readonly:!0,children:e,$$slots:{default:!0}})})}d(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<RatingGroup.Root value={4} max={5} readonly>
  {#snippet children({ items })}
    {@render ratingItems(items)}
  {/snippet}
</RatingGroup.Root>`}}});var p=i(u,2);D(p,{name:`Disabled`,asChild:!0,children:(e,t)=>{var n=f(),i=r(n);{let e=(e,t)=>{T(e,()=>t?.().items)};s(i,()=>g.Root,(t,n)=>{n(t,{value:2,max:5,disabled:!0,children:e,$$slots:{default:!0}})})}d(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<RatingGroup.Root value={2} max={5} disabled>
  {#snippet children({ items })}
    {@render ratingItems(items)}
  {/snippet}
</RatingGroup.Root>`}}}),D(i(p,2),{name:`Vertical`,asChild:!0,children:(e,t)=>{var n=f(),i=r(n);{let e=(e,t)=>{T(e,()=>t?.().items)};s(i,()=>g.Root,(t,n)=>{n(t,{value:3,max:5,orientation:`vertical`,class:`gap-2`,children:e,$$slots:{default:!0}})})}d(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<RatingGroup.Root value={3} max={5} orientation="vertical" class="gap-2">
  {#snippet children({ items })}
    {@render ratingItems(items)}
  {/snippet}
</RatingGroup.Root>`}}}),d(e,o),a()}var w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{p(),b(),_(),x(),l(),y(),w=(e,t=u)=>{{let r=n(()=>t()===`active`||t()===`partial`?`fill`:`bold`);h(e,{class:`size-full`,get weight(){return m(r)}})}},T=(e,t=u)=>{var n=f();o(r(n),17,t,e=>e.index,(e,t)=>{var n=f();s(r(n),()=>g.Item,(e,n)=>{n(e,{get index(){return m(t).index},children:(e,n)=>{w(e,()=>m(t).state)},$$slots:{default:!0}})}),d(e,n)}),d(e,n)},E={title:`Rating Group`,component:g.Root},{Story:D}=v(E),O=c(`<!> <!> <!> <!> <!>`,1),C.__docgen={data:[],name:`rating-group.stories.svelte`},k=S(C,E),A=[`Default`,`HalfRating`,`Readonly`,`Disabled`,`Vertical`],j={...k.Default,tags:[`svelte-csf-v5`]},M={...k.HalfRating,tags:[`svelte-csf-v5`]},N={...k.Readonly,tags:[`svelte-csf-v5`]},P={...k.Disabled,tags:[`svelte-csf-v5`]},F={...k.Vertical,tags:[`svelte-csf-v5`]}}))();export{j as Default,P as Disabled,M as HalfRating,N as Readonly,F as Vertical,A as __namedExportsOrder,E as default};