<script lang="ts" module>
  import { ToggleGroup } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex h-8 min-w-8 cursor-pointer select-none items-center justify-center gap-2 rounded-md px-3 typo-sm font-medium text-foreground transition-[color,background-color,box-shadow,scale] duration-150 ease-out-soft data-[state=off]:hover:bg-primary-soft data-[state=off]:hover:text-primary-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-safe:active:scale-[0.98] motion-reduce:transition-none disabled:pointer-events-none disabled:text-disabled-foreground data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[state=on]:bg-primary-soft data-[state=on]:text-primary-ink data-[state=on]:inset-ring-2 data-[state=on]:inset-ring-primary-ink data-[state=on]:hover:bg-surface data-[state=on]:hover:text-foreground data-[disabled]:data-[state=on]:bg-disabled data-[disabled]:data-[state=on]:text-disabled-foreground data-[disabled]:data-[state=on]:inset-ring-disabled-foreground data-[orientation=vertical]:w-full [&_svg]:size-4 [&_svg]:shrink-0",
  })

  export type Props = ComponentProps<typeof ToggleGroup.Item>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<ToggleGroup.Item {...restProps} class={variants({ class: className })} />
