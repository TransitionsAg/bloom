<script lang="ts" module>
  import { AspectRatio } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "overflow-hidden rounded-xl bg-muted text-foreground [&>img]:h-full [&>img]:w-full [&>img]:object-cover",
  })

  export type Props = ComponentProps<typeof AspectRatio.Root>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<AspectRatio.Root {...restProps} class={variants({ class: className })} />
