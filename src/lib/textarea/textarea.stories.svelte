<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Textarea } from "../index.ts"

  const { Story } = defineMeta({
    title: "Primitives/Textarea",
    component: Textarea.Root,
    render: template,
    args: {
      placeholder: "Enter a message",
      rows: 4,
    },
    argTypes: {
      placeholder: {
        control: "text",
      },
      rows: {
        control: "number",
      },
    },
  })

  type TextareaStoryArgs = {
    placeholder?: string
    rows?: number
    value?: string
    disabled?: boolean
  }
</script>

{#snippet template(args: TextareaStoryArgs)}
  <Textarea.Root aria-label="Field notes" {...args} class="max-w-sm" />
{/snippet}

<Story name="Default" args={{ placeholder: "Tell us what you think" }} />
<Story name="With Value" args={{ value: "Regenerative transitions start in the soil." }} />
<Story name="Disabled" args={{ value: "Disabled textarea", disabled: true }} />
<Story name="Invalid" asChild>
  <Textarea.Root aria-label="Field notes" value="Too short" aria-invalid="true" class="max-w-sm" />
</Story>

<Story name="Variants" asChild>
  <div class="grid max-w-3xl gap-5 sm:grid-cols-2">
    {#each (["outline", "filled"] as const) as variant}
      <div class="grid gap-3">
        <span class="typo-label capitalize">{variant}</span>
        {#each (["sm", "md", "lg"] as const) as controlSize}
          <Textarea.Root {controlSize} {variant} aria-label={`Plot · ${variant} ${controlSize}`} value="North meadow" />
        {/each}
      </div>
    {/each}
  </div>
</Story>
