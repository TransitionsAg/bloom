<script lang="ts" module>
  import { ScrollArea } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex touch-none select-none bg-transparent transition-[opacity,background-color] duration-150 motion-reduce:transition-none data-[state=hidden]:opacity-0 data-[state=visible]:opacity-100 hover:bg-muted/50",
    variants: {
      orientation: {
        vertical: "h-full w-3.5 px-1 py-3",
        horizontal: "h-3.5 w-full flex-col px-3 py-1",
      },
    },
  })

  export type Props = ComponentProps<typeof ScrollArea.Scrollbar> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { orientation, class: className, ...restProps }: Props = $props()
</script>

<ScrollArea.Scrollbar
  {...restProps}
  {orientation}
  class={variants({ orientation, class: className })}
/>
