<script lang="ts" module>
  import { ToggleGroup } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex max-w-full items-center rounded-lg bg-surface text-foreground inset-ring-2 inset-ring-border data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[disabled]:bg-disabled data-[disabled]:inset-ring-disabled-border",
  })

  export type Props = ComponentProps<typeof ToggleGroup.Root>
</script>

<script lang="ts">
  let { value = $bindable(), disabled, class: className, ...restProps }: Props = $props()
</script>

<ToggleGroup.Root
  data-bloom-toggle-group
  bind:value={value as never}
  {...restProps}
  {disabled}
  data-disabled={disabled ? "" : undefined}
  class={variants({ class: className })}
/>

<style>
  :global([data-bloom-toggle-group]) > :global(:first-child) {
    border-top-left-radius: inherit;
    border-bottom-left-radius: inherit;
  }
  :global([data-bloom-toggle-group]) > :global(:last-child) {
    border-top-right-radius: inherit;
    border-bottom-right-radius: inherit;
  }
  :global([data-bloom-toggle-group][data-orientation="vertical"]) > :global(:first-child) {
    border-top-left-radius: inherit;
    border-top-right-radius: inherit;
    border-bottom-left-radius: 0;
  }
  :global([data-bloom-toggle-group][data-orientation="vertical"]) > :global(:last-child) {
    border-bottom-left-radius: inherit;
    border-bottom-right-radius: inherit;
    border-top-right-radius: 0;
  }
</style>
