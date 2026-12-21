<script lang="ts" module>
  import { DateField } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "select-none typo-sm font-medium text-foreground data-[invalid]:text-destructive data-[invalid]:underline data-[invalid]:decoration-dotted data-[invalid]:underline-offset-4 data-[disabled]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof DateField.Label>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateField.Label {...restProps} class={variants({ class: className })} />
