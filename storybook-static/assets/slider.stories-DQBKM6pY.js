import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Gt as r,It as i,Mt as a,Pt as o,Qt as s,U as c,V as l,Vt as u,ct as d,f,ft as p,it as m,jt as h,ln as g,ot as _,st as v,un as y,vn as b,yt as x,zt as S}from"./iframe-BFeAFGjO.js";import{S as C,an as w,n as T,on as E,r as D,t as O}from"./create-runtime-stories-CeLcMLNt.js";function k(e,d){t(d,!0);let f=u(48),b=u(i([25,75])),w=u(40),T=u(62);var E=U(),D=a(E);j(D,{name:`Single`,asChild:!0,children:(e,t)=>{var r=N(),i=h(r);l(i,()=>C.Root,(e,t)=>{t(e,{type:`single`,min:0,max:100,step:1,get value(){return x(f)},set value(e){S(f,e,!0)},children:(e,t)=>{var n=M(),r=a(n);l(r,()=>C.Range,(e,t)=>{t(e,{})}),l(o(r,2),()=>C.Thumb,(e,t)=>{t(e,{index:0,"aria-label":`Volume`})}),_(e,n)},$$slots:{default:!0}})});var s=o(i,2),c=h(s);y(s),y(r),n(()=>m(c,`Volume: ${x(f)??``}`)),_(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6">
  <Slider.Root type="single" bind:value={singleValue} min={0} max={100} step={1}>
    <Slider.Range />
    <Slider.Thumb index={0} aria-label="Volume" />
  </Slider.Root>
  <p class="mt-3 typo-label text-muted-foreground">Volume: {singleValue}</p>
</div>`}}});var O=o(D,2);j(O,{name:`Range`,asChild:!0,children:(e,t)=>{var i=F(),s=h(i);{let e=(e,t)=>{let n=()=>t?.().thumbItems;var i=P(),s=a(i);l(s,()=>C.Range,(e,t)=>{t(e,{})}),c(o(s,2),17,n,({index:e})=>e,(e,t)=>{let n=()=>x(t).index;var i=v(),o=a(i);{let e=r(()=>n()===0?`Minimum budget`:`Maximum budget`);l(o,()=>C.Thumb,(t,r)=>{r(t,{get index(){return n()},get"aria-label"(){return x(e)}})})}_(e,i)}),_(e,i)};l(s,()=>C.Root,(t,n)=>{n(t,{type:`multiple`,min:0,max:100,step:1,get value(){return x(b)},set value(e){S(b,e,!0)},children:e,$$slots:{default:!0}})})}var u=o(s,2),d=h(u);y(u),y(i),n(()=>m(d,`Budget: ${x(b)[0]??``}-${x(b)[1]??``}`)),_(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6">
  <Slider.Root type="multiple" bind:value={rangeValue} min={0} max={100} step={1}>
    {#snippet children({ thumbItems })}
      <Slider.Range />
      {#each thumbItems as { index } (index)}
        <Slider.Thumb {index} aria-label={index === 0 ? "Minimum budget" : "Maximum budget"} />
      {/each}
    {/snippet}
  </Slider.Root>
  <p class="mt-3 typo-label text-muted-foreground">Budget: {rangeValue[0]}-{rangeValue[1]}</p>
</div>`}}});var k=o(O,2);j(k,{name:`Ticks And Labels`,asChild:!0,children:(e,t)=>{var r=R(),i=h(r);{let e=(e,t)=>{let r=()=>t?.().tickItems;var i=L(),s=a(i);l(s,()=>C.Range,(e,t)=>{t(e,{})});var u=o(s,2);l(u,()=>C.Thumb,(e,t)=>{t(e,{index:0,"aria-label":`Progress`,children:(e,t)=>{var r=v();l(a(r),()=>C.ThumbLabel,(e,t)=>{t(e,{index:0,children:(e,t)=>{g();var r=p();n(()=>m(r,x(w))),_(e,r)},$$slots:{default:!0}})}),_(e,r)},$$slots:{default:!0}})}),c(o(u,2),17,r,({index:e})=>e,(e,t)=>{let r=()=>x(t).index;var i=I(),s=a(i);l(s,()=>C.Tick,(e,t)=>{t(e,{get index(){return r()}})}),l(o(s,2),()=>C.TickLabel,(e,t)=>{t(e,{get index(){return r()},children:(e,t)=>{g();var i=p();n(()=>m(i,r()*25)),_(e,i)},$$slots:{default:!0}})}),_(e,i)}),_(e,i)};l(i,()=>C.Root,(t,n)=>{n(t,{type:`single`,min:0,max:100,step:25,get value(){return x(w)},set value(e){S(w,e,!0)},children:e,$$slots:{default:!0}})})}y(r),_(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6">
  <Slider.Root type="single" bind:value={labeledValue} min={0} max={100} step={25}>
    {#snippet children({ tickItems })}
      <Slider.Range />
      <Slider.Thumb index={0} aria-label="Progress">
        <Slider.ThumbLabel index={0}>{labeledValue}</Slider.ThumbLabel>
      </Slider.Thumb>
      {#each tickItems as { index } (index)}
        <Slider.Tick {index} />
        <Slider.TickLabel {index}>{index * 25}</Slider.TickLabel>
      {/each}
    {/snippet}
  </Slider.Root>
</div>`}}});var A=o(k,2);j(A,{name:`Vertical`,asChild:!0,children:(e,t)=>{var n=B();l(h(n),()=>C.Root,(e,t)=>{t(e,{type:`single`,orientation:`vertical`,min:0,max:100,step:1,get value(){return x(T)},set value(e){S(T,e,!0)},children:(e,t)=>{var n=z(),r=a(n);l(r,()=>C.Range,(e,t)=>{t(e,{})}),l(o(r,2),()=>C.Thumb,(e,t)=>{t(e,{index:0,"aria-label":`Brightness`})}),_(e,n)},$$slots:{default:!0}})}),y(n),_(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex h-80 w-40 items-center justify-center rounded-lg border-2 border-border bg-surface p-6">
  <Slider.Root type="single" bind:value={verticalValue} orientation="vertical" min={0} max={100} step={1}>
    <Slider.Range />
    <Slider.Thumb index={0} aria-label="Brightness" />
  </Slider.Root>
</div>`}}}),j(o(A,2),{name:`Disabled`,asChild:!0,children:(e,t)=>{var n=H();l(h(n),()=>C.Root,(e,t)=>{t(e,{type:`single`,value:55,disabled:!0,children:(e,t)=>{var n=V(),r=a(n);l(r,()=>C.Range,(e,t)=>{t(e,{})}),l(o(r,2),()=>C.Thumb,(e,t)=>{t(e,{index:0,"aria-label":`Disabled value`})}),_(e,n)},$$slots:{default:!0}})}),y(n),_(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6">
  <Slider.Root type="single" value={55} disabled>
    <Slider.Range />
    <Slider.Thumb index={0} aria-label="Disabled value" />
  </Slider.Root>
</div>`}}}),_(e,E),s()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;e((()=>{b(),E(),D(),f(),T(),A={title:`Slider`,component:C.Root},{Story:j}=w(A),M=d(`<!> <!>`,1),N=d(`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6"><!> <p class="mt-3 typo-label text-muted-foreground"> </p></div>`),P=d(`<!> <!>`,1),F=d(`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6"><!> <p class="mt-3 typo-label text-muted-foreground"> </p></div>`),I=d(`<!> <!>`,1),L=d(`<!> <!> <!>`,1),R=d(`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6"><!></div>`),z=d(`<!> <!>`,1),B=d(`<div class="flex h-80 w-40 items-center justify-center rounded-lg border-2 border-border bg-surface p-6"><!></div>`),V=d(`<!> <!>`,1),H=d(`<div class="max-w-md rounded-lg border-2 border-border bg-surface p-6"><!></div>`),U=d(`<!> <!> <!> <!> <!>`,1),k.__docgen={data:[],name:`slider.stories.svelte`},W=O(k,A),G=[`Single`,`Range`,`TicksAndLabels`,`Vertical`,`Disabled`],K={...W.Single,tags:[`svelte-csf-v5`]},q={...W.Range,tags:[`svelte-csf-v5`]},J={...W.TicksAndLabels,tags:[`svelte-csf-v5`]},Y={...W.Vertical,tags:[`svelte-csf-v5`]},X={...W.Disabled,tags:[`svelte-csf-v5`]}}))();export{X as Disabled,q as Range,K as Single,J as TicksAndLabels,Y as Vertical,G as __namedExportsOrder,A as default};