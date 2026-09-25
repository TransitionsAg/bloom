<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Avatar, LinkPreview } from "../index.ts"

  const { Story } = defineMeta({
    title: "Link Preview",
    component: LinkPreview.Root,
  })
</script>

{#snippet PreviewCard()}
  <div class="flex gap-4">
    <Avatar.Root class="size-11">
      <Avatar.Fallback>TR</Avatar.Fallback>
    </Avatar.Root>
    <div class="min-w-0 space-y-2">
      <div>
        <h3 class="typo-sm text-foreground">Transitions field report</h3>
        <p class="mt-0.5 typo-caption">
          What changed on 40 farms after their second cover-crop season.
        </p>
      </div>
      <div class="flex flex-wrap gap-2 typo-xs text-muted-foreground">
        <span class="rounded-md bg-primary-soft px-2 py-1 text-primary-ink">Report</span>
        <span class="rounded-md bg-muted px-2 py-1">6 min read</span>
      </div>
    </div>
  </div>
{/snippet}

<Story name="Default" asChild>
  <div class="max-w-2xl typo-md leading-7 text-foreground">
    Read the latest
    <LinkPreview.Root>
      <LinkPreview.Trigger href="https://transitions.ag" target="_blank" rel="noreferrer noopener">
        field report
      </LinkPreview.Trigger>
      <LinkPreview.Content sideOffset={8}>
        {@render PreviewCard()}
        <LinkPreview.Arrow />
      </LinkPreview.Content>
    </LinkPreview.Root>
    before planning next season.
  </div>
</Story>

<Story name="Custom Content" asChild>
  <div class="flex flex-col gap-6 typo-md text-foreground">
    <p class="max-w-xl leading-7">
      Hover the
      <LinkPreview.Root openDelay={150} closeDelay={150}>
        <LinkPreview.Trigger href="https://transitions.ag" target="_blank" rel="noreferrer noopener">
          transition guide
        </LinkPreview.Trigger>
        <LinkPreview.Content side="right" sideOffset={12} class="w-[min(18rem,calc(100vw-2rem))]">
          <div class="space-y-3">
            <div class="rounded-lg bg-primary-50 p-3">
              <svg viewBox="0 0 120 64" fill="none" aria-hidden="true" class="h-24 w-full text-primary">
                <path d="M8 48C28 14 44 14 60 40s32 26 52-8" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
                <circle cx="60" cy="40" r="7" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h3 class="typo-sm">Transition guide</h3>
              <p class="mt-0.5 typo-caption">
                Five seasons, one field at a time: what to plan first.
              </p>
            </div>
          </div>
          <LinkPreview.Arrow />
        </LinkPreview.Content>
      </LinkPreview.Root>
      for a compact card with your own content.
    </p>
  </div>
</Story>
