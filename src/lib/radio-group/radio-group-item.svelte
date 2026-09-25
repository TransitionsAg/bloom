<script lang="ts" module>
  import { RadioGroup } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "peer cursor-pointer transition-[background-color,border-color,box-shadow,scale] duration-200 ease-spring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:cursor-not-allowed data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default",
    variants: {
      variant: {
        default:
          "inline-flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-control bg-surface text-primary-foreground active:scale-90 disabled:border-disabled-border disabled:bg-disabled data-[disabled]:border-disabled-border data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=unchecked]:hover:border-foreground/60 data-[state=unchecked]:hover:ring-4 data-[state=unchecked]:hover:ring-primary/15",
        card: "group/radio-card flex w-full items-start gap-3 rounded-xl border-2 border-border bg-surface p-4 text-left text-foreground shadow-xs hover:border-border-accent active:scale-[0.99] data-[state=checked]:border-primary data-[state=checked]:bg-primary-50 data-[state=checked]:shadow-[0_0_0_4px_rgb(116_178_76/0.14)] data-[disabled]:border-disabled-border data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground data-[disabled]:shadow-none data-[disabled]:data-[state=checked]:border-disabled-border data-[disabled]:data-[state=checked]:bg-disabled data-[disabled]:data-[state=checked]:shadow-none",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  })

  export type Props = ComponentProps<typeof RadioGroup.Item> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { variant, class: className, child, children: childContent, ...restProps }: Props = $props()
</script>

{#if child}
  <RadioGroup.Item {...restProps} {child} class={variants({ variant, class: className })} />
{:else}
  <RadioGroup.Item {...restProps} data-variant={variant ?? "default"} class={variants({ variant, class: className })}>
    {#snippet children({ checked })}
      {#if variant === "card"}
        <!-- Choice card: the dot is drawn for you, content goes beside it. -->
        <span
          class={[
            "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-[background-color,border-color] duration-200 ease-spring",
            checked
              ? "border-primary bg-primary text-primary-foreground group-data-[disabled]/radio-card:border-disabled-foreground group-data-[disabled]/radio-card:bg-disabled-foreground"
              : "border-control bg-surface group-hover/radio-card:border-foreground/60 group-data-[disabled]/radio-card:border-disabled-border group-data-[disabled]/radio-card:bg-disabled",
          ]}
          aria-hidden="true"
        >
          {#if checked}
            <span class="size-2 animate-bloom-in rounded-full bg-current"></span>
          {/if}
        </span>
        <span class="grid min-w-0 flex-1 gap-0.5">
          {@render childContent?.({ checked })}
        </span>
      {:else if childContent}
        {@render childContent({ checked })}
      {:else if checked}
        <span class="size-2 animate-bloom-in rounded-full bg-current"></span>
      {/if}
    {/snippet}
  </RadioGroup.Item>
{/if}
