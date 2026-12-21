<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "overflow-hidden border-border typo-md text-muted-foreground motion-safe:data-[state=closed]:animate-collapsible-up motion-safe:data-[state=open]:animate-collapsible-down data-[disabled]:border-disabled-border data-[disabled]:text-disabled-foreground [[data-variant=default]_&:not([hidden])]:border-t",
  })

  export type Props = ComponentProps<typeof Collapsible.Content>
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<Collapsible.Content {...restProps} class={variants({ class: className })}>
  <div>
    <div class="px-6 pb-6 pt-4 [[data-variant=transparent]_&]:px-3 [[data-variant=transparent]_&]:pt-1">
      {@render children?.()}
    </div>
  </div>
</Collapsible.Content>
