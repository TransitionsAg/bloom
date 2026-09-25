<script lang="ts" module>
  import { Switch } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group/switch peer inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-control bg-secondary p-0.5 transition-[background-color,border-color,box-shadow] duration-200 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:hover:border-primary-accent data-[state=checked]:hover:bg-primary-accent data-[disabled]:data-[state=checked]:border-primary-200 data-[disabled]:data-[state=checked]:bg-primary-200 data-[state=unchecked]:hover:border-foreground/60 data-[state=unchecked]:hover:ring-4 data-[state=unchecked]:hover:ring-primary/15",
  })

  export type Props = ComponentProps<typeof Switch.Root>
</script>

<script lang="ts">
  let { checked = $bindable(false), class: className, ...restProps }: Props = $props()
</script>

<Switch.Root bind:checked {...restProps} class={variants({ class: className })} />
