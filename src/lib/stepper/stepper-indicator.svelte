<script lang="ts" module>
  import { cva } from "../internal/cva.js"
  import type { HTMLAttributes } from "svelte/elements"

  import { getOptionalStepperItemContext, getStepperContext } from "./stepper-context.js"

  export const variants = cva({
    base: "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-surface typo-sm font-medium tabular-nums text-foreground inset-ring inset-ring-control transition-[background-color,color,box-shadow] duration-200 ease-out-soft motion-reduce:transition-none group-enabled/step:group-hover/step:not-data-current:inset-ring-2 group-enabled/step:group-hover/step:not-data-current:inset-ring-foreground data-current:bg-primary data-current:text-primary-foreground data-current:inset-ring-2 data-current:inset-ring-primary-ink data-complete:bg-primary-soft data-complete:text-primary-ink data-complete:inset-ring-transparent data-complete:after:absolute data-complete:after:bottom-1 data-complete:after:h-0.5 data-complete:after:w-2 data-complete:after:rounded-full data-complete:after:bg-current",
  })

  export type Props = HTMLAttributes<HTMLSpanElement> & {
    index?: number
  }
</script>

<script lang="ts">
  const context = getStepperContext("Stepper.Indicator")
  const itemContext = getOptionalStepperItemContext()

  const { index, class: className, children, ...restProps }: Props = $props()

  const targetIndex = $derived(index ?? itemContext?.index() ?? 0)
  const state = $derived(context.getStepState(targetIndex))
</script>

<span
  {...restProps}
  data-index={targetIndex}
  data-state={state}
  data-current={state === "current" ? "" : undefined}
  data-complete={state === "complete" ? "" : undefined}
  data-orientation={context.orientation()}
  class={variants({ class: className })}
>
  <span>
    {#if children}
      {@render children()}
    {:else}
      {targetIndex + 1}
    {/if}
  </span>
</span>
