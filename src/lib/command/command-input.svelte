<script lang="ts" module>
  import { Command } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"
  import { MagnifyingGlass } from "phosphor-svelte"

  export const variants = cva({
    base: "h-12 w-full shrink-0 border-b-2 border-separator bg-transparent pl-11 pr-4 typo-md text-foreground transition-colors placeholder:text-caption focus-visible:border-b-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof Command.Input>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<div class="relative flex items-center">
  <MagnifyingGlass class="pointer-events-none absolute left-4 size-4 text-muted-foreground" weight="bold" />
  <Command.Input {...restProps} class={variants({ class: className })} />
</div>
