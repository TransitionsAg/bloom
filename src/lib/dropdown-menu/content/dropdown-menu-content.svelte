<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { optionPanel } from "../../internal/option-classes.js"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: `${optionPanel} z-50 min-w-44 overflow-visible origin-(--bits-floating-transform-origin) py-1 w-(--bits-dropdown-menu-anchor-width)`,
  })

  export type Props = ComponentProps<typeof DropdownMenu.Content>
</script>

<script lang="ts">
  const { class: className, collisionPadding = 8, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <DropdownMenu.Content data-bloom-menu-content {...restProps} {collisionPadding} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <DropdownMenu.Content data-bloom-menu-content {...restProps} {collisionPadding} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, wrapperProps, open })}
      {#if open}
        <div {...wrapperProps}>
          <div {...props} in:pop out:pop={{ duration: 120, distance: 4 }}>
            {@render children?.()}
          </div>
        </div>
      {/if}
    {/snippet}
  </DropdownMenu.Content>
{/if}
