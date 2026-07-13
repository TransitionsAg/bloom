import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Gt as r,Mt as i,Pt as a,Qt as o,U as s,V as c,ct as l,f as u,ft as d,it as f,jt as p,ln as m,ot as h,st as g,un as _,vn as v,yt as y}from"./iframe-BFeAFGjO.js";import{Yt as b,an as x,n as S,on as C,r as w,t as T}from"./create-runtime-stories-CeLcMLNt.js";function E(e,l){t(l,!0);var u=B(),v=i(u);A(v,{name:`Default`,asChild:!0,children:(e,t)=>{var r=g();c(i(r),()=>b.Root,(e,t)=>{t(e,{type:`single`,value:`meaning`,class:`max-w-2xl`,children:(e,t)=>{var r=g();s(i(r),17,()=>O,e=>e.value,(e,t)=>{var r=g();c(i(r),()=>b.Item,(e,r)=>{r(e,{get value(){return y(t).value},children:(e,r)=>{var o=N(),s=i(o);c(s,()=>b.Header,(e,r)=>{r(e,{children:(e,r)=>{var o=g();c(i(o),()=>b.Trigger,(e,r)=>{r(e,{children:(e,r)=>{var o=M(),s=i(o),c=p(s,!0);_(s),D(a(s,2)),n(()=>f(c,y(t).title)),h(e,o)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})}),c(a(s,2),()=>b.Content,(e,r)=>{r(e,{children:(e,r)=>{m();var i=d();n(()=>f(i,y(t).content)),h(e,i)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})}),h(e,r)}),h(e,r)},$$slots:{default:!0}})}),h(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Accordion.Root type="single" value="meaning" class="max-w-2xl">
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.Header>
        <Accordion.Trigger>
          <span>{item.title}</span>
          {@render indicator()}
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content>{item.content}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>`}}});var x=a(v,2);A(x,{name:`Multiple`,asChild:!0,children:(e,t)=>{var r=g();c(i(r),()=>b.Root,(e,t)=>{t(e,{type:`multiple`,value:[`meaning`,`help`],class:`max-w-2xl`,children:(e,t)=>{var r=g();s(i(r),17,()=>O,e=>e.value,(e,t)=>{var r=g();c(i(r),()=>b.Item,(e,r)=>{r(e,{get value(){return y(t).value},children:(e,r)=>{var o=F(),s=i(o);c(s,()=>b.Header,(e,r)=>{r(e,{children:(e,r)=>{var o=g();c(i(o),()=>b.Trigger,(e,r)=>{r(e,{children:(e,r)=>{var o=P(),s=i(o),c=p(s,!0);_(s),D(a(s,2)),n(()=>f(c,y(t).title)),h(e,o)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})}),c(a(s,2),()=>b.Content,(e,r)=>{r(e,{children:(e,r)=>{m();var i=d();n(()=>f(i,y(t).content)),h(e,i)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})}),h(e,r)}),h(e,r)},$$slots:{default:!0}})}),h(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Accordion.Root type="multiple" value={["meaning", "help"]} class="max-w-2xl">
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.Header>
        <Accordion.Trigger>
          <span>{item.title}</span>
          {@render indicator()}
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content>{item.content}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>`}}});var S=a(x,2);A(S,{name:`Transparent`,asChild:!0,children:(e,t)=>{var r=g();c(i(r),()=>b.Root,(e,t)=>{t(e,{type:`single`,variant:`transparent`,value:`better`,class:`max-w-2xl`,children:(e,t)=>{var r=g();s(i(r),17,()=>O,e=>e.value,(e,t)=>{var r=g();c(i(r),()=>b.Item,(e,r)=>{r(e,{get value(){return y(t).value},children:(e,r)=>{var o=L(),s=i(o);c(s,()=>b.Header,(e,r)=>{r(e,{children:(e,r)=>{var o=g();c(i(o),()=>b.Trigger,(e,r)=>{r(e,{children:(e,r)=>{var o=I(),s=i(o),c=p(s,!0);_(s),D(a(s,2)),n(()=>f(c,y(t).title)),h(e,o)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})}),c(a(s,2),()=>b.Content,(e,r)=>{r(e,{children:(e,r)=>{m();var i=d();n(()=>f(i,y(t).content)),h(e,i)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})}),h(e,r)}),h(e,r)},$$slots:{default:!0}})}),h(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Accordion.Root type="single" variant="transparent" value="better" class="max-w-2xl">
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.Header>
        <Accordion.Trigger>
          <span>{item.title}</span>
          {@render indicator()}
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content>{item.content}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>`}}}),A(a(S,2),{name:`Disabled Item`,asChild:!0,children:(e,t)=>{var o=g();c(i(o),()=>b.Root,(e,t)=>{t(e,{type:`single`,value:`meaning`,class:`max-w-2xl`,children:(e,t)=>{var o=g();s(i(o),19,()=>O,e=>e.value,(e,t,o)=>{var s=g(),l=i(s);{let e=r(()=>y(o)===1);c(l,()=>b.Item,(r,o)=>{o(r,{get value(){return y(t).value},get disabled(){return y(e)},children:(e,r)=>{var o=z(),s=i(o);c(s,()=>b.Header,(e,r)=>{r(e,{children:(e,r)=>{var o=g();c(i(o),()=>b.Trigger,(e,r)=>{r(e,{children:(e,r)=>{var o=R(),s=i(o),c=p(s,!0);_(s),D(a(s,2)),n(()=>f(c,y(t).title)),h(e,o)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})}),c(a(s,2),()=>b.Content,(e,r)=>{r(e,{children:(e,r)=>{m();var i=d();n(()=>f(i,y(t).content)),h(e,i)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0}})})}h(e,s)}),h(e,o)},$$slots:{default:!0}})}),h(e,o)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Accordion.Root type="single" value="meaning" class="max-w-2xl">
  {#each items as item, index (item.value)}
    <Accordion.Item value={item.value} disabled={index === 1}>
      <Accordion.Header>
        <Accordion.Trigger>
          <span>{item.title}</span>
          {@render indicator()}
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content>{item.content}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>`}}}),h(e,u),o()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;e((()=>{v(),C(),w(),u(),S(),D=e=>{h(e,j())},O=[{value:`meaning`,title:`What is the meaning of life?`,content:`To become a better person, to help others, and to leave the world a better place than you found it.`},{value:`better`,title:`How do I become a better person?`,content:`Read books, listen to podcasts, and surround yourself with people who inspire you.`},{value:`help`,title:`What is the best way to help others?`,content:`Give them your time, attention, and love.`}],k={title:`Accordion`,component:b.Root},{Story:A}=x(k),j=l(`<span class="inline-flex size-8 items-center justify-center rounded bg-transparent transition-all hover:bg-muted-accent"><svg class="size-[18px]" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m5 7.5 5 5 5-5"></path></svg></span>`),M=l(`<span> </span> <!>`,1),N=l(`<!> <!>`,1),P=l(`<span> </span> <!>`,1),F=l(`<!> <!>`,1),I=l(`<span> </span> <!>`,1),L=l(`<!> <!>`,1),R=l(`<span> </span> <!>`,1),z=l(`<!> <!>`,1),B=l(`<!> <!> <!> <!>`,1),E.__docgen={data:[],name:`accordion.stories.svelte`},V=T(E,k),H=[`Default`,`Multiple`,`Transparent`,`DisabledItem`],U={...V.Default,tags:[`svelte-csf-v5`]},W={...V.Multiple,tags:[`svelte-csf-v5`]},G={...V.Transparent,tags:[`svelte-csf-v5`]},K={...V.DisabledItem,tags:[`svelte-csf-v5`]}}))();export{U as Default,K as DisabledItem,W as Multiple,G as Transparent,H as __namedExportsOrder,k as default};