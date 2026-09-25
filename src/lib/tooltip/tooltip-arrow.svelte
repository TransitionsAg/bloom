<script lang="ts" module>
  import { Tooltip } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "text-foreground [&>svg]:h-1.5 [&>svg]:w-3 [&>svg]:-translate-y-px [&>svg]:overflow-visible",
  })

  export type Props = ComponentProps<typeof Tooltip.Arrow>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Tooltip.Arrow {...restProps} class={variants({ class: className })}>
  <svg viewBox="0 0 16 8" preserveAspectRatio="none" fill="currentColor" data-arrow="">
    <path d="M0 0L8 7L16 0Z" />
  </svg>
</Tooltip.Arrow>
