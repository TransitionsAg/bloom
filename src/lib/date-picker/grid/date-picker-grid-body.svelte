<script lang="ts" module>
  import { DatePicker } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "grid gap-1",
  })

  export type Props = ComponentProps<typeof DatePicker.GridBody>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DatePicker.GridBody {...restProps} class={variants({ class: className })} />
