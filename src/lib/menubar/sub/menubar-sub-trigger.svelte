<script lang="ts" module>
  import { Menubar } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex min-h-10 w-full cursor-default select-none items-center gap-2.5 px-4 py-2 typo-label text-foreground outline-none transition-colors duration-100 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[highlighted]:bg-surface-accent data-[state=open]:bg-surface-accent [&_svg]:ml-auto [&_svg]:size-4 [&_svg]:text-muted-foreground",
  })

  export type Props = ComponentProps<typeof Menubar.SubTrigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Menubar.SubTrigger {...restProps} class={variants({ class: className })} />
