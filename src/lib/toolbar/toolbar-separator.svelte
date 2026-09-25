<script lang="ts" module>
  import { cva } from "../internal/cva.js"

  export const variants = cva({
    base: "mx-0.5 h-5 w-0.5 shrink-0 self-center rounded-full bg-separator data-[orientation=vertical]:my-0.5 data-[orientation=vertical]:h-0.5 data-[orientation=vertical]:w-5",
  })

  export type Props = {
    class?: string | undefined | null
  }
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<div {...restProps} role="separator" aria-orientation="vertical" class={variants({ class: className })}></div>
