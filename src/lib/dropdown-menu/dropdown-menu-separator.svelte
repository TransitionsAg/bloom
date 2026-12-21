<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "my-1 h-px bg-separator",
  })

  export type Props = ComponentProps<typeof DropdownMenu.Separator>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DropdownMenu.Separator {...restProps} class={variants({ class: className })} />
