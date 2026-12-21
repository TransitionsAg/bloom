<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Avatar, Input, Label, Popover } from "../index.ts"

  const { Story } = defineMeta({
    title: "Popover",
    component: Popover.Root,
  })
</script>

{#snippet Content()}
  <Popover.Portal>
    <Popover.Content sideOffset={8}>
      <div class="flex flex-col gap-3">
        <div>
          <h3 class="typo-title">Plot size</h3>
          <p class="typo-caption">Set the trial plot before you share it.</p>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="grid gap-1.5">
            <Label.Root for="plot-width">Width (m)</Label.Root>
            <Input.Root id="plot-width" inputmode="numeric" value="120" class="h-10 tabular-nums" />
          </div>
          <div class="grid gap-1.5">
            <Label.Root for="plot-length">Length (m)</Label.Root>
            <Input.Root id="plot-length" inputmode="numeric" value="80" class="h-10 tabular-nums" />
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <Popover.Close>Cancel</Popover.Close>
          <Popover.Close intent="primary">
            Apply
          </Popover.Close>
        </div>
      </div>
      <Popover.Arrow />
    </Popover.Content>
  </Popover.Portal>
{/snippet}

<Story name="Default" asChild>
  <Popover.Root>
    <Popover.Trigger>Edit plot</Popover.Trigger>
    {@render Content()}
  </Popover.Root>
</Story>

<Story name="With Overlay" asChild>
  <Popover.Root>
    <Popover.Trigger>Open details</Popover.Trigger>
    <Popover.Portal>
      <Popover.Overlay />
      <Popover.Content sideOffset={8}>
        <div class="flex max-w-sm flex-col gap-3">
          <h3 class="typo-title">Sowing window</h3>
          <p class="typo-caption">
            Soil temperature is above 8 °C from 14 April. The overlay keeps attention here until you close it.
          </p>
          <Popover.Close class="justify-self-end">Got it</Popover.Close>
        </div>
        <Popover.Arrow />
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</Story>

<Story name="Hover" asChild>
  <Popover.Root>
    <Popover.Trigger openOnHover openDelay={200} closeDelay={100} class="bg-surface text-secondary-foreground inset-ring-2 inset-ring-border hover:bg-surface-accent hover:inset-ring-border-accent data-[state=open]:bg-surface-accent data-[state=open]:inset-ring-border-accent">
      Hover advisor
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Content sideOffset={8} class="max-w-xs">
        <div class="flex items-start gap-3">
          <Avatar.Root class="size-12">
            <Avatar.Fallback>MB</Avatar.Fallback>
          </Avatar.Root>
          <div class="flex flex-col gap-0.5">
            <h3 class="typo-sm">Marie Berger</h3>
            <p class="typo-caption">Field advisor · Vaud</p>
            <p class="mt-1 typo-label text-primary-ink">12 farms in transition</p>
          </div>
        </div>
        <Popover.Arrow />
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</Story>

<Story name="Sizes" asChild>
  <div class="flex flex-wrap gap-4">
    {#each (["sm", "md", "lg"] as const) as size}
      <Popover.Root>
        <Popover.Trigger>Open {size}</Popover.Trigger>
        <Popover.Portal>
          <Popover.Content {size}>
            <h3 class="typo-title">Field notes</h3>
            <p class="typo-md">Clover is emerging along the northern hedgerow.</p>
            <Popover.Close>Close</Popover.Close>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    {/each}
  </div>
</Story>
