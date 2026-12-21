<script lang="ts" module>
  import { Switch } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { choiceTone } from "../internal/control-variants.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group/switch peer inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-control bg-secondary p-0.5 transition-colors duration-200 ease-out-soft motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled enabled:data-[state=checked]:border-primary-ink enabled:data-[state=checked]:bg-primary enabled:data-[state=unchecked]:hover:border-foreground enabled:data-[state=unchecked]:hover:bg-secondary-accent",
    variants: { tone: choiceTone },
    defaultVariants: { tone: "leaf" },
  })

  export type Props = ComponentProps<typeof Switch.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  let { checked = $bindable(false), tone, class: className, ...restProps }: Props = $props()
</script>

<Switch.Root bind:checked {...restProps} class={variants({ tone, class: className })} />
