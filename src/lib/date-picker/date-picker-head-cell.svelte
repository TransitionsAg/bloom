<script lang="ts" module>
  import { DatePicker } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "grid size-10 place-items-center rounded typo-xs uppercase tracking-wide text-caption",
  })

  export type Props = ComponentProps<typeof DatePicker.HeadCell>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DatePicker.HeadCell {...restProps} class={variants({ class: className })} />
