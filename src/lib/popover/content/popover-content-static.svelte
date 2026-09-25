<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: "max-h-[var(--bits-popover-content-available-height)] min-w-72 max-w-[calc(100vw-2rem)] overflow-auto rounded-xl inset-ring-2 inset-ring-border bg-surface p-5 text-foreground shadow-lg outline-none origin-[var(--bits-popover-content-transform-origin)]",
  })

  export type Props = ComponentProps<typeof Popover.ContentStatic>
</script>

<script lang="ts">
  const { class: className, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <Popover.ContentStatic {...restProps} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <Popover.ContentStatic {...restProps} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, open })}
      {#if open}
        <div {...props} in:pop out:pop={{ duration: 120, distance: 4 }}>
          {@render children?.()}
        </div>
      {/if}
    {/snippet}
  </Popover.ContentStatic>
{/if}
