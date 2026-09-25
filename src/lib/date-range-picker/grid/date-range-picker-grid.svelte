<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "w-[17.5rem] border-collapse select-none",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Grid>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Grid {...restProps} class={variants({ class: className })} />
