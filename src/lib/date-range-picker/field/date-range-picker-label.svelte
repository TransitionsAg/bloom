<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "select-none typo-sm text-foreground data-[disabled]:text-disabled-foreground data-[invalid]:text-destructive",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Label>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Label {...restProps} class={variants({ class: className })} />
