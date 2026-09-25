<script lang="ts" module>
  import { AlertDialog } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { buttonBase, buttonIntent, buttonSize } from "../internal/button-classes.js"

  export const variants = cva({
    base: `${buttonBase} ${buttonSize.md}`,
    variants: {
      intent: {
        primary: buttonIntent.primary,
        destructive:
          buttonIntent.destructive,
      },
    },
    defaultVariants: {
      intent: "primary",
    },
  })

  export type Props = ComponentProps<typeof AlertDialog.Action> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { intent, class: className, ...restProps }: Props = $props()
</script>

<AlertDialog.Action {...restProps} class={variants({ intent, class: className })} />
