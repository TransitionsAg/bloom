<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex w-full flex-col overflow-hidden rounded-lg bg-surface text-foreground transition-colors after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring-2 after:inset-ring-border has-[[data-selected]]:after:inset-ring-border-accent",
  })

  export type Props = ComponentProps<typeof Command.Root>
</script>

<script lang="ts">
  let { value = $bindable(""), class: className, ...restProps }: Props = $props()
</script>

<Command.Root bind:value {...restProps} class={variants({ class: className })} />
