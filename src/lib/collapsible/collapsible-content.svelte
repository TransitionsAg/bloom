<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import { disclosureBody, disclosureContent } from "../internal/disclosure-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: `${disclosureContent} motion-safe:data-[state=closed]:animate-collapsible-up motion-safe:data-[state=open]:animate-collapsible-down`,
  })

  export type Props = ComponentProps<typeof Collapsible.Content>
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<Collapsible.Content {...restProps} class={variants({ class: className })}>
  <div class={disclosureBody}>
    {@render children?.()}
  </div>
</Collapsible.Content>
