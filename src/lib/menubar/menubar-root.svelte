<script lang="ts" module>
  import { Menubar } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-12 items-center gap-0.5 rounded-lg bg-surface px-1 shadow-xs inset-ring-2 inset-ring-border",
  })

  export type Props = ComponentProps<typeof Menubar.Root>
</script>

<script lang="ts">
  let { value = $bindable(""), class: className, ...restProps }: Props = $props()
</script>

<Menubar.Root bind:value {...restProps} class={variants({ class: className })} />
