<script lang="ts" module>
  import { Button } from "bits-ui";
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte";
  import { buttonBase, buttonIntent, buttonSize } from "../internal/button-classes.js";

  export const variants = cva({
    base: buttonBase,
    variants: {
      intent: {
        primary: buttonIntent.primary,
        secondary: buttonIntent.secondary,
        destructive: buttonIntent.destructive,
        "destructive-ghost": "bg-transparent text-destructive hover:bg-destructive-soft active:text-destructive-accent",
        ghost: buttonIntent.ghost,
        link: "rounded-sm bg-transparent text-primary-ink [&::after]:absolute [&::after]:inset-x-0 [&::after]:-bottom-0.5 [&::after]:block [&::after]:h-[2px] [&::after]:origin-left [&::after]:scale-x-0 [&::after]:rounded-full [&::after]:bg-current [&::after]:transition-transform [&::after]:duration-300 [&::after]:ease-out-soft [&::after]:content-[''] hover:text-primary-900 hover:[&::after]:scale-x-100 disabled:bg-transparent!",
      },
      size: {
        sm: buttonSize.sm,
        md: buttonSize.md,
        lg: buttonSize.lg,
        square: buttonSize.square,
        "square-sm": buttonSize.squareSm,
        "square-lg": "size-14 p-0 [&_svg]:size-5",
        fit: buttonSize.fit,
      },
    },
    compoundVariants: [{ intent: "link", class: "h-auto! px-0! py-0.5!" }],
    defaultVariants: {
      intent: "primary",
      size: "md",
    },
  })

  export type Props = ComponentProps<typeof Button.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { intent, size, class: className, ...restProps }: Props = $props()
</script>

<Button.Root
  {...restProps}
  class={variants({ intent, size, class: className })}
/>
