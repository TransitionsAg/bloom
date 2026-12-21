<script lang="ts" module>
  import { Combobox } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex w-full cursor-default items-center justify-center rounded py-1 text-caption hover:bg-surface-accent hover:text-foreground motion-safe:transition-colors duration-150 motion-safe:[&_svg]:transition-transform motion-safe:hover:[&_svg]:translate-y-0.5",
  })

  export type Props = ComponentProps<typeof Combobox.ScrollDownButton>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Combobox.ScrollDownButton {...restProps} class={variants({ class: className })} />
