import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Mt as n,Pt as r,Qt as i,V as a,ct as o,f as s,ft as c,ln as l,ot as u,st as d,vn as f}from"./iframe-BFeAFGjO.js";import{Et as p,an as m,n as h,on as g,r as _,t as v}from"./create-runtime-stories-CeLcMLNt.js";function y(e,o){t(o,!0);var s=L(),f=n(s);C(f,{name:`Default`,asChild:!0,children:(e,t)=>{var i=d();a(n(i),()=>p.Root,(e,t)=>{t(e,{class:`max-w-md`,children:(e,t)=>{var i=D(),o=n(i);a(o,()=>p.Trigger,(e,t)=>{t(e,{class:`group`,children:(e,t)=>{var i=E();b(r(n(i),2)),u(e,i)},$$slots:{default:!0}})}),a(r(o,2),()=>p.Content,(e,t)=>{t(e,{children:(e,t)=>{x(e)},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Collapsible.Root class="max-w-md">
  <Collapsible.Trigger class="group">
    <span>Release checklist</span>
    {@render indicator()}
  </Collapsible.Trigger>
  <Collapsible.Content>
    {@render releaseContent()}
  </Collapsible.Content>
</Collapsible.Root>`}}});var m=r(f,2);C(m,{name:`Initially Open`,asChild:!0,children:(e,t)=>{var i=d();a(n(i),()=>p.Root,(e,t)=>{t(e,{open:!0,class:`max-w-md`,children:(e,t)=>{var i=k(),o=n(i);a(o,()=>p.Trigger,(e,t)=>{t(e,{class:`group`,children:(e,t)=>{var i=O();b(r(n(i),2)),u(e,i)},$$slots:{default:!0}})}),a(r(o,2),()=>p.Content,(e,t)=>{t(e,{children:(e,t)=>{l(),u(e,c(`Scope is stable, customer-facing changes are paired with acceptance notes, and open risks have
      owners.`))},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Collapsible.Root open class="max-w-md">
  <Collapsible.Trigger class="group">
    <span>Sprint health</span>
    {@render indicator()}
  </Collapsible.Trigger>
  <Collapsible.Content>
    Scope is stable, customer-facing changes are paired with acceptance notes, and open risks have
    owners.
  </Collapsible.Content>
</Collapsible.Root>`}}});var h=r(m,2);C(h,{name:`Transparent`,asChild:!0,children:(e,t)=>{var i=d();a(n(i),()=>p.Root,(e,t)=>{t(e,{open:!0,variant:`transparent`,class:`max-w-md border-y-2 border-border rounded-none`,children:(e,t)=>{var i=M(),o=n(i);a(o,()=>p.Trigger,(e,t)=>{t(e,{class:`group px-0`,children:(e,t)=>{var i=A();b(r(n(i),2)),u(e,i)},$$slots:{default:!0}})}),a(r(o,2),()=>p.Content,(e,t)=>{t(e,{class:`border-border`,children:(e,t)=>{u(e,j())},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Collapsible.Root open variant="transparent" class="max-w-md border-y-2 border-border rounded-none">
  <Collapsible.Trigger class="group px-0">
    <span>Handoff notes</span>
    {@render indicator()}
  </Collapsible.Trigger>
  <Collapsible.Content class="border-border">
    <p class="px-0">
      Keep the owner rotation visible, link the decision record, and call out any follow-up review.
    </p>
  </Collapsible.Content>
</Collapsible.Root>`}}});var g=r(h,2);C(g,{name:`Hidden Until Found`,asChild:!0,children:(e,t)=>{var i=d();a(n(i),()=>p.Root,(e,t)=>{t(e,{class:`max-w-md`,children:(e,t)=>{var i=P(),o=n(i);a(o,()=>p.Trigger,(e,t)=>{t(e,{class:`group`,children:(e,t)=>{var i=N();b(r(n(i),2)),u(e,i)},$$slots:{default:!0}})}),a(r(o,2),()=>p.Content,(e,t)=>{t(e,{hiddenUntilFound:!0,children:(e,t)=>{l(),u(e,c(`This collapsed section includes searchable content for browser find-in-page support.`))},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Collapsible.Root class="max-w-md">
  <Collapsible.Trigger class="group">
    <span>Searchable release note</span>
    {@render indicator()}
  </Collapsible.Trigger>
  <Collapsible.Content hiddenUntilFound>
    This collapsed section includes searchable content for browser find-in-page support.
  </Collapsible.Content>
</Collapsible.Root>`}}}),C(r(g,2),{name:`Disabled`,asChild:!0,children:(e,t)=>{var i=d();a(n(i),()=>p.Root,(e,t)=>{t(e,{open:!0,disabled:!0,class:`max-w-md`,children:(e,t)=>{var i=I(),o=n(i);a(o,()=>p.Trigger,(e,t)=>{t(e,{class:`group`,children:(e,t)=>{var i=F();b(r(n(i),2)),u(e,i)},$$slots:{default:!0}})}),a(r(o,2),()=>p.Content,(e,t)=>{t(e,{children:(e,t)=>{l(),u(e,c(`Retrospective notes remain visible here, but the trigger is disabled until the facilitator
      unlocks edits.`))},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0}})}),u(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<Collapsible.Root open disabled class="max-w-md">
  <Collapsible.Trigger class="group">
    <span>Locked retrospective</span>
    {@render indicator()}
  </Collapsible.Trigger>
  <Collapsible.Content>
    Retrospective notes remain visible here, but the trigger is disabled until the facilitator
    unlocks edits.
  </Collapsible.Content>
</Collapsible.Root>`}}}),u(e,s),i()}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;e((()=>{f(),g(),_(),s(),h(),b=e=>{u(e,w())},x=e=>{u(e,T())},S={title:`Collapsible`,component:p.Root},{Story:C}=m(S),w=o(`<span class="inline-flex size-8 items-center justify-center rounded bg-transparent text-muted-foreground transition-colors group-hover:text-foreground"><svg class="size-[18px]" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m7.5 5 5 5-5 5"></path></svg></span>`),T=o(`<div class="space-y-3"><p>Confirm migration notes, owner sign-off, and a rollback decision before the release window.</p> <div class="grid gap-2 sm:grid-cols-3"><span class="rounded bg-muted px-3 py-2 text-foreground">Docs ready</span> <span class="rounded bg-muted px-3 py-2 text-foreground">Owner assigned</span> <span class="rounded bg-muted px-3 py-2 text-foreground">Rollback noted</span></div></div>`),E=o(`<span>Release checklist</span> <!>`,1),D=o(`<!> <!>`,1),O=o(`<span>Sprint health</span> <!>`,1),k=o(`<!> <!>`,1),A=o(`<span>Handoff notes</span> <!>`,1),j=o(`<p class="px-0">Keep the owner rotation visible, link the decision record, and call out any follow-up review.</p>`),M=o(`<!> <!>`,1),N=o(`<span>Searchable release note</span> <!>`,1),P=o(`<!> <!>`,1),F=o(`<span>Locked retrospective</span> <!>`,1),I=o(`<!> <!>`,1),L=o(`<!> <!> <!> <!> <!>`,1),y.__docgen={data:[],name:`collapsible.stories.svelte`},R=v(y,S),z=[`Default`,`InitiallyOpen`,`Transparent`,`HiddenUntilFound`,`Disabled`],B={...R.Default,tags:[`svelte-csf-v5`]},V={...R.InitiallyOpen,tags:[`svelte-csf-v5`]},H={...R.Transparent,tags:[`svelte-csf-v5`]},U={...R.HiddenUntilFound,tags:[`svelte-csf-v5`]},W={...R.Disabled,tags:[`svelte-csf-v5`]}}))();export{B as Default,W as Disabled,U as HiddenUntilFound,V as InitiallyOpen,H as Transparent,z as __namedExportsOrder,S as default};