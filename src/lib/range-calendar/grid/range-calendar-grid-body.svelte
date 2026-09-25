<script lang="ts" module>
  import { RangeCalendar } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "",
  })

  export type Props = ComponentProps<typeof RangeCalendar.GridBody>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<RangeCalendar.GridBody {...restProps} class={variants({ class: className })} />
