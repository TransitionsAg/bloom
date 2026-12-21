<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { fieldDefaults, fieldVariants } from "../internal/control-variants.js"
  import { optionTrigger } from "../internal/option-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: optionTrigger,
    variants: fieldVariants,
    defaultVariants: fieldDefaults,
  })

  export type Props = ComponentProps<typeof Select.Trigger> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { controlSize, variant, class: className, ...restProps }: Props = $props()
</script>

<Select.Trigger {...restProps} class={variants({ controlSize, variant, class: className })} />
