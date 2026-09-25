<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "text-surface [&>svg]:h-2 [&>svg]:w-4 [&>svg]:-translate-y-0.5 [&>svg]:overflow-visible",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Arrow>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Arrow {...restProps} class={variants({ class: className })}>
  <svg viewBox="0 0 16 8" preserveAspectRatio="none" fill="currentColor" data-arrow="">
    <path d="M0 0L8 7L16 0" stroke="var(--color-border)" stroke-width="2" vector-effect="non-scaling-stroke" />
  </svg>
</DateRangePicker.Arrow>
