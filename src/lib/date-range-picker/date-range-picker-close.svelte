<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { buttonBase, buttonIntent, buttonSize } from "../internal/button-classes.js"

  export const variants = cva({
    base: `${buttonBase} ${buttonSize.sm} ${buttonIntent.secondary}`,
  })

  export type Props = ComponentProps<typeof DateRangePicker.Close>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Close {...restProps} class={variants({ class: className })} />
