<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { buttonBase, buttonIntent, buttonSize } from "../internal/button-classes.js"

  export const variants = cva({
    base: `${buttonBase} ${buttonSize.md} ${buttonIntent.primary} data-[state=open]:underline data-[state=open]:underline-offset-4 motion-reduce:transition-none`,
  })

  export type Props = ComponentProps<typeof Popover.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Popover.Trigger {...restProps} class={variants({ class: className })} />
