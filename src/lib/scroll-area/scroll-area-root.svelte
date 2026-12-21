<script lang="ts" module>
  import { ScrollArea } from "bits-ui"
  import { cardSurface, cardVariants } from "../internal/card-classes.js"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: `${cardSurface} relative overflow-hidden`,
    variants: { variant: cardVariants },
    defaultVariants: { variant: "default" },
  })

  export type Props = ComponentProps<typeof ScrollArea.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { variant, class: className, ...restProps }: Props = $props()
</script>

<ScrollArea.Root {...restProps} class={variants({ variant, class: className })} />
