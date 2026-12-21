<script lang="ts" module>
  import { NavigationMenu } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex select-none items-center justify-center rounded-md typo-sm font-medium text-foreground no-underline underline-offset-4 transition-colors duration-150 motion-reduce:transition-none hover:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[active]:bg-primary-soft data-[active]:text-primary-ink data-[active]:underline data-[active]:decoration-2 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof NavigationMenu.Link>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<NavigationMenu.Link {...restProps} class={variants({ class: className })} />
