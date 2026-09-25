<script lang="ts" module>
  import { AlertDialog } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { softFade } from "../internal/motion.js"

  export const variants = cva({
    base: "fixed inset-0 z-50 bg-primary-950/35 backdrop-blur-[3px]",
  })

  export type Props = ComponentProps<typeof AlertDialog.Overlay>
</script>

<script lang="ts">
  const { class: className, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <AlertDialog.Overlay {...restProps} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <AlertDialog.Overlay {...restProps} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, open })}
      {#if open}
        <div {...props} in:softFade={{ duration: 220 }} out:softFade={{ duration: 140 }}>
          {@render children?.({ open })}
        </div>
      {/if}
    {/snippet}
  </AlertDialog.Overlay>
{/if}
