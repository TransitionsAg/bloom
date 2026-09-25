<script lang="ts" module>
  import { ContextMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "px-4 py-2 typo-xs uppercase tracking-[0.06em] text-muted-foreground",
  })

  export type Props = ComponentProps<typeof ContextMenu.GroupHeading>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<ContextMenu.GroupHeading {...restProps} class={variants({ class: className })} />
