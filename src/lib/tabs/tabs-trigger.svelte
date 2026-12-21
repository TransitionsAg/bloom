<script lang="ts" module>
  import { Tabs } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex min-h-8 flex-1 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 py-1.5 typo-sm font-medium text-muted-foreground transition-colors duration-150 ease-out-soft motion-reduce:transition-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:text-disabled-foreground data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[state=inactive]:hover:bg-surface-accent data-[state=inactive]:hover:text-foreground data-[state=active]:text-primary-ink data-[state=active]:underline decoration-2 underline-offset-4 data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-none data-[orientation=vertical]:justify-start [&_svg]:size-4 [&_svg]:shrink-0",
  })

  export type Props = ComponentProps<typeof Tabs.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Tabs.Trigger {...restProps} class={variants({ class: className })} />
