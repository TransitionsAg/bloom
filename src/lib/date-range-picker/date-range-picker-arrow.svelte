<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "text-surface [&>svg]:h-1.5 [&>svg]:w-4",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Arrow>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Arrow {...restProps} class={variants({ class: className })} />

<style>
  :global([data-arrow] polygon) {
    stroke: var(--color-border);
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
  }
</style>
