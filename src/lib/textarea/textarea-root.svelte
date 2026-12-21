<script lang="ts" module>
  import { fieldBase } from "../internal/field-classes.js"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { fieldDefaults, fieldVariants, textareaSize } from "../internal/control-variants.js"
  import type { HTMLTextareaAttributes } from "svelte/elements"

  export const variants = cva({
    base: `flex w-full min-w-0 ${fieldBase}`,
    variants: { ...fieldVariants, controlSize: textareaSize },
    defaultVariants: fieldDefaults,
  })

  export type Props = HTMLTextareaAttributes & VariantProps<typeof variants>
</script>

<script lang="ts">
  let { value = $bindable(), controlSize, variant, class: className, ...restProps }: Props = $props()
</script>

<textarea bind:value {...restProps} class={variants({ controlSize, variant, class: className })}></textarea>
