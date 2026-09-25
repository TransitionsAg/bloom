<script lang="ts" module>
  import { AlertDialog } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "typo-caption leading-6",
  })

  export type Props = ComponentProps<typeof AlertDialog.Description>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<AlertDialog.Description {...restProps} class={variants({ class: className })} />
