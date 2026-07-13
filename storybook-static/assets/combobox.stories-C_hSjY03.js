import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Gt as r,J as i,Mt as a,Pt as o,Qt as s,U as c,V as l,Vt as u,ct as d,f,ft as p,it as m,jt as h,ln as g,lt as _,ot as v,st as y,un as b,vn as x,yt as S,zt as C}from"./iframe-BFeAFGjO.js";import{an as w,n as T,on as ee,r as te,t as E,wt as D}from"./create-runtime-stories-CeLcMLNt.js";function O(e,d){t(d,!0);let f=u(``),_=r(()=>S(f)===``?N:N.filter(e=>e.label.toLowerCase().includes(S(f).toLowerCase()))),x=r(()=>[`Practice`,`Tools`,`Focus`].map(e=>({group:e,items:S(_).filter(t=>t.group===e)})).filter(e=>e.items.length>0));var w=Y(),T=a(w);F(T,{name:`Default`,asChild:!0,children:(e,t)=>{var r=K();l(h(r),()=>D.Root,(e,t)=>{t(e,{type:`single`,name:`discipline`,onOpenChangeComplete:e=>{e||C(f,``)},children:(e,t)=>{var r=G(),s=a(r),u=h(s);l(u,()=>D.Input,(e,t)=>{t(e,{class:`pr-12`,placeholder:`Choose a discipline`,"aria-label":`Choose a discipline`,oninput:e=>C(f,e.currentTarget.value,!0)})}),l(o(u,2),()=>D.Trigger,(e,t)=>{t(e,{class:`absolute right-1 top-1/2 -translate-y-1/2`,"aria-label":`Open list`,children:(e,t)=>{k(e)},$$slots:{default:!0}})}),b(s),l(o(s,2),()=>D.Portal,(e,t)=>{t(e,{children:(e,t)=>{var r=y();l(a(r),()=>D.Content,(e,t)=>{t(e,{sideOffset:8,children:(e,t)=>{var r=W(),s=a(r);l(s,()=>D.ScrollUpButton,(e,t)=>{t(e,{children:(e,t)=>{j(e)},$$slots:{default:!0}})});var u=o(s,2);l(u,()=>D.Viewport,(e,t)=>{t(e,{children:(e,t)=>{var r=y();c(a(r),17,()=>S(x),e=>e.group,(e,t)=>{var r=y();l(a(r),()=>D.Group,(e,r)=>{r(e,{children:(e,r)=>{var s=H(),u=a(s);l(u,()=>D.GroupHeading,(e,r)=>{r(e,{children:(e,r)=>{g();var i=p();n(()=>m(i,S(t).group)),v(e,i)},$$slots:{default:!0}})}),c(o(u,2),17,()=>S(t).items,e=>e.value,(e,t)=>{var r=y(),s=a(r);{let e=(e,r)=>{let s=()=>r?.().selected;var c=V(),l=a(c),u=h(l,!0);b(l);var d=o(l,2),f=e=>{var t=B();A(h(t)),b(t),v(e,t)};i(d,e=>{s()&&e(f)}),n(()=>m(u,S(t).label)),v(e,c)};l(s,()=>D.Item,(n,r)=>{r(n,{get value(){return S(t).value},get label(){return S(t).label},children:e,$$slots:{default:!0}})})}v(e,r)}),v(e,s)},$$slots:{default:!0}})}),v(e,r)},e=>{v(e,U())}),v(e,r)},$$slots:{default:!0}})}),l(o(u,2),()=>D.ScrollDownButton,(e,t)=>{t(e,{children:(e,t)=>{M(e)},$$slots:{default:!0}})}),v(e,r)},$$slots:{default:!0}})}),v(e,r)},$$slots:{default:!0}})}),v(e,r)},$$slots:{default:!0}})}),b(r),v(e,r)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="w-full max-w-sm rounded-lg border-2 border-border bg-background p-5">
  <Combobox.Root
    type="single"
    name="discipline"
    onOpenChangeComplete={(open) => {
      if (!open) searchValue = ""
    }}
  >
    <div class="relative">
      <Combobox.Input
        class="pr-12"
        placeholder="Choose a discipline"
        aria-label="Choose a discipline"
        oninput={(event) => (searchValue = event.currentTarget.value)}
      />
      <Combobox.Trigger class="absolute right-1 top-1/2 -translate-y-1/2" aria-label="Open list">
        {@render chevron()}
      </Combobox.Trigger>
    </div>

    <Combobox.Portal>
      <Combobox.Content sideOffset={8}>
        <Combobox.ScrollUpButton>
          {@render arrowUp()}
        </Combobox.ScrollUpButton>
        <Combobox.Viewport>
          {#each groupedItems as section (section.group)}
            <Combobox.Group>
              <Combobox.GroupHeading>{section.group}</Combobox.GroupHeading>
              {#each section.items as item (item.value)}
                <Combobox.Item value={item.value} label={item.label}>
                  {#snippet children({ selected })}
                    <span>{item.label}</span>
                    {#if selected}
                      <span class="ml-auto text-primary">{@render checkmark()}</span>
                    {/if}
                  {/snippet}
                </Combobox.Item>
              {/each}
            </Combobox.Group>
          {:else}
            <span class="block px-3 py-4 typo-caption">No results found.</span>
          {/each}
        </Combobox.Viewport>
        <Combobox.ScrollDownButton>
          {@render arrowDown()}
        </Combobox.ScrollDownButton>
      </Combobox.Content>
    </Combobox.Portal>
  </Combobox.Root>
</div>`}}}),F(o(T,2),{name:`Disabled`,asChild:!0,children:(e,t)=>{var n=J();l(h(n),()=>D.Root,(e,t)=>{t(e,{type:`single`,children:(e,t)=>{var n=q(),r=h(n);l(r,()=>D.Input,(e,t)=>{t(e,{disabled:!0,placeholder:`Disabled combobox`,"aria-label":`Disabled combobox`})}),l(o(r,2),()=>D.Trigger,(e,t)=>{t(e,{disabled:!0,class:`absolute right-1 top-1/2 -translate-y-1/2`,"aria-label":`Open list`,children:(e,t)=>{k(e)},$$slots:{default:!0}})}),b(n),v(e,n)},$$slots:{default:!0}})}),b(n),v(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="w-full max-w-sm">
  <Combobox.Root type="single">
    <div class="relative">
      <Combobox.Input disabled placeholder="Disabled combobox" aria-label="Disabled combobox" />
      <Combobox.Trigger disabled class="absolute right-1 top-1/2 -translate-y-1/2" aria-label="Open list">
        {@render chevron()}
      </Combobox.Trigger>
    </div>
  </Combobox.Root>
</div>`}}}),v(e,w),s()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{x(),ee(),te(),f(),T(),k=e=>{v(e,I())},A=e=>{v(e,L())},j=e=>{v(e,R())},M=e=>{v(e,z())},N=[{value:`design-systems`,label:`Design systems`,group:`Practice`},{value:`interaction`,label:`Interaction design`,group:`Practice`},{value:`research`,label:`User research`,group:`Practice`},{value:`svelte`,label:`Svelte`,group:`Tools`},{value:`typescript`,label:`TypeScript`,group:`Tools`},{value:`storybook`,label:`Storybook`,group:`Tools`},{value:`accessibility`,label:`Accessibility`,group:`Focus`},{value:`performance`,label:`Performance`,group:`Focus`}],P={title:`Combobox`,component:D.Root},{Story:F}=w(P),I=_(`<svg class="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m6 8 4 4 4-4"></path></svg>`),L=_(`<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m4 10 4 4 8-8"></path></svg>`),R=_(`<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m6 12 4-4 4 4"></path></svg>`),z=_(`<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m6 8 4 4 4-4"></path></svg>`),B=d(`<span class="ml-auto text-primary"><!></span>`),V=d(`<span> </span> <!>`,1),H=d(`<!> <!>`,1),U=d(`<span class="block px-3 py-4 typo-caption">No results found.</span>`),W=d(`<!> <!> <!>`,1),G=d(`<div class="relative"><!> <!></div> <!>`,1),K=d(`<div class="w-full max-w-sm rounded-lg border-2 border-border bg-background p-5"><!></div>`),q=d(`<div class="relative"><!> <!></div>`),J=d(`<div class="w-full max-w-sm"><!></div>`),Y=d(`<!> <!>`,1),O.__docgen={data:[],name:`combobox.stories.svelte`},X=E(O,P),Z=[`Default`,`Disabled`],Q={...X.Default,tags:[`svelte-csf-v5`]},$={...X.Disabled,tags:[`svelte-csf-v5`]}}))();export{Q as Default,$ as Disabled,Z as __namedExportsOrder,P as default};