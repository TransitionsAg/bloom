<script lang="ts" module>
  import { LinkPreview } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex cursor-pointer items-center rounded-sm font-medium text-primary-ink underline decoration-primary/40 decoration-2 underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[state=open]:decoration-primary",
  })

  export type Props = ComponentProps<typeof LinkPreview.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<LinkPreview.Trigger {...restProps} class={variants({ class: className })} />
