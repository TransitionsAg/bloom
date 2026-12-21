<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex w-full cursor-pointer select-none items-center justify-between gap-4 px-6 py-4 text-left typo-button text-foreground relative isolate before:pointer-events-none before:absolute before:inset-x-2 before:inset-y-1.5 before:-z-10 before:rounded-lg before:bg-primary-soft before:opacity-0 motion-safe:before:transition-opacity before:duration-150 hover:before:opacity-100 focus-visible:before:opacity-100 rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[disabled]:before:hidden disabled:pointer-events-none disabled:text-disabled-foreground [[data-variant=transparent]_&]:px-3 [[data-variant=transparent]_&]:before:inset-x-0 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-foreground motion-safe:[&_svg]:transition-transform [&_svg]:duration-150 [&_svg]:ease-out-soft [&[data-state=open]_svg]:rotate-180 hover:[&_svg]:text-primary-ink motion-safe:[&[data-state=closed]:hover_svg]:translate-y-0.5 motion-safe:[&[data-state=open]:hover_svg]:-translate-y-0.5 data-[disabled]:[&_svg]:text-disabled-foreground disabled:[&_svg]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof Collapsible.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Collapsible.Trigger {...restProps} class={variants({ class: className })} />
