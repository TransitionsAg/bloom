<script lang="ts" module>
  import { CalendarDate } from "@internationalized/date"
  import { defineMeta } from "@storybook/addon-svelte-csf"

  import { DatePicker } from "../index.ts"

  const selectedDate = new CalendarDate(2026, 5, 27)

  const { Story } = defineMeta({
    title: "Date Picker",
    component: DatePicker.Root,
  })
</script>

{#snippet calendarIcon()}
  <svg class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M6 2.5v3M14 2.5v3M3.5 8h13M5 4h10a1.5 1.5 0 0 1 1.5 1.5V15A1.5 1.5 0 0 1 15 16.5H5A1.5 1.5 0 0 1 3.5 15V5.5A1.5 1.5 0 0 1 5 4Z"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
{/snippet}

{#snippet chevronLeft()}
  <svg class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="m12 15-5-5 5-5"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
{/snippet}

{#snippet chevronRight()}
  <svg class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="m8 5 5 5-5 5"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
{/snippet}

{#snippet field(variant: "outline" | "filled" = "outline")}
  <DatePicker.Field.Input {variant}>
    {#snippet children({ segments })}
      {#each segments as { part, value }, index (part + index)}
        <DatePicker.Field.Segment {part}>{value}</DatePicker.Field.Segment>
      {/each}
      <DatePicker.Trigger aria-label="Open calendar">
        {@render calendarIcon()}
      </DatePicker.Trigger>
    {/snippet}
  </DatePicker.Field.Input>
{/snippet}

{#snippet calendar()}
  <DatePicker.Portal>
    <DatePicker.Content sideOffset={8}>
      <DatePicker.Arrow />
      <DatePicker.Calendar>
        {#snippet children({ months, weekdays })}
          <DatePicker.Header>
            <DatePicker.Header.Prev aria-label="Previous month">
              {@render chevronLeft()}
            </DatePicker.Header.Prev>
            <DatePicker.Header.Heading />
            <DatePicker.Header.Next aria-label="Next month">
              {@render chevronRight()}
            </DatePicker.Header.Next>
          </DatePicker.Header>
          <div class="flex flex-col gap-4 sm:flex-row">
            {#each months as month (month.value)}
              <DatePicker.Grid>
                <DatePicker.Grid.Head>
                  <DatePicker.Grid.Row>
                    {#each weekdays as day (day)}
                      <DatePicker.Grid.Head.Cell>{day.slice(0, 2)}</DatePicker.Grid.Head.Cell>
                    {/each}
                  </DatePicker.Grid.Row>
                </DatePicker.Grid.Head>
                <DatePicker.Grid.Body>
                  {#each month.weeks as weekDates (weekDates)}
                    <DatePicker.Grid.Row>
                      {#each weekDates as date (date.toString())}
                        <DatePicker.Grid.Cell {date} month={month.value}>
                          <DatePicker.Grid.Day>{date.day}</DatePicker.Grid.Day>
                        </DatePicker.Grid.Cell>
                      {/each}
                    </DatePicker.Grid.Row>
                  {/each}
                </DatePicker.Grid.Body>
              </DatePicker.Grid>
            {/each}
          </div>
        {/snippet}
      </DatePicker.Calendar>
    </DatePicker.Content>
  </DatePicker.Portal>
{/snippet}

<Story name="Default" asChild>
  <DatePicker.Root value={selectedDate} weekdayFormat="short" fixedWeeks>
    <div class="flex max-w-xs flex-col gap-2">
      <DatePicker.Field.Label>Delivery date</DatePicker.Field.Label>
      {@render field()}
    </div>
    {@render calendar()}
  </DatePicker.Root>
</Story>

<Story name="Two Months" asChild>
  <DatePicker.Root value={selectedDate} numberOfMonths={2} weekdayFormat="short" fixedWeeks>
    <div class="flex max-w-xs flex-col gap-2">
      <DatePicker.Field.Label>Project kickoff</DatePicker.Field.Label>
      {@render field()}
    </div>
    {@render calendar()}
  </DatePicker.Root>
</Story>

<Story name="Disabled" asChild>
  <DatePicker.Root value={selectedDate} disabled>
    <div class="flex max-w-xs flex-col gap-2">
      <DatePicker.Field.Label>Disabled date picker</DatePicker.Field.Label>
      {@render field()}
    </div>
  </DatePicker.Root>
</Story>

<Story name="Filled" asChild>
  <DatePicker.Root value={selectedDate} weekdayFormat="short" fixedWeeks>
    <div class="grid max-w-sm gap-2">
      <DatePicker.Field.Label>Visit date</DatePicker.Field.Label>
      {@render field("filled")}
    </div>
    {@render calendar()}
  </DatePicker.Root>
</Story>
