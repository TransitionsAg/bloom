<script lang="ts" module>
  import { Slider } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "z-20 rounded-full bg-control data-[orientation=horizontal]:size-1.5 data-[orientation=vertical]:size-1.5 data-[bounded]:bg-primary-foreground/40",
  })

  export type Props = ComponentProps<typeof Slider.Tick>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Slider.Tick {...restProps} class={variants({ class: className })} />
