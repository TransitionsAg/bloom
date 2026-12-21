<script lang="ts" module>
  import { PinInput } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex size-12 items-center justify-center rounded-lg border-2 border-control bg-field text-xl font-medium tabular-nums text-field-foreground transition-[background-color,border-color,box-shadow] duration-150 ease-out-soft motion-reduce:transition-none group-hover/pin-input:not-data-[active]:border-primary-ink data-[active]:border-focus data-[active]:bg-primary-soft data-[active]:inset-ring-1 data-[active]:inset-ring-focus group-has-[:focus-visible]/pin-input:data-[active]:outline-2 group-has-[:focus-visible]/pin-input:data-[active]:outline-offset-2 group-has-[:focus-visible]/pin-input:data-[active]:outline-focus group-has-[:disabled]/pin-input:border-dashed group-has-[:disabled]/pin-input:border-disabled-border group-has-[:disabled]/pin-input:bg-disabled group-has-[:disabled]/pin-input:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof PinInput.Cell>
</script>

<script lang="ts">
  const { class: className, cell, children, ...restProps }: Props = $props()
</script>

<PinInput.Cell {...restProps} {cell} class={variants({ class: className })}>
  {#if children}
    {@render children()}
  {:else}
    {#if cell.char !== null && cell.char !== undefined}
      <span class="motion-safe:animate-rise-in">{cell.char}</span>
    {/if}
    {#if cell.hasFakeCaret}
      <span class="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span class="h-6 w-0.5 motion-safe:animate-[caret-blink_1.1s_ease-out_infinite] rounded-full bg-primary-ink"></span>
      </span>
    {/if}
  {/if}
</PinInput.Cell>
