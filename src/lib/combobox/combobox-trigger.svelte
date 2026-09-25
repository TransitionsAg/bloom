<script lang="ts" module>
  import { Combobox } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-[color,background-color,rotate] duration-200 ease-out-soft hover:bg-muted-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:text-disabled-foreground data-[state=open]:rotate-180 data-[state=open]:text-foreground",
  })

  export type Props = ComponentProps<typeof Combobox.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Combobox.Trigger {...restProps} class={variants({ class: className })} />
