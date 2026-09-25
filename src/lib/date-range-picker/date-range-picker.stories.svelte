<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { DateRangePicker } from "../index.ts"

  const { Story } = defineMeta({
    title: "Date Range Picker",
    component: DateRangePicker.Root,
  })

  const inputTypes = ["start", "end"] as const
</script>

{#snippet CalendarIcon()}
  <svg class="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 3v4M17 3v4M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
{/snippet}

{#snippet ChevronLeft()}
  <svg class="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m15 18-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
{/snippet}

{#snippet ChevronRight()}
  <svg class="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m9 18 6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
{/snippet}

{#snippet DateFields()}
  <!-- One field around both halves: the inputs go bare inside it. -->
  <div
    class="flex h-12 w-full items-center gap-1 rounded-lg border-2 border-border bg-field pl-3 pr-1.5 typo-md text-field-foreground transition-[background-color,border-color,box-shadow] duration-150 ease-out-soft hover:border-border-accent hover:bg-field-accent focus-within:border-focus focus-within:bg-surface focus-within:ring-4 focus-within:ring-primary/20 has-[[data-disabled]]:pointer-events-none has-[[data-disabled]]:border-disabled-border has-[[data-disabled]]:bg-disabled has-[[data-disabled]]:text-disabled-foreground"
  >
    {#each inputTypes as type (type)}
      <DateRangePicker.Field.Input
        {type}
        class="h-auto w-auto min-w-0 flex-none gap-0 border-0 bg-transparent p-0 hover:bg-transparent focus-within:bg-transparent focus-within:ring-0 hover:focus-within:bg-transparent data-disabled:bg-transparent"
      >
        {#snippet children({ segments })}
          {#each segments as { part, value }, i (part + i)}
            <DateRangePicker.Field.Segment {part}>{value}</DateRangePicker.Field.Segment>
          {/each}
        {/snippet}
      </DateRangePicker.Field.Input>

      {#if type === "start"}
        <span class="px-1.5 text-muted-foreground" aria-hidden="true">–</span>
      {/if}
    {/each}

    <DateRangePicker.Trigger aria-label="Open date range picker">
      {@render CalendarIcon()}
    </DateRangePicker.Trigger>
  </div>
{/snippet}

{#snippet CalendarContent()}
  <DateRangePicker.Content sideOffset={8} collisionPadding={16}>
    <DateRangePicker.Arrow class="hidden sm:block" />
    <DateRangePicker.Calendar>
      {#snippet children({ months, weekdays })}
        <DateRangePicker.Header>
          <DateRangePicker.Header.Prev aria-label="Previous month">
            {@render ChevronLeft()}
          </DateRangePicker.Header.Prev>
          <DateRangePicker.Header.Heading />
          <DateRangePicker.Header.Next aria-label="Next month">
            {@render ChevronRight()}
          </DateRangePicker.Header.Next>
        </DateRangePicker.Header>

        <div class="flex max-w-[calc(100vw-4rem)] flex-col gap-4 overflow-x-auto sm:flex-row">
          {#each months as month (month.value)}
            <DateRangePicker.Grid>
              <DateRangePicker.Grid.Head>
                <DateRangePicker.Grid.Row>
                  {#each weekdays as weekday (weekday)}
                    <DateRangePicker.Grid.Head.Cell>{weekday.slice(0, 2)}</DateRangePicker.Grid.Head.Cell>
                  {/each}
                </DateRangePicker.Grid.Row>
              </DateRangePicker.Grid.Head>
              <DateRangePicker.Grid.Body>
                {#each month.weeks as weekDates (weekDates)}
                  <DateRangePicker.Grid.Row>
                    {#each weekDates as date (date)}
                      <DateRangePicker.Grid.Cell {date} month={month.value}>
                        <DateRangePicker.Grid.Day>{date.day}</DateRangePicker.Grid.Day>
                      </DateRangePicker.Grid.Cell>
                    {/each}
                  </DateRangePicker.Grid.Row>
                {/each}
              </DateRangePicker.Grid.Body>
            </DateRangePicker.Grid>
          {/each}
        </div>
      {/snippet}
    </DateRangePicker.Calendar>
  </DateRangePicker.Content>
{/snippet}

<Story name="Default" asChild>
  <div class="min-h-[34rem] bg-background p-8 text-foreground">
    <div class="max-w-sm">
      <DateRangePicker.Root weekdayFormat="short" fixedWeeks={true} numberOfMonths={2}>
        <DateRangePicker.Field.Label>Sowing window</DateRangePicker.Field.Label>
        {@render DateFields()}
        {@render CalendarContent()}
      </DateRangePicker.Root>
    </div>
  </div>
</Story>

<Story name="Disabled" asChild>
  <div class="max-w-sm bg-background p-8 text-foreground">
    <DateRangePicker.Root disabled weekdayFormat="short" fixedWeeks={true}>
      <DateRangePicker.Field.Label>Harvest window (locked)</DateRangePicker.Field.Label>
      {@render DateFields()}
    </DateRangePicker.Root>
  </div>
</Story>
