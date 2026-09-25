<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "grid w-full grid-cols-7 gap-0",
  })

  export type Props = ComponentProps<typeof DateRangePicker.GridRow>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.GridRow {...restProps} class={variants({ class: className })} />
