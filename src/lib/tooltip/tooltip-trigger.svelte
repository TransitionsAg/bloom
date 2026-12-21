<script lang="ts" module>
  import { Tooltip } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex cursor-pointer items-center justify-center rounded text-foreground underline-offset-4 transition-colors motion-reduce:transition-none enabled:hover:text-primary-ink enabled:hover:underline enabled:hover:decoration-dotted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:text-disabled-foreground data-[state=open]:text-primary-ink",
  })

  export type Props = ComponentProps<typeof Tooltip.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Tooltip.Trigger {...restProps} class={variants({ class: className })} />
