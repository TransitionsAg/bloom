<script lang="ts" module>
  import { DatePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "w-full border-collapse select-none space-y-1",
  })

  export type Props = ComponentProps<typeof DatePicker.Grid>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DatePicker.Grid {...restProps} class={variants({ class: className })} />
