<script lang="ts" module>
  import { NavigationMenu } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "top-full z-10 flex h-3 items-end justify-center overflow-hidden motion-safe:transition-[opacity,transform,width] duration-300 ease-out-soft motion-safe:data-[state=hidden]:animate-dialog-overlay-out data-[state=hidden]:opacity-0 motion-safe:data-[state=visible]:animate-dialog-overlay-in data-[state=visible]:opacity-100",
  })

  export type Props = ComponentProps<typeof NavigationMenu.Indicator>
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<NavigationMenu.Indicator {...restProps} class={variants({ class: className })}>
  {#if children}
    {@render children()}
  {:else}
    <div class="relative top-[60%] size-3 rotate-45 rounded-tl-[3px] border-l border-t border-border bg-surface"></div>
  {/if}
</NavigationMenu.Indicator>
