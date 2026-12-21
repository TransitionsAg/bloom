<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { Leaf } from "phosphor-svelte"

  import { Label, RadioGroup } from "../index.ts"

  const options = [
    {
      value: "standard",
      label: "Standard",
      description: "Balanced controls for day-to-day planning.",
    },
    {
      value: "focused",
      label: "Focused",
      description: "Reduce noise and surface only urgent transitions.",
    },
    {
      value: "guided",
      label: "Guided",
      description: "Include prompts and checklists for every step.",
    },
  ]

  const { Story } = defineMeta({
    title: "Radio Group",
    component: RadioGroup.Root,
  })
</script>

{#snippet option(id: string, label: string, description: string, value: string)}
  <RadioGroup.Item {value} {id} variant="card">
    <span class="typo-sm">{label}</span>
    <span class="typo-caption group-data-[disabled]/radio-card:text-disabled-foreground">{description}</span>
  </RadioGroup.Item>
{/snippet}

<Story name="Default" asChild>
  <RadioGroup.Root value="focused" name="planning-mode" class="max-w-lg">
    {#each options as item (item.value)}
      {@render option(`radio-${item.value}`, item.label, item.description, item.value)}
    {/each}
  </RadioGroup.Root>
</Story>

<Story name="Horizontal" asChild>
  <RadioGroup.Root value="standard" orientation="horizontal" class="max-w-2xl">
    {#each options as item (item.value)}
      <div class="flex items-center gap-3">
        <RadioGroup.Item id={`horizontal-${item.value}`} value={item.value} />
        <Label.Root for={`horizontal-${item.value}`}>
          {item.label}
        </Label.Root>
      </div>
    {/each}
  </RadioGroup.Root>
</Story>

<Story name="Disabled And Readonly" asChild>
  <div class="grid max-w-lg gap-4">
    <RadioGroup.Root value="focused" disabled>
      {@render option("radio-disabled-standard", "Standard", "The whole group is disabled.", "standard")}
      {@render option("radio-disabled-focused", "Focused", "The current selection is visible but locked.", "focused")}
    </RadioGroup.Root>

    <RadioGroup.Root value="guided" readonly>
      {@render option("radio-readonly-focused", "Focused", "Focusable, but value changes are prevented.", "focused")}
      {@render option("radio-readonly-guided", "Guided", "Readonly state is inherited from the root.", "guided")}
    </RadioGroup.Root>
  </div>
</Story>

<Story name="Custom Indicator" asChild>
  <RadioGroup.Root value="signal" class="max-w-lg">
    <div class="flex items-center gap-3">
      <RadioGroup.Item id="radio-custom" value="signal" class="size-6 rounded-leaf-sm">
        {#snippet children({ checked })}
          {#if checked}
            <Leaf aria-hidden="true" class="size-3.5 animate-bloom-in" weight="fill" />
          {/if}
        {/snippet}
      </RadioGroup.Item>
      <Label.Root for="radio-custom">
        Use your own indicator
      </Label.Root>
    </div>
  </RadioGroup.Root>
</Story>

<Story name="Tones" asChild>
  <div class="grid gap-4">
    {#each (["leaf", "forest"] as const) as tone}
      <div class="flex items-center gap-4">
        <span class="w-16 typo-label capitalize">{tone}</span>
        <RadioGroup.Root value="a" aria-label={`Parcel · ${tone}`} class="flex gap-4">
          <RadioGroup.Item {tone} value="a" aria-label="North" />
          <RadioGroup.Item {tone} value="b" aria-label="South" />
        </RadioGroup.Root>
      </div>
    {/each}
  </div>
</Story>
