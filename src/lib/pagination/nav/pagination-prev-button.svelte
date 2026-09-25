<script lang="ts" module>
  import { Pagination } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-10 cursor-pointer select-none items-center justify-center rounded-lg bg-surface text-foreground shadow-xs inset-ring-2 inset-ring-border transition-[color,background-color,box-shadow,translate,scale] duration-150 ease-out-soft hover:-translate-y-px hover:bg-surface-accent hover:inset-ring-border-accent hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:translate-y-0 active:scale-[0.94] disabled:pointer-events-none disabled:bg-disabled disabled:text-disabled-foreground disabled:shadow-none disabled:inset-ring-0 [&_svg]:size-4 [&_svg]:shrink-0",
  })

  export type Props = ComponentProps<typeof Pagination.PrevButton>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Pagination.PrevButton {...restProps} class={variants({ class: className })} />
