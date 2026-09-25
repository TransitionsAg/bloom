<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative flex min-h-10 cursor-default select-none items-center gap-2.5 px-4 py-2 typo-label text-foreground outline-none transition-colors duration-100 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[highlighted]:bg-surface-accent data-[highlighted]:text-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-[highlighted]:[&_svg]:text-foreground",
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
