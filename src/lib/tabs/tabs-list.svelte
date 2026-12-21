<script lang="ts" module>
  import { Tabs } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "relative isolate inline-flex items-center gap-1 text-muted-foreground data-[orientation=vertical]:min-h-0 data-[orientation=vertical]:min-w-44 data-[orientation=vertical]:self-start data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
    variants: {
      variant: {
        segmented: "rounded-lg bg-surface p-1 inset-ring inset-ring-border",
        underline: "border-border data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-s [&_[data-state=active]]:no-underline",
      },
    },
    defaultVariants: { variant: "segmented" },
  })

  export type Props = ComponentProps<typeof Tabs.List> & VariantProps<typeof variants>
</script>

<script lang="ts">
  let { variant, class: className, ref = $bindable(null), children, ...restProps }: Props = $props()

  // A soft pill slides to whichever trigger is active. It is measured from the
  // DOM so it follows any trigger width, orientation or late font load.
  let box = $state({ x: 0, y: 0, width: 0, height: 0, visible: false })
  let settled = $state(false)

  $effect(() => {
    const list = ref
    if (!list) return

    const update = () => {
      const active = list.querySelector<HTMLElement>(":scope > [data-state='active']")
      if (!active) {
        box.visible = false
        return
      }
      box = {
        x: active.offsetLeft,
        y: active.offsetTop,
        width: active.offsetWidth,
        height: active.offsetHeight,
        visible: true,
      }
    }

    update()
    // Enable the slide only after the first placement, so it never flies in from 0,0.
    const frame = requestAnimationFrame(() => (settled = true))
    const mutations = new MutationObserver(update)
    mutations.observe(list, { attributes: true, subtree: true, attributeFilter: ["data-state"] })
    const resize = new ResizeObserver(update)
    resize.observe(list)

    return () => {
      cancelAnimationFrame(frame)
      mutations.disconnect()
      resize.disconnect()
    }
  })
</script>

<Tabs.List bind:ref data-bloom-tabs-list {...restProps} class={variants({ variant, class: className })}>
  <span
    aria-hidden="true"
    data-bloom-tabs-indicator
    class={[
      "pointer-events-none absolute left-0 top-0 -z-10",
      variant === "underline"
        ? "border-primary-ink [[data-orientation=horizontal]>&]:border-b-[3px] [[data-orientation=vertical]>&]:border-s-[3px]"
        : "rounded-md bg-primary-soft",
      settled && "transition-[translate,width,height,opacity] duration-200 ease-out-soft motion-reduce:transition-none",
    ]}
    style:translate="{box.x}px {box.y}px"
    style:width="{box.width}px"
    style:height="{box.height}px"
    style:opacity={box.visible ? 1 : 0}
  ></span>
  {@render children?.()}
</Tabs.List>
