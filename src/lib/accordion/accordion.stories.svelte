<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Accordion } from "../index.ts"

  const items = [
    {
      value: "meaning",
      title: "What counts as a regenerative practice?",
      content:
        "Anything that leaves the soil healthier than it was: cover crops, reduced tillage, diverse rotations and living roots through the winter.",
    },
    {
      value: "better",
      title: "How long does a transition take?",
      content: "Most farms see measurable change in three to five seasons. We plan the first year with you, field by field.",
    },
    {
      value: "help",
      title: "Who pays for the first assessment?",
      content: "Your buyer or cooperative usually does. Ask your advisor and we will set it up together.",
    },
  ]

  const { Story } = defineMeta({
    title: "Accordion",
    component: Accordion.Root,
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
  <Accordion.Root type="single" value="meaning" class="max-w-2xl">
    {#each items as item (item.value)}
      <Accordion.Item value={item.value}>
        <Accordion.Header>
          <Accordion.Trigger>
            <span>{item.title}</span>
            {@render indicator()}
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>{item.content}</Accordion.Content>
      </Accordion.Item>
    {/each}
  </Accordion.Root>
</Story>

<Story name="Multiple" asChild>
  <Accordion.Root type="multiple" value={["meaning", "help"]} class="max-w-2xl">
    {#each items as item (item.value)}
      <Accordion.Item value={item.value}>
        <Accordion.Header>
          <Accordion.Trigger>
            <span>{item.title}</span>
            {@render indicator()}
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>{item.content}</Accordion.Content>
      </Accordion.Item>
    {/each}
  </Accordion.Root>
</Story>

<Story name="Transparent" asChild>
  <Accordion.Root type="single" variant="transparent" value="better" class="max-w-2xl">
    {#each items as item (item.value)}
      <Accordion.Item value={item.value}>
        <Accordion.Header>
          <Accordion.Trigger>
            <span>{item.title}</span>
            {@render indicator()}
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>{item.content}</Accordion.Content>
      </Accordion.Item>
    {/each}
  </Accordion.Root>
</Story>

<Story name="Disabled Item" asChild>
  <Accordion.Root type="single" value="meaning" class="max-w-2xl">
    {#each items as item, index (item.value)}
      <Accordion.Item value={item.value} disabled={index === 1}>
        <Accordion.Header>
          <Accordion.Trigger>
            <span>{item.title}</span>
            {@render indicator()}
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>{item.content}</Accordion.Content>
      </Accordion.Item>
    {/each}
  </Accordion.Root>
</Story>
