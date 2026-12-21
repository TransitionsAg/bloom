<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { optionHighlight } from "../internal/option-classes.js"
  import type { ComponentProps } from "svelte"

  export const menuRow = `${optionHighlight} flex min-h-11 cursor-default select-none items-center gap-2.5 px-4 py-2 typo-label font-medium text-foreground motion-safe:transition-colors motion-safe:duration-100 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[disabled]:[&_svg]:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-[highlighted]:[&_svg]:text-current`

  export const variants = cva({
    base: menuRow,
    variants: {
      intent: {
        default: "",
        destructive:
          "text-destructive [&_svg]:text-destructive data-[highlighted]:bg-destructive-soft data-[highlighted]:text-destructive data-[highlighted]:[&_svg]:text-destructive",
      },
    },
    defaultVariants: {
      intent: "default",
    },
  })

  export type Props = ComponentProps<typeof DropdownMenu.Item> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { intent, class: className, ...restProps }: Props = $props()
</script>

<DropdownMenu.Item {...restProps} class={variants({ intent, class: className })} />
