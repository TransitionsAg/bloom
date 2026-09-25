<script lang="ts" module>
  import { RatingGroup } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group inline-flex size-9 shrink-0 cursor-pointer select-none items-center justify-center rounded-md text-border-accent transition-[color,scale] duration-200 ease-spring hover:scale-110 hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-90 data-[readonly]:cursor-default data-[readonly]:hover:scale-100 data-[state=active]:text-highlight data-[state=partial]:text-highlight data-[state=active]:[&_svg]:animate-bloom-in data-[disabled]:pointer-events-none data-[disabled]:text-disabled-border data-[disabled]:data-[state=active]:text-disabled-foreground data-[disabled]:data-[state=partial]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof RatingGroup.Item>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<RatingGroup.Item {...restProps} class={variants({ class: className })} />
