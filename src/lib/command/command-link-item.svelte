<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex min-h-10 w-full cursor-pointer select-none items-center gap-3 px-4 py-2 typo-label text-foreground outline-none transition-colors data-[selected]:bg-muted aria-disabled:pointer-events-none aria-disabled:text-disabled-foreground aria-disabled:opacity-50",
  })

  export type Props = ComponentProps<typeof Command.LinkItem>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Command.LinkItem {...restProps} class={variants({ class: className })} />
