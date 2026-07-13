<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "h-10 rounded-md border-2 border-border bg-background px-3 typo-label text-foreground transition-all focus-visible:border-primary focus-visible:outline-none disabled:pointer-events-none disabled:text-disabled-foreground disabled:opacity-50",
  })

  export type Props = ComponentProps<typeof DateRangePicker.MonthSelect>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.MonthSelect {...restProps} class={variants({ class: className })} />
