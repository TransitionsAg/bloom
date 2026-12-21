<script lang="ts" module>
  import { DateField } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex min-h-12 w-full select-none items-center rounded-lg border-2 border-control bg-field px-3 py-2 typo-md font-medium text-field-foreground transition-[border-color,box-shadow] duration-150 ease-out-soft motion-reduce:transition-none focus-within:border-focus focus-within:ring-2 focus-within:ring-focus/15 data-[invalid]:border-destructive data-[invalid]:focus-within:ring-destructive/15 data-[disabled]:cursor-not-allowed data-[disabled]:border-disabled-border data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof DateField.Input>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DateField.Input {...restProps} class={variants({ class: className })} />
