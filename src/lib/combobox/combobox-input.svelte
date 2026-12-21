<script lang="ts" module>
  import { Combobox } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { fieldDefaults, fieldVariants } from "../internal/control-variants.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex w-full min-w-0 rounded-lg border-2 border-control bg-field px-4 text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft placeholder:text-caption enabled:hover:not-focus-visible:border-foreground enabled:hover:not-focus-visible:bg-field-accent focus-visible:border-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground disabled:placeholder:text-disabled-foreground",
    variants: fieldVariants,
    defaultVariants: fieldDefaults,
  })

  export type Props = ComponentProps<typeof Combobox.Input> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { controlSize, variant, class: className, ...restProps }: Props = $props()
</script>

<Combobox.Input {...restProps} class={variants({ controlSize, variant, class: className })} />
