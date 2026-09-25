<script lang="ts" module>
  import { ScrollArea } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex-1 rounded-full bg-border-accent transition-colors duration-150 before:absolute before:left-1/2 before:top-1/2 before:min-h-11 before:min-w-11 before:-translate-x-1/2 before:-translate-y-1/2 hover:bg-control active:bg-muted-foreground",
  })

  export type Props = ComponentProps<typeof ScrollArea.Thumb>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<ScrollArea.Thumb {...restProps} class={variants({ class: className })} />
