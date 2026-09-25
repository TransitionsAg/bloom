<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "rounded-lg p-3 text-foreground data-[disabled]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Calendar>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Calendar {...restProps} class={variants({ class: className })} />
