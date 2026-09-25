<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Separator } from "../index.ts"

  const { Story } = defineMeta({
    title: "Separator",
    component: Separator.Root,
    render: template,
    args: {
      orientation: "horizontal",
      decorative: false,
    },
    argTypes: {
      orientation: {
        control: "select",
        options: ["horizontal", "vertical"],
      },
      decorative: {
        control: "boolean",
      },
    },
  })

  type SeparatorStoryArgs = {
    orientation?: "horizontal" | "vertical"
    decorative?: boolean
    class?: string
  }
</script>

{#snippet template(args: SeparatorStoryArgs)}
  <div class={args.orientation === "vertical" ? "h-24" : "w-full max-w-xl"}>
    <Separator.Root {...args} />
  </div>
{/snippet}

<Story name="Horizontal" args={{ orientation: "horizontal" }} />

<Story name="Vertical" args={{ orientation: "vertical" }} />

<Story name="Content Sections" asChild>
  <div class="max-w-xl rounded-xl border-2 border-border bg-surface p-6 text-foreground">
    <div class="space-y-1">
      <h3 class="typo-title">Ferme des Saules · 2026 plan</h3>
      <p class="typo-caption">Separate dense content without another box.</p>
    </div>
    <Separator.Root class="my-5" />
    <div class="grid gap-3 typo-label">
      <div class="flex items-center justify-between gap-4">
        <span>Baseline soil assessment</span>
        <span class="rounded-md bg-primary-soft px-2 py-0.5 typo-xs text-primary-ink">Done</span>
      </div>
      <div class="flex items-center justify-between gap-4">
        <span>Advisor review</span>
        <span class="rounded-md bg-highlight-soft px-2 py-0.5 typo-xs text-highlight-ink">In progress</span>
      </div>
    </div>
  </div>
</Story>

<Story name="Inline Navigation" asChild>
  <div class="flex h-6 items-center gap-4 typo-label text-foreground">
    <a class="rounded-sm text-foreground decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary-ink hover:underline" href="/">Overview</a>
    <Separator.Root orientation="vertical" />
    <a class="rounded-sm text-foreground decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary-ink hover:underline" href="/">Docs</a>
    <Separator.Root orientation="vertical" />
    <a class="rounded-sm text-foreground decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary-ink hover:underline" href="/">Source</a>
  </div>
</Story>
