<script lang="ts" module>
  import { AlertDialog } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { buttonBase, buttonIntent, buttonSize } from "../internal/button-classes.js"

  export const variants = cva({
    base: `${buttonBase} ${buttonSize.md} ${buttonIntent.secondary}`,
  })

  export type Props = ComponentProps<typeof AlertDialog.Cancel>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<AlertDialog.Cancel {...restProps} class={variants({ class: className })} />
