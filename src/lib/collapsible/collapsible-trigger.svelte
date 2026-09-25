<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex w-full cursor-pointer select-none items-center justify-between gap-4 px-6 py-4 text-left typo-button text-foreground relative isolate before:pointer-events-none before:absolute before:inset-x-2 before:inset-y-1.5 before:-z-10 before:rounded-lg before:bg-surface-accent before:opacity-0 before:transition-opacity before:duration-150 hover:before:opacity-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[disabled]:before:hidden disabled:pointer-events-none disabled:text-disabled-foreground [[data-variant=transparent]_&]:px-3 [[data-variant=transparent]_&]:before:inset-x-0 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out-soft [&[data-state=open]_svg]:rotate-180 [&[data-state=open]_svg]:text-foreground",
  })

  export type Props = ComponentProps<typeof Collapsible.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Collapsible.Trigger {...restProps} class={variants({ class: className })} />
