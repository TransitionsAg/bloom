<script lang="ts" module>
  import { ToggleGroup } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative inline-flex max-w-full items-center gap-1 rounded-lg bg-surface p-1 text-foreground shadow-xs inset-ring-2 inset-ring-border data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[disabled]:shadow-none",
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
