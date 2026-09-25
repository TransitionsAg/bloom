<script lang="ts" module>
  import { Combobox } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "flex min-h-10 w-full cursor-pointer select-none items-center gap-2.5 px-4 py-2 typo-label text-foreground outline-none transition-colors duration-100 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[highlighted]:bg-surface-accent data-[selected]:text-primary-ink data-[selected]:font-semibold [&_svg]:size-4 [&_svg]:shrink-0",
  })

  export type Props = ComponentProps<typeof Combobox.Item>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Combobox.Item {...restProps} class={variants({ class: className })} />
