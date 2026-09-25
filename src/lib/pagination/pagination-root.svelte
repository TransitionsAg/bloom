<script lang="ts" module>
  import { Pagination } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex w-fit flex-row items-center gap-2 text-foreground data-[disabled]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof Pagination.Root>
</script>

<script lang="ts">
  let { class: className, page = $bindable(1), ...restProps }: Props = $props()
</script>

<Pagination.Root bind:page {...restProps} class={variants({ class: className })} />
