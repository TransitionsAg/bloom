<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "px-4 py-2 typo-xs uppercase tracking-[0.06em] text-muted-foreground",
  })

  export type Props = ComponentProps<typeof Command.GroupHeading>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Command.GroupHeading {...restProps} class={variants({ class: className })} />
