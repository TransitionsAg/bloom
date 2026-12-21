<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  import { menuRow } from "../dropdown-menu-item.svelte"

  export const variants = cva({
    base: `${menuRow} aria-checked:font-semibold aria-checked:[&_svg:last-child]:text-current! motion-reduce:[&_svg]:animate-none!`,
  })

  export type Props = ComponentProps<typeof DropdownMenu.RadioItem>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DropdownMenu.RadioItem {...restProps} class={variants({ class: className })} />
