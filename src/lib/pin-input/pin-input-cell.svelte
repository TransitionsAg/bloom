<script lang="ts" module>
  import { PinInput } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex size-12 items-center justify-center rounded-lg border-2 border-border bg-field text-xl font-semibold tabular-nums text-field-foreground outline-none transition-[background-color,border-color,box-shadow,scale] duration-150 ease-out-soft group-hover/pin-input:border-border-accent group-hover/pin-input:bg-field-accent data-[active]:scale-105 data-[active]:border-focus data-[active]:bg-surface data-[active]:ring-4 data-[active]:ring-primary/20 group-has-[:disabled]/pin-input:border-disabled-border group-has-[:disabled]/pin-input:bg-disabled group-has-[:disabled]/pin-input:text-disabled-foreground",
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
      <span class="animate-rise-in">{cell.char}</span>
    {/if}
    {#if cell.hasFakeCaret}
      <span class="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span class="h-6 w-0.5 animate-[caret-blink_1.1s_ease-out_infinite] rounded-full bg-foreground"></span>
      </span>
    {/if}
  {/if}
</PinInput.Cell>
