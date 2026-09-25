<script lang="ts" module>
  import { Dialog } from "bits-ui"
  import type { VariantProps } from "cva"
  import type { ComponentProps } from "svelte"
  import { variants } from "../button/button-root.svelte"

  export { variants }

  export type Props = ComponentProps<typeof Dialog.Close> & VariantProps<typeof variants>
</script>

<script lang="ts">
  // Same anatomy as Button; a close button is secondary unless told otherwise.
  const { intent = "secondary", size, class: className, ...restProps }: Props = $props()
</script>

<Dialog.Close {...restProps} class={variants({ intent, size, class: className })} />
