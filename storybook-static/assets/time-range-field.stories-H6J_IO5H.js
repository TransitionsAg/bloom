import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Gt as r,Mt as i,Pt as a,Qt as o,U as s,V as c,ct as l,f as u,ft as d,it as f,jt as p,ln as m,ot as h,st as g,un as _,vn as v,yt as y}from"./iframe-BFeAFGjO.js";import{Qt as b,Zt as x,an as S,f as C,n as w,on as T,r as E,t as D}from"./create-runtime-stories-CeLcMLNt.js";function O(e,l){t(l,!0);var u=I(),v=i(u);M(v,{name:`Default`,asChild:!0,children:(e,t)=>{var o=g(),l=i(o);{let e=r(()=>({start:k,end:A}));c(l,()=>C.Root,(t,r)=>{r(t,{get value(){return y(e)},children:(e,t)=>{var r=N(),o=p(r);c(o,()=>C.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),h(e,d(`Working hours`))},$$slots:{default:!0}})});var l=a(o,2),u=p(l);{let e=(e,t)=>{let r=()=>t?.().segments;var a=g();s(i(a),19,r,({part:e,value:t},n)=>e+n,(e,t)=>{let r=()=>y(t).part,a=()=>y(t).value;var o=g();c(i(o),()=>C.Segment,(e,t)=>{t(e,{get part(){return r()},children:(e,t)=>{m();var r=d();n(()=>f(r,a())),h(e,r)},$$slots:{default:!0}})}),h(e,o)}),h(e,a)};c(u,()=>C.Input,(t,n)=>{n(t,{type:`start`,children:e,$$slots:{default:!0}})})}var v=a(u,4);{let e=(e,t)=>{let r=()=>t?.().segments;var a=g();s(i(a),19,r,({part:e,value:t},n)=>e+n,(e,t)=>{let r=()=>y(t).part,a=()=>y(t).value;var o=g();c(i(o),()=>C.Segment,(e,t)=>{t(e,{get part(){return r()},children:(e,t)=>{m();var r=d();n(()=>f(r,a())),h(e,r)},$$slots:{default:!0}})}),h(e,o)}),h(e,a)};c(v,()=>C.Input,(t,n)=>{n(t,{type:`end`,children:e,$$slots:{default:!0}})})}_(l),_(r),h(e,r)},$$slots:{default:!0}})})}h(e,o)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<TimeRangeField.Root value={{ start: startTime, end: endTime }}>
  <div class="flex max-w-xs flex-col gap-2">
    <TimeRangeField.Label>Working hours</TimeRangeField.Label>
    <div class="flex items-center gap-2">
      <TimeRangeField.Input type="start">
        {#snippet children({ segments })}
          {#each segments as { part, value }, index (part + index)}
            <TimeRangeField.Segment {part}>{value}</TimeRangeField.Segment>
          {/each}
        {/snippet}
      </TimeRangeField.Input>
      <span class="typo-label text-muted-foreground">to</span>
      <TimeRangeField.Input type="end">
        {#snippet children({ segments })}
          {#each segments as { part, value }, index (part + index)}
            <TimeRangeField.Segment {part}>{value}</TimeRangeField.Segment>
          {/each}
        {/snippet}
      </TimeRangeField.Input>
    </div>
  </div>
</TimeRangeField.Root>`}}});var b=a(v,2);M(b,{name:`Seconds`,asChild:!0,children:(e,t)=>{var o=g(),l=i(o);{let e=r(()=>({start:k,end:A}));c(l,()=>C.Root,(t,r)=>{r(t,{get value(){return y(e)},granularity:`second`,children:(e,t)=>{var r=P(),o=p(r);c(o,()=>C.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),h(e,d(`Track duration`))},$$slots:{default:!0}})});var l=a(o,2),u=p(l);{let e=(e,t)=>{let r=()=>t?.().segments;var a=g();s(i(a),19,r,({part:e,value:t},n)=>e+n,(e,t)=>{let r=()=>y(t).part,a=()=>y(t).value;var o=g();c(i(o),()=>C.Segment,(e,t)=>{t(e,{get part(){return r()},children:(e,t)=>{m();var r=d();n(()=>f(r,a())),h(e,r)},$$slots:{default:!0}})}),h(e,o)}),h(e,a)};c(u,()=>C.Input,(t,n)=>{n(t,{type:`start`,children:e,$$slots:{default:!0}})})}var v=a(u,4);{let e=(e,t)=>{let r=()=>t?.().segments;var a=g();s(i(a),19,r,({part:e,value:t},n)=>e+n,(e,t)=>{let r=()=>y(t).part,a=()=>y(t).value;var o=g();c(i(o),()=>C.Segment,(e,t)=>{t(e,{get part(){return r()},children:(e,t)=>{m();var r=d();n(()=>f(r,a())),h(e,r)},$$slots:{default:!0}})}),h(e,o)}),h(e,a)};c(v,()=>C.Input,(t,n)=>{n(t,{type:`end`,children:e,$$slots:{default:!0}})})}_(l),_(r),h(e,r)},$$slots:{default:!0}})})}h(e,o)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<TimeRangeField.Root value={{ start: startTime, end: endTime }} granularity="second">
  <div class="flex max-w-xs flex-col gap-2">
    <TimeRangeField.Label>Track duration</TimeRangeField.Label>
    <div class="flex items-center gap-2">
      <TimeRangeField.Input type="start">
        {#snippet children({ segments })}
          {#each segments as { part, value }, index (part + index)}
            <TimeRangeField.Segment {part}>{value}</TimeRangeField.Segment>
          {/each}
        {/snippet}
      </TimeRangeField.Input>
      <span class="typo-label text-muted-foreground">to</span>
      <TimeRangeField.Input type="end">
        {#snippet children({ segments })}
          {#each segments as { part, value }, index (part + index)}
            <TimeRangeField.Segment {part}>{value}</TimeRangeField.Segment>
          {/each}
        {/snippet}
      </TimeRangeField.Input>
    </div>
  </div>
</TimeRangeField.Root>`}}}),M(a(b,2),{name:`Disabled`,asChild:!0,children:(e,t)=>{var o=g(),l=i(o);{let e=r(()=>({start:k,end:A}));c(l,()=>C.Root,(t,r)=>{r(t,{get value(){return y(e)},disabled:!0,children:(e,t)=>{var r=F(),o=p(r);c(o,()=>C.Label,(e,t)=>{t(e,{children:(e,t)=>{m(),h(e,d(`Unavailable slot`))},$$slots:{default:!0}})});var l=a(o,2),u=p(l);{let e=(e,t)=>{let r=()=>t?.().segments;var a=g();s(i(a),19,r,({part:e,value:t},n)=>e+n,(e,t)=>{let r=()=>y(t).part,a=()=>y(t).value;var o=g();c(i(o),()=>C.Segment,(e,t)=>{t(e,{get part(){return r()},children:(e,t)=>{m();var r=d();n(()=>f(r,a())),h(e,r)},$$slots:{default:!0}})}),h(e,o)}),h(e,a)};c(u,()=>C.Input,(t,n)=>{n(t,{type:`start`,children:e,$$slots:{default:!0}})})}var v=a(u,4);{let e=(e,t)=>{let r=()=>t?.().segments;var a=g();s(i(a),19,r,({part:e,value:t},n)=>e+n,(e,t)=>{let r=()=>y(t).part,a=()=>y(t).value;var o=g();c(i(o),()=>C.Segment,(e,t)=>{t(e,{get part(){return r()},children:(e,t)=>{m();var r=d();n(()=>f(r,a())),h(e,r)},$$slots:{default:!0}})}),h(e,o)}),h(e,a)};c(v,()=>C.Input,(t,n)=>{n(t,{type:`end`,children:e,$$slots:{default:!0}})})}_(l),_(r),h(e,r)},$$slots:{default:!0}})})}h(e,o)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<TimeRangeField.Root value={{ start: startTime, end: endTime }} disabled>
  <div class="flex max-w-xs flex-col gap-2">
    <TimeRangeField.Label>Unavailable slot</TimeRangeField.Label>
    <div class="flex items-center gap-2">
      <TimeRangeField.Input type="start">
        {#snippet children({ segments })}
          {#each segments as { part, value }, index (part + index)}
            <TimeRangeField.Segment {part}>{value}</TimeRangeField.Segment>
          {/each}
        {/snippet}
      </TimeRangeField.Input>
      <span class="typo-label text-disabled-foreground">to</span>
      <TimeRangeField.Input type="end">
        {#snippet children({ segments })}
          {#each segments as { part, value }, index (part + index)}
            <TimeRangeField.Segment {part}>{value}</TimeRangeField.Segment>
          {/each}
        {/snippet}
      </TimeRangeField.Input>
    </div>
  </div>
</TimeRangeField.Root>`}}}),h(e,u),o()}var k,A,j,M,N,P,F,I,L,R,z,B,V;e((()=>{v(),x(),T(),E(),u(),w(),k=new b(9,0),A=new b(17,0),j={title:`Time Range Field`,component:C.Root},{Story:M}=S(j),N=l(`<div class="flex max-w-xs flex-col gap-2"><!> <div class="flex items-center gap-2"><!> <span class="typo-label text-muted-foreground">to</span> <!></div></div>`),P=l(`<div class="flex max-w-xs flex-col gap-2"><!> <div class="flex items-center gap-2"><!> <span class="typo-label text-muted-foreground">to</span> <!></div></div>`),F=l(`<div class="flex max-w-xs flex-col gap-2"><!> <div class="flex items-center gap-2"><!> <span class="typo-label text-disabled-foreground">to</span> <!></div></div>`),I=l(`<!> <!> <!>`,1),O.__docgen={data:[],name:`time-range-field.stories.svelte`},L=D(O,j),R=[`Default`,`Seconds`,`Disabled`],z={...L.Default,tags:[`svelte-csf-v5`]},B={...L.Seconds,tags:[`svelte-csf-v5`]},V={...L.Disabled,tags:[`svelte-csf-v5`]}}))();export{z as Default,V as Disabled,B as Seconds,R as __namedExportsOrder,j as default};