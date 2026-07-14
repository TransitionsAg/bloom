<script lang="ts" module>
  import { CalendarDate, type DateValue } from "@internationalized/date"
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { RangeCalendar } from "../index.ts"

  const selectedRange = {
    start: new CalendarDate(2026, 5, 27),
    end: new CalendarDate(2026, 6, 2),
  }

  const { Story } = defineMeta({
    title: "Range Calendar",
    component: RangeCalendar.Root,
  })
</script>

{#snippet calendarGrid(months: { weeks: DateValue[][]; value: DateValue }[], weekdays: string[])}
  <div class="mt-4 flex max-w-[calc(100vw-4rem)] flex-col gap-4 overflow-x-auto sm:flex-row">
    {#each months as month, index (index)}
      <RangeCalendar.Grid>
        <RangeCalendar.Grid.Head>
          <RangeCalendar.Grid.Row>
            {#each weekdays as day, index (index)}
              <RangeCalendar.Grid.Head.Cell>{day.slice(0, 2)}</RangeCalendar.Grid.Head.Cell>
            {/each}
          </RangeCalendar.Grid.Row>
        </RangeCalendar.Grid.Head>
        <RangeCalendar.Grid.Body>
          {#each month.weeks as weekDates, index (index)}
            <RangeCalendar.Grid.Row>
              {#each weekDates as date, index (index)}
                <RangeCalendar.Grid.Cell {date} month={month.value}>
                  <RangeCalendar.Grid.Day>{date.day}</RangeCalendar.Grid.Day>
                </RangeCalendar.Grid.Cell>
              {/each}
            </RangeCalendar.Grid.Row>
          {/each}
        </RangeCalendar.Grid.Body>
      </RangeCalendar.Grid>
    {/each}
  </div>
{/snippet}

<Story name="Default" asChild>
  <RangeCalendar.Root weekdayFormat="short" fixedWeeks value={selectedRange}>
    {#snippet children({ months, weekdays })}
      <RangeCalendar.Header>
        <RangeCalendar.Header.Prev aria-label="Previous month" />
        <RangeCalendar.Header.Heading />
        <RangeCalendar.Header.Next aria-label="Next month" />
      </RangeCalendar.Header>
      {@render calendarGrid(months, weekdays)}
    {/snippet}
  </RangeCalendar.Root>
</Story>

<Story name="Month And Year Select" asChild>
  <RangeCalendar.Root weekdayFormat="short" fixedWeeks value={selectedRange}>
    {#snippet children({ months, weekdays })}
      <RangeCalendar.Header>
        <RangeCalendar.Select.Month aria-label="Select month" class="w-full" />
        <RangeCalendar.Select.Year aria-label="Select year" />
      </RangeCalendar.Header>
      {@render calendarGrid(months, weekdays)}
    {/snippet}
  </RangeCalendar.Root>
</Story>

<Story name="Multiple Months" asChild>
  <RangeCalendar.Root
    weekdayFormat="short"
    fixedWeeks
    value={selectedRange}
    numberOfMonths={2}
    pagedNavigation
  >
    {#snippet children({ months, weekdays })}
      <RangeCalendar.Header>
        <RangeCalendar.Header.Prev aria-label="Previous months" />
        <RangeCalendar.Header.Heading />
        <RangeCalendar.Header.Next aria-label="Next months" />
      </RangeCalendar.Header>
      {@render calendarGrid(months, weekdays)}
    {/snippet}
  </RangeCalendar.Root>
</Story>

<Story name="Disabled" asChild>
  <RangeCalendar.Root weekdayFormat="short" fixedWeeks value={selectedRange} disabled>
    {#snippet children({ months, weekdays })}
      <RangeCalendar.Header>
        <RangeCalendar.Header.Prev aria-label="Previous month" />
        <RangeCalendar.Header.Heading />
        <RangeCalendar.Header.Next aria-label="Next month" />
      </RangeCalendar.Header>
      {@render calendarGrid(months, weekdays)}
    {/snippet}
  </RangeCalendar.Root>
</Story>
