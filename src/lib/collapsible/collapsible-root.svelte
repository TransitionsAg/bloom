<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import { cva, type VariantProps } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex w-full flex-col overflow-hidden rounded-lg text-foreground transition-colors data-[disabled]:text-disabled-foreground",
    variants: {
      variant: {
        default:
          "border-2 border-border bg-surface has-[[data-collapsible-trigger]:hover]:border-border-accent data-[disabled]:border-disabled-border data-[disabled]:bg-disabled",
        transparent: "bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  })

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
  class={variants({ variant, class: className })}
/>
