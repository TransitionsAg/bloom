<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "max-h-80 overflow-y-auto overflow-x-hidden",
  })

  export type Props = ComponentProps<typeof Command.List>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Command.List {...restProps} class={variants({ class: className })} />
