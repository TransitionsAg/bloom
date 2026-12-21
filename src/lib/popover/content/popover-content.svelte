<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: "z-50 max-h-[var(--bits-popover-content-available-height)] min-w-[min(18rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] overflow-visible rounded-xl border border-border bg-surface p-4 text-foreground shadow-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus origin-[var(--bits-popover-content-transform-origin)] origin-(--bits-floating-transform-origin)",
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
