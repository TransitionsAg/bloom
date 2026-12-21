<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import { optionHeading } from "../../internal/option-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: optionHeading,
  })

  export type Props = ComponentProps<typeof Select.GroupHeading>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.GroupHeading {...restProps} class={variants({ class: className })} />
