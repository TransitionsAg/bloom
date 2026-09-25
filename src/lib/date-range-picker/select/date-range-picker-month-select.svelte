<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "h-9 cursor-pointer appearance-none rounded-lg border-2 border-border bg-surface bg-(image:--bloom-select-chevron) bg-[length:14px] bg-[right_10px_center] bg-no-repeat pl-3 pr-8 typo-sm text-foreground transition-[border-color,box-shadow] duration-150 hover:border-border-accent focus-visible:border-focus focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:pointer-events-none disabled:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof DateRangePicker.MonthSelect>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.MonthSelect {...restProps} class={variants({ class: className })} />
