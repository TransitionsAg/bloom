<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"
  import {
    ArrowSquareOut,
    ChatCircleText,
    LinkSimple,
    TextAlignCenter,
    TextAlignLeft,
    TextAlignRight,
    TextB,
    TextItalic,
    TextUnderline,
  } from "phosphor-svelte"

  import { Toolbar } from "../index.ts"

  const { Story } = defineMeta({
    title: "Toolbar",
    component: Toolbar.Root,
  })

  const formattingItems = [
    { value: "bold", label: "Bold", icon: TextB },
    { value: "italic", label: "Italic", icon: TextItalic },
    { value: "underline", label: "Underline", icon: TextUnderline },
  ]

  const alignmentItems = [
    { value: "left", label: "Align left", icon: TextAlignLeft },
    { value: "center", label: "Align center", icon: TextAlignCenter },
    { value: "right", label: "Align right", icon: TextAlignRight },
  ]
</script>

<Story name="Default" asChild>
  <Toolbar.Root aria-label="Field notes formatting">
    <Toolbar.Group type="multiple" value={["bold"]} aria-label="Text formatting">
      {#each formattingItems as item (item.value)}
        <Toolbar.Group.Item value={item.value} aria-label={item.label} class="px-0">
          <item.icon weight="bold" />
        </Toolbar.Group.Item>
      {/each}
    </Toolbar.Group>

    <Toolbar.Separator />

    <Toolbar.Group type="single" value="left" aria-label="Text alignment">
      {#each alignmentItems as item (item.value)}
        <Toolbar.Group.Item value={item.value} aria-label={item.label} class="px-0">
          <item.icon weight="bold" />
        </Toolbar.Group.Item>
      {/each}
    </Toolbar.Group>

    <Toolbar.Separator />

    <Toolbar.Button>
      <ChatCircleText weight="bold" />
      Comment
    </Toolbar.Button>
  </Toolbar.Root>
</Story>

<Story name="Vertical" asChild>
  <Toolbar.Root orientation="vertical" aria-label="Editing controls">
    <Toolbar.Group type="multiple" value={["italic"]} aria-label="Text formatting" class="flex-col items-stretch">
      {#each formattingItems as item (item.value)}
        <Toolbar.Group.Item value={item.value} aria-label={item.label} class="px-0">
          <item.icon weight="bold" />
        </Toolbar.Group.Item>
      {/each}
    </Toolbar.Group>
    <Toolbar.Separator />
    <Toolbar.Button aria-label="Insert link" class="px-0">
      <LinkSimple weight="bold" />
    </Toolbar.Button>
    <Toolbar.Link href="https://www.bits-ui.com/docs/components/toolbar" aria-label="Toolbar docs" class="px-0">
      <ArrowSquareOut weight="bold" />
    </Toolbar.Link>
  </Toolbar.Root>
</Story>

<Story name="Disabled" asChild>
  <Toolbar.Root aria-label="Disabled editing controls">
    <Toolbar.Group type="multiple" value={["bold"]} disabled aria-label="Disabled formatting">
      {#each formattingItems as item (item.value)}
        <Toolbar.Group.Item value={item.value} aria-label={item.label} class="px-0">
          <item.icon weight="bold" />
        </Toolbar.Group.Item>
      {/each}
    </Toolbar.Group>

    <Toolbar.Separator />

    <Toolbar.Button disabled>Publish</Toolbar.Button>
  </Toolbar.Root>
</Story>
