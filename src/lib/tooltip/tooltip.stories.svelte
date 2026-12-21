<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { Info, Plant } from "phosphor-svelte"

  import { Button, Tooltip } from "../index.ts"

  const { Story } = defineMeta({
    title: "Tooltip",
    component: Tooltip.Root,
  })

  const sides = [
    { side: "top", label: "Top", tip: "Shows above" },
    { side: "left", label: "Left", tip: "Shows on the left" },
    { side: "right", label: "Right", tip: "Shows on the right" },
    { side: "bottom", label: "Bottom", tip: "Shows below" },
  ] as const
</script>

{#snippet sideTip(item: (typeof sides)[number])}
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button.Root {...props} intent="secondary" size="sm" class="w-24">{item.label}</Button.Root>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content side={item.side} sideOffset={6}>
        {item.tip}
        <Tooltip.Arrow />
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
{/snippet}

<Story name="Default" asChild>
  <Tooltip.Provider delayDuration={200}>
    <Tooltip.Root>
      <Tooltip.Trigger>
        {#snippet child({ props })}
          <Button.Root {...props} intent="secondary" size="square" aria-label="Add a field">
            <Plant aria-hidden="true" weight="bold" />
          </Button.Root>
        {/snippet}
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content sideOffset={6}>
          Add a field
          <Tooltip.Arrow />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  </Tooltip.Provider>
</Story>

<Story name="Sides" asChild>
  <Tooltip.Provider delayDuration={150}>
    <div class="grid w-fit grid-cols-3 place-items-center gap-3 p-8">
      <div></div>
      {@render sideTip(sides[0])}
      <div></div>
      {@render sideTip(sides[1])}
      <span class="typo-caption">Hover a side</span>
      {@render sideTip(sides[2])}
      <div></div>
      {@render sideTip(sides[3])}
      <div></div>
    </div>
  </Tooltip.Provider>
</Story>

<Story name="Instant" asChild>
  <Tooltip.Provider delayDuration={0}>
    <p class="flex items-center gap-1.5 typo-md text-foreground">
      Soil organic matter
      <Tooltip.Root>
        <Tooltip.Trigger class="text-muted-foreground" aria-label="What is soil organic matter?">
          <Info aria-hidden="true" class="size-4" weight="bold" />
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content sideOffset={6}>
            Share of the topsoil made of living and decomposed matter.
            <Tooltip.Arrow />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </p>
  </Tooltip.Provider>
</Story>
