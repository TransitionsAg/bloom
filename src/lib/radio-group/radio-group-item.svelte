<script lang="ts" module>
  import { RadioGroup } from "bits-ui"
  import { cva, type VariantProps } from "../internal/cva.js"
  import { choiceTone } from "../internal/control-variants.js"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "peer cursor-pointer transition-[background-color,border-color] duration-150 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:cursor-not-allowed data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default",
    variants: {
      tone: choiceTone,
      variant: {
        default:
          "inline-flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-control bg-surface text-primary-foreground data-[state=unchecked]:not-data-[readonly]:hover:border-foreground data-[state=unchecked]:not-data-[readonly]:hover:bg-surface-accent data-[state=checked]:not-data-[disabled]:border-primary-ink data-[state=checked]:not-data-[disabled]:bg-primary disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground data-[disabled]:border-disabled-border data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground",
        card: "group/radio-card flex w-full items-start gap-3 rounded-xl border-2 border-border bg-surface p-4 text-left text-foreground data-[state=unchecked]:not-data-[readonly]:hover:border-control data-[state=checked]:not-data-[disabled]:border-primary-ink data-[state=checked]:not-data-[disabled]:bg-primary-soft data-[disabled]:border-disabled-border data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground",
      },
    },
    defaultVariants: {
      tone: "leaf",
      variant: "default",
    },
  })

  export type Props = ComponentProps<typeof RadioGroup.Item> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { variant, tone, class: className, child, children: childContent, ...restProps }: Props = $props()
</script>

{#if child}
  <RadioGroup.Item {...restProps} {child} class={variants({ variant, tone, class: className })} />
{:else}
  <RadioGroup.Item {...restProps} data-variant={variant ?? "default"} class={variants({ variant, tone, class: className })}>
    {#snippet children({ checked })}
      {#if variant === "card"}
        <!-- Choice card: the dot is drawn for you, content goes beside it. -->
        <span
          class={[
            "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-[background-color,border-color] duration-150 ease-out motion-reduce:transition-none",
            checked
              ? "border-primary-ink bg-primary text-primary-foreground group-data-[disabled]/radio-card:border-disabled-border group-data-[disabled]/radio-card:bg-disabled group-data-[disabled]/radio-card:text-disabled-foreground"
              : "border-control bg-surface group-[:not([data-readonly]):hover]/radio-card:border-foreground group-[:not([data-readonly]):hover]/radio-card:bg-surface-accent group-data-[disabled]/radio-card:border-disabled-border group-data-[disabled]/radio-card:bg-disabled",
          ]}
          aria-hidden="true"
        >
          {#if checked}
            <span class="size-2 motion-safe:animate-bloom-in rounded-full bg-current"></span>
          {/if}
        </span>
        <span class="grid min-w-0 flex-1 gap-0.5">
          {@render childContent?.({ checked })}
        </span>
      {:else if childContent}
        {@render childContent({ checked })}
      {:else if checked}
        <span class="size-2 motion-safe:animate-bloom-in rounded-full bg-current"></span>
      {/if}
    {/snippet}
  </RadioGroup.Item>
{/if}
