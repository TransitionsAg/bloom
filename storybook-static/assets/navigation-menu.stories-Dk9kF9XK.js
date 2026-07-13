import{i as e}from"./preload-helper-xPQekRTU.js";import{$t as t,Et as n,Mt as r,Pt as i,Qt as a,U as o,V as s,ct as c,f as l,ft as u,it as d,jt as f,ln as p,lt as ee,mn as m,ot as h,st as g,un as _,vn as te,yt as v}from"./iframe-BFeAFGjO.js";import{X as y,an as b,n as x,on as S,r as C,t as ne}from"./create-runtime-stories-CeLcMLNt.js";function w(e,n){t(n,!0);var c=Y(),l=r(c);A(l,{name:`Default`,asChild:!0,children:(e,t)=>{var n=U();s(f(n),()=>y.Root,(e,t)=>{t(e,{class:`w-full max-w-4xl justify-center`,children:(e,t)=>{var n=H(),a=r(n);s(a,()=>y.List,(e,t)=>{t(e,{children:(e,t)=>{var n=V(),a=r(n);s(a,()=>y.Item,(e,t)=>{t(e,{value:`products`,children:(e,t)=>{var n=L(),a=r(n);s(a,()=>y.Trigger,(e,t)=>{t(e,{children:(e,t)=>{p();var n=P();T(i(r(n))),h(e,n)},$$slots:{default:!0}})}),s(i(a,2),()=>y.Content,(e,t)=>{t(e,{children:(e,t)=>{var n=I(),r=f(n);s(f(r),()=>y.Link,(e,t)=>{t(e,{href:`/platform`,class:`flex h-full min-h-44 w-full flex-col items-start justify-end gap-3 rounded-lg border-2 border-border bg-secondary p-5 hover:bg-secondary-accent`,children:(e,t)=>{var n=F();p(2),h(e,n)},$$slots:{default:!0}})}),_(r),o(i(r,2),17,()=>D,e=>e.href,(e,t)=>{E(e,()=>v(t))}),_(n),h(e,n)},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})});var c=i(a,2);s(c,()=>y.Item,(e,t)=>{t(e,{value:`resources`,children:(e,t)=>{var n=B(),a=r(n);s(a,()=>y.Trigger,(e,t)=>{t(e,{children:(e,t)=>{p();var n=R();T(i(r(n))),h(e,n)},$$slots:{default:!0}})}),s(i(a,2),()=>y.Content,(e,t)=>{t(e,{children:(e,t)=>{var n=z();o(n,21,()=>O,e=>e.href,(e,t)=>{E(e,()=>v(t))}),_(n),h(e,n)},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})});var l=i(c,2);s(l,()=>y.Item,(e,t)=>{t(e,{children:(e,t)=>{var n=g();s(r(n),()=>y.Link,(e,t)=>{t(e,{href:`/pricing`,class:`h-10 px-4 py-2`,children:(e,t)=>{p(),h(e,u(`Pricing`))},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})});var d=i(l,2);s(d,()=>y.Item,(e,t)=>{t(e,{children:(e,t)=>{var n=g();s(r(n),()=>y.Button,(e,t)=>{t(e,{onclick:()=>alert(`Contact clicked`),children:(e,t)=>{p(),h(e,u(`Contact`))},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})}),s(i(d,2),()=>y.Indicator,(e,t)=>{t(e,{})}),h(e,n)},$$slots:{default:!0}})});var c=i(a,2);s(f(c),()=>y.Viewport,(e,t)=>{t(e,{})}),_(c),h(e,n)},$$slots:{default:!0}})}),_(n),h(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex min-h-72 w-full items-start justify-center p-6">
  <NavigationMenu.Root class="w-full max-w-4xl justify-center">
    <NavigationMenu.List>
      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>
          Products
          {@render Chevron()}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <ul class="grid w-[min(calc(100vw-3rem),42rem)] list-none gap-2 p-3 sm:grid-cols-[0.9fr_1.1fr]">
            <li class="row-span-2">
              <NavigationMenu.Link
                href="/platform"
                class="flex h-full min-h-44 w-full flex-col items-start justify-end gap-3 rounded-lg border-2 border-border bg-secondary p-5 hover:bg-secondary-accent"
              >
                <span
                  class="inline-flex size-10 items-center justify-center rounded bg-primary text-lg font-extrabold text-primary-foreground"
                >B</span>
                <span class="grid gap-1">
                  <span class="text-lg font-extrabold text-foreground">Bloom platform</span>
                  <span class="typo-label leading-snug text-muted-foreground">
                    Coordinate regenerative transition work from first assessment to verified outcomes.
                  </span>
                </span>
              </NavigationMenu.Link>
            </li>
            {#each products as product (product.href)}
              {@render MenuLink(product)}
            {/each}
          </ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>

      <NavigationMenu.Item value="resources">
        <NavigationMenu.Trigger>
          Resources
          {@render Chevron()}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <ul class="grid w-[min(calc(100vw-3rem),28rem)] list-none gap-2 p-3">
            {#each resources as resource (resource.href)}
              {@render MenuLink(resource)}
            {/each}
          </ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>

      <NavigationMenu.Item>
        <NavigationMenu.Link href="/pricing" class="h-10 px-4 py-2">Pricing</NavigationMenu.Link>
      </NavigationMenu.Item>

      <NavigationMenu.Item>
        <NavigationMenu.Button onclick={() => alert("Contact clicked")}>Contact</NavigationMenu.Button>
      </NavigationMenu.Item>

      <NavigationMenu.Indicator />
    </NavigationMenu.List>

    <div class="absolute left-0 top-full flex w-full justify-center perspective-[2000px]">
      <NavigationMenu.Viewport />
    </div>
  </NavigationMenu.Root>
</div>`}}}),A(i(l,2),{name:`Vertical`,asChild:!0,children:(e,t)=>{var n=J();s(f(n),()=>y.Root,(e,t)=>{t(e,{orientation:`vertical`,class:`items-start`,children:(e,t)=>{var n=g();s(r(n),()=>y.List,(e,t)=>{t(e,{children:(e,t)=>{var n=q(),a=r(n);s(a,()=>y.Item,(e,t)=>{t(e,{value:`field-team`,children:(e,t)=>{var n=K(),a=r(n);s(a,()=>y.Trigger,(e,t)=>{t(e,{children:(e,t)=>{p();var n=W();T(i(r(n))),h(e,n)},$$slots:{default:!0}})}),s(i(a,2),()=>y.Content,(e,t)=>{t(e,{class:`left-full top-0 ml-3`,children:(e,t)=>{var n=G(),r=f(n);E(r,()=>({href:`/field-visits`,title:`Field visits`,description:`Plan visits and capture recommendations.`})),E(i(r,2),()=>({href:`/growers`,title:`Growers`,description:`Manage farms, contacts, and commitments.`})),_(n),h(e,n)},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})}),s(i(a,2),()=>y.Item,(e,t)=>{t(e,{children:(e,t)=>{var n=g();s(r(n),()=>y.Link,(e,t)=>{t(e,{href:`/settings`,class:`h-10 px-4 py-2`,children:(e,t)=>{p(),h(e,u(`Settings`))},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})}),h(e,n)},$$slots:{default:!0}})}),_(n),h(e,n)},$$slots:{default:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex min-h-72 w-full p-6">
  <NavigationMenu.Root orientation="vertical" class="items-start">
    <NavigationMenu.List>
      <NavigationMenu.Item value="field-team">
        <NavigationMenu.Trigger>
          Field team
          {@render Chevron()}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content class="left-full top-0 ml-3">
          <ul class="grid w-72 list-none gap-2 p-3">
            {@render MenuLink({
              href: "/field-visits",
              title: "Field visits",
              description: "Plan visits and capture recommendations.",
            })}
            {@render MenuLink({
              href: "/growers",
              title: "Growers",
              description: "Manage farms, contacts, and commitments.",
            })}
          </ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="/settings" class="h-10 px-4 py-2">Settings</NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
</div>`}}}),h(e,c),a()}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{te(),S(),C(),l(),x(),T=e=>{h(e,j())},E=(e,t=m)=>{var a=N();s(f(a),()=>y.Link,(e,a)=>{a(e,{get href(){return t().href},class:`flex w-full flex-col items-start gap-1 rounded p-3 text-left hover:bg-muted`,children:(e,a)=>{var o=M(),s=r(o),c=f(s,!0);_(s);var l=i(s,2),u=f(l,!0);_(l),n(()=>{d(c,t().title),d(u,t().description)}),h(e,o)},$$slots:{default:!0}})}),_(a),h(e,a)},D=[{href:`/soil-map`,title:`Soil map`,description:`Compare field potential, risk, and transition opportunities in one view.`},{href:`/planning`,title:`Planning`,description:`Build crop rotations and budget scenarios with your advisory team.`},{href:`/monitoring`,title:`Monitoring`,description:`Track practices, evidence, and outcomes through the season.`},{href:`/reports`,title:`Reports`,description:`Export clear summaries for partners, buyers, and finance teams.`}],O=[{href:`/library`,title:`Knowledge library`,description:`Guides and examples for transition projects.`},{href:`/cases`,title:`Case studies`,description:`Practical stories from farms and supply chains.`},{href:`/support`,title:`Support`,description:`Get help from the Bloom advisory team.`}],k={title:`Navigation Menu`,component:y.Root},{Story:A}=b(k),j=ee(`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m5 7.5 5 5 5-5"></path></svg>`),M=c(`<span class="typo-sm text-foreground"> </span> <span class="typo-label leading-snug text-muted-foreground"> </span>`,1),N=c(`<li><!></li>`),P=c(`Products <!>`,1),F=c(`<span class="inline-flex size-10 items-center justify-center rounded bg-primary text-lg font-extrabold text-primary-foreground">B</span> <span class="grid gap-1"><span class="text-lg font-extrabold text-foreground">Bloom platform</span> <span class="typo-label leading-snug text-muted-foreground">Coordinate regenerative transition work from first assessment to verified outcomes.</span></span>`,1),I=c(`<ul class="grid w-[min(calc(100vw-3rem),42rem)] list-none gap-2 p-3 sm:grid-cols-[0.9fr_1.1fr]"><li class="row-span-2"><!></li> <!></ul>`),L=c(`<!> <!>`,1),R=c(`Resources <!>`,1),z=c(`<ul class="grid w-[min(calc(100vw-3rem),28rem)] list-none gap-2 p-3"></ul>`),B=c(`<!> <!>`,1),V=c(`<!> <!> <!> <!> <!>`,1),H=c(`<!> <div class="absolute left-0 top-full flex w-full justify-center perspective-[2000px]"><!></div>`,1),U=c(`<div class="flex min-h-72 w-full items-start justify-center p-6"><!></div>`),W=c(`Field team <!>`,1),G=c(`<ul class="grid w-72 list-none gap-2 p-3"><!> <!></ul>`),K=c(`<!> <!>`,1),q=c(`<!> <!>`,1),J=c(`<div class="flex min-h-72 w-full p-6"><!></div>`),Y=c(`<!> <!>`,1),w.__docgen={data:[],name:`navigation-menu.stories.svelte`},X=ne(w,k),Z=[`Default`,`Vertical`],Q={...X.Default,tags:[`svelte-csf-v5`]},$={...X.Vertical,tags:[`svelte-csf-v5`]}}))();export{Q as Default,$ as Vertical,Z as __namedExportsOrder,k as default};