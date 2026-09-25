<script lang="ts" module>
  import { cva } from "../internal/cva.js"
  import type { HTMLTextareaAttributes } from "svelte/elements"

  export const variants = cva({
    base: "flex min-h-24 w-full min-w-0 rounded-lg border-2 border-border bg-field px-4 py-3 typo-md text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft placeholder:text-caption hover:border-border-accent hover:bg-field-accent focus-visible:border-focus focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground disabled:placeholder:text-disabled-foreground aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:ring-destructive/15",
  })

  export type Props = HTMLTextareaAttributes
</script>

<script lang="ts">
  let { value = $bindable(), class: className, ...restProps }: Props = $props()
</script>

<textarea bind:value {...restProps} class={variants({ class: className })}></textarea>
