<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { CaretDown, Check } from "phosphor-svelte"

  import { Button, Dialog, Input, Label, Select } from "../index.ts"

  const roleItems = [
    { value: "admin", label: "Admin" },
    { value: "editor", label: "Editor" },
    { value: "viewer", label: "Viewer" },
  ]

  const { Story } = defineMeta({
    title: "Dialog",
    component: Dialog.Root,
  })
</script>

{#snippet RoleSelect(id: string)}
  <Select.Root type="single" items={roleItems} value="editor">
    <Select.Trigger {id}>
      <Select.Value placeholder="Select a role" />
      <CaretDown class="ml-auto size-4" weight="bold" />
    </Select.Trigger>
    <Select.Portal>
      <Select.Content sideOffset={6}>
        <Select.Viewport>
          {#each roleItems as item (item.value)}
            <Select.Item value={item.value} label={item.label}>
              {#snippet children({ selected })}
                <span>{item.label}</span>
                {#if selected}
                  <Check class="ml-auto text-primary-ink" weight="bold" />
                {/if}
              {/snippet}
            </Select.Item>
          {/each}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
{/snippet}

{#snippet DialogContent()}
  <Dialog.Portal>
    <Dialog.Overlay />
    <Dialog.Content>
      <div class="flex flex-col gap-1.5">
        <Dialog.Title>Invite a grower</Dialog.Title>
        <Dialog.Description>
          They will get an email with a link to join this farm workspace.
        </Dialog.Description>
      </div>

      <div class="grid gap-4">
        <div class="grid gap-2">
          <Label.Root for="invite-email">Email address</Label.Root>
          <Input.Root id="invite-email" type="email" placeholder="grower@example.com" />
        </div>
        <div class="grid gap-2">
          <Label.Root for="invite-role">Role</Label.Root>
          {@render RoleSelect("invite-role")}
        </div>
      </div>

      <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row">
        <Dialog.Close class="w-full sm:w-auto">
          Cancel
        </Dialog.Close>
        <Dialog.Close intent="primary" class="w-full sm:w-auto">
          Send invite
        </Dialog.Close>
      </div>
    </Dialog.Content>
  </Dialog.Portal>
{/snippet}

<Story name="Default" asChild>
  <Dialog.Root>
    <Dialog.Trigger>Open dialog</Dialog.Trigger>
    {@render DialogContent()}
  </Dialog.Root>
</Story>

<Story name="Nested" asChild>
  <Dialog.Root>
    <Dialog.Trigger intent="secondary">Open nested example</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay />
      <Dialog.Content>
        <div class="flex flex-col gap-1.5">
          <Dialog.Title>Project settings</Dialog.Title>
          <Dialog.Description>
            Changes apply to every field in the North parcel.
          </Dialog.Description>
        </div>

        <Dialog.Root>
          <Dialog.Trigger size="sm">Open confirmation</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay />
            <Dialog.Content class="sm:max-w-md">
              <div class="flex flex-col gap-1.5">
                <Dialog.Title>Apply changes?</Dialog.Title>
                <Dialog.Description>
                  This updates 14 fields. You can undo it for 24 hours.
                </Dialog.Description>
              </div>

              <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row">
                <Dialog.Close class="w-full sm:w-auto">
                  Back
                </Dialog.Close>
                <Dialog.Close intent="primary" class="w-full sm:w-auto">
                  Apply
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
</Story>

<Story name="WithForm" asChild>
  <Dialog.Root>
    <Dialog.Trigger>Edit profile</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay />
      <Dialog.Content>
        <div class="flex flex-col gap-1.5">
          <Dialog.Title>Edit profile</Dialog.Title>
          <Dialog.Description>
            This is what growers see when you visit their farm page.
          </Dialog.Description>
        </div>

        <div class="grid gap-4">
          <div class="grid gap-2">
            <Label.Root for="profile-name">Name</Label.Root>
            <Input.Root id="profile-name" value="Marie Berger" />
          </div>
          <div class="grid gap-2">
            <Label.Root for="profile-role">Role</Label.Root>
            {@render RoleSelect("profile-role")}
          </div>
        </div>

        <div class="flex w-full flex-col-reverse items-center justify-end gap-2 sm:flex-row">
          <Dialog.Close class="w-full sm:w-auto">
            Cancel
          </Dialog.Close>
          <Button.Root class="w-full sm:w-auto">Save changes</Button.Root>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
</Story>

<Story name="Sizes" asChild>
  <div class="flex flex-wrap gap-4">
    {#each (["sm", "md", "lg"] as const) as size}
      <Dialog.Root>
        <Dialog.Trigger>Open {size}</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content {size}>
            <Dialog.Title>Field notes</Dialog.Title>
            <p class="typo-md">Clover is emerging along the northern hedgerow.</p>
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    {/each}
  </div>
</Story>
