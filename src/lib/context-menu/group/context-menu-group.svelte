<script lang="ts" module>
  import { ContextMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "py-1",
  })

  export type Props = ComponentProps<typeof ContextMenu.Group>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<ContextMenu.Group {...restProps} class={variants({ class: className })} />
