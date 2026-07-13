import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Mt as n,Pt as r,Qt as i,V as a,ct as o,f as s,ft as c,jt as l,ln as u,ot as d,st as f,un as p,vn as m}from"./iframe-BFeAFGjO.js";import{an as h,n as g,on as _,qt as v,r as y,t as b}from"./create-runtime-stories-CeLcMLNt.js";function x(e,o){t(o,!0);var s=j(),m=n(s);w(m,{name:`Default`,asChild:!0,children:(e,t)=>{var i=f();a(n(i),()=>v.Root,(e,t)=>{t(e,{children:(e,t)=>{var i=D(),o=n(i);a(o,()=>v.Trigger,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Subscribe`))},$$slots:{default:!0}})}),S(r(o,2)),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<AlertDialog.Root>
  <AlertDialog.Trigger>Subscribe</AlertDialog.Trigger>
  {@render DialogContent()}
</AlertDialog.Root>`}}}),w(r(m,2),{name:`Destructive`,asChild:!0,children:(e,t)=>{var i=f();a(n(i),()=>v.Root,(e,t)=>{t(e,{children:(e,t)=>{var i=A(),o=n(i);a(o,()=>v.Trigger,(e,t)=>{t(e,{intent:`destructive`,children:(e,t)=>{u(),d(e,c(`Delete account`))},$$slots:{default:!0}})}),a(r(o,2),()=>v.Portal,(e,t)=>{t(e,{children:(e,t)=>{var i=k(),o=n(i);a(o,()=>v.Overlay,(e,t)=>{t(e,{})}),a(r(o,2),()=>v.Content,(e,t)=>{t(e,{children:(e,t)=>{var i=O(),o=n(i),s=l(o);a(s,()=>v.Title,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Delete your account?`))},$$slots:{default:!0}})}),a(r(s,2),()=>v.Description,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`This permanently removes your account and all associated data. This action cannot be
            undone.`))},$$slots:{default:!0}})}),p(o);var f=r(o,2),m=l(f);a(m,()=>v.Cancel,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Cancel`))},$$slots:{default:!0}})}),a(r(m,2),()=>v.Action,(e,t)=>{t(e,{intent:`destructive`,children:(e,t)=>{u(),d(e,c(`Delete account`))},$$slots:{default:!0}})}),p(f),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<AlertDialog.Root>
  <AlertDialog.Trigger intent="destructive">Delete account</AlertDialog.Trigger>
  <AlertDialog.Portal>
    <AlertDialog.Overlay />
    <AlertDialog.Content>
      <div class="flex flex-col gap-4">
        <AlertDialog.Title>Delete your account?</AlertDialog.Title>
        <AlertDialog.Description>
          This permanently removes your account and all associated data. This action cannot be
          undone.
        </AlertDialog.Description>
      </div>
      <div class="flex w-full flex-col-reverse items-center justify-center gap-2 sm:flex-row">
        <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
        <AlertDialog.Action intent="destructive">Delete account</AlertDialog.Action>
      </div>
    </AlertDialog.Content>
  </AlertDialog.Portal>
</AlertDialog.Root>`}}}),d(e,s),i()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{m(),_(),y(),s(),g(),S=e=>{var t=f();a(n(t),()=>v.Portal,(e,t)=>{t(e,{children:(e,t)=>{var i=E(),o=n(i);a(o,()=>v.Overlay,(e,t)=>{t(e,{})}),a(r(o,2),()=>v.Content,(e,t)=>{t(e,{children:(e,t)=>{var i=T(),o=n(i),s=l(o);a(s,()=>v.Title,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Confirm your transaction`))},$$slots:{default:!0}})}),a(r(s,2),()=>v.Description,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`This action cannot be undone. This will initiate a monthly wire in the amount of $10,000.
          Do you wish to continue?`))},$$slots:{default:!0}})}),p(o);var f=r(o,2),m=l(f);a(m,()=>v.Cancel,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Cancel`))},$$slots:{default:!0}})}),a(r(m,2),()=>v.Action,(e,t)=>{t(e,{children:(e,t)=>{u(),d(e,c(`Continue`))},$$slots:{default:!0}})}),p(f),d(e,i)},$$slots:{default:!0}})}),d(e,i)},$$slots:{default:!0}})}),d(e,t)},C={title:`Alert Dialog`,component:v.Root},{Story:w}=h(C),T=o(`<div class="flex flex-col gap-4"><!> <!></div> <div class="flex w-full flex-col-reverse items-center justify-center gap-2 sm:flex-row"><!> <!></div>`,1),E=o(`<!> <!>`,1),D=o(`<!> <!>`,1),O=o(`<div class="flex flex-col gap-4"><!> <!></div> <div class="flex w-full flex-col-reverse items-center justify-center gap-2 sm:flex-row"><!> <!></div>`,1),k=o(`<!> <!>`,1),A=o(`<!> <!>`,1),j=o(`<!> <!>`,1),x.__docgen={data:[],name:`alert-dialog.stories.svelte`},M=b(x,C),N=[`Default`,`Destructive`],P={...M.Default,tags:[`svelte-csf-v5`]},F={...M.Destructive,tags:[`svelte-csf-v5`]}}))();export{P as Default,F as Destructive,N as __namedExportsOrder,C as default};