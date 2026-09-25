<script lang="ts" module>
  import { NavigationMenu } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "grid gap-2",
  })

  export type Props = ComponentProps<typeof NavigationMenu.Sub>
</script>

<script lang="ts">
  let { value = $bindable(""), class: className, ...restProps }: Props = $props()
</script>

<NavigationMenu.Sub bind:value {...restProps} class={variants({ class: className })} />
