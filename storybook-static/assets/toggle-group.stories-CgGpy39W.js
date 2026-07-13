import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,D as n,Et as r,Gt as i,Mt as a,Pt as o,Qt as s,U as c,V as l,ct as u,f as d,ft as f,it as p,jt as m,ln as h,lt as g,mn as _,ot as v,st as y,un as b,vn as x,yt as S}from"./iframe-BFeAFGjO.js";import{an as C,c as w,n as T,on as E,r as D,t as O}from"./create-runtime-stories-CeLcMLNt.js";function k(e,n){t(n,!0);var u=L(),d=a(u);M(d,{name:`Multiple`,asChild:!0,children:(e,t)=>{var n=y();l(a(n),()=>w.Root,(e,t)=>{t(e,{type:`multiple`,value:[`bold`],"aria-label":`Text formatting`,children:(e,t)=>{var n=y();c(a(n),17,()=>N,e=>e.value,(e,t)=>{var n=y();l(a(n),()=>w.Item,(e,n)=>{n(e,{get value(){return S(t).value},get"aria-label"(){return S(t).label},class:`px-0`,children:(e,n)=>{A(e,()=>S(t).icon)},$$slots:{default:!0}})}),v(e,n)}),v(e,n)},$$slots:{default:!0}})}),v(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ToggleGroup.Root type="multiple" value={["bold"]} aria-label="Text formatting">
  {#each formattingItems as item (item.value)}
    <ToggleGroup.Item value={item.value} aria-label={item.label} class="px-0">
      {@render icon(item.icon)}
    </ToggleGroup.Item>
  {/each}
</ToggleGroup.Root>`}}});var g=o(d,2);M(g,{name:`Single`,asChild:!0,children:(e,t)=>{var n=y();l(a(n),()=>w.Root,(e,t)=>{t(e,{type:`single`,value:`center`,"aria-label":`Text alignment`,children:(e,t)=>{var n=y();c(a(n),17,()=>P,e=>e.value,(e,t)=>{var n=y();l(a(n),()=>w.Item,(e,n)=>{n(e,{get value(){return S(t).value},children:(e,n)=>{h();var i=f();r(()=>p(i,S(t).label)),v(e,i)},$$slots:{default:!0}})}),v(e,n)}),v(e,n)},$$slots:{default:!0}})}),v(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ToggleGroup.Root type="single" value="center" aria-label="Text alignment">
  {#each alignmentItems as item (item.value)}
    <ToggleGroup.Item value={item.value}>{item.label}</ToggleGroup.Item>
  {/each}
</ToggleGroup.Root>`}}});var _=o(g,2);M(_,{name:`Vertical`,asChild:!0,children:(e,t)=>{var n=y();l(a(n),()=>w.Root,(e,t)=>{t(e,{type:`single`,value:`left`,orientation:`vertical`,"aria-label":`Panel alignment`,children:(e,t)=>{var n=y();c(a(n),17,()=>P,e=>e.value,(e,t)=>{var n=y();l(a(n),()=>w.Item,(e,n)=>{n(e,{get value(){return S(t).value},children:(e,n)=>{h();var i=f();r(()=>p(i,S(t).label)),v(e,i)},$$slots:{default:!0}})}),v(e,n)}),v(e,n)},$$slots:{default:!0}})}),v(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ToggleGroup.Root type="single" value="left" orientation="vertical" aria-label="Panel alignment">
  {#each alignmentItems as item (item.value)}
    <ToggleGroup.Item value={item.value}>{item.label}</ToggleGroup.Item>
  {/each}
</ToggleGroup.Root>`}}}),M(o(_,2),{name:`Disabled`,asChild:!0,children:(e,t)=>{var n=I(),s=m(n);l(s,()=>w.Root,(e,t)=>{t(e,{type:`multiple`,value:[`bold`],disabled:!0,"aria-label":`Disabled formatting`,children:(e,t)=>{var n=y();c(a(n),17,()=>N,e=>e.value,(e,t)=>{var n=y();l(a(n),()=>w.Item,(e,n)=>{n(e,{get value(){return S(t).value},get"aria-label"(){return S(t).label},class:`px-0`,children:(e,n)=>{A(e,()=>S(t).icon)},$$slots:{default:!0}})}),v(e,n)}),v(e,n)},$$slots:{default:!0}})}),l(o(s,2),()=>w.Root,(e,t)=>{t(e,{type:`single`,value:`center`,"aria-label":`Partially disabled alignment`,children:(e,t)=>{var n=y();c(a(n),19,()=>P,e=>e.value,(e,t,n)=>{var o=y(),s=a(o);{let e=i(()=>S(n)===2);l(s,()=>w.Item,(n,i)=>{i(n,{get value(){return S(t).value},get disabled(){return S(e)},children:(e,n)=>{h();var i=f();r(()=>p(i,S(t).label)),v(e,i)},$$slots:{default:!0}})})}v(e,o)}),v(e,n)},$$slots:{default:!0}})}),b(n),v(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex flex-wrap gap-4">
  <ToggleGroup.Root type="multiple" value={["bold"]} disabled aria-label="Disabled formatting">
    {#each formattingItems as item (item.value)}
      <ToggleGroup.Item value={item.value} aria-label={item.label} class="px-0">
        {@render icon(item.icon)}
      </ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>

  <ToggleGroup.Root type="single" value="center" aria-label="Partially disabled alignment">
    {#each alignmentItems as item, index (item.value)}
      <ToggleGroup.Item value={item.value} disabled={index === 2}>{item.label}</ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>
</div>`}}}),v(e,u),s()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U;e((()=>{x(),E(),D(),d(),T(),A=(e,t=_)=>{var i=F(),a=m(i);b(i),r(()=>n(a,`d`,t())),v(e,i)},j={title:`Toggle Group`,component:w.Root},{Story:M}=C(j),N=[{value:`bold`,label:`Bold`,icon:`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`},{value:`italic`,label:`Italic`,icon:`M10 5h6M8 19h6M13 5l-4 14`},{value:`underline`,label:`Underline`,icon:`M7 5v6a5 5 0 0 0 10 0V5M6 19h12`}],P=[{value:`left`,label:`Left`},{value:`center`,label:`Center`},{value:`right`,label:`Right`}],F=g(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path></path></svg>`),I=u(`<div class="flex flex-wrap gap-4"><!> <!></div>`),L=u(`<!> <!> <!> <!>`,1),k.__docgen={data:[],name:`toggle-group.stories.svelte`},R=O(k,j),z=[`Multiple`,`Single`,`Vertical`,`Disabled`],B={...R.Multiple,tags:[`svelte-csf-v5`]},V={...R.Single,tags:[`svelte-csf-v5`]},H={...R.Vertical,tags:[`svelte-csf-v5`]},U={...R.Disabled,tags:[`svelte-csf-v5`]}}))();export{U as Disabled,B as Multiple,V as Single,H as Vertical,z as __namedExportsOrder,j as default};