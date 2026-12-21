<script lang="ts" module>
  import { DateField } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex min-w-[2ch] select-none items-center justify-center rounded px-0.5 py-1 text-center tabular-nums text-foreground transition-colors duration-150 ease-out-soft motion-reduce:transition-none aria-[valuetext=Empty]:text-caption data-[segment=literal]:min-w-0 data-[segment=literal]:text-caption data-[readonly]:text-caption data-[invalid]:text-destructive data-[disabled]:text-disabled-foreground [&:not([data-segment=literal],[data-disabled],[data-readonly],:focus)]:hover:cursor-text [&:not([data-segment=literal],[data-disabled],[data-readonly],:focus)]:hover:bg-surface-accent focus:bg-surface focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-1",
  })

  export type Props = ComponentProps<typeof DateField.Segment>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateField.Segment {...restProps} class={variants({ class: className })} />
