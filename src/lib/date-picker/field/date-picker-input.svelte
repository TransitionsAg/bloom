<script lang="ts" module>
  import { DatePicker } from "bits-ui"
  import { cva, type VariantProps } from "../../internal/cva.js"
  import { fieldDefaults, fieldVariants } from "../../internal/control-variants.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex w-full min-w-0 select-none items-center gap-0.5 rounded-lg border-2 border-control bg-field pl-3 pr-1.5 py-0 text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft motion-reduce:transition-none hover:border-foreground focus-within:border-focus focus-within:bg-surface focus-within:ring-4 focus-within:ring-primary/20 hover:focus-within:bg-surface hover:focus-within:border-focus focus-within:outline-none data-disabled:pointer-events-none data-disabled:border-disabled-border data-disabled:bg-disabled data-disabled:text-disabled-foreground data-invalid:border-destructive data-invalid:focus-within:border-destructive data-invalid:focus-within:ring-destructive/15 [&_[contenteditable=true]]:cursor-text [&_[data-segment]]:rounded [&_[data-segment]]:px-0.5 [&_[contenteditable=true]:not(:focus)]:hover:bg-surface-accent [&_[data-segment]]:focus:outline-none [&_[data-segment]]:focus:bg-surface [&_[data-segment]]:focus:text-foreground [&_[data-segment]]:focus:ring-2 [&_[data-segment]]:focus:ring-focus",
    variants: fieldVariants,
    defaultVariants: fieldDefaults,
  })

  export type Props = ComponentProps<typeof DatePicker.Input> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { controlSize, variant, class: className, ...restProps }: Props = $props()
</script>

<DatePicker.Input {...restProps} class={variants({ controlSize, variant, class: className })} />
