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

{#snippet VerticalArea(type: "hover" | "scroll" | "auto" | "always" = "hover")}
  <ScrollArea.Root {type} class="h-72 w-80">
    <ScrollArea.Viewport class="p-5">
      <div class="space-y-4">
        <div>
          <h3 class="typo-title">Field log</h3>
          <p class="mt-0.5 typo-caption">Everything logged this month.</p>
        </div>

        <div class="grid gap-2">
          {#each rows as row, index (index)}
            <div class="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2.5">
              <div class="min-w-0">
                <p class="truncate typo-sm">{row.practice}</p>
                <p class="truncate typo-caption text-xs">{row.field}</p>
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
  <ScrollArea.Root type="always" class="w-96">
    <ScrollArea.Viewport>
      <div class="flex w-max gap-3 p-5">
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
  <ScrollArea.Root type="always" class="h-64 w-96">
    <ScrollArea.Viewport>
      <div class="grid w-[640px] grid-cols-3 gap-3 p-5">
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
