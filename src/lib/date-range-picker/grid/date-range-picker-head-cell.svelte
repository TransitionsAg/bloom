<script lang="ts" module>
  import { DateRangePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "grid size-10 place-items-center typo-xs text-caption",
  })

  export type Props = ComponentProps<typeof DateRangePicker.HeadCell>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateRangePicker.HeadCell {...restProps} class={variants({ class: className })} />
