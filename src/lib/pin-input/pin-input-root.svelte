<script lang="ts" module>
  import { PinInput } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group/pin-input flex items-center gap-2 text-foreground has-[:disabled]:pointer-events-none",
  })

  export type Props = ComponentProps<typeof PinInput.Root>
</script>

<script lang="ts">
  let { value = $bindable(""), class: className, ...restProps }: Props = $props()
</script>

<PinInput.Root bind:value {...restProps} class={variants({ class: className })} />
