<script lang="ts" module>
  import { Pagination } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-8 cursor-pointer select-none items-center justify-center rounded-md typo-sm font-medium tabular-nums text-foreground transition-[color,background-color,box-shadow,scale] duration-150 ease-out-soft motion-reduce:transition-none [&:not([data-selected]):hover]:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-safe:active:scale-95 disabled:pointer-events-none disabled:text-disabled-foreground data-[selected]:bg-primary-soft data-[selected]:font-semibold data-[selected]:inset-ring data-[selected]:inset-ring-primary-ink data-[selected]:enabled:text-primary-ink",
  })

  export type Props = ComponentProps<typeof Pagination.Page>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Pagination.Page {...restProps} class={variants({ class: className })} />
