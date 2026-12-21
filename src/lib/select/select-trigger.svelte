<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import { optionTrigger } from "../internal/option-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: optionTrigger,
  })

  export type Props = ComponentProps<typeof Select.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.Trigger {...restProps} class={variants({ class: className })} />
