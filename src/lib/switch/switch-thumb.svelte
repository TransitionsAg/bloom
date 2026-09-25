<script lang="ts" module>
  import { Switch } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "pointer-events-none block h-5 w-5 shrink-0 rounded-full bg-surface shadow-sm ring-1 ring-foreground/10 transition-[translate,width] duration-300 ease-spring data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0 group-active/switch:w-6 group-active/switch:data-[state=checked]:translate-x-4 [[data-switch-root][data-disabled][data-state=unchecked]_&]:bg-disabled-border [[data-switch-root][data-disabled]_&]:shadow-none",
  })

  export type Props = ComponentProps<typeof Switch.Thumb>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Switch.Thumb {...restProps} class={variants({ class: className })} />
