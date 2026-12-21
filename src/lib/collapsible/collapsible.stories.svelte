<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Collapsible } from "../index.ts"

  const { Story } = defineMeta({
    title: "Collapsible",
    component: Collapsible.Root,
  })
</script>

{#snippet indicator()}
  <span class="inline-flex size-8 items-center justify-center rounded-md">
    <svg
      class="size-[18px]"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      aria-hidden="true"
    >
      <path d="m5 7.5 5 5 5-5" />
    </svg>
  </span>
{/snippet}

<Story name="Default" asChild>
  <Collapsible.Root class="max-w-2xl">
    <Collapsible.Trigger>
      <span>What counts as a regenerative practice?</span>
      {@render indicator()}
    </Collapsible.Trigger>
    <Collapsible.Content>
      Anything that leaves the soil healthier than it was: cover crops, reduced tillage, diverse rotations and living roots through the winter.
    </Collapsible.Content>
  </Collapsible.Root>
</Story>

<Story name="Initially Open" asChild>
  <Collapsible.Root open class="max-w-2xl">
    <Collapsible.Trigger>
      <span>How long does a transition take?</span>
      {@render indicator()}
    </Collapsible.Trigger>
    <Collapsible.Content>
      Most farms see measurable change in three to five seasons. We plan the first year with you, field by field.
    </Collapsible.Content>
  </Collapsible.Root>
</Story>

<Story name="Transparent" asChild>
  <Collapsible.Root open variant="transparent" class="max-w-2xl">
    <Collapsible.Trigger>
      <span>Who pays for the first assessment?</span>
      {@render indicator()}
    </Collapsible.Trigger>
    <Collapsible.Content>
      Your buyer or cooperative usually does. Ask your advisor and we will set it up together.
    </Collapsible.Content>
  </Collapsible.Root>
</Story>

<Story name="Hidden Until Found" asChild>
  <Collapsible.Root class="max-w-2xl">
    <Collapsible.Trigger>
      <span>When should I sow a cover crop?</span>
      {@render indicator()}
    </Collapsible.Trigger>
    <Collapsible.Content hiddenUntilFound>
      Check soil moisture and the local planting window before choosing your sowing date.
    </Collapsible.Content>
  </Collapsible.Root>
</Story>

<Story name="Disabled" asChild>
  <Collapsible.Root open disabled class="max-w-2xl">
    <Collapsible.Trigger>
      <span>Soil test results</span>
      {@render indicator()}
    </Collapsible.Trigger>
    <Collapsible.Content>
      You can read the last report while the laboratory processes your new samples.
    </Collapsible.Content>
  </Collapsible.Root>
</Story>
