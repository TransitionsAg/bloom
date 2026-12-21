<script lang="ts" module>
  import { Switch } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "pointer-events-none block h-5 w-5 shrink-0 rounded-full bg-foreground transition-[translate,width,background-color] duration-200 ease-out-soft motion-reduce:transition-none data-[state=checked]:translate-x-5 data-[state=checked]:bg-primary-foreground data-[state=unchecked]:translate-x-0 group-hover/switch:w-6 group-hover/switch:data-[state=checked]:translate-x-4 group-active/switch:w-7 group-active/switch:data-[state=checked]:translate-x-3 group-disabled/switch:bg-control",
  })

  export type Props = ComponentProps<typeof Switch.Thumb>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Switch.Thumb {...restProps} class={variants({ class: className })} />
