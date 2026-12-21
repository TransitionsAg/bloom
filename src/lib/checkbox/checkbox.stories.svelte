<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { Leaf } from "phosphor-svelte"

  import { Checkbox } from "../index.ts"

  const { Story } = defineMeta({
    title: "Checkbox",
    component: Checkbox.Root,
  })
</script>

{#snippet row(id: string, label: string, description: string, props: Record<string, unknown> = {})}
  <div class="flex items-start gap-3">
    <Checkbox.Root {id} aria-labelledby={`${id}-label`} {...props} />
    <label for={id} class="grid gap-0.5 text-foreground peer-disabled:[&>*]:text-disabled-foreground">
      <span id={`${id}-label`} class="typo-sm">{label}</span>
      <span class="typo-caption">{description}</span>
    </label>
  </div>
{/snippet}

<Story name="Default" asChild>
  <div class="grid max-w-lg gap-4 rounded-xl border border-border bg-surface p-6">
    {@render row("checkbox-updates", "Product updates", "Receive release notes and product announcements.")}
    {@render row("checkbox-terms", "Accept terms", "Required before continuing to checkout.", { checked: true, required: true })}
    {@render row("checkbox-partial", "Team permissions", "Some nested permissions are currently selected.", { indeterminate: true })}
    {@render row("checkbox-disabled", "Archived workspace", "This setting is locked for archived workspaces.", { disabled: true })}
  </div>
</Story>

<Story name="Group" asChild>
  <Checkbox.Group value={["email", "security"]} name="notifications" class="max-w-lg rounded-xl border border-border bg-surface p-6">
    <Checkbox.Group.Label>Notification preferences</Checkbox.Group.Label>
    <div class="grid gap-4">
      {@render row("checkbox-email", "Email digest", "A weekly summary of workspace activity.", { value: "email" })}
      {@render row("checkbox-security", "Security alerts", "Important account and access notifications.", { value: "security" })}
      {@render row("checkbox-billing", "Billing updates", "Invoices, failed payments, and plan changes.", { value: "billing" })}
    </div>
  </Checkbox.Group>
</Story>

<Story name="Custom Indicator" asChild>
  <div class="flex items-center gap-3 rounded-xl border border-border bg-surface p-6">
    <Checkbox.Root id="checkbox-custom" checked class="size-6 rounded-leaf-sm">
      {#snippet children({ checked })}
        {#if checked}
          <Leaf aria-hidden="true" class="size-3.5 animate-bloom-in" weight="fill" />
        {/if}
      {/snippet}
    </Checkbox.Root>
    <label for="checkbox-custom" class="typo-label text-foreground">Use your own indicator</label>
  </div>
</Story>

<Story name="Tones" asChild>
  <div class="grid gap-4">
    {#each (["leaf", "forest"] as const) as tone}
      <div class="flex items-center gap-4">
        <span class="w-16 typo-label capitalize">{tone}</span>
        <Checkbox.Root {tone} checked aria-label={`Weekly report · ${tone}`} />
        <Checkbox.Root {tone} indeterminate aria-label={`All alerts · ${tone}`} />
      </div>
    {/each}
  </div>
</Story>
