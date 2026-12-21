<script lang="ts" module>
  import { Accordion } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group border-b border-border last:border-b-0 data-[orientation=horizontal]:border-b-0 data-[orientation=horizontal]:border-r data-[orientation=horizontal]:last:border-r-0 data-[disabled]:border-disabled-border [[data-variant=transparent]_&]:last:border-b",
  })

  export type Props = ComponentProps<typeof Accordion.Item>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Accordion.Item {...restProps} class={variants({ class: className })} />
