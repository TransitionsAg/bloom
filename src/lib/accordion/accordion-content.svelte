<script lang="ts" module>
  import { Accordion } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import { disclosureBody, disclosureContent } from "../internal/disclosure-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: `${disclosureContent} motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down`,
  })

  export type Props = ComponentProps<typeof Accordion.Content>
</script>

<script lang="ts">
  const { class: className, children, ...restProps }: Props = $props()
</script>

<Accordion.Content {...restProps} class={variants({ class: className })}>
  <div class={disclosureBody}>
    {@render children?.()}
  </div>
</Accordion.Content>
