<script lang="ts" module>
  import { Avatar } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative inline-flex shrink-0 overflow-hidden rounded-full bg-primary-soft align-middle text-primary-ink ring-2 ring-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[status=loaded]:bg-transparent",
    variants: {
      size: {
        sm: "size-8 [&_[data-avatar-fallback]]:text-[11px]",
        md: "size-10 [&_[data-avatar-fallback]]:typo-xs",
        lg: "size-14 [&_[data-avatar-fallback]]:typo-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  })

  export type Props = ComponentProps<typeof Avatar.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { size, class: className, ...restProps }: Props = $props()
</script>

<Avatar.Root {...restProps} class={variants({ size, class: className })} />
