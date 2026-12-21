<script lang="ts" module>
  import { Accordion } from "bits-ui"
  import { disclosureTrigger } from "../internal/disclosure-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = disclosureTrigger

  export type Props = ComponentProps<typeof Accordion.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Accordion.Trigger {...restProps} class={variants({ class: ["flex-1", className] })} />
