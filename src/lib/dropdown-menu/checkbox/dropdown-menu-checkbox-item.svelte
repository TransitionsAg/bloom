<script lang="ts" module>
  import { DropdownMenu } from "bits-ui"
  import { cva } from "../../internal/cva.js"
  import { Check, Minus } from "phosphor-svelte"
  import type { ComponentProps } from "svelte"
  import { menuRow } from "../dropdown-menu-item.svelte"

  export const variants = cva({
    base: menuRow,
  })

  export type Props = ComponentProps<typeof DropdownMenu.CheckboxItem>
</script>

<script lang="ts">
  const { class: className, children: childrenProp, ...restProps }: Props = $props()
</script>

<DropdownMenu.CheckboxItem {...restProps} class={variants({ class: className })}>
  {#snippet children({ checked, indeterminate })}
    {@render childrenProp?.({ checked, indeterminate })}
    <span aria-hidden="true" class="ml-auto inline-flex size-4 shrink-0 items-center justify-center rounded-sm border-2 border-control text-primary-ink [[data-disabled]>&]:text-disabled-foreground">
      {#if indeterminate}
        <Minus class="text-current!" weight="bold" />
      {:else if checked}
        <Check class="text-current!" weight="bold" />
      {/if}
    </span>
  {/snippet}
</DropdownMenu.CheckboxItem>
