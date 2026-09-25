<script lang="ts" module>
  import { Calendar } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "w-full border-collapse select-none space-y-1",
  })

  export type Props = ComponentProps<typeof Calendar.Grid>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Calendar.Grid {...restProps} class={variants({ class: className })} />
