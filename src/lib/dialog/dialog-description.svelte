<script lang="ts" module>
  import { Dialog } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "typo-caption leading-6 text-pretty",
  })

  export type Props = ComponentProps<typeof Dialog.Description>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Dialog.Description {...restProps} class={variants({ class: className })} />
