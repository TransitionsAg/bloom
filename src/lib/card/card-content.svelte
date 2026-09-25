<script lang="ts" module>
  import { cva } from "../internal/cva.js"
  import type { HTMLAttributes } from "svelte/elements"

  export const variants = cva({
    base: "pt-6",
  })

  export type Props = HTMLAttributes<HTMLDivElement>
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<div data-bloom-card-content {...restProps} class={variants({ class: className })}>
  {@render children?.()}
</div>
