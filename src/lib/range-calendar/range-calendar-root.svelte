<script lang="ts" module>
  import { RangeCalendar } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-block rounded-xl bg-surface p-4 text-foreground shadow-xs inset-ring-2 inset-ring-border data-[disabled]:text-disabled-foreground data-[invalid]:not-data-[disabled]:inset-ring-destructive",
  })

  export type Props = ComponentProps<typeof RangeCalendar.Root>
</script>

<script lang="ts">
  let { value = $bindable(), placeholder = $bindable(), class: className, ...restProps }: Props = $props()
</script>

<RangeCalendar.Root bind:value bind:placeholder {...restProps} class={variants({ class: className })} />
