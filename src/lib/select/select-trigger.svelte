<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "inline-flex min-h-12 w-full min-w-0 cursor-pointer select-none items-center gap-3 rounded-lg border-2 border-border bg-field px-4 text-left typo-label text-foreground transition-all hover:bg-field-accent hover:border-border-accent focus-visible:border-primary focus-visible:outline-none disabled:pointer-events-none disabled:bg-disabled disabled:text-disabled-foreground disabled:opacity-50 data-[placeholder]:text-caption [&_svg]:shrink-0",
  })

  export type Props = ComponentProps<typeof Select.Trigger>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.Trigger {...restProps} class={variants({ class: className })} />
