<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"
  import { fade } from "svelte/transition"

  export const variants = cva({
    base: "z-50 min-w-44 overflow-visible rounded-lg border-2 border-border bg-surface text-foreground shadow-lg outline-none transition-colors has-[[data-highlighted]]:border-border-accent",
  })

  export type Props = ComponentProps<typeof DropdownMenu.Content>
</script>

<script lang="ts">
  const { class: className, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <DropdownMenu.Content data-bloom-menu-content {...restProps} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <DropdownMenu.Content data-bloom-menu-content {...restProps} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, wrapperProps, open })}
      {#if open}
        <div {...wrapperProps}>
          <div {...props} transition:fade={{ duration: 120 }}>
            {@render children?.()}
          </div>
        </div>
      {/if}
    {/snippet}
  </DropdownMenu.Content>
{/if}

<style>
  :global([data-bloom-menu-content]) > :global(:first-child) {
    border-top-left-radius: inherit;
    border-top-right-radius: inherit;
  }
  :global([data-bloom-menu-content]) > :global(:last-child) {
    border-bottom-left-radius: inherit;
    border-bottom-right-radius: inherit;
  }
</style>
