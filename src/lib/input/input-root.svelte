<script lang="ts" module>
  import { fieldBase } from "../internal/field-classes.js"
  import { cva } from "../internal/cva.js"
  import type { HTMLInputAttributes } from "svelte/elements"

  export const variants = cva({
    base: `inline-flex h-12 w-full min-w-0 px-4 ${fieldBase}`,
  })

  export type Props = HTMLInputAttributes
</script>

<script lang="ts">
  let { value = $bindable(), class: className, ...restProps }: Props = $props()
</script>

<input bind:value {...restProps} class={variants({ class: className })} />
