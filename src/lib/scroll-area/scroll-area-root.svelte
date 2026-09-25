<script lang="ts" module>
  import { ScrollArea } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative overflow-hidden rounded-xl border-2 border-border bg-surface text-foreground shadow-xs transition-colors has-[[data-scroll-area-scrollbar]:hover]:border-border-accent",
  })

  export type Props = ComponentProps<typeof ScrollArea.Root>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<ScrollArea.Root {...restProps} class={variants({ class: className })} />
