import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,D as n,Et as r,Mt as i,Pt as a,Qt as o,U as s,V as c,ct as l,f as u,ft as d,jt as f,ln as p,lt as m,mn as h,ot as g,st as _,un as v,vn as y,yt as b}from"./iframe-BFeAFGjO.js";import{an as x,n as S,o as C,on as w,r as T,t as E}from"./create-runtime-stories-CeLcMLNt.js";function D(e,n){t(n,!0);var r=B(),l=i(r);A(l,{name:`Default`,asChild:!0,children:(e,t)=>{var n=_();c(i(n),()=>C.Root,(e,t)=>{t(e,{"aria-label":`Document controls`,children:(e,t)=>{var n=F(),r=i(n);c(r,()=>C.Group,(e,t)=>{t(e,{type:`multiple`,value:[`bold`],"aria-label":`Text formatting`,children:(e,t)=>{var n=_();s(i(n),17,()=>j,e=>e.value,(e,t)=>{var n=_();c(i(n),()=>C.GroupItem,(e,n)=>{n(e,{get value(){return b(t).value},get"aria-label"(){return b(t).label},class:`px-0`,children:(e,n)=>{O(e,()=>b(t).icon)},$$slots:{default:!0}})}),g(e,n)}),g(e,n)},$$slots:{default:!0}})});var o=a(r,2);c(o,()=>C.Separator,(e,t)=>{t(e,{})});var l=a(o,2);c(l,()=>C.Group,(e,t)=>{t(e,{type:`single`,value:`left`,"aria-label":`Text alignment`,children:(e,t)=>{var n=_();s(i(n),17,()=>M,e=>e.value,(e,t)=>{var n=_();c(i(n),()=>C.GroupItem,(e,n)=>{n(e,{get value(){return b(t).value},get"aria-label"(){return b(t).label},class:`px-0`,children:(e,n)=>{O(e,()=>b(t).icon)},$$slots:{default:!0}})}),g(e,n)}),g(e,n)},$$slots:{default:!0}})});var u=a(l,2);c(u,()=>C.Separator,(e,t)=>{t(e,{})}),c(a(u,2),()=>C.Button,(e,t)=>{t(e,{children:(e,t)=>{var n=P();p(),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Toolbar.Root aria-label="Document controls">
  <Toolbar.Group type="multiple" value={["bold"]} aria-label="Text formatting">
    {#each formattingItems as item (item.value)}
      <Toolbar.GroupItem value={item.value} aria-label={item.label} class="px-0">
        {@render icon(item.icon)}
      </Toolbar.GroupItem>
    {/each}
  </Toolbar.Group>

  <Toolbar.Separator />

  <Toolbar.Group type="single" value="left" aria-label="Text alignment">
    {#each alignmentItems as item (item.value)}
      <Toolbar.GroupItem value={item.value} aria-label={item.label} class="px-0">
        {@render icon(item.icon)}
      </Toolbar.GroupItem>
    {/each}
  </Toolbar.Group>

  <Toolbar.Separator />

  <Toolbar.Button>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z" />
      <path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z" />
    </svg>
    Ask AI
  </Toolbar.Button>
</Toolbar.Root>`}}});var u=a(l,2);A(u,{name:`Vertical`,asChild:!0,children:(e,t)=>{var n=_();c(i(n),()=>C.Root,(e,t)=>{t(e,{orientation:`vertical`,"aria-label":`Editing controls`,children:(e,t)=>{var n=R(),r=i(n);c(r,()=>C.Group,(e,t)=>{t(e,{type:`multiple`,value:[`italic`],"aria-label":`Text formatting`,class:`flex-col items-stretch`,children:(e,t)=>{var n=_();s(i(n),17,()=>j,e=>e.value,(e,t)=>{var n=_();c(i(n),()=>C.GroupItem,(e,n)=>{n(e,{get value(){return b(t).value},get"aria-label"(){return b(t).label},class:`px-0`,children:(e,n)=>{O(e,()=>b(t).icon)},$$slots:{default:!0}})}),g(e,n)}),g(e,n)},$$slots:{default:!0}})});var o=a(r,2);c(o,()=>C.Button,(e,t)=>{t(e,{"aria-label":`Insert sparkle`,class:`px-0`,children:(e,t)=>{g(e,I())},$$slots:{default:!0}})}),c(a(o,2),()=>C.Link,(e,t)=>{t(e,{href:`https://www.bits-ui.com/docs/components/toolbar`,"aria-label":`Toolbar docs`,class:`px-0`,children:(e,t)=>{g(e,L())},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Toolbar.Root orientation="vertical" aria-label="Editing controls">
  <Toolbar.Group type="multiple" value={["italic"]} aria-label="Text formatting" class="flex-col items-stretch">
    {#each formattingItems as item (item.value)}
      <Toolbar.GroupItem value={item.value} aria-label={item.label} class="px-0">
        {@render icon(item.icon)}
      </Toolbar.GroupItem>
    {/each}
  </Toolbar.Group>
  <Toolbar.Button aria-label="Insert sparkle" class="px-0">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z" />
    </svg>
  </Toolbar.Button>
  <Toolbar.Link href="https://www.bits-ui.com/docs/components/toolbar" aria-label="Toolbar docs" class="px-0">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M14 3h7v7" />
      <path d="M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  </Toolbar.Link>
</Toolbar.Root>`}}}),A(a(u,2),{name:`Disabled`,asChild:!0,children:(e,t)=>{var n=_();c(i(n),()=>C.Root,(e,t)=>{t(e,{"aria-label":`Disabled editing controls`,children:(e,t)=>{var n=z(),r=i(n);c(r,()=>C.Group,(e,t)=>{t(e,{type:`multiple`,value:[`bold`],disabled:!0,"aria-label":`Disabled formatting`,children:(e,t)=>{var n=_();s(i(n),17,()=>j,e=>e.value,(e,t)=>{var n=_();c(i(n),()=>C.GroupItem,(e,n)=>{n(e,{get value(){return b(t).value},get"aria-label"(){return b(t).label},class:`px-0`,children:(e,n)=>{O(e,()=>b(t).icon)},$$slots:{default:!0}})}),g(e,n)}),g(e,n)},$$slots:{default:!0}})});var o=a(r,2);c(o,()=>C.Separator,(e,t)=>{t(e,{})}),c(a(o,2),()=>C.Button,(e,t)=>{t(e,{disabled:!0,children:(e,t)=>{p(),g(e,d(`Publish`))},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Toolbar.Root aria-label="Disabled editing controls">
  <Toolbar.Group type="multiple" value={["bold"]} disabled aria-label="Disabled formatting">
    {#each formattingItems as item (item.value)}
      <Toolbar.GroupItem value={item.value} aria-label={item.label} class="px-0">
        {@render icon(item.icon)}
      </Toolbar.GroupItem>
    {/each}
  </Toolbar.Group>

  <Toolbar.Separator />

  <Toolbar.Button disabled>Publish</Toolbar.Button>
</Toolbar.Root>`}}}),g(e,r),o()}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;e((()=>{y(),w(),T(),u(),S(),O=(e,t=h)=>{var i=N(),a=f(i);v(i),r(()=>n(a,`d`,t())),g(e,i)},k={title:`Toolbar`,component:C.Root},{Story:A}=x(k),j=[{value:`bold`,label:`Bold`,icon:`M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a3 3 0 0 1 0 6H7z`},{value:`italic`,label:`Italic`,icon:`M10 5h6M8 19h6M13 5l-4 14`},{value:`underline`,label:`Underline`,icon:`M7 5v6a5 5 0 0 0 10 0V5M6 19h12`}],M=[{value:`left`,label:`Align left`,icon:`M4 6h16M4 12h10M4 18h16`},{value:`center`,label:`Align center`,icon:`M4 6h16M7 12h10M4 18h16`},{value:`right`,label:`Align right`,icon:`M4 6h16M10 12h10M4 18h16`}],N=m(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path></path></svg>`),P=m(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"></path><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"></path></svg> Ask AI`,1),F=l(`<!> <!> <!> <!> <!>`,1),I=m(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"></path></svg>`),L=m(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3h7v7"></path><path d="M10 14 21 3"></path><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path></svg>`),R=l(`<!> <!> <!>`,1),z=l(`<!> <!> <!>`,1),B=l(`<!> <!> <!>`,1),D.__docgen={data:[],name:`toolbar.stories.svelte`},V=E(D,k),H=[`Default`,`Vertical`,`Disabled`],U={...V.Default,tags:[`svelte-csf-v5`]},W={...V.Vertical,tags:[`svelte-csf-v5`]},G={...V.Disabled,tags:[`svelte-csf-v5`]}}))();export{U as Default,G as Disabled,W as Vertical,H as __namedExportsOrder,k as default};