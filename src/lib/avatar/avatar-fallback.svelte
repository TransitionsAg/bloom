<script lang="ts" module>
  import { Avatar } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex h-full w-full select-none items-center justify-center bg-primary-soft font-semibold uppercase text-primary-ink animate-bloom-in",
  })

  export type Props = ComponentProps<typeof Avatar.Fallback>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Avatar.Fallback {...restProps} class={variants({ class: className })} />
