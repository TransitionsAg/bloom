<script lang="ts" module>
  import { Pagination } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-8 cursor-pointer select-none items-center justify-center rounded-md typo-sm tabular-nums text-foreground transition-[color,background-color,box-shadow,scale] duration-200 ease-out-soft hover:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.94] disabled:pointer-events-none disabled:text-disabled-foreground data-[selected]:bg-primary-soft data-[selected]:text-primary-ink data-[selected]:inset-ring-2 data-[selected]:inset-ring-primary-200 data-[selected]:hover:bg-primary-soft-accent",
  })

  export type Props = ComponentProps<typeof Pagination.Page>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Pagination.Page {...restProps} class={variants({ class: className })} />
