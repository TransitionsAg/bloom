<script lang="ts" module>
  import { fieldBase } from "../internal/field-classes.js"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { fieldDefaults, fieldVariants } from "../internal/control-variants.js"
  import type { HTMLInputAttributes } from "svelte/elements"

  export const variants = cva({
    base: `inline-flex w-full min-w-0 px-4 ${fieldBase}`,
    variants: fieldVariants,
    defaultVariants: fieldDefaults,
  })

  export type Props = HTMLInputAttributes & VariantProps<typeof variants>
</script>

<script lang="ts">
  let { value = $bindable(), controlSize, variant, class: className, ...restProps }: Props = $props()
</script>

<input bind:value {...restProps} class={variants({ controlSize, variant, class: className })} />
