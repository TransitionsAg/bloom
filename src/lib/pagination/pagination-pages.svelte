<script lang="ts" module>
  import { type WithElementRef } from "bits-ui"
  import { cva } from "../internal/cva.js"
    import type { HTMLAttributes } from "svelte/elements";

  export const variants = cva({
    base: "relative flex flex-row gap-1 rounded-lg bg-surface p-1 shadow-xs inset-ring-2 inset-ring-border",
  })

  export type Props = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<div {...restProps} class={variants({ class: className })}>
  {@render children?.()}
</div>
