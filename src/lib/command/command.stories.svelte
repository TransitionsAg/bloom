<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import { Archive, ArrowSquareOut, BookOpen, PencilSimple, Plant, Plus, UserPlus } from "phosphor-svelte"

  import { Command } from "../index.ts"

  const suggestions = [
    { value: "new-field", label: "Add a field", detail: "Draw it on the map", keywords: ["parcel", "plot", "map"], shortcut: "F", icon: Plus },
    { value: "log-practice", label: "Log a practice", detail: "Cover crop, tillage, grazing", keywords: ["note", "record"], shortcut: "L", icon: PencilSimple },
    { value: "invite-grower", label: "Invite a grower", detail: "Send an email invite", keywords: ["person", "user", "email"], shortcut: "I", icon: UserPlus },
  ]

  const records = [
    { value: "ferme-des-saules", label: "Ferme des Saules", detail: "Vaud · 42 ha", keywords: ["willow", "vaud"] },
    { value: "hof-am-bach", label: "Hof am Bach", detail: "Bern · 28 ha", keywords: ["stream", "bern"] },
    { value: "domaine-du-lac", label: "Domaine du Lac", detail: "Genève · 61 ha", keywords: ["lake", "geneva"] },
  ]

  const { Story } = defineMeta({
    title: "Command",
    component: Command.Root,
  })
</script>

<Story name="Default" asChild>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p class="typo-sm text-foreground">Command palette</p>
        <p class="typo-caption">Jump to a farm, a field or an action.</p>
      </div>
      <span class="flex items-center gap-1 typo-xs text-muted-foreground">
        <kbd class="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-surface px-1.5 font-sans shadow-xs inset-ring-2 inset-ring-border">⌘</kbd>
        <kbd class="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-surface px-1.5 font-sans shadow-xs inset-ring-2 inset-ring-border">K</kbd>
      </span>
    </div>

    <Command.Root value="new-field">
      <Command.Input placeholder="Search farms, fields and actions" />
      <Command.List>
        <Command.Viewport>
          <Command.Empty>Nothing matches. Try a farm or field name.</Command.Empty>

          <Command.Group>
            <Command.Group.Heading>Actions</Command.Group.Heading>
            <Command.Group.Items>
              {#each suggestions as item (item.value)}
                <Command.Item value={item.value} keywords={item.keywords}>
                  <span class="flex size-8 shrink-0 items-center justify-center rounded-leaf-sm bg-primary-soft text-primary-ink [&>svg]:text-primary-ink!">
                    <item.icon weight="bold" />
                  </span>
                  <span class="flex min-w-0 flex-1 flex-col">
                    <span class="truncate">{item.label}</span>
                    <span class="truncate typo-caption text-xs">{item.detail}</span>
                  </span>
                  <kbd class="font-sans typo-xs text-muted-foreground">{item.shortcut}</kbd>
                </Command.Item>
              {/each}
            </Command.Group.Items>
          </Command.Group>

          <Command.Separator />

          <Command.Group>
            <Command.Group.Heading>Farms</Command.Group.Heading>
            <Command.Group.Items>
              {#each records as item (item.value)}
                <Command.Item value={item.value} keywords={item.keywords}>
                  <Plant weight="bold" />
                  <span class="flex min-w-0 flex-1 items-center justify-between gap-4">
                    <span class="truncate">{item.label}</span>
                    <span class="shrink-0 typo-caption text-xs">{item.detail}</span>
                  </span>
                </Command.Item>
              {/each}
            </Command.Group.Items>
          </Command.Group>

          <Command.Separator />

          <Command.Group>
            <Command.Group.Heading>Help</Command.Group.Heading>
            <Command.Group.Items>
              <Command.Link href="#guide" value="guide" keywords={["help", "reference"]}>
                <BookOpen weight="bold" />
                <span class="flex flex-1 items-center justify-between gap-4">
                  <span>Open the transition guide</span>
                  <ArrowSquareOut weight="bold" />
                </span>
              </Command.Link>
              <Command.Item value="archive" disabled>
                <Archive weight="bold" />
                <span class="flex flex-1 items-center justify-between gap-4">
                  <span>Archive farm</span>
                  <span class="typo-caption text-xs">Owners only</span>
                </span>
              </Command.Item>
            </Command.Group.Items>
          </Command.Group>
        </Command.Viewport>
      </Command.List>
    </Command.Root>
  </div>
</Story>
