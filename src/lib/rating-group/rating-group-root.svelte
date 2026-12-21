<script lang="ts" module>
  import { RatingGroup } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex items-center gap-0.5 rounded-md text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[disabled]:pointer-events-none data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start",
  })

  export type Props = ComponentProps<typeof RatingGroup.Root>
</script>

<script lang="ts">
  let { value = $bindable(0), class: className, ...restProps }: Props = $props()
</script>

<RatingGroup.Root bind:value {...restProps} class={variants({ class: className })} />
