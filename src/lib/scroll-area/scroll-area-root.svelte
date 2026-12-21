<script lang="ts" module>
  import { ScrollArea } from "bits-ui"
  import { cardSurface } from "../internal/card-classes.js"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: `${cardSurface} relative overflow-hidden`,
  })

  export type Props = ComponentProps<typeof ScrollArea.Root>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<ScrollArea.Root {...restProps} class={variants({ class: className })} />
