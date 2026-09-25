<script lang="ts" module>
  import { RangeCalendar } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-9 cursor-pointer items-center justify-center rounded-lg bg-surface text-foreground shadow-xs inset-ring-2 inset-ring-border transition-[color,background-color,box-shadow,scale] duration-150 ease-out-soft hover:bg-surface-accent hover:inset-ring-border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-90 disabled:pointer-events-none disabled:text-disabled-foreground disabled:shadow-none in-data-[disabled]:pointer-events-none in-data-[disabled]:text-disabled-foreground in-data-[disabled]:shadow-none [&_svg]:size-4",
  })

  export type Props = ComponentProps<typeof RangeCalendar.PrevButton>
</script>

<script lang="ts">
  import { CaretLeft } from "phosphor-svelte"

  const { class: className, ...restProps }: Props = $props()
</script>

<RangeCalendar.PrevButton {...restProps} class={variants({ class: className })}>
  <CaretLeft class="size-4" weight="bold" />
</RangeCalendar.PrevButton>
