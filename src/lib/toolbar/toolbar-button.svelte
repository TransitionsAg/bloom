<script lang="ts" module>
  import { Toolbar } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-8 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 typo-sm text-foreground transition-[color,background-color,scale] duration-200 ease-out-soft hover:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.94] disabled:pointer-events-none disabled:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0",
  })

  export type Props = ComponentProps<typeof Toolbar.Button>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Toolbar.Button {...restProps} class={variants({ class: className })} />
