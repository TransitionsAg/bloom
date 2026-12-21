<script lang="ts" module>
  import { NavigationMenu } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative mt-2 h-[var(--bits-navigation-menu-viewport-height)] w-full origin-[top_center] overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-md motion-safe:transition-[width,height] duration-300 ease-out-soft motion-safe:data-[state=closed]:animate-nav-menu-scale-out motion-safe:data-[state=open]:animate-nav-menu-scale-in sm:w-[var(--bits-navigation-menu-viewport-width)]",
  })

  export type Props = ComponentProps<typeof NavigationMenu.Viewport>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<NavigationMenu.Viewport {...restProps} class={variants({ class: className })} />
