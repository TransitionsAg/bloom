<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "overflow-hidden border-border typo-md text-muted-foreground transition-colors data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down data-[disabled]:border-disabled-border data-[disabled]:text-disabled-foreground [&:not([hidden])]:border-t-2 [[data-variant=transparent]_&]:border-t-0 [[data-collapsible-trigger]:hover+&]:border-border-accent",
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
