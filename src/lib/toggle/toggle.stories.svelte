<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { Envelope, TextB } from "phosphor-svelte"

  import { Toggle } from "../index.ts"

  const { Story } = defineMeta({
    title: "Toggle",
    component: Toggle.Root,
    args: {
      pressed: false,
      disabled: false,
    },
    argTypes: {
      pressed: {
        control: "boolean",
      },
      disabled: {
        control: "boolean",
      },
    },
  })

</script>

<Story name="Default" asChild>
  <Toggle.Root pressed={true}>
    <TextB aria-hidden="true" weight="bold" />
    Bold
  </Toggle.Root>
</Story>

<Story name="Icon Only" asChild>
  <Toggle.Root pressed={true} aria-label="Toggle bold">
    <TextB aria-hidden="true" weight="bold" />
  </Toggle.Root>
</Story>

<Story name="States" asChild>
  <div class="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-surface p-6">
    <Toggle.Root pressed={false} aria-label="Bold off">
      <TextB aria-hidden="true" weight="bold" />
      Bold
    </Toggle.Root>
    <Toggle.Root pressed={true} aria-label="Bold on">
      <TextB aria-hidden="true" weight="bold" />
      Bold
    </Toggle.Root>
    <Toggle.Root disabled aria-label="Bold disabled">
      <TextB aria-hidden="true" weight="bold" />
      Bold
    </Toggle.Root>
    <Toggle.Root pressed={true} disabled aria-label="Bold on disabled">
      <TextB aria-hidden="true" weight="bold" />
      Bold
    </Toggle.Root>
  </div>
</Story>

<Story name="With Label" asChild>
  <div class="flex items-start gap-3">
    <Toggle.Root id="toggle-email" aria-labelledby="toggle-email-label">
      <Envelope aria-hidden="true" weight="bold" />
    </Toggle.Root>
    <label for="toggle-email" class="grid gap-0.5 text-foreground">
      <span id="toggle-email-label" class="typo-sm">Email notifications</span>
      <span class="typo-caption">Receive updates via email.</span>
    </label>
  </div>
</Story>
