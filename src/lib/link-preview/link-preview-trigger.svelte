<script lang="ts" module>
  import { LinkPreview } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex cursor-pointer items-center rounded-sm font-medium text-primary-ink underline decoration-dotted decoration-1 underline-offset-4 transition-[background-color,text-underline-offset] duration-150 motion-reduce:transition-none hover:underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[state=open]:bg-primary-soft data-[state=open]:decoration-solid aria-disabled:cursor-not-allowed aria-disabled:text-muted-foreground aria-disabled:no-underline data-disabled:cursor-not-allowed data-disabled:text-muted-foreground data-disabled:no-underline",
  })

  export type Props = ComponentProps<typeof LinkPreview.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<LinkPreview.Trigger {...restProps} class={variants({ class: className })} />
