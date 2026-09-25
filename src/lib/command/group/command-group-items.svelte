<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex flex-col",
  })

  export type Props = ComponentProps<typeof Command.GroupItems>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Command.GroupItems {...restProps} class={variants({ class: className })} />
