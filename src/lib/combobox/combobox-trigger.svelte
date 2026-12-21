<script lang="ts" module>
  import { Combobox } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 ease-out-soft motion-reduce:transition-none enabled:hover:bg-surface-accent enabled:hover:text-foreground [&_svg]:transition-[rotate,translate] [&_svg]:duration-150 [&_svg]:ease-out-soft motion-reduce:[&_svg]:transition-none motion-safe:enabled:hover:data-[state=closed]:[&_svg]:translate-y-0.5 motion-safe:enabled:hover:data-[state=open]:[&_svg]:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:text-disabled-foreground data-[state=open]:[&_svg]:rotate-180 enabled:data-[state=open]:text-primary-ink",
  })

  export type Props = ComponentProps<typeof Combobox.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Combobox.Trigger {...restProps} class={variants({ class: className })} />
