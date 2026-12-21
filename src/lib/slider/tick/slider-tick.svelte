<script lang="ts" module>
  import { Slider } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "z-20 size-1 rounded-full bg-foreground data-[bounded]:bg-primary-soft data-[disabled]:opacity-60",
  })

  export type Props = ComponentProps<typeof Slider.Tick>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Slider.Tick {...restProps} class={variants({ class: className })} />
