<script lang="ts" module>
  import { Accordion } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "overflow-hidden typo-md text-muted-foreground motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down data-[disabled]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof Accordion.Content>
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<Accordion.Content {...restProps} class={variants({ class: className })}>
  <div class="px-6 pb-6 pt-1 [[data-variant=transparent]_&]:px-3">
    {@render children?.()}
  </div>
</Accordion.Content>
