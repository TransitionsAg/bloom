<script lang="ts" module>
  import { NavigationMenu } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "absolute left-0 top-0 w-full outline-none motion-safe:data-[motion=from-end]:animate-nav-menu-enter-from-right motion-safe:data-[motion=from-start]:animate-nav-menu-enter-from-left motion-safe:data-[motion=to-end]:animate-nav-menu-exit-to-right motion-safe:data-[motion=to-start]:animate-nav-menu-exit-to-left sm:w-auto",
  })

  export type Props = ComponentProps<typeof NavigationMenu.Content>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<NavigationMenu.Content {...restProps} class={variants({ class: className })} />
