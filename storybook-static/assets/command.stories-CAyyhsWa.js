import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Mt as r,Pt as i,Qt as a,U as o,V as s,ct as c,f as l,ft as u,it as d,jt as f,ln as p,ot as m,st as h,un as g,vn as _,yt as v}from"./iframe-BFeAFGjO.js";import{St as y,an as b,n as x,on as S,r as C,t as w}from"./create-runtime-stories-CeLcMLNt.js";function T(e,c){t(c,!0),k(e,{name:`Default`,asChild:!0,children:(e,t)=>{var a=B();s(i(f(a),2),()=>y.Root,(e,t)=>{t(e,{value:`open-board`,children:(e,t)=>{var a=z(),c=r(a);s(c,()=>y.Input,(e,t)=>{t(e,{placeholder:`Search commands...`})}),s(i(c,2),()=>y.List,(e,t)=>{t(e,{children:(e,t)=>{var a=h();s(r(a),()=>y.Viewport,(e,t)=>{t(e,{children:(e,t)=>{var a=R(),c=r(a);s(c,()=>y.Empty,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,u(`No matching command found.`))},$$slots:{default:!0}})});var l=i(c,2);s(l,()=>y.Group,(e,t)=>{t(e,{children:(e,t)=>{var a=j(),c=r(a);s(c,()=>y.GroupHeading,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,u(`Suggestions`))},$$slots:{default:!0}})}),s(i(c,2),()=>y.GroupItems,(e,t)=>{t(e,{children:(e,t)=>{var a=h();o(r(a),17,()=>E,e=>e.value,(e,t)=>{var a=h();s(r(a),()=>y.Item,(e,a)=>{a(e,{get value(){return v(t).value},get keywords(){return v(t).keywords},children:(e,a)=>{var o=A(),s=r(o),c=f(s,!0);g(s);var l=i(s,2),u=f(l),p=f(u,!0);g(u);var h=i(u,2),_=f(h,!0);g(h),g(l),n(()=>{d(c,v(t).shortcut),d(p,v(t).label),d(_,v(t).detail)}),m(e,o)},$$slots:{default:!0}})}),m(e,a)}),m(e,a)},$$slots:{default:!0}})}),m(e,a)},$$slots:{default:!0}})});var _=i(l,2);s(_,()=>y.Separator,(e,t)=>{t(e,{})});var b=i(_,2);s(b,()=>y.Group,(e,t)=>{t(e,{children:(e,t)=>{var a=N(),c=r(a);s(c,()=>y.GroupHeading,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,u(`Records`))},$$slots:{default:!0}})}),s(i(c,2),()=>y.GroupItems,(e,t)=>{t(e,{children:(e,t)=>{var a=h();o(r(a),17,()=>D,e=>e.value,(e,t)=>{var a=h();s(r(a),()=>y.Item,(e,a)=>{a(e,{get value(){return v(t).value},get keywords(){return v(t).keywords},children:(e,a)=>{var o=M(),s=i(r(o),2),c=f(s),l=f(c,!0);g(c);var u=i(c,2),p=f(u,!0);g(u),g(s),n(()=>{d(l,v(t).label),d(p,v(t).detail)}),m(e,o)},$$slots:{default:!0}})}),m(e,a)}),m(e,a)},$$slots:{default:!0}})}),m(e,a)},$$slots:{default:!0}})});var x=i(b,2);s(x,()=>y.Separator,(e,t)=>{t(e,{})}),s(i(x,2),()=>y.Group,(e,t)=>{t(e,{children:(e,t)=>{var n=L(),a=r(n);s(a,()=>y.GroupHeading,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,u(`Links`))},$$slots:{default:!0}})}),s(i(a,2),()=>y.GroupItems,(e,t)=>{t(e,{children:(e,t)=>{var n=I(),a=r(n);s(a,()=>y.LinkItem,(e,t)=>{t(e,{href:`#docs`,value:`docs`,keywords:[`help`,`reference`],children:(e,t)=>{var n=P();p(2),m(e,n)},$$slots:{default:!0}})}),s(i(a,2),()=>y.Item,(e,t)=>{t(e,{value:`archive`,disabled:!0,children:(e,t)=>{var n=F();p(2),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,a)},$$slots:{default:!0}})}),m(e,a)},$$slots:{default:!0}})}),m(e,a)},$$slots:{default:!0}})}),g(a),m(e,a)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex w-full max-w-xl flex-col gap-3">
  <div class="flex items-end justify-between gap-4">
    <div>
      <p class="typo-sm text-foreground">Command palette</p>
      <p class="typo-label text-muted-foreground">Search actions, records, and links.</p>
    </div>
    <kbd class="rounded border border-border bg-background px-2 py-1 text-xs font-medium text-caption">Ctrl K</kbd>
  </div>

  <Command.Root value="open-board">
    <Command.Input placeholder="Search commands..." />
    <Command.List>
      <Command.Viewport>
        <Command.Empty>No matching command found.</Command.Empty>

        <Command.Group>
          <Command.GroupHeading>Suggestions</Command.GroupHeading>
          <Command.GroupItems>
            {#each suggestions as item (item.value)}
              <Command.Item value={item.value} keywords={item.keywords}>
                <span class="flex size-7 items-center justify-center rounded bg-muted typo-xs text-foreground">
                  {item.shortcut}
                </span>
                <span class="flex min-w-0 flex-1 flex-col">
                  <span class="truncate font-medium">{item.label}</span>
                  <span class="truncate text-xs font-medium text-muted-foreground">{item.detail}</span>
                </span>
              </Command.Item>
            {/each}
          </Command.GroupItems>
        </Command.Group>

        <Command.Separator />

        <Command.Group>
          <Command.GroupHeading>Records</Command.GroupHeading>
          <Command.GroupItems>
            {#each records as item (item.value)}
              <Command.Item value={item.value} keywords={item.keywords}>
                <span class="size-2 rounded bg-primary"></span>
                <span class="flex min-w-0 flex-1 items-center justify-between gap-4">
                  <span class="truncate font-medium">{item.label}</span>
                  <span class="shrink-0 text-xs font-medium text-muted-foreground">{item.detail}</span>
                </span>
              </Command.Item>
            {/each}
          </Command.GroupItems>
        </Command.Group>

        <Command.Separator />

        <Command.Group>
          <Command.GroupHeading>Links</Command.GroupHeading>
          <Command.GroupItems>
            <Command.LinkItem href="#docs" value="docs" keywords={["help", "reference"]}>
              <span class="size-2 rounded bg-secondary"></span>
              <span class="flex flex-1 items-center justify-between gap-4">
                <span class="font-medium">Open documentation</span>
                <span class="text-xs font-medium text-muted-foreground">Link</span>
              </span>
            </Command.LinkItem>
            <Command.Item value="archive" disabled>
              <span class="size-2 rounded bg-disabled"></span>
              <span class="flex flex-1 items-center justify-between gap-4">
                <span class="font-medium">Archive workspace</span>
                <span class="text-xs font-medium text-muted-foreground">Disabled</span>
              </span>
            </Command.Item>
          </Command.GroupItems>
        </Command.Group>
      </Command.Viewport>
    </Command.List>
  </Command.Root>
</div>`}}}),a()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;e((()=>{_(),S(),C(),l(),x(),E=[{value:`open-board`,label:`Open board`,detail:`Projects`,keywords:[`workspace`,`project`,`kanban`],shortcut:`B`},{value:`new-note`,label:`New note`,detail:`Capture`,keywords:[`write`,`document`,`draft`],shortcut:`N`},{value:`invite-member`,label:`Invite member`,detail:`Team`,keywords:[`person`,`user`,`email`],shortcut:`I`}],D=[{value:`transition-plan`,label:`Transition plan`,detail:`Updated today`,keywords:[`roadmap`,`strategy`]},{value:`carbon-budget`,label:`Carbon budget`,detail:`Finance`,keywords:[`report`,`emissions`]},{value:`supplier-map`,label:`Supplier map`,detail:`Operations`,keywords:[`network`,`partners`]}],O={title:`Command`,component:y.Root},{Story:k}=b(O),A=c(`<span class="flex size-7 items-center justify-center rounded bg-muted typo-xs text-foreground"> </span> <span class="flex min-w-0 flex-1 flex-col"><span class="truncate font-medium"> </span> <span class="truncate text-xs font-medium text-muted-foreground"> </span></span>`,1),j=c(`<!> <!>`,1),M=c(`<span class="size-2 rounded bg-primary"></span> <span class="flex min-w-0 flex-1 items-center justify-between gap-4"><span class="truncate font-medium"> </span> <span class="shrink-0 text-xs font-medium text-muted-foreground"> </span></span>`,1),N=c(`<!> <!>`,1),P=c(`<span class="size-2 rounded bg-secondary"></span> <span class="flex flex-1 items-center justify-between gap-4"><span class="font-medium">Open documentation</span> <span class="text-xs font-medium text-muted-foreground">Link</span></span>`,1),F=c(`<span class="size-2 rounded bg-disabled"></span> <span class="flex flex-1 items-center justify-between gap-4"><span class="font-medium">Archive workspace</span> <span class="text-xs font-medium text-muted-foreground">Disabled</span></span>`,1),I=c(`<!> <!>`,1),L=c(`<!> <!>`,1),R=c(`<!> <!> <!> <!> <!> <!>`,1),z=c(`<!> <!>`,1),B=c(`<div class="flex w-full max-w-xl flex-col gap-3"><div class="flex items-end justify-between gap-4"><div><p class="typo-sm text-foreground">Command palette</p> <p class="typo-label text-muted-foreground">Search actions, records, and links.</p></div> <kbd class="rounded border border-border bg-background px-2 py-1 text-xs font-medium text-caption">Ctrl K</kbd></div> <!></div>`),T.__docgen={data:[],name:`command.stories.svelte`},V=w(T,O),H=[`Default`],U={...V.Default,tags:[`svelte-csf-v5`]}}))();export{U as Default,H as __namedExportsOrder,O as default};