<script lang="ts" module>
  import { Checkbox } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "typo-sm text-foreground data-[disabled]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof Checkbox.GroupLabel>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Checkbox.GroupLabel {...restProps} class={variants({ class: className })} />
