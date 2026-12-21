<script lang="ts" module>
  import { Tooltip } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: "z-50 max-w-64 overflow-visible rounded-md bg-foreground px-2.5 py-1.5 typo-label leading-snug text-pretty wrap-anywhere text-background shadow-sm outline-none origin-(--bits-floating-transform-origin)",
  })

  export type Props = ComponentProps<typeof Tooltip.Content>
</script>

<script lang="ts">
  const { class: className, collisionPadding = 8, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <Tooltip.Content {...restProps} {collisionPadding} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <Tooltip.Content {...restProps} {collisionPadding} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, wrapperProps, open })}
      {#if open}
        <div {...wrapperProps}>
          <div {...props} in:pop={{ duration: 120, distance: 3, start: 0.98 }} out:pop={{ duration: 90, distance: 2, start: 0.98 }}>
            {@render children?.()}
          </div>
        </div>
      {/if}
    {/snippet}
  </Tooltip.Content>
{/if}
