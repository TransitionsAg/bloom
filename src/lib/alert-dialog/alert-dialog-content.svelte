<script lang="ts" module>
  import { AlertDialog } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { rise } from "../internal/motion.js"

  export const variants = cva({
    base: "fixed left-1/2 top-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-5 rounded-xl inset-ring-2 inset-ring-border bg-surface p-6 text-foreground shadow-lg outline-none sm:max-w-lg",
  })

  export type Props = ComponentProps<typeof AlertDialog.Content>
</script>

<script lang="ts">
  const { class: className, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <AlertDialog.Content {...restProps} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <AlertDialog.Content {...restProps} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, open })}
      {#if open}
        <div {...props} in:rise out:rise={{ duration: 140, y: 6, start: 0.98 }}>
          {@render children?.()}
        </div>
      {/if}
    {/snippet}
  </AlertDialog.Content>
{/if}
