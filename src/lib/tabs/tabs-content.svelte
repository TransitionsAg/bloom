<script lang="ts" module>
  import { Tabs } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "animate-rise-in rounded-xl bg-surface p-6 typo-md text-foreground shadow-xs inset-ring-2 inset-ring-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[orientation=vertical]:mt-0 data-[orientation=vertical]:flex-1",
  })

  export type Props = ComponentProps<typeof Tabs.Content>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Tabs.Content {...restProps} class={variants({ class: className })} />
