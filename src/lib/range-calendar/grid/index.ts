import Cell from "./range-calendar-cell.svelte"
import Day from "./range-calendar-day.svelte"
import Root from "./range-calendar-grid.svelte"
import Body from "./range-calendar-grid-body.svelte"
import HeadRoot from "./range-calendar-grid-head.svelte"
import Row from "./range-calendar-grid-row.svelte"
import HeadCell from "./range-calendar-head-cell.svelte"

const Head = Object.assign(HeadRoot, {
  Root: HeadRoot,
  Cell: HeadCell,
})

export const Grid = Object.assign(Root, {
  Root,
  Body,
  Head,
  Row,
  Cell,
  Day,
})
