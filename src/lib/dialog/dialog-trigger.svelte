<script lang="ts" module>
  import { Dialog } from "bits-ui"
  import type { VariantProps } from "cva"
  import type { ComponentProps } from "svelte"
  import { variants } from "../button/button-root.svelte"

  export { variants }

  export type Props = ComponentProps<typeof Dialog.Trigger> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { intent, size, class: className, ...restProps }: Props = $props()
</script>

<Dialog.Trigger {...restProps} class={variants({ intent, size, class: className })} />
