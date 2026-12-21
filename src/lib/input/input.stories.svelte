<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Input } from "../index.ts"

  const { Story } = defineMeta({
    title: "Input",
    component: Input.Root,
    render: template,
    args: {
      placeholder: "Enter a value",
      type: "text",
    },
    argTypes: {
      placeholder: {
        control: "text",
      },
      type: {
        control: "select",
        options: ["text", "email", "password", "number", "search", "url", "tel"],
      },
    },
  })

  type InputStoryArgs = {
    placeholder?: string
    type?: string
    value?: string
    disabled?: boolean
  }
</script>

{#snippet template(args: InputStoryArgs)}
  <Input.Root {...args} class="max-w-sm" />
{/snippet}

<Story name="Default" args={{ placeholder: "Email address", type: "email" }} />
<Story name="With Value" args={{ value: "hello@transitions.ag", type: "email" }} />
<Story name="Disabled" args={{ value: "Disabled input", disabled: true }} />
<Story name="Invalid" asChild>
  <Input.Root aria-label="Email" value="not-an-email" aria-invalid="true" class="max-w-sm" />
</Story>

<Story name="Variants" asChild>
  <div class="grid max-w-3xl gap-5 sm:grid-cols-2">
    {#each (["outline", "filled"] as const) as variant}
      <div class="grid gap-3">
        <span class="typo-label capitalize">{variant}</span>
        {#each (["sm", "md", "lg"] as const) as controlSize}
          <Input.Root {controlSize} {variant} aria-label={`Plot · ${variant} ${controlSize}`} value="North meadow" />
        {/each}
      </div>
    {/each}
  </div>
</Story>
