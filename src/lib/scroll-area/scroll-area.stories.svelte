<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { ScrollArea } from "../index.ts"

  const practices = ["Cover crop sown", "Soil sample taken", "Hedge planted", "Reduced tillage", "Compost spread", "Grazing moved"]
  const fields = ["North parcel", "Orchard strip", "River field", "Hilltop", "Barn meadow", "South terrace"]
  const rows = Array.from({ length: 18 }, (_, index) => ({
    practice: practices[index % practices.length],
    field: fields[(index * 5) % fields.length],
    day: 28 - index,
  }))

  const columns = ["Assess", "Plan", "Sow", "Monitor", "Verify", "Report"]

  const { Story } = defineMeta({
    title: "Scroll Area",
    component: ScrollArea.Root,
  })
</script>

{#snippet VerticalArea(type: "hover" | "scroll" | "auto" | "always" = "auto")}
  <ScrollArea.Root {type} class="h-80 w-full max-w-sm">
    <ScrollArea.Viewport aria-label="Field log">
      <div class="space-y-6 p-6">
        <div>
          <h3 class="typo-title">Field log</h3>
          <p class="mt-0.5 typo-caption">Everything logged this month.</p>
        </div>

        <div class="divide-y divide-border">
          {#each rows as row, index (index)}
            <div class="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
              <div class="min-w-0">
                <p class="truncate typo-sm">{row.practice}</p>
                <p class="truncate typo-caption">{row.field}</p>
              </div>
              <span class="shrink-0 typo-xs tabular-nums text-muted-foreground">{row.day} Sep</span>
            </div>
          {/each}
        </div>
      </div>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
{/snippet}

<Story name="Default" asChild>
  {@render VerticalArea()}
</Story>

<Story name="Always Visible" asChild>
  {@render VerticalArea("always")}
</Story>

<Story name="Horizontal" asChild>
  <ScrollArea.Root type="always" class="w-full max-w-sm">
    <ScrollArea.Viewport>
      <div class="flex w-max gap-3 p-6">
        {#each columns as column (column)}
          <section class="w-44 rounded-lg bg-muted p-4">
            <h3 class="typo-sm">{column}</h3>
            <p class="mt-1 typo-caption">Checklist, owner and notes for this step.</p>
          </section>
        {/each}
      </div>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="horizontal">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
</Story>

<Story name="Both Directions" asChild>
  <ScrollArea.Root type="always" class="h-64 w-full max-w-sm">
    <ScrollArea.Viewport>
      <div class="grid w-[640px] grid-cols-3 gap-3 p-6">
        {#each rows.slice(0, 12) as row, index (index)}
          <div class="rounded-lg bg-muted p-3">
            <p class="typo-sm">{row.practice}</p>
            <p class="mt-0.5 typo-caption">{row.field} · step {columns[index % columns.length]}</p>
          </div>
        {/each}
      </div>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Scrollbar orientation="horizontal">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
</Story>

<Story name="Surfaces" asChild>
  <div class="grid max-w-3xl gap-6 bg-neutral-50 p-6 sm:grid-cols-2">
    {#each (["default", "flat", "elevated", "muted"] as const) as variant}
      <ScrollArea.Root {variant} type="auto" class="h-40">
        <ScrollArea.Viewport aria-label={variant}>
          <div class="space-y-3 p-6">
            <h3 class="typo-title capitalize">{variant}</h3>
            {#each practices as practice}<p>{practice}</p>{/each}
          </div>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
      </ScrollArea.Root>
    {/each}
  </div>
</Story>
