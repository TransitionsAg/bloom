<script lang="ts" module>
  import { DatePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group relative inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border-2 border-transparent bg-transparent p-0 typo-label tabular-nums text-foreground transition-[color,background-color,border-color,border-radius,scale] duration-150 ease-out-soft motion-reduce:transition-none [&:not([data-selected],[data-unavailable],[data-disabled])]:hover:bg-surface-accent [&:not([data-selected],[data-unavailable],[data-disabled])]:hover:border-control [&:not([data-selected],[data-unavailable],[data-disabled])]:hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-safe:active:not-data-[unavailable]:scale-95 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[outside-month]:text-caption data-[unavailable]:cursor-not-allowed data-[unavailable]:text-disabled-foreground data-[unavailable]:line-through after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-transparent data-[today]:font-bold data-[today]:after:bg-current data-[selected]:rounded-leaf data-[selected]:bg-primary data-[selected]:font-semibold data-[selected]:text-primary-foreground data-[selected]:border-primary-ink",
  })

  export type Props = ComponentProps<typeof DatePicker.Day>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DatePicker.Day {...restProps} class={variants({ class: className })} />
