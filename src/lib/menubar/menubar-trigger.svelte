<script lang="ts" module>
  import { Menubar } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-9 cursor-default select-none items-center justify-center rounded-md px-3 typo-sm text-foreground transition-colors duration-100 hover:bg-surface-accent data-[highlighted]:bg-surface-accent data-[state=open]:bg-primary-soft data-[state=open]:text-primary-ink disabled:pointer-events-none disabled:text-disabled-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  })

  export type Props = ComponentProps<typeof Menubar.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Menubar.Trigger {...restProps} class={variants({ class: className })} />
