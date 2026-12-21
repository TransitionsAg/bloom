<script lang="ts" module>
  import { RatingGroup } from "bits-ui"
  import { cva } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "group inline-flex size-9 shrink-0 cursor-pointer select-none items-center justify-center rounded-md p-1.5 text-control transition-colors duration-150 ease-out motion-reduce:transition-none not-data-[readonly]:hover:bg-surface-accent not-data-[readonly]:hover:inset-ring not-data-[readonly]:hover:inset-ring-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-[readonly]:cursor-default data-[state=active]:text-primary-ink data-[state=partial]:text-primary-ink data-[state=partial]:[&_.text-border-accent]:text-control data-[disabled]:pointer-events-none data-[disabled]:text-disabled-border data-[disabled]:data-[state=active]:text-disabled-foreground data-[disabled]:data-[state=partial]:text-disabled-foreground",
  })

  export type Props = ComponentProps<typeof RatingGroup.Item>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<RatingGroup.Item {...restProps} class={variants({ class: className })} />
