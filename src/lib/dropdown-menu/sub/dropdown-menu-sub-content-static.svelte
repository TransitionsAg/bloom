<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { optionPanel } from "../../internal/option-classes.js"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { pop } from "../../internal/motion.js"

  export const variants = cva({
    base: `${optionPanel} z-50 min-w-44 overflow-hidden py-1`,
  })

  export type Props = ComponentProps<typeof DropdownMenu.SubContentStatic>
</script>

<script lang="ts">
  const { class: className, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <DropdownMenu.SubContentStatic {...restProps} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <DropdownMenu.SubContentStatic {...restProps} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, open })}
      {#if open}
        <div {...props} in:pop out:pop={{ duration: 120, distance: 4 }}>
          {@render children?.()}
        </div>
      {/if}
    {/snippet}
  </DropdownMenu.SubContentStatic>
{/if}
