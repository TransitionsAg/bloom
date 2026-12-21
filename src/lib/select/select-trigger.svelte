<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-12 w-full min-w-0 cursor-pointer select-none items-center gap-3 rounded-lg border-2 border-control bg-surface px-4 text-left typo-md font-medium text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft motion-reduce:transition-none enabled:hover:border-focus enabled:hover:data-[state=closed]:bg-primary-soft focus-visible:border-focus focus-visible:outline-2 focus-visible:outline-offset-2 data-[state=open]:focus-visible:-outline-offset-1 focus-visible:outline-focus data-[state=open]:border-focus data-[state=open]:bg-stage disabled:pointer-events-none disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground enabled:data-[placeholder]:text-caption [&_svg]:shrink-0 [&>svg:last-child]:transition-transform [&>svg:last-child]:duration-150 [&>svg:last-child]:ease-out-soft motion-reduce:[&>svg:last-child]:transition-none motion-safe:enabled:hover:data-[state=closed]:[&>svg:last-child]:translate-y-0.5 data-[state=open]:[&>svg:last-child]:rotate-180",
  })

  export type Props = ComponentProps<typeof Select.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.Trigger {...restProps} class={variants({ class: className })} />
