<script lang="ts" module>
  import { Progress } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative w-full overflow-hidden rounded-full bg-primary-soft inset-ring inset-ring-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[disabled]:bg-disabled",
    variants: {
      size: {
        sm: "h-2",
        md: "h-3",
        lg: "h-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  })

  export type Props = ComponentProps<typeof Progress.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const {
    value = 0,
    min = 0,
    max = 100,
    size,
    class: className,
    children,
    ...restProps
  }: Props = $props()

  const percentage = $derived.by(() => {
    if (value === null) return 100

    const range = max - min
    if (range <= 0) return 0

    return Math.min(100, Math.max(0, ((value - min) / range) * 100))
  })
</script>

<Progress.Root
  {...restProps}
  {value}
  {min}
  {max}
  class={variants({ size, class: className })}
>
  {#if children}
    {@render children()}
  {:else}
    {#if value === null}
      <div
        class="h-full w-full rounded-full bg-primary-ink motion-safe:animate-indeterminate motion-reduce:bg-transparent motion-reduce:text-primary-ink motion-reduce:bg-[repeating-linear-gradient(115deg,currentColor_0_4px,transparent_4px_8px)]"
      ></div>
    {:else}
      <div
        class="h-full rounded-full bg-primary-ink motion-safe:transition-transform duration-300 ease-out-soft"
        style={`transform: translateX(-${100 - percentage}%)`}
      ></div>
    {/if}
  {/if}
</Progress.Root>
