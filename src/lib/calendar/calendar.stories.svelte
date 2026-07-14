<script lang="ts" module>
  import { CalendarDate, type DateValue } from "@internationalized/date"
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { Calendar } from "../index.ts"

  const selectedDate = new CalendarDate(2026, 5, 27)
  const selectedDates = [selectedDate, selectedDate.add({ days: 2 }), selectedDate.add({ days: 6 })]

  const { Story } = defineMeta({
    title: "Calendar",
    component: Calendar.Root,
  })
</script>

{#snippet calendarGrid(months: { weeks: DateValue[][]; value: DateValue }[], weekdays: string[])}
  <div class="mt-4 flex flex-col gap-4 sm:flex-row">
    {#each months as month, index (index)}
      <Calendar.Grid>
        <Calendar.Grid.Head>
          <Calendar.Grid.Row>
            {#each weekdays as day, index (index)}
              <Calendar.Grid.Head.Cell>{day.slice(0, 2)}</Calendar.Grid.Head.Cell>
            {/each}
          </Calendar.Grid.Row>
        </Calendar.Grid.Head>
        <Calendar.Grid.Body>
          {#each month.weeks as weekDates, index (index)}
            <Calendar.Grid.Row>
              {#each weekDates as date, index (index)}
                <Calendar.Grid.Cell {date} month={month.value}>
                  <Calendar.Grid.Day>{date.day}</Calendar.Grid.Day>
                </Calendar.Grid.Cell>
              {/each}
            </Calendar.Grid.Row>
          {/each}
        </Calendar.Grid.Body>
      </Calendar.Grid>
    {/each}
  </div>
{/snippet}

<Story name="Default" asChild>
  <Calendar.Root weekdayFormat="short" fixedWeeks type="single" value={selectedDate}>
    {#snippet children({ months, weekdays })}
      <Calendar.Header>
        <Calendar.Header.Prev aria-label="Previous month" />
        <Calendar.Header.Heading />
        <Calendar.Header.Next aria-label="Next month" />
      </Calendar.Header>
      {@render calendarGrid(months, weekdays)}
    {/snippet}
  </Calendar.Root>
</Story>

<Story name="Month And Year Select" asChild>
  <Calendar.Root weekdayFormat="short" fixedWeeks type="single" value={selectedDate}>
    {#snippet children({ months, weekdays })}
      <Calendar.Header>
        <Calendar.Select.Month aria-label="Select month" class="w-full" />
        <Calendar.Select.Year aria-label="Select year" />
      </Calendar.Header>
      {@render calendarGrid(months, weekdays)}
    {/snippet}
  </Calendar.Root>
</Story>

<Story name="Multiple Months" asChild>
  <Calendar.Root
    weekdayFormat="short"
    fixedWeeks
    type="multiple"
    value={selectedDates}
    numberOfMonths={2}
    pagedNavigation
  >
    {#snippet children({ months, weekdays })}
      <Calendar.Header>
        <Calendar.Header.Prev aria-label="Previous months" />
        <Calendar.Header.Heading />
        <Calendar.Header.Next aria-label="Next months" />
      </Calendar.Header>
      {@render calendarGrid(months, weekdays)}
    {/snippet}
  </Calendar.Root>
</Story>
