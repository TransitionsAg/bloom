<script lang="ts" module>
  import { Slider } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "z-20 block size-6 cursor-grab rounded-full border-2 border-primary-ink bg-surface shadow-sm transition-[box-shadow,background-color,scale] duration-150 ease-out motion-reduce:transition-none hover:bg-surface-accent hover:ring-4 hover:ring-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-active:scale-110 data-active:cursor-grabbing data-active:bg-primary data-active:ring-4 data-active:ring-primary-ink/15 disabled:pointer-events-none disabled:border-disabled-foreground disabled:shadow-none data-[disabled]:pointer-events-none data-[disabled]:border-disabled-foreground data-[disabled]:shadow-none",
  })

  export type Props = ComponentProps<typeof Slider.Thumb>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Slider.Thumb {...restProps} class={variants({ class: className })} />
