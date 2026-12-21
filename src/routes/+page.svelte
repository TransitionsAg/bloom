<script lang="ts">
  import { Button } from '$lib/button/index.js'
  import { Input } from '$lib/input/index.js'
  import { Checkbox } from '$lib/checkbox/index.js'
  import { Switch } from '$lib/switch/index.js'
  import { Slider } from '$lib/slider/index.js'

  let name = $state('')
  let checked = $state(true)
  let alerts = $state(false)
  let humidity = $state(65)
  let settings = $derived(JSON.stringify([name, checked, alerts, humidity]))
  let saved = $state('')
  let message = $derived(saved === settings ? `Preview saved for ${name.trim()} at ${humidity}% humidity.` : '')
  let invalid = $state(false)

  function save() {
    invalid = !name.trim()
    saved = invalid ? '' : settings
    if (invalid) document.getElementById('plot')?.focus()
  }

  function reset() {
    name = ''
    checked = true
    alerts = invalid = false
    humidity = 65
    saved = ''
  }
</script>

<svelte:head><title>Bloom · Design system</title></svelte:head>

<main class="mx-auto max-w-7xl px-6 pb-24 md:px-12">
  <header class="flex flex-wrap items-center justify-between gap-2 py-7">
    <span class="text-3xl font-extrabold tracking-[-0.055em] text-primary-900">bloom<span class="text-primary">.</span></span>
    <nav class="flex gap-5 text-base sm:gap-9" aria-label="Design system">
      <a href="#components">Components</a>
      <a href="#foundations">Foundations</a>
    </nav>
  </header>

  <section id="components" class="relative isolate flex min-h-64 flex-col justify-center overflow-hidden rounded-3xl bg-stage px-5 py-14 sm:px-10 lg:px-14 md:min-h-80">
    <svg aria-hidden="true" class="absolute -right-8 -top-16 -z-10 w-32 overflow-visible saturate-[.82] sm:top-1/2 sm:w-[42%] sm:-translate-y-1/2" viewBox="0 0 480 380">
      <defs>
        <radialGradient id="meadow" cx="23%" cy="8%" r="92%">
          <stop stop-color="#ebfa87"/><stop offset=".46" stop-color="#7dbb6a"/><stop offset="1" stop-color="#00856b"/>
        </radialGradient>
        <radialGradient id="pine" cx="70%" cy="10%" r="90%">
          <stop stop-color="#60c6a9"/><stop offset="1" stop-color="#163c2b"/>
        </radialGradient>
        <filter id="grain"><feTurbulence baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/></filter>
        <clipPath id="orbs"><circle cx="338" cy="113" r="182"/><circle cx="177" cy="312" r="148"/></clipPath>
      </defs>
      <circle cx="338" cy="113" r="182" fill="url(#meadow)"/>
      <circle cx="177" cy="312" r="148" fill="url(#pine)"/>
      <g clip-path="url(#orbs)"><rect y="-80" width="540" height="560" filter="url(#grain)" opacity=".45" style="mix-blend-mode:soft-light"/></g>
    </svg>
    <span class="mb-6 text-base">Bloom design system</span>
    <h1 class="text-[clamp(2rem,9vw,6.75rem)] leading-none font-semibold tracking-[-0.04em]">Components</h1>
    <p class="max-w-[35ch] text-muted-foreground sm:max-w-[50%]">Try the controls with a pointer or keyboard.</p>
  </section>

  <form novalidate onsubmit={(event) => { event.preventDefault(); save() }} class="mt-14 grid gap-12 lg:grid-cols-3 xl:gap-20">
    <section>
      <h2>Fields</h2>
      <label for="plot">Plot name (required)</label>
      <Input.Root id="plot" class="mt-2" required placeholder="e.g. North meadow" bind:value={name} aria-invalid={invalid} aria-describedby={invalid ? 'error' : undefined} oninput={() => { invalid = false }} />
      {#if invalid}<p id="error" role="alert" class="mt-2 text-base text-destructive">Enter a plot name to save.</p>{/if}
      <label for="region" class="mt-5 block">Region</label>
      <Input.Root id="region" class="mt-2" value="Loire Valley" disabled />
    </section>
    <section>
      <h2>Selection</h2>
      <div class="flex min-h-12 items-center justify-between">
        <label for="report">Weekly report</label>
        <Checkbox.Root id="report" bind:checked />
      </div>
      <div class="flex min-h-12 items-center justify-between">
        <label for="alerts">Moisture alerts</label>
        <Switch.Root id="alerts" bind:checked={alerts}><Switch.Thumb /></Switch.Root>
      </div>
      <div class="mt-6 flex justify-between typo-label"><span>Humidity</span><span class="tabular-nums">{humidity}%</span></div>
      <Slider.Root type="single" bind:value={humidity} min={0} max={100}>
        <Slider.Range /><Slider.Thumb index={0} aria-label="Humidity" aria-valuetext={`${humidity}%`} />
      </Slider.Root>
    </section>
    <section>
      <h2>Actions</h2>
      <div class="flex flex-wrap gap-3">
        <Button.Root type="submit">Save preview</Button.Root>
        <Button.Root type="button" intent="secondary" onclick={reset}>Reset</Button.Root>
      </div>
      <p class="mt-5 text-base text-muted-foreground" role="status">{message || 'Changes stay on this page.'}</p>
    </section>
  </form>

  <section id="foundations" class="mt-20 border-t border-border pt-10">
    <h2>Foundations</h2>
    <div class="grid gap-8 sm:grid-cols-2">
      <div><p class="typo-display">Newsreader</p><p class="mt-3">DM Sans · Medium 500, <strong class="font-semibold">Semibold 600</strong>, <strong>Bold 700</strong></p></div>
      <div class="flex flex-wrap gap-5 text-sm">
        {#each [['Ink', 'bg-foreground'], ['Stage', 'bg-stage'], ['Leaf', 'bg-primary'], ['Forest', 'bg-primary-900'], ['Focus', 'bg-focus']] as [label, color]}
          <div><div class="mb-2 size-12 rounded-full sm:size-14 {color}"></div>{label}</div>
        {/each}
      </div>
    </div>
  </section>
</main>

<style>
  h2 { margin-bottom: 1.5rem; font-size: 2rem; }
  label { font-size: 1rem; font-weight: 600; }
  label[for="alerts"], label[for="report"] { flex: 1; padding-block: .75rem; cursor: pointer; }
  a { position: relative; padding-block: .75rem; }
  a::after {
    content: ''; position: absolute; bottom: 0; left: 50%; width: .35rem; height: .35rem;
    border-radius: 50%; background: currentColor; scale: 0; transition: scale .18s var(--ease-spring);
  }
  a:is(:hover, :focus-visible)::after { scale: 1; }
</style>
