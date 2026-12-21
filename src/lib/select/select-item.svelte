<script lang="ts" module>
  import { Select } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import { optionHighlight } from "../internal/option-classes.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: `${optionHighlight} flex min-h-11 cursor-pointer select-none items-center gap-2.5 px-4 py-2 typo-label text-foreground font-medium transition-colors duration-100 ease-out-soft motion-reduce:transition-none data-[selected]:text-primary-ink data-[selected]:font-semibold data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[disabled]:data-[selected]:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0`,
  })

  export type Props = ComponentProps<typeof Select.Item>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Select.Item {...restProps} class={variants({ class: className })} />
