<script lang="ts" module>
  import { cva } from "../internal/cva.js"
  import type { HTMLButtonAttributes } from "svelte/elements"

  export const variants = cva({
    base: "group inline-flex h-9 w-max cursor-pointer select-none items-center justify-center gap-1.5 rounded-md px-3.5 typo-sm font-medium text-foreground transition-colors duration-150 motion-reduce:transition-none enabled:hover:bg-surface-accent enabled:active:bg-primary-soft enabled:active:text-primary-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0",
  })

  export type Props = HTMLButtonAttributes
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<button type="button" {...restProps} class={variants({ class: className })}>
  {@render children?.()}
</button>
