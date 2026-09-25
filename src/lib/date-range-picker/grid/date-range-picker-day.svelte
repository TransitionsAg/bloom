<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-transparent bg-transparent p-0 typo-label tabular-nums text-foreground transition-[color,background-color,border-color,border-radius,scale] duration-200 ease-out-soft hover:bg-surface-accent hover:border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-90 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[outside-month]:text-disabled-foreground data-[unavailable]:text-disabled-foreground data-[unavailable]:line-through after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-transparent data-[today]:font-bold data-[today]:after:bg-primary data-[highlighted]:rounded-none data-[highlighted]:border-transparent data-[highlighted]:bg-primary-soft data-[highlighted]:text-primary-ink data-[selected]:rounded-none data-[selected]:border-transparent data-[selected]:bg-primary-soft data-[selected]:text-primary-ink data-[selection-start]:rounded-[16px_4px_4px_16px] data-[selection-start]:border-primary data-[selection-start]:bg-primary data-[selection-start]:font-semibold data-[selection-start]:text-primary-foreground data-[selection-end]:rounded-[4px_16px_16px_4px] data-[selection-end]:border-primary data-[selection-end]:bg-primary data-[selection-end]:font-semibold data-[selection-end]:text-primary-foreground data-[selection-start]:data-[selection-end]:rounded-leaf data-[today]:data-[selection-start]:after:bg-primary-foreground data-[today]:data-[selection-end]:after:bg-primary-foreground data-[disabled]:data-[selected]:bg-disabled data-[disabled]:data-[selected]:text-disabled-foreground data-[disabled]:data-[selection-start]:border-disabled-border data-[disabled]:data-[selection-end]:border-disabled-border",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Day>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Day {...restProps} class={variants({ class: className })} />
