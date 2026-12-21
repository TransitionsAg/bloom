<script lang="ts" module>
  import { NavigationMenu } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group inline-flex h-9 w-max cursor-pointer select-none items-center justify-center gap-1.5 rounded-md px-3.5 typo-sm font-medium text-foreground transition-colors duration-150 motion-reduce:transition-none enabled:hover:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:text-disabled-foreground data-[state=open]:bg-primary-soft data-[state=open]:text-primary-ink [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg]:transition-transform [&_svg]:duration-150 [&_svg]:ease-out-soft motion-reduce:[&_svg]:transition-none motion-safe:enabled:data-[state=closed]:hover:[&>svg]:translate-y-0.5 [&[data-state=open]>svg]:text-current [&[data-state=open]>svg]:rotate-180",
  })

  export type Props = ComponentProps<typeof NavigationMenu.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<NavigationMenu.Trigger {...restProps} class={variants({ class: className })} />
