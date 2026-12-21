<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import { optionHeading } from "../../internal/option-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: optionHeading,
  })

  export type Props = ComponentProps<typeof DropdownMenu.GroupHeading>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DropdownMenu.GroupHeading {...restProps} class={variants({ class: className })} />
