<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "px-4 pb-1 pt-2 typo-xs uppercase tracking-[0.06em] text-caption",
  })

  export type Props = ComponentProps<typeof Select.GroupHeading>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.GroupHeading {...restProps} class={variants({ class: className })} />
