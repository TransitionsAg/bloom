<script lang="ts" module>
  import { Toggle } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-10 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 typo-sm font-medium text-foreground transition-colors duration-150 ease-out-soft motion-reduce:transition-none data-[state=off]:hover:bg-primary-soft data-[state=off]:hover:text-primary-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:text-disabled-foreground data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[state=on]:bg-primary-soft data-[state=on]:text-primary-ink data-[state=on]:inset-ring data-[state=on]:inset-ring-current data-[state=on]:hover:bg-transparent data-[state=on]:hover:text-foreground data-[disabled]:data-[state=on]:bg-disabled data-[disabled]:data-[state=on]:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0",
  })

  export type Props = ComponentProps<typeof Toggle.Root>
</script>

<script lang="ts">
  let { pressed = $bindable(false), class: className, ...restProps }: Props = $props()
</script>

<Toggle.Root bind:pressed {...restProps} class={variants({ class: className })} />
