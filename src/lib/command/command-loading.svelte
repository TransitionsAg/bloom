<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex w-full items-center justify-center px-4 py-8 typo-label text-muted-foreground",
  })

  export type Props = ComponentProps<typeof Command.Loading>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Command.Loading {...restProps} class={variants({ class: className })} />
