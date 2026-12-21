<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Checkbox, Input, Label } from "../index.ts"

  const { Story } = defineMeta({
    title: "Primitives/Label",
    component: Label.Root,
    render: template,
    args: {
      children: "Email address",
      for: "story-label-input",
    },
    argTypes: {
      children: {
        control: "text",
      },
      for: {
        control: "text",
      },
    },
  })

  type LabelStoryArgs = {
    children: string
    for?: string
  }
</script>

{#snippet template({ children, ...args }: LabelStoryArgs)}
  <Label.Root {...args}>{children}</Label.Root>
{/snippet}

<Story name="Default" args={{ children: "Email address" }} />

<Story name="With Input" asChild>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <Label.Root for="email">Email address</Label.Root>
    <Input.Root id="email" type="email" placeholder="name@example.com" />
  </div>
</Story>

<Story name="Peer Disabled" asChild>
  <div class="flex items-center gap-3">
    <Checkbox.Root id="updates" disabled />
    <Label.Root for="updates">Send product updates</Label.Root>
  </div>
</Story>

<Story name="Custom Class" asChild>
  <Label.Root for="company" class="typo-title">Farm name</Label.Root>
</Story>
