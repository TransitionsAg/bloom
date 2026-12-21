<script lang="ts" module>
  import { Dialog } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { rise } from "../internal/motion.js"

  export const variants = cva({
    base: "fixed left-1/2 top-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-5 rounded-xl inset-ring inset-ring-border bg-surface p-6 text-foreground shadow-lg outline-none motion-safe:transition-[scale,filter] motion-safe:duration-200 motion-safe:ease-out data-nested-open:scale-[calc(1-var(--bits-dialog-nested-count)*0.05)] data-nested-open:blur-[calc(var(--bits-dialog-nested-count)*1px)]",
    variants: {
      size: { sm: "sm:max-w-sm", md: "sm:max-w-lg", lg: "sm:max-w-[min(48rem,calc(100%-2rem))]" },
    },
    defaultVariants: { size: "md" },
  })

  export type Props = ComponentProps<typeof Dialog.Content> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { size, class: className, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <Dialog.Content {...restProps} child={customChild} forceMount={forceMountProp} class={variants({ size, class: className })} />
{:else}
  <Dialog.Content {...restProps} {forceMount} class={variants({ size, class: className })}>
    {#snippet child({ props, open })}
      {#if open}
        <div {...props} in:rise out:rise={{ duration: 140, y: 6, start: 0.98 }}>
          {@render children?.()}
        </div>
      {/if}
    {/snippet}
  </Dialog.Content>
{/if}
