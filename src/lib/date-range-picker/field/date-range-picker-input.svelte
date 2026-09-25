<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex h-12 w-full min-w-0 select-none items-center gap-0.5 rounded-lg border-2 border-border bg-field pl-3 pr-1.5 py-0 typo-md text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft hover:bg-field-accent hover:border-border-accent focus-within:border-focus focus-within:bg-surface focus-within:ring-4 focus-within:ring-primary/20 hover:focus-within:bg-surface hover:focus-within:border-focus focus-within:outline-none data-[disabled]:pointer-events-none data-[disabled]:border-disabled-border data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground data-[invalid]:border-destructive data-[invalid]:focus-within:border-destructive data-[invalid]:focus-within:ring-destructive/15 [&_[data-segment]]:cursor-text [&_[data-segment]]:rounded [&_[data-segment]]:px-0.5 [&_[data-segment]]:transition-colors [&_[data-segment]]:hover:bg-muted-accent [&_[data-segment]]:focus:outline-none [&_[data-segment]]:focus:bg-surface [&_[data-segment]]:focus:text-foreground [&_[data-segment]]:focus:ring-2 [&_[data-segment]]:focus:ring-focus",
  })

  export type Props = ComponentProps<typeof DateRangePicker.Input>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.Input {...restProps} class={variants({ class: className })} />
