<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { AlertDialog } from "../index.ts"

  const { Story } = defineMeta({
    title: "Alert Dialog",
    component: AlertDialog.Root,
  })
</script>

{#snippet DialogContent()}
  <AlertDialog.Portal>
    <AlertDialog.Overlay />
    <AlertDialog.Content>
      <div class="flex flex-col gap-1.5">
        <AlertDialog.Title>Submit the transition plan?</AlertDialog.Title>
        <AlertDialog.Description>
          Your advisor will review it within two working days. You can still edit fields until then.
        </AlertDialog.Description>
      </div>
      <div class="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <AlertDialog.Cancel class="w-full sm:w-auto">Cancel</AlertDialog.Cancel>
        <AlertDialog.Action class="w-full sm:w-auto">Submit plan</AlertDialog.Action>
      </div>
    </AlertDialog.Content>
  </AlertDialog.Portal>
{/snippet}

<Story name="Default" asChild>
  <AlertDialog.Root>
    <AlertDialog.Trigger>Submit plan</AlertDialog.Trigger>
    {@render DialogContent()}
  </AlertDialog.Root>
</Story>

<Story name="Destructive" asChild>
  <AlertDialog.Root>
    <AlertDialog.Trigger intent="destructive">Delete account</AlertDialog.Trigger>
    <AlertDialog.Portal>
      <AlertDialog.Overlay />
      <AlertDialog.Content>
        <div class="flex flex-col gap-1.5">
          <AlertDialog.Title>Delete your account?</AlertDialog.Title>
          <AlertDialog.Description>
            This removes your farm, its fields and every season of notes. It cannot be undone.
          </AlertDialog.Description>
        </div>
        <div class="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AlertDialog.Cancel class="w-full sm:w-auto">Cancel</AlertDialog.Cancel>
          <AlertDialog.Action intent="destructive" class="w-full sm:w-auto">Delete account</AlertDialog.Action>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Portal>
  </AlertDialog.Root>
</Story>
