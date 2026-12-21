<script lang="ts" module>
  import { Checkbox } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { choiceTone } from "../internal/control-variants.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "peer inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border-2 border-control bg-surface text-primary-foreground motion-safe:transition-[background-color,border-color,box-shadow,scale] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-safe:enabled:not-data-[readonly]:active:scale-95 disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground data-[readonly]:cursor-default data-[state=checked]:border-primary-ink data-[state=checked]:bg-primary data-[state=indeterminate]:border-primary-ink data-[state=indeterminate]:bg-primary enabled:not-data-[readonly]:data-[state=checked]:hover:bg-primary-pressed enabled:not-data-[readonly]:hover:ring-4 enabled:not-data-[readonly]:hover:ring-foreground/10 enabled:not-data-[readonly]:data-[state=indeterminate]:hover:bg-primary-pressed enabled:not-data-[readonly]:data-[state=unchecked]:hover:border-foreground enabled:not-data-[readonly]:data-[state=unchecked]:hover:bg-surface-accent disabled:data-[state=checked]:border-disabled-border disabled:data-[state=checked]:bg-disabled disabled:data-[state=indeterminate]:border-disabled-border disabled:data-[state=indeterminate]:bg-disabled",
    variants: { tone: choiceTone },
    defaultVariants: { tone: "leaf" },
  })

  export type Props = ComponentProps<typeof Checkbox.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  let { checked = $bindable(false), indeterminate = $bindable(false), tone, class: className, child, children: childContent, ...restProps }: Props = $props()
</script>

{#if child}
  <Checkbox.Root bind:checked bind:indeterminate {...restProps} {child} class={variants({ tone, class: className })} />
{:else}
  <Checkbox.Root bind:checked bind:indeterminate {...restProps} class={variants({ tone, class: className })}>
    {#snippet children({ checked, indeterminate })}
      {#if childContent}
        {@render childContent({ checked, indeterminate })}
      {:else}
        <span class="inline-flex size-3.5 items-center justify-center">
          {#if indeterminate}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.5" aria-hidden="true">
              <path d="M3.5 8h9" pathLength="24" stroke-dasharray="24" class="motion-safe:animate-check-draw" />
            </svg>
          {:else if checked}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.75" aria-hidden="true">
              <path d="m3.5 8 3 3 6-6" pathLength="24" stroke-dasharray="24" class="motion-safe:animate-check-draw" />
            </svg>
          {/if}
        </span>
      {/if}
    {/snippet}
  </Checkbox.Root>
{/if}
