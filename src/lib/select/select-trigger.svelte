<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-12 w-full min-w-0 cursor-pointer select-none items-center gap-3 rounded-lg border-2 border-border bg-field px-4 text-left typo-md text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft hover:border-border-accent hover:bg-field-accent focus-visible:border-focus focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 data-[state=open]:border-focus data-[state=open]:bg-surface data-[state=open]:ring-4 data-[state=open]:ring-primary/20 disabled:pointer-events-none disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground data-[placeholder]:text-caption [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-out-soft [&[data-state=open]_svg]:rotate-180",
  })

  export type Props = ComponentProps<typeof Select.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.Trigger {...restProps} class={variants({ class: className })} />
