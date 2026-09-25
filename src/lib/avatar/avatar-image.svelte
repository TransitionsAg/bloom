<script lang="ts" module>
  import { Avatar } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "aspect-square h-full w-full object-cover animate-[rise-in_0.4s_var(--ease-out-soft)_both]",
  })

  export type Props = ComponentProps<typeof Avatar.Image>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Avatar.Image {...restProps} class={variants({ class: className })} />
