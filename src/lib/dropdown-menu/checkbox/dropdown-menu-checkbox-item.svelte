<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import { Check, Minus } from "phosphor-svelte"
  import type { ComponentProps } from "svelte"
  import { scale } from "svelte/transition"
  import { backOut } from "svelte/easing"

  export const variants = cva({
    base: "relative flex min-h-10 cursor-default select-none items-center gap-2.5 px-4 py-2 typo-label text-foreground outline-none transition-colors duration-100 data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[highlighted]:bg-surface-accent data-[highlighted]:text-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-[highlighted]:[&_svg]:text-foreground",
  })

  export type Props = ComponentProps<typeof DropdownMenu.CheckboxItem>
</script>

<script lang="ts">
  const { class: className, children: childrenProp, ...restProps }: Props = $props()
</script>

<DropdownMenu.CheckboxItem {...restProps} class={variants({ class: className })}>
  {#snippet children({ checked, indeterminate })}
    {@render childrenProp?.({ checked, indeterminate })}
    {#if checked || indeterminate}
      <span class="ml-auto inline-flex text-primary" in:scale={{ duration: 260, start: 0.3, easing: backOut }} out:scale={{ duration: 100, start: 0.6 }}>
        {#if indeterminate}
          <Minus class="size-4" weight="bold" />
        {:else}
          <Check class="size-4" weight="bold" />
        {/if}
      </span>
    {/if}
  {/snippet}
</DropdownMenu.CheckboxItem>
