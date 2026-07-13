import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,It as r,J as i,Mt as a,Pt as o,Qt as s,U as c,V as l,ct as u,f as d,ft as f,it as p,ln as m,lt as h,ot as g,st as _,vn as v,yt as y}from"./iframe-BFeAFGjO.js";import{an as b,bt as x,n as S,on as C,r as w,t as ee}from"./create-runtime-stories-CeLcMLNt.js";function T(e,u){t(u,!0);let d=r([`search`,`filter`]),h=[{value:`list`,label:`List view`},{value:`grid`,label:`Grid view`},{value:`kanban`,label:`Kanban view`}],v=[{value:`search`,label:`Search`},{value:`filter`,label:`Filter`},{value:`sort`,label:`Sort`}];var b=X(),S=a(b);A(S,{name:`Default`,asChild:!0,children:(e,t)=>{var n=_();l(a(n),()=>x.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=F(),r=a(n);l(r,()=>x.Trigger,(e,t)=>{t(e,{class:`flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption`,children:(e,t)=>{m(),g(e,f(`Right-click here`))},$$slots:{default:!0}})}),l(o(r,2),()=>x.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=_();l(a(n),()=>x.Content,(e,t)=>{t(e,{children:(e,t)=>{var n=P(),r=a(n);l(r,()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`New transition`))},$$slots:{default:!0}})});var i=o(r,2);l(i,()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`Open workspace`))},$$slots:{default:!0}})});var s=o(i,2);l(s,()=>x.Item,(e,t)=>{t(e,{disabled:!0,children:(e,t)=>{m(),g(e,f(`Import legacy plan`))},$$slots:{default:!0}})});var c=o(s,2);l(c,()=>x.Separator,(e,t)=>{t(e,{})}),l(o(c,2),()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`Share workspace`))},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption"
  >
    Right-click here
  </ContextMenu.Trigger>
  <ContextMenu.Portal>
    <ContextMenu.Content>
      <ContextMenu.Item>New transition</ContextMenu.Item>
      <ContextMenu.Item>Open workspace</ContextMenu.Item>
      <ContextMenu.Item disabled>Import legacy plan</ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item>Share workspace</ContextMenu.Item>
    </ContextMenu.Content>
  </ContextMenu.Portal>
