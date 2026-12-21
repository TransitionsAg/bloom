<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva, type VariantProps } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { popoverPanel, popoverSize } from "./panel.js"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: `${popoverPanel} overflow-auto origin-[var(--bits-popover-content-transform-origin)]`,
    variants: { size: popoverSize },
    defaultVariants: { size: "md" },
  })

  export type Props = ComponentProps<typeof Popover.ContentStatic> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { size, class: className, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <Popover.ContentStatic {...restProps} child={customChild} forceMount={forceMountProp} class={variants({ size, class: className })} />
{:else}
  <Popover.ContentStatic {...restProps} {forceMount} class={variants({ size, class: className })}>
    {#snippet child({ props, open })}
      {#if open}
        <div {...props} in:pop out:pop={{ duration: 120, distance: 4 }}>
          {@render children?.()}
        </div>
      {/if}
    {/snippet}
  </Popover.ContentStatic>
{/if}
