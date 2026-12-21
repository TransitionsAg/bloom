<script lang="ts" module>
  import { Combobox } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import { selectableRow } from "../internal/option-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: selectableRow,
  })

  export type Props = ComponentProps<typeof Combobox.Item>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Combobox.Item {...restProps} class={variants({ class: className })} />
