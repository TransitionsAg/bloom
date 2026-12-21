<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { buttonBase, buttonIntent, buttonSize } from "../internal/button-classes.js"

  export const variants = cva({
    base: `${buttonBase} ${buttonSize.sm} motion-reduce:transition-none`,
    variants: {
      intent: {
        primary: buttonIntent.primary,
        secondary: buttonIntent.secondary,
        ghost: buttonIntent.ghost,
      },
    },
    defaultVariants: {
      intent: "secondary",
    },
  })

  export type Props = ComponentProps<typeof Popover.Close> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { intent, class: className, ...restProps }: Props = $props()
</script>

<Popover.Close {...restProps} class={variants({ intent, class: className })} />
