<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { pop } from "../internal/motion.js"

  export const variants = cva({
    base: "z-50 w-max max-w-[calc(100vw-2rem)] overflow-x-auto rounded-xl border-2 border-border bg-surface p-2 text-foreground shadow-lg outline-none sm:w-auto origin-(--bits-floating-transform-origin)",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Content>
</script>

<script lang="ts">
  const { class: className, collisionPadding = 8, child: customChild, children, forceMount: forceMountProp, ...restProps }: Props = $props()
  const forceMount = $derived(forceMountProp ?? true)
</script>

{#if customChild}
  <DateRangePicker.Content {...restProps} {collisionPadding} child={customChild} forceMount={forceMountProp} class={variants({ class: className })} />
{:else}
  <DateRangePicker.Content {...restProps} {collisionPadding} {forceMount} class={variants({ class: className })}>
    {#snippet child({ props, wrapperProps, open })}
      {#if open}
        <div {...wrapperProps}>
          <div {...props} in:pop out:pop={{ duration: 120, distance: 4 }}>
            {@render children?.()}
          </div>
        </div>
      {/if}
    {/snippet}
  </DateRangePicker.Content>
{/if}