</ContextMenu.Root>`}}});var C=o(S,2);A(C,{name:`WithRadioGroup`,asChild:!0,children:(e,t)=>{var r=_();l(a(r),()=>x.Root,(e,t)=>{t(e,{children:(e,t)=>{var r=R(),s=a(r);l(s,()=>x.Trigger,(e,t)=>{t(e,{class:`flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption`,children:(e,t)=>{m(),g(e,f(`Right-click for layout options`))},$$slots:{default:!0}})}),l(o(s,2),()=>x.Portal,(e,t)=>{t(e,{children:(e,t)=>{var r=_();l(a(r),()=>x.Content,(e,t)=>{t(e,{class:`w-56`,children:(e,t)=>{var r=_();l(a(r),()=>x.Group,(e,t)=>{t(e,{children:(e,t)=>{var r=L(),s=a(r);l(s,()=>x.GroupHeading,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`Layout`))},$$slots:{default:!0}})}),l(o(s,2),()=>x.RadioGroup,(e,t)=>{t(e,{value:`list`,children:(e,t)=>{var r=_();c(a(r),17,()=>h,e=>e.value,(e,t)=>{var r=_(),s=a(r);{let e=(e,r)=>{let s=()=>r?.().checked;m();var c=I(),l=a(c),u=o(l),d=e=>{O(e)};i(u,e=>{s()&&e(d)}),n(()=>p(l,`${y(t).label??``} `)),g(e,c)};l(s,()=>x.RadioItem,(n,r)=>{r(n,{get value(){return y(t).value},children:e,$$slots:{default:!0}})})}g(e,r)}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption"
  >
    Right-click for layout options
  </ContextMenu.Trigger>
  <ContextMenu.Portal>
    <ContextMenu.Content class="w-56">
      <ContextMenu.Group>
        <ContextMenu.GroupHeading>Layout</ContextMenu.GroupHeading>
        <ContextMenu.RadioGroup value={selectedLayout}>
          {#each layouts as layout (layout.value)}
            <ContextMenu.RadioItem value={layout.value}>
              {#snippet children({ checked })}
                {layout.label}
                {#if checked}
                  {@render Dot()}
                {/if}
              {/snippet}
            </ContextMenu.RadioItem>
          {/each}
        </ContextMenu.RadioGroup>
      </ContextMenu.Group>
    </ContextMenu.Content>
  </ContextMenu.Portal>
</ContextMenu.Root>`}}});var w=o(C,2);A(w,{name:`WithCheckboxGroup`,asChild:!0,children:(e,t)=>{var r=_();l(a(r),()=>x.Root,(e,t)=>{t(e,{children:(e,t)=>{var r=V(),s=a(r);l(s,()=>x.Trigger,(e,t)=>{t(e,{class:`flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption`,children:(e,t)=>{m(),g(e,f(`Right-click for tools`))},$$slots:{default:!0}})}),l(o(s,2),()=>x.Portal,(e,t)=>{t(e,{children:(e,t)=>{var r=_();l(a(r),()=>x.Content,(e,t)=>{t(e,{class:`w-56`,children:(e,t)=>{var r=_();l(a(r),()=>x.Group,(e,t)=>{t(e,{children:(e,t)=>{var r=B(),s=a(r);l(s,()=>x.GroupHeading,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`Tools`))},$$slots:{default:!0}})}),l(o(s,2),()=>x.CheckboxGroup,(e,t)=>{t(e,{get value(){return d},children:(e,t)=>{var r=_();c(a(r),17,()=>v,e=>e.value,(e,t)=>{var r=_(),s=a(r);{let e=(e,r)=>{let s=()=>r?.().checked;m();var c=z(),l=a(c),u=o(l),d=e=>{E(e)};i(u,e=>{s()&&e(d)}),n(()=>p(l,`${y(t).label??``} `)),g(e,c)};l(s,()=>x.CheckboxItem,(n,r)=>{r(n,{get value(){return y(t).value},children:e,$$slots:{default:!0}})})}g(e,r)}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0}})}),g(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption"
  >
    Right-click for tools
  </ContextMenu.Trigger>
  <ContextMenu.Portal>
    <ContextMenu.Content class="w-56">
      <ContextMenu.Group>
        <ContextMenu.GroupHeading>Tools</ContextMenu.GroupHeading>
        <ContextMenu.CheckboxGroup value={checkedTools}>
          {#each toolOptions as option (option.value)}
            <ContextMenu.CheckboxItem value={option.value}>
              {#snippet children({ checked })}
                {option.label}
                {#if checked}
                  {@render Checkmark()}
                {/if}
              {/snippet}
            </ContextMenu.CheckboxItem>
          {/each}
        </ContextMenu.CheckboxGroup>
      </ContextMenu.Group>
    </ContextMenu.Content>
  </ContextMenu.Portal>
</ContextMenu.Root>`}}}),A(o(w,2),{name:`WithSubMenu`,asChild:!0,children:(e,t)=>{var n=_();l(a(n),()=>x.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=Y(),r=a(n);l(r,()=>x.Trigger,(e,t)=>{t(e,{class:`flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption`,children:(e,t)=>{m(),g(e,f(`Right-click for nested menu`))},$$slots:{default:!0}})}),l(o(r,2),()=>x.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=_();l(a(n),()=>x.Content,(e,t)=>{t(e,{class:`w-48`,children:(e,t)=>{var n=J(),r=a(n);l(r,()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`New transition`))},$$slots:{default:!0}})});var i=o(r,2);l(i,()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`Open workspace`))},$$slots:{default:!0}})});var s=o(i,2);l(s,()=>x.Separator,(e,t)=>{t(e,{})});var c=o(s,2);l(c,()=>x.Sub,(e,t)=>{t(e,{children:(e,t)=>{var n=W(),r=a(n);l(r,()=>x.SubTrigger,(e,t)=>{t(e,{children:(e,t)=>{m();var n=H();D(o(a(n))),g(e,n)},$$slots:{default:!0}})}),l(o(r,2),()=>x.SubContent,(e,t)=>{t(e,{sideOffset:8,children:(e,t)=>{var n=U(),r=a(n);l(r,()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`PDF summary`))},$$slots:{default:!0}})});var i=o(r,2);l(i,()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`CSV milestones`))},$$slots:{default:!0}})}),l(o(i,2),()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`JSON archive`))},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),l(o(c,2),()=>x.Sub,(e,t)=>{t(e,{children:(e,t)=>{var n=q(),r=a(n);l(r,()=>x.SubTrigger,(e,t)=>{t(e,{children:(e,t)=>{m();var n=G();D(o(a(n))),g(e,n)},$$slots:{default:!0}})}),l(o(r,2),()=>x.SubContent,(e,t)=>{t(e,{sideOffset:8,children:(e,t)=>{var n=K(),r=a(n);l(r,()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`Copy link`))},$$slots:{default:!0}})}),l(o(r,2),()=>x.Item,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,f(`Manage access`))},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-border typo-caption"
  >
    Right-click for nested menu
  </ContextMenu.Trigger>
  <ContextMenu.Portal>
    <ContextMenu.Content class="w-48">
      <ContextMenu.Item>New transition</ContextMenu.Item>
      <ContextMenu.Item>Open workspace</ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Sub>
        <ContextMenu.SubTrigger>
          Export
          {@render ChevronRight()}
        </ContextMenu.SubTrigger>
        <ContextMenu.SubContent sideOffset={8}>
          <ContextMenu.Item>PDF summary</ContextMenu.Item>
          <ContextMenu.Item>CSV milestones</ContextMenu.Item>
          <ContextMenu.Item>JSON archive</ContextMenu.Item>
        </ContextMenu.SubContent>
      </ContextMenu.Sub>
      <ContextMenu.Sub>
        <ContextMenu.SubTrigger>
          Sharing
          {@render ChevronRight()}
        </ContextMenu.SubTrigger>
        <ContextMenu.SubContent sideOffset={8}>
          <ContextMenu.Item>Copy link</ContextMenu.Item>
          <ContextMenu.Item>Manage access</ContextMenu.Item>
        </ContextMenu.SubContent>
      </ContextMenu.Sub>
    </ContextMenu.Content>
  </ContextMenu.Portal>
</ContextMenu.Root>`}}}),g(e,b),s()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,te,ne,re;e((()=>{v(),C(),w(),d(),S(),E=e=>{g(e,j())},D=e=>{g(e,M())},O=e=>{g(e,N())},k={title:`ContextMenu`,component:x.Root},{Story:A}=b(k),j=h(`<svg class="ml-auto size-4" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13.3 4.1 6.2 11.2 2.7 7.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),M=h(`<svg class="ml-auto size-4" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),N=h(`<svg class="ml-auto size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="3" fill="currentColor"></circle></svg>`),P=u(`<!> <!> <!> <!> <!>`,1),F=u(`<!> <!>`,1),I=u(` <!>`,1),L=u(`<!> <!>`,1),R=u(`<!> <!>`,1),z=u(` <!>`,1),B=u(`<!> <!>`,1),V=u(`<!> <!>`,1),H=u(`Export <!>`,1),U=u(`<!> <!> <!>`,1),W=u(`<!> <!>`,1),G=u(`Sharing <!>`,1),K=u(`<!> <!>`,1),q=u(`<!> <!>`,1),J=u(`<!> <!> <!> <!> <!>`,1),Y=u(`<!> <!>`,1),X=u(`<!> <!> <!> <!>`,1),T.__docgen={data:[],name:`context-menu.stories.svelte`},Z=ee(T,k),Q=[`Default`,`WithRadioGroup`,`WithCheckboxGroup`,`WithSubMenu`],$={...Z.Default,tags:[`svelte-csf-v5`]},te={...Z.WithRadioGroup,tags:[`svelte-csf-v5`]},ne={...Z.WithCheckboxGroup,tags:[`svelte-csf-v5`]},re={...Z.WithSubMenu,tags:[`svelte-csf-v5`]}}))();export{$ as Default,ne as WithCheckboxGroup,te as WithRadioGroup,re as WithSubMenu,Q as __namedExportsOrder,k as default};