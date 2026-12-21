<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import type { VariantProps } from "../internal/cva.js"
  import { disclosureRoot } from "../internal/disclosure-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = disclosureRoot

  export type Props = ComponentProps<typeof Collapsible.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  let { open = $bindable(false), variant, disabled, class: className, ...restProps }: Props = $props()
</script>

<Collapsible.Root
  bind:open
  {...restProps}
  {disabled}
  data-disabled={disabled ? "" : undefined}
  data-variant={variant ?? "default"}
  class={variants({ variant, class: [variant === "transparent" && "border-b border-border", className] })}
/>
