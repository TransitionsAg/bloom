<script lang="ts" module>
  import { Separator } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "shrink-0 bg-separator data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-0.5",
  })

  export type Props = ComponentProps<typeof Separator.Root>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Separator.Root {...restProps} class={variants({ class: className })} />
