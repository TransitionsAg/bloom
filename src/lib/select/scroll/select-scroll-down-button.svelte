<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex h-7 w-full cursor-default items-center justify-center text-muted-foreground transition-colors hover:bg-surface-accent hover:text-foreground",
  })

  export type Props = ComponentProps<typeof Select.ScrollDownButton>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.ScrollDownButton {...restProps} class={variants({ class: className })} />
