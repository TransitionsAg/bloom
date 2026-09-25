<script lang="ts" module>
  import { Combobox } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: "z-50 max-h-[var(--bits-combobox-content-available-height)] min-w-[var(--bits-combobox-anchor-width)] overflow-hidden rounded-lg border-2 border-border bg-surface p-0 text-foreground outline-none origin-(--bits-floating-transform-origin)",
  })

  export type Props = ComponentProps<typeof Combobox.Content>
</script>

<script lang="ts">
  const { class: className, collisionPadding = 8, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <Combobox.Content {...restProps} {collisionPadding} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <Combobox.Content {...restProps} {collisionPadding} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, wrapperProps, open })}
      {#if open}
        <div {...wrapperProps}>
          <div {...props} in:pop out:pop={{ duration: 120, distance: 4 }}>
            {@render children?.()}
          </div>
        </div>
      {/if}
    {/snippet}
  </Combobox.Content>
{/if}
