<script lang="ts" module>
  import { fieldBase } from "../internal/field-classes.js"
  import { cva } from "../internal/cva.js"
  import type { HTMLTextareaAttributes } from "svelte/elements"

  export const variants = cva({
    base: `flex min-h-24 w-full min-w-0 px-4 py-3 ${fieldBase}`,
  })

  export type Props = HTMLTextareaAttributes
</script>

<script lang="ts">
  let { value = $bindable(), class: className, ...restProps }: Props = $props()
</script>

<textarea bind:value {...restProps} class={variants({ class: className })}></textarea>
