<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "text-surface [&>svg]:h-2 [&>svg]:w-4 [&>svg]:-translate-y-[2px] [&>svg]:overflow-visible",
  })

  export type Props = ComponentProps<typeof Popover.Arrow>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Popover.Arrow {...restProps} class={variants({ class: className })}>
  <svg aria-hidden="true" viewBox="0 0 16 8" preserveAspectRatio="none" fill="currentColor" data-arrow="">
    <path d="M0 0L8 7L16 0" stroke="var(--popover-border, var(--color-border))" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
  </svg>
</Popover.Arrow>
