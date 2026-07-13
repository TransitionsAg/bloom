<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "cva"
  import { Check, Minus } from "phosphor-svelte"
  import type { ComponentProps } from "svelte"
  import { scale } from "svelte/transition"

  export const variants = cva({
    base: "relative flex min-h-9 cursor-default select-none items-center gap-2 px-4 py-2 typo-label text-foreground outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[highlighted]:bg-muted data-[highlighted]:text-foreground",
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
      <span class="ml-auto inline-flex text-primary" transition:scale={{ duration: 150, start: 0.5 }}>
        {#if indeterminate}
          <Minus class="size-4" weight="bold" />
        {:else}
          <Check class="size-4" weight="bold" />
        {/if}
      </span>
    {/if}
  {/snippet}
</DropdownMenu.CheckboxItem>
