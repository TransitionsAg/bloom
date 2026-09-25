<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex w-full flex-col overflow-hidden rounded-xl bg-surface text-foreground shadow-md after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring-2 after:inset-ring-border",
  })

  export type Props = ComponentProps<typeof Command.Root>
</script>

<script lang="ts">
  let { value = $bindable(""), class: className, ...restProps }: Props = $props()
</script>

<Command.Root bind:value {...restProps} class={variants({ class: className })} />
