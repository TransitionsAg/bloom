<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { TextB, TextItalic, TextUnderline } from "phosphor-svelte"

  import { ToggleGroup } from "../index.ts"

  const { Story } = defineMeta({
    title: "Toggle Group",
    component: ToggleGroup.Root,
  })

  const formattingItems = [
    { value: "bold", label: "Bold", icon: TextB },
    { value: "italic", label: "Italic", icon: TextItalic },
    { value: "underline", label: "Underline", icon: TextUnderline },
  ]

  const alignmentItems = [
    { value: "left", label: "Left" },
    { value: "center", label: "Center" },
    { value: "right", label: "Right" },
  ]
</script>

<Story name="Multiple" asChild>
  <ToggleGroup.Root type="multiple" value={["bold"]} aria-label="Text formatting">
    {#each formattingItems as item (item.value)}
      <ToggleGroup.Item value={item.value} aria-label={item.label} class="px-0">
        <item.icon aria-hidden="true" weight="bold" />
      </ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>
</Story>

<Story name="Single" asChild>
  <ToggleGroup.Root type="single" value="center" aria-label="Text alignment">
    {#each alignmentItems as item (item.value)}
      <ToggleGroup.Item value={item.value}>{item.label}</ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>
</Story>

<Story name="Vertical" asChild>
  <ToggleGroup.Root type="single" value="left" orientation="vertical" aria-label="Panel alignment">
    {#each alignmentItems as item (item.value)}
      <ToggleGroup.Item value={item.value}>{item.label}</ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>
</Story>

<Story name="Disabled" asChild>
  <div class="flex flex-wrap gap-4">
    <ToggleGroup.Root type="multiple" value={["bold"]} disabled aria-label="Disabled formatting">
      {#each formattingItems as item (item.value)}
        <ToggleGroup.Item value={item.value} aria-label={item.label} class="px-0">
          <item.icon aria-hidden="true" weight="bold" />
        </ToggleGroup.Item>
      {/each}
    </ToggleGroup.Root>

    <ToggleGroup.Root type="single" value="center" aria-label="Partially disabled alignment">
      {#each alignmentItems as item, index (item.value)}
        <ToggleGroup.Item value={item.value} disabled={index === 2}>{item.label}</ToggleGroup.Item>
      {/each}
    </ToggleGroup.Root>
  </div>
</Story>
