<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { CaretDown, Copy, Export, PencilSimple, Plus, Trash } from "phosphor-svelte"

  import { Button, DropdownMenu } from "../index.ts"

  const { Story } = defineMeta({
    title: "Dropdown Menu",
    component: DropdownMenu.Root,
  })
</script>

<script lang="ts">
  let checkedTools = $state(["grid", "rulers"])
  let selectedLayout = $state("timeline")

  const layouts = [
    { value: "timeline", label: "Timeline" },
    { value: "board", label: "Board" },
    { value: "calendar", label: "Calendar" },
  ]
</script>

{#snippet ChevronRight()}
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="m6 3.5 4.5 4.5L6 12.5"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
{/snippet}

{#snippet Dot()}
  <svg class="ml-auto size-3 animate-bloom-in text-primary!" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <circle cx="6" cy="6" r="3" fill="currentColor" />
  </svg>
{/snippet}

<Story name="Default" asChild>
  <div class="flex h-48 items-start justify-center p-8">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button.Root {...props} intent="secondary">Open menu<CaretDown aria-hidden="true" weight="bold" class="text-muted-foreground" /></Button.Root>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content sideOffset={6} class="w-52">
          <DropdownMenu.Item><Plus aria-hidden="true" weight="bold" />New field</DropdownMenu.Item>
          <DropdownMenu.Item><PencilSimple aria-hidden="true" weight="bold" />Rename farm</DropdownMenu.Item>
          <DropdownMenu.Item disabled><Export aria-hidden="true" weight="bold" />Export season</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item><Copy aria-hidden="true" weight="bold" />Duplicate plan</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item intent="destructive"><Trash aria-hidden="true" weight="bold" />Delete farm</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>
</Story>

<Story name="WithArrow" asChild>
  <div class="flex h-52 items-start justify-center p-8">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button.Root {...props} intent="secondary">With arrow<CaretDown aria-hidden="true" weight="bold" class="text-muted-foreground" /></Button.Root>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content sideOffset={10} class="w-48">
          <DropdownMenu.Arrow />
          <DropdownMenu.Item>New transition</DropdownMenu.Item>
          <DropdownMenu.Item>Open workspace</DropdownMenu.Item>
          <DropdownMenu.Item disabled>Import legacy plan</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>About</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>
</Story>

<Story name="Groups" asChild>
  <div class="flex h-72 items-start justify-center p-8">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button.Root {...props} intent="secondary">Actions<CaretDown aria-hidden="true" weight="bold" class="text-muted-foreground" /></Button.Root>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content sideOffset={6} class="w-56">
          <DropdownMenu.Group>
            <DropdownMenu.Group.Heading>Workspace</DropdownMenu.Group.Heading>
            <DropdownMenu.Item>New transition</DropdownMenu.Item>
            <DropdownMenu.Item>Open workspace</DropdownMenu.Item>
            <DropdownMenu.Item>Share</DropdownMenu.Item>
          </DropdownMenu.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.Group>
            <DropdownMenu.Group.Heading>Account</DropdownMenu.Group.Heading>
            <DropdownMenu.Item>Profile</DropdownMenu.Item>
            <DropdownMenu.Item>Billing</DropdownMenu.Item>
            <DropdownMenu.Item disabled>Team settings</DropdownMenu.Item>
          </DropdownMenu.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>Log out</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>
</Story>

<Story name="SubMenu" asChild>
  <div class="flex h-48 items-start justify-center p-8">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button.Root {...props} intent="secondary">Export<CaretDown aria-hidden="true" weight="bold" class="text-muted-foreground" /></Button.Root>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content sideOffset={6} class="w-48">
          <DropdownMenu.Item>New project</DropdownMenu.Item>
          <DropdownMenu.Item>Open</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Sub>
            <DropdownMenu.Sub.Trigger>
              Export as
              {@render ChevronRight()}
            </DropdownMenu.Sub.Trigger>
            <DropdownMenu.Sub.Content sideOffset={8}>
              <DropdownMenu.Item>PDF summary</DropdownMenu.Item>
              <DropdownMenu.Item>CSV milestones</DropdownMenu.Item>
              <DropdownMenu.Item>JSON archive</DropdownMenu.Item>
            </DropdownMenu.Sub.Content>
          </DropdownMenu.Sub>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>
</Story>

<Story name="Checkboxes" asChild>
  <div class="flex h-60 items-start justify-center p-8">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button.Root {...props} intent="secondary">View<CaretDown aria-hidden="true" weight="bold" class="text-muted-foreground" /></Button.Root>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content sideOffset={6} class="w-48">
          <DropdownMenu.Checkbox.Group value={checkedTools}>
            <DropdownMenu.Group.Heading>Tools</DropdownMenu.Group.Heading>
            <DropdownMenu.Checkbox.Item value="grid">Show grid</DropdownMenu.Checkbox.Item>
            <DropdownMenu.Checkbox.Item value="rulers">Show rulers</DropdownMenu.Checkbox.Item>
            <DropdownMenu.Checkbox.Item value="snap">Snap to grid</DropdownMenu.Checkbox.Item>
          </DropdownMenu.Checkbox.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>Reset to defaults</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>
</Story>

<Story name="Radio" asChild>
  <div class="flex h-60 items-start justify-center p-8">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button.Root {...props} intent="secondary">Layout<CaretDown aria-hidden="true" weight="bold" class="text-muted-foreground" /></Button.Root>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content sideOffset={6} class="w-48">
          <DropdownMenu.Radio.Group value={selectedLayout}>
            <DropdownMenu.Group.Heading>Layout</DropdownMenu.Group.Heading>
            {#each layouts as layout (layout.value)}
              <DropdownMenu.Radio.Item value={layout.value}>
                {#snippet children({ checked })}
                  {layout.label}
                  {#if checked}
                    {@render Dot()}
                  {/if}
                {/snippet}
              </DropdownMenu.Radio.Item>
            {/each}
          </DropdownMenu.Radio.Group>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>
</Story>
