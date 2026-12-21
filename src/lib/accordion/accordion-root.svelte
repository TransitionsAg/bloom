<script lang="ts" module>
  import { Accordion } from "bits-ui"
  import type { VariantProps } from "../internal/cva.js"
  import { disclosureRoot } from "../internal/disclosure-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = disclosureRoot

  export type Props = ComponentProps<typeof Accordion.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  let { value = $bindable(), variant, disabled, class: className, ...restProps }: Props = $props()
</script>

<Accordion.Root
  bind:value={value as never}
  {...restProps}
  {disabled}
  data-disabled={disabled ? "" : undefined}
  data-variant={variant ?? "default"}
  class={variants({ variant, class: className })}
/>
