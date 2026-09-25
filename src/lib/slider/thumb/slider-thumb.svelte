<script lang="ts" module>
  import { Slider } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "z-20 block size-6 cursor-grab rounded-full border-[3px] border-primary bg-surface shadow-md transition-[box-shadow,scale,border-color] duration-200 ease-spring hover:ring-8 hover:ring-primary/15 focus-visible:outline-none focus-visible:ring-8 focus-visible:ring-primary/25 data-active:scale-110 data-active:cursor-grabbing data-active:ring-8 data-active:ring-primary/25 disabled:pointer-events-none disabled:border-disabled-foreground disabled:shadow-none data-[disabled]:pointer-events-none data-[disabled]:border-disabled-foreground data-[disabled]:shadow-none",
  })

  export type Props = ComponentProps<typeof Slider.Thumb>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Slider.Thumb {...restProps} class={variants({ class: className })} />
