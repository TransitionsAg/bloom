<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { Image } from "phosphor-svelte"

  import { AspectRatio } from "../index.ts"

  const { Story } = defineMeta({
    title: "Aspect Ratio",
    component: AspectRatio.Root,
    render: template,
    args: {
      ratio: 16 / 9,
    },
    argTypes: {
      ratio: {
        control: "number",
      },
    },
  })

  type AspectRatioStoryArgs = {
    ratio?: number
  }

  // A small field of leaves, drawn with the same leaf shape as the cover.
  const leaves = [
    { x: 8, y: 14, s: 18, tone: "bg-primary" },
    { x: 26, y: 38, s: 12, tone: "bg-primary-300" },
    { x: 44, y: 10, s: 22, tone: "bg-primary-700" },
    { x: 63, y: 44, s: 14, tone: "bg-primary" },
    { x: 78, y: 18, s: 16, tone: "bg-primary-200" },
    { x: 86, y: 58, s: 10, tone: "bg-highlight" },
  ]
</script>

{#snippet template(args: AspectRatioStoryArgs)}
  <figure class="grid w-full max-w-3xl gap-3">
    <AspectRatio.Root {...args}>
      <div class="relative h-full w-full bg-primary-50">
        {#each leaves as leaf, i (i)}
          <span
            class="absolute rounded-[50%_6px] {leaf.tone} animate-[bloom-in_0.6s_var(--ease-spring)_both]"
            style:left="{leaf.x}%"
            style:top="{leaf.y}%"
            style:width="{leaf.s}%"
            style:aspect-ratio="1"
            style:animation-delay="{i * 60}ms"
          ></span>
        {/each}
      </div>
    </AspectRatio.Root>
    <figcaption class="typo-caption">North parcel, cover crop density · 16:9</figcaption>
  </figure>
{/snippet}

<Story name="Default" />

<Story name="Ratios" asChild>
  <div class="grid w-full max-w-5xl gap-6 md:grid-cols-3">
    {#each [{ ratio: 1, label: "1:1", note: "Square preview" }, { ratio: 4 / 3, label: "4:3", note: "Editorial card" }, { ratio: 16 / 9, label: "16:9", note: "Wide media" }] as item (item.label)}
      <figure class="grid content-start gap-2">
        <AspectRatio.Root ratio={item.ratio}>
          <div class="grid h-full w-full place-items-center bg-muted">
            <span class="typo-title tabular-nums text-muted-foreground">{item.label}</span>
          </div>
        </AspectRatio.Root>
        <figcaption class="typo-caption">{item.note}</figcaption>
      </figure>
    {/each}
  </div>
</Story>

<Story name="Image Placeholder" asChild>
  <AspectRatio.Root ratio={14 / 9} class="max-w-3xl">
    <div class="flex h-full w-full flex-col items-center justify-center gap-3 rounded-[inherit] border-2 border-dashed border-border-accent bg-muted text-muted-foreground">
      <Image class="size-8" weight="bold" />
      <p class="typo-sm text-foreground">Drop a field photo</p>
      <p class="typo-caption">JPG or PNG, up to 10 MB</p>
    </div>
  </AspectRatio.Root>
</Story>
