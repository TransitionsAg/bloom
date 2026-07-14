import Cell from "./calendar-cell.svelte"
import Day from "./calendar-day.svelte"
import Root from "./calendar-grid.svelte"
import Body from "./calendar-grid-body.svelte"
import HeadRoot from "./calendar-grid-head.svelte"
import Row from "./calendar-grid-row.svelte"
import HeadCell from "./calendar-head-cell.svelte"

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
