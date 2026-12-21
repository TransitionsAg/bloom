<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { popoverPanel } from "./panel.js"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: `${popoverPanel} z-50 overflow-visible origin-(--bits-floating-transform-origin)`,
  })

  export type Props = ComponentProps<typeof Popover.Content>
</script>

<script lang="ts">
  const { class: className, collisionPadding = 8, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <Popover.Content {...restProps} {collisionPadding} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <Popover.Content {...restProps} {collisionPadding} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, wrapperProps, open })}
      {#if open}
        <div {...wrapperProps}>
          <div {...props} in:pop out:pop={{ duration: 120, distance: 4 }}>
            {@render children?.()}
          </div>
        </div>
      {/if}
    {/snippet}
  </Popover.Content>
{/if}
