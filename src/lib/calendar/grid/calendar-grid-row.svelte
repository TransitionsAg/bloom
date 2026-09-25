<script lang="ts" module>
  import { Calendar } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex w-full justify-between gap-1",
  })

  export type Props = ComponentProps<typeof Calendar.GridRow>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Calendar.GridRow {...restProps} class={variants({ class: className })} />
