<script lang="ts" module>
  import { Slider } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "z-30 rounded-md bg-foreground px-2 py-1 typo-xs font-medium tabular-nums text-background",
  })

  export type Props = ComponentProps<typeof Slider.ThumbLabel>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Slider.ThumbLabel {...restProps} class={variants({ class: className })} />
