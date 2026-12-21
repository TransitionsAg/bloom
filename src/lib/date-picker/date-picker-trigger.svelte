<script lang="ts" module>
  import { DatePicker } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "ml-auto inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md bg-transparent text-muted-foreground transition-[color,background-color,scale] duration-150 ease-out-soft hover:bg-muted-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus motion-reduce:transition-none motion-safe:active:scale-95 data-[state=open]:inset-ring data-[state=open]:inset-ring-primary-ink data-[state=open]:bg-primary-soft data-[state=open]:text-primary-ink disabled:pointer-events-none disabled:text-disabled-foreground [&_svg]:size-4",
  })

  export type Props = ComponentProps<typeof DatePicker.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DatePicker.Trigger {...restProps} class={variants({ class: className })} />
