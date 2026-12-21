<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva, type VariantProps } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { popoverPanel, popoverSize } from "./panel.js"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: `${popoverPanel} z-50 overflow-visible origin-(--bits-floating-transform-origin)`,
    variants: { size: popoverSize },
    defaultVariants: { size: "md" },
  })

  export type Props = ComponentProps<typeof Popover.Content> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { size, class: className, collisionPadding = 8, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <Popover.Content {...restProps} {collisionPadding} child={customChild} forceMount={forceMountProp} class={variants({ size, class: className })} />
{:else}
  <Popover.Content {...restProps} {collisionPadding} {forceMount} class={variants({ size, class: className })}>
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
