<script lang="ts" module>
  import { Toggle } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-10 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 typo-sm text-muted-foreground transition-[color,background-color,box-shadow,scale] duration-200 ease-out-soft hover:bg-surface-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.94] disabled:pointer-events-none disabled:text-disabled-foreground data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[state=on]:bg-primary-soft data-[state=on]:text-primary-ink data-[state=on]:inset-ring-2 data-[state=on]:inset-ring-primary-200 data-[state=on]:hover:bg-primary-soft-accent data-[disabled]:data-[state=on]:bg-disabled data-[disabled]:data-[state=on]:inset-ring-0 [&_svg]:size-4 [&_svg]:shrink-0 data-[state=on]:[&_svg]:animate-bloom-in",
  })

  export type Props = ComponentProps<typeof Toggle.Root>
</script>

<script lang="ts">
  let { pressed = $bindable(false), class: className, ...restProps }: Props = $props()
</script>

<Toggle.Root bind:pressed {...restProps} class={variants({ class: className })} />
