<script lang="ts" module>
  import { Pagination } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-10 cursor-pointer select-none items-center justify-center rounded-lg bg-surface text-foreground font-medium inset-ring-2 inset-ring-control transition-colors duration-150 ease-out-soft motion-reduce:transition-none hover:bg-surface-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:bg-disabled disabled:text-disabled-foreground disabled:inset-ring-0 [&_svg]:size-4 [&_svg]:shrink-0 motion-safe:[&_svg]:transition-transform motion-safe:[&_svg]:duration-150 motion-safe:[&_svg]:ease-out-soft motion-safe:hover:[&_svg]:-translate-x-0.5 motion-safe:rtl:hover:[&_svg]:translate-x-0.5",
  })

  export type Props = ComponentProps<typeof Pagination.PrevButton>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Pagination.PrevButton {...restProps} class={variants({ class: className })} />
