<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { CaretRight, Check } from "phosphor-svelte"

  import { Menubar } from "../index.ts"

  const { Story } = defineMeta({
    title: "Menubar",
    component: Menubar.Root,
  })
</script>

<script lang="ts">
  let selectedView = $state("timeline")
  let selectedProfile = $state("april")
  let checkedTools = $state(["grid", "rulers"])

  const views = [
    { value: "timeline", label: "Timeline" },
    { value: "board", label: "Board" },
    { value: "calendar", label: "Calendar" },
  ]

  const profiles = [
    { value: "april", label: "April Green" },
    { value: "sam", label: "Sam Rivera" },
    { value: "lee", label: "Lee Martin" },
  ]
</script>

{#snippet Checkmark()}
  <Check class="ml-auto size-4 text-primary" weight="bold" />
{/snippet}

{#snippet ChevronRight()}
  <CaretRight class="ml-auto size-4" weight="bold" />
{/snippet}

<Story name="Default" asChild>
  <Menubar.Root>
    <Menubar.Menu value="file">
      <Menubar.Trigger>File</Menubar.Trigger>
      <Menubar.Portal>
        <Menubar.Content align="start" sideOffset={6}>
          <Menubar.Item>New transition</Menubar.Item>
          <Menubar.Item>Open workspace</Menubar.Item>
          <Menubar.Item disabled>Import legacy plan</Menubar.Item>
          <Menubar.Separator />
          <Menubar.Sub>
            <Menubar.Sub.Trigger>
              Export
              {@render ChevronRight()}
            </Menubar.Sub.Trigger>
            <Menubar.Sub.Content sideOffset={8}>
              <Menubar.Item>PDF summary</Menubar.Item>
              <Menubar.Item>CSV milestones</Menubar.Item>
              <Menubar.Item>JSON archive</Menubar.Item>
            </Menubar.Sub.Content>
          </Menubar.Sub>
        </Menubar.Content>
      </Menubar.Portal>
    </Menubar.Menu>

    <Menubar.Menu value="view">
      <Menubar.Trigger>View</Menubar.Trigger>
      <Menubar.Portal>
        <Menubar.Content align="start" sideOffset={6} class="w-56">
          <Menubar.Radio.Group value={selectedView}>
            <Menubar.Group.Heading>Layout</Menubar.Group.Heading>
            {#each views as view (view.value)}
              <Menubar.Radio.Item value={view.value}>
                {#snippet children({ checked })}
                  {view.label}
                  {#if checked}
                    {@render Checkmark()}
                  {/if}
                {/snippet}
              </Menubar.Radio.Item>
            {/each}
          </Menubar.Radio.Group>
          <Menubar.Separator />
          <Menubar.Checkbox.Group value={checkedTools}>
            <Menubar.Group.Heading>Tools</Menubar.Group.Heading>
            <Menubar.Checkbox.Item value="grid">Show grid</Menubar.Checkbox.Item>
            <Menubar.Checkbox.Item value="rulers">Show rulers</Menubar.Checkbox.Item>
          </Menubar.Checkbox.Group>
        </Menubar.Content>
      </Menubar.Portal>
    </Menubar.Menu>

    <Menubar.Menu value="profile">
      <Menubar.Trigger>Profiles</Menubar.Trigger>
      <Menubar.Portal>
        <Menubar.Content align="start" sideOffset={6} class="w-56">
          <Menubar.Radio.Group value={selectedProfile}>
            {#each profiles as profile (profile.value)}
              <Menubar.Radio.Item value={profile.value}>
                {#snippet children({ checked })}
                  {profile.label}
                  {#if checked}
                    {@render Checkmark()}
                  {/if}
                {/snippet}
              </Menubar.Radio.Item>
            {/each}
          </Menubar.Radio.Group>
          <Menubar.Separator />
          <Menubar.Item>Add profile</Menubar.Item>
        </Menubar.Content>
      </Menubar.Portal>
    </Menubar.Menu>
  </Menubar.Root>
</Story>
