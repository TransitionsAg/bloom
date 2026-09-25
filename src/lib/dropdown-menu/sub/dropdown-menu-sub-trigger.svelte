<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex min-h-10 cursor-default select-none items-center gap-2.5 px-4 py-2 typo-label text-foreground outline-none transition-colors duration-100 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[highlighted]:bg-surface-accent data-[highlighted]:text-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-[highlighted]:[&_svg]:text-foreground data-[state=open]:bg-muted [&_svg]:ml-auto [&_svg]:size-4 [&_svg]:text-muted-foreground",
  })

  export type Props = ComponentProps<typeof DropdownMenu.SubTrigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<DropdownMenu.SubTrigger {...restProps} class={variants({ class: className })} />
