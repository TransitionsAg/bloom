<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  import { menuRow } from "../dropdown-menu-item.svelte"

  export const variants = cva({
    base: `${menuRow} data-[state=open]:bg-primary-soft data-[state=open]:font-semibold [&>svg:last-child]:ml-auto motion-safe:[&>svg:last-child]:transition-transform motion-safe:[&>svg:last-child]:duration-100 motion-safe:data-[highlighted]:[&>svg:last-child]:translate-x-0.5`,
  })

  export type Props = ComponentProps<typeof DropdownMenu.SubTrigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DropdownMenu.SubTrigger {...restProps} class={variants({ class: className })} />
