<script lang="ts" module>
  import { Collapsible } from "bits-ui"
  import { disclosureTrigger } from "../internal/disclosure-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = disclosureTrigger

  export type Props = ComponentProps<typeof Collapsible.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Collapsible.Trigger {...restProps} class={variants({ class: className })} />
