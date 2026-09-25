<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex min-h-11 w-full cursor-pointer select-none items-center gap-3 px-4 py-2 typo-label text-foreground outline-none transition-colors duration-100 data-[selected]:bg-surface-accent aria-disabled:pointer-events-none aria-disabled:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
  })

  export type Props = ComponentProps<typeof Command.LinkItem>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Command.LinkItem {...restProps} class={variants({ class: className })} />
