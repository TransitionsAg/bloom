import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,J as r,Mt as i,Pt as a,Qt as o,U as s,V as c,ct as l,f as u,ft as d,it as ee,jt as f,ln as p,ot as m,st as h,un as g,vn as _,yt as v}from"./iframe-BFeAFGjO.js";import{O as y,Vt as b,an as x,n as S,on as C,r as w,t as T,ut as E}from"./create-runtime-stories-CeLcMLNt.js";function D(e,l){t(l,!0);var u=J(),_=i(u);j(_,{name:`Default`,asChild:!0,children:(e,t)=>{var n=h();c(i(n),()=>E.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=P(),r=i(n);c(r,()=>E.Trigger,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Open dialog`))},$$slots:{default:!0}})}),O(a(r,2)),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Dialog.Root>
  <Dialog.Trigger>Open dialog</Dialog.Trigger>
  {@render DialogContent()}
</Dialog.Root>`}}});var x=a(_,2);j(x,{name:`Nested`,asChild:!0,children:(e,t)=>{var n=h();c(i(n),()=>E.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=B(),r=i(n);c(r,()=>E.Trigger,(e,t)=>{t(e,{intent:`secondary`,children:(e,t)=>{p(),m(e,d(`Open nested example`))},$$slots:{default:!0}})}),c(a(r,2),()=>E.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=z(),r=i(n);c(r,()=>E.Overlay,(e,t)=>{t(e,{})}),c(a(r,2),()=>E.Content,(e,t)=>{t(e,{children:(e,t)=>{var n=R(),r=i(n),o=f(r);c(o,()=>E.Title,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Project settings`))},$$slots:{default:!0}})}),c(a(o,2),()=>E.Description,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Nested dialogs use the Bits UI nesting attributes while keeping Bloom modal styling.`))},$$slots:{default:!0}})}),g(r),c(a(r,2),()=>E.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=L(),r=i(n);c(r,()=>E.Trigger,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Open confirmation`))},$$slots:{default:!0}})}),c(a(r,2),()=>E.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=I(),r=i(n);c(r,()=>E.Overlay,(e,t)=>{t(e,{})}),c(a(r,2),()=>E.Content,(e,t)=>{t(e,{class:`sm:max-w-md`,children:(e,t)=>{var n=F(),r=i(n),o=f(r);c(o,()=>E.Title,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Apply changes?`))},$$slots:{default:!0}})}),c(a(o,2),()=>E.Description,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Confirm that these settings should be applied to this project.`))},$$slots:{default:!0}})}),g(r);var s=a(r,2),l=f(s);c(l,()=>E.Close,(e,t)=>{t(e,{class:`h-12 w-full bg-secondary px-5 typo-button text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-secondary-accent sm:w-auto`,children:(e,t)=>{p(),m(e,d(`Back`))},$$slots:{default:!0}})}),c(a(l,2),()=>E.Close,(e,t)=>{t(e,{class:`h-12 w-full bg-primary px-5 typo-button text-primary-foreground hover:bg-primary-accent sm:w-auto`,children:(e,t)=>{p(),m(e,d(`Apply`))},$$slots:{default:!0}})}),g(s),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Dialog.Root>
  <Dialog.Trigger intent="secondary">Open nested example</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay />
    <Dialog.Content>
      <div class="flex flex-col gap-3">
        <Dialog.Title>Project settings</Dialog.Title>
        <Dialog.Description>
          Nested dialogs use the Bits UI nesting attributes while keeping Bloom modal styling.
        </Dialog.Description>
      </div>

      <Dialog.Root>
        <Dialog.Trigger>Open confirmation</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content class="sm:max-w-md">
            <div class="flex flex-col gap-3">
              <Dialog.Title>Apply changes?</Dialog.Title>
              <Dialog.Description>
                Confirm that these settings should be applied to this project.
              </Dialog.Description>
            </div>

            <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row">
              <Dialog.Close class="h-12 w-full bg-secondary px-5 typo-button text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-secondary-accent sm:w-auto">
                Back
              </Dialog.Close>
              <Dialog.Close class="h-12 w-full bg-primary px-5 typo-button text-primary-foreground hover:bg-primary-accent sm:w-auto">
                Apply
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>`}}}),j(a(x,2),{name:`WithForm`,asChild:!0,children:(e,t)=>{var o=h();c(i(o),()=>E.Root,(e,t)=>{t(e,{children:(e,t)=>{var o=q(),l=i(o);c(l,()=>E.Trigger,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Edit profile`))},$$slots:{default:!0}})}),c(a(l,2),()=>E.Portal,(e,t)=>{t(e,{children:(e,t)=>{var o=K(),l=i(o);c(l,()=>E.Overlay,(e,t)=>{t(e,{})}),c(a(l,2),()=>E.Content,(e,t)=>{t(e,{children:(e,t)=>{var o=G(),l=i(o),u=f(l);c(u,()=>E.Title,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Edit profile`))},$$slots:{default:!0}})}),c(a(u,2),()=>E.Description,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Make changes to your profile here. Click save when you're done.`))},$$slots:{default:!0}})}),g(l);var _=a(l,2);c(f(_),()=>y.Root,(e,t)=>{t(e,{type:`single`,get items(){return k},value:`editor`,children:(e,t)=>{var o=W(),l=i(o);c(l,()=>y.Trigger,(e,t)=>{t(e,{"aria-label":`Select a role`,children:(e,t)=>{var n=V();c(i(n),()=>y.Value,(e,t)=>{t(e,{placeholder:`Select a role`})}),p(2),m(e,n)},$$slots:{default:!0}})}),c(a(l,2),()=>y.Portal,(e,t)=>{t(e,{children:(e,t)=>{var o=h();c(i(o),()=>y.Content,(e,t)=>{t(e,{sideOffset:8,children:(e,t)=>{var o=h();c(i(o),()=>y.Viewport,(e,t)=>{t(e,{children:(e,t)=>{var o=h();s(i(o),17,()=>k,e=>e.value,(e,t)=>{var o=h(),s=i(o);{let e=(e,o)=>{let s=()=>o?.().selected;var c=U(),l=i(c),u=f(l,!0);g(l);var d=a(l,2),p=e=>{m(e,H())};r(d,e=>{s()&&e(p)}),n(()=>ee(u,v(t).label)),m(e,c)};c(s,()=>y.Item,(n,r)=>{r(n,{get value(){return v(t).value},get label(){return v(t).label},children:e,$$slots:{default:!0}})})}m(e,o)}),m(e,o)},$$slots:{default:!0}})}),m(e,o)},$$slots:{default:!0}})}),m(e,o)},$$slots:{default:!0}})}),m(e,o)},$$slots:{default:!0}})}),g(_);var x=a(_,2),S=f(x);c(S,()=>E.Close,(e,t)=>{t(e,{class:`h-12 w-full bg-secondary px-5 typo-button text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-secondary-accent sm:w-auto`,children:(e,t)=>{p(),m(e,d(`Cancel`))},$$slots:{default:!0}})}),c(a(S,2),()=>b.Root,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Save changes`))},$$slots:{default:!0}})}),g(x),m(e,o)},$$slots:{default:!0}})}),m(e,o)},$$slots:{default:!0}})}),m(e,o)},$$slots:{default:!0}})}),m(e,o)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Dialog.Root>
  <Dialog.Trigger>Edit profile</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay />
    <Dialog.Content>
      <div class="flex flex-col gap-3">
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>
          Make changes to your profile here. Click save when you're done.
        </Dialog.Description>
      </div>

      <div class="grid gap-4 py-4">
        <Select.Root type="single" items={roleItems} value={selectedRole}>
          <Select.Trigger aria-label="Select a role">
            <Select.Value placeholder="Select a role" />
            <span class="ml-auto">
              <svg
                class="size-5 text-muted-foreground"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="m6 8 4 4 4-4" />
              </svg>
            </span>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content sideOffset={8}>
              <Select.Viewport>
                {#each roleItems as item (item.value)}
                  <Select.Item value={item.value} label={item.label}>
                    {#snippet children({ selected })}
                      <span>{item.label}</span>
                      {#if selected}
                        <span class="ml-auto text-primary">
                          <svg
                            class="size-4"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            aria-hidden="true"
                          >
                            <path d="m4 10 4 4 8-8" />
                          </svg>
                        </span>
                      {/if}
                    {/snippet}
                  </Select.Item>
                {/each}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row">
        <Dialog.Close class="h-12 w-full bg-secondary px-5 typo-button text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-secondary-accent sm:w-auto">
          Cancel
        </Dialog.Close>
        <Button.Root>Save changes</Button.Root>
      </div>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>`}}}),m(e,u),o()}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{_(),C(),w(),u(),S(),O=e=>{var t=h();c(i(t),()=>E.Portal,(e,t)=>{t(e,{children:(e,t)=>{var n=N(),r=i(n);c(r,()=>E.Overlay,(e,t)=>{t(e,{})}),c(a(r,2),()=>E.Content,(e,t)=>{t(e,{children:(e,t)=>{var n=M(),r=i(n),o=f(r);c(o,()=>E.Title,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Invite collaborator`))},$$slots:{default:!0}})}),c(a(o,2),()=>E.Description,(e,t)=>{t(e,{children:(e,t)=>{p(),m(e,d(`Send an invitation to a teammate and choose the access level they should receive.`))},$$slots:{default:!0}})}),g(r);var s=a(r,4),l=f(s);c(l,()=>E.Close,(e,t)=>{t(e,{class:`h-12 w-full bg-secondary px-5 typo-button text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-secondary-accent sm:w-auto`,children:(e,t)=>{p(),m(e,d(`Cancel`))},$$slots:{default:!0}})}),c(a(l,2),()=>E.Close,(e,t)=>{t(e,{class:`h-12 w-full bg-primary px-5 typo-button text-primary-foreground hover:bg-primary-accent sm:w-auto`,children:(e,t)=>{p(),m(e,d(`Send invite`))},$$slots:{default:!0}})}),g(s),m(e,n)},$$slots:{default:!0}})}),m(e,n)},$$slots:{default:!0}})}),m(e,t)},k=[{value:`admin`,label:`Admin`},{value:`editor`,label:`Editor`},{value:`viewer`,label:`Viewer`}],A={title:`Dialog`,component:E.Root},{Story:j}=x(A),M=l(`<div class="flex flex-col gap-3"><!> <!></div> <div class="grid gap-4"><label class="grid gap-2 typo-sm text-foreground">Email address <input class="h-12 rounded border-2 border-border bg-field px-4 typo-md text-field-foreground transition-all placeholder:text-caption hover:bg-field-accent focus-visible:border-primary focus-visible:outline-none" placeholder="teammate@example.com" type="email"/></label> <label class="grid gap-2 typo-sm text-foreground">Role <select class="h-12 rounded border-2 border-border bg-field px-4 typo-md text-field-foreground transition-all hover:bg-field-accent focus-visible:border-primary focus-visible:outline-none"><option>Editor</option><option>Viewer</option><option>Admin</option></select></label></div> <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row"><!> <!></div>`,1),N=l(`<!> <!>`,1),P=l(`<!> <!>`,1),F=l(`<div class="flex flex-col gap-3"><!> <!></div> <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row"><!> <!></div>`,1),I=l(`<!> <!>`,1),L=l(`<!> <!>`,1),R=l(`<div class="flex flex-col gap-3"><!> <!></div> <!>`,1),z=l(`<!> <!>`,1),B=l(`<!> <!>`,1),V=l(`<!> <span class="ml-auto"><svg class="size-5 text-muted-foreground" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m6 8 4 4 4-4"></path></svg></span>`,1),H=l(`<span class="ml-auto text-primary"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m4 10 4 4 8-8"></path></svg></span>`),U=l(`<span> </span> <!>`,1),W=l(`<!> <!>`,1),G=l(`<div class="flex flex-col gap-3"><!> <!></div> <div class="grid gap-4 py-4"><!></div> <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row"><!> <!></div>`,1),K=l(`<!> <!>`,1),q=l(`<!> <!>`,1),J=l(`<!> <!> <!>`,1),D.__docgen={data:[],name:`dialog.stories.svelte`},Y=T(D,A),X=[`Default`,`Nested`,`WithForm`],Z={...Y.Default,tags:[`svelte-csf-v5`]},Q={...Y.Nested,tags:[`svelte-csf-v5`]},$={...Y.WithForm,tags:[`svelte-csf-v5`]}}))();export{Z as Default,Q as Nested,$ as WithForm,X as __namedExportsOrder,A as default};