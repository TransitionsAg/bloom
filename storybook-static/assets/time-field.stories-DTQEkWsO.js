import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Gt as r,Mt as i,Pt as a,Qt as o,U as s,V as c,ct as l,f as u,ft as d,it as f,jt as p,ln as m,mn as h,ot as g,st as _,un as v,vn as y,yt as b}from"./iframe-BFeAFGjO.js";import{Qt as x,Zt as S,an as C,m as w,n as T,on as E,r as D,t as O}from"./create-runtime-stories-CeLcMLNt.js";function k(e,n){t(n,!0);var s=z(),l=i(s);M(l,{name:`Default`,asChild:!0,children:(e,t)=>{var n=_();c(i(n),()=>w.Root,(e,t)=>{t(e,{children:(e,t)=>{var n=N(),r=p(n);c(r,()=>w.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,d(`Appointment time`))},$$slots:{default:!0}})}),A(a(r,2),()=>`appointment-time`),v(n),g(e,n)},$$slots:{default:!0}})}),g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<TimeField.Root>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <TimeField.Label>Appointment time</TimeField.Label>
    {@render TimeFieldInput("appointment-time")}
  </div>
</TimeField.Root>`}}});var u=a(l,2);M(u,{name:`With Value`,asChild:!0,children:(e,t)=>{var n=_(),o=i(n);{let e=r(()=>new x(14,30));c(o,()=>w.Root,(t,n)=>{n(t,{get value(){return b(e)},children:(e,t)=>{var n=P(),r=p(n);c(r,()=>w.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,d(`Project review`))},$$slots:{default:!0}})}),A(a(r,2),()=>`project-review`),v(n),g(e,n)},$$slots:{default:!0}})})}g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<TimeField.Root value={new Time(14, 30)}>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <TimeField.Label>Project review</TimeField.Label>
    {@render TimeFieldInput("project-review")}
  </div>
</TimeField.Root>`}}});var f=a(u,2);M(f,{name:`Seconds And 24 Hour`,asChild:!0,children:(e,t)=>{var n=_(),o=i(n);{let e=r(()=>new x(16,45,20));c(o,()=>w.Root,(t,n)=>{n(t,{get value(){return b(e)},granularity:`second`,hourCycle:24,children:(e,t)=>{var n=F(),r=p(n);c(r,()=>w.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,d(`Cutoff time`))},$$slots:{default:!0}})}),A(a(r,2),()=>`cutoff-time`),v(n),g(e,n)},$$slots:{default:!0}})})}g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<TimeField.Root value={new Time(16, 45, 20)} granularity="second" hourCycle={24}>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <TimeField.Label>Cutoff time</TimeField.Label>
    {@render TimeFieldInput("cutoff-time")}
  </div>
</TimeField.Root>`}}}),M(a(f,2),{name:`States`,asChild:!0,children:(e,t)=>{var n=R(),i=p(n);{let e=r(()=>new x(8,0)),t=r(()=>new x(9,0));c(i,()=>w.Root,(n,r)=>{r(n,{get value(){return b(e)},get minValue(){return b(t)},children:(e,t)=>{var n=I(),r=p(n);c(r,()=>w.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,d(`Invalid time`))},$$slots:{default:!0}})}),A(a(r,2),()=>`invalid-time`),m(2),v(n),g(e,n)},$$slots:{default:!0}})})}var o=a(i,2);{let e=r(()=>new x(12,15));c(o,()=>w.Root,(t,n)=>{n(t,{disabled:!0,get value(){return b(e)},children:(e,t)=>{var n=L(),r=p(n);c(r,()=>w.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),g(e,d(`Disabled time`))},$$slots:{default:!0}})}),A(a(r,2),()=>`disabled-time`),m(2),v(n),g(e,n)},$$slots:{default:!0}})})}v(n),g(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="grid w-full max-w-3xl gap-5 sm:grid-cols-2">
  <TimeField.Root value={new Time(8, 0)} minValue={new Time(9, 0)}>
    <div class="flex flex-col gap-2">
      <TimeField.Label>Invalid time</TimeField.Label>
      {@render TimeFieldInput("invalid-time")}
      <p class="typo-caption">Must be 9:00 AM or later.</p>
    </div>
  </TimeField.Root>

  <TimeField.Root disabled value={new Time(12, 15)}>
    <div class="flex flex-col gap-2">
      <TimeField.Label>Disabled time</TimeField.Label>
      {@render TimeFieldInput("disabled-time")}
      <p class="typo-caption">Unavailable until scheduling opens.</p>
    </div>
  </TimeField.Root>
</div>`}}}),g(e,s),o()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;e((()=>{y(),S(),E(),D(),u(),T(),A=(e,t=h)=>{var r=_(),a=i(r);{let e=(e,t)=>{let r=()=>t?.().segments;var a=_();s(i(a),19,r,({part:e,value:t},n)=>e+n,(e,t)=>{let r=()=>b(t).part,a=()=>b(t).value;var o=_();c(i(o),()=>w.Segment,(e,t)=>{t(e,{get part(){return r()},children:(e,t)=>{m();var r=d();n(()=>f(r,a())),g(e,r)},$$slots:{default:!0}})}),g(e,o)}),g(e,a)};c(a,()=>w.Input,(n,r)=>{r(n,{get name(){return t()},children:e,$$slots:{default:!0}})})}g(e,r)},j={title:`Time Field`,component:w.Root},{Story:M}=C(j),N=l(`<div class="flex w-full max-w-sm flex-col gap-2"><!> <!></div>`),P=l(`<div class="flex w-full max-w-sm flex-col gap-2"><!> <!></div>`),F=l(`<div class="flex w-full max-w-sm flex-col gap-2"><!> <!></div>`),I=l(`<div class="flex flex-col gap-2"><!> <!> <p class="typo-caption">Must be 9:00 AM or later.</p></div>`),L=l(`<div class="flex flex-col gap-2"><!> <!> <p class="typo-caption">Unavailable until scheduling opens.</p></div>`),R=l(`<div class="grid w-full max-w-3xl gap-5 sm:grid-cols-2"><!> <!></div>`),z=l(`<!> <!> <!> <!>`,1),k.__docgen={data:[],name:`time-field.stories.svelte`},B=O(k,j),V=[`Default`,`WithValue`,`SecondsAnd24Hour`,`States`],H={...B.Default,tags:[`svelte-csf-v5`]},U={...B.WithValue,tags:[`svelte-csf-v5`]},W={...B.SecondsAnd24Hour,tags:[`svelte-csf-v5`]},G={...B.States,tags:[`svelte-csf-v5`]}}))();export{H as Default,W as SecondsAnd24Hour,G as States,U as WithValue,V as __namedExportsOrder,j as default};