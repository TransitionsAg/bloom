<script lang="ts" module>
  import { DatePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-9 cursor-pointer items-center justify-center rounded-lg bg-surface text-foreground inset-ring-2 inset-ring-control transition-colors duration-150 ease-out-soft motion-reduce:transition-none hover:bg-surface-accent hover:text-foreground motion-safe:[&_svg]:transition-transform motion-safe:[&_svg]:duration-150 motion-safe:hover:[&_svg]:-translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:bg-muted-accent disabled:pointer-events-none disabled:text-disabled-foreground disabled:inset-ring-disabled-border in-data-[disabled]:pointer-events-none in-data-[disabled]:text-disabled-foreground [&_svg]:size-4",
  })

  export type Props = ComponentProps<typeof DatePicker.PrevButton>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DatePicker.PrevButton {...restProps} class={variants({ class: className })} />
