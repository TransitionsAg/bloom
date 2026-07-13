import Cell from "./date-picker-cell.svelte"
import Day from "./date-picker-day.svelte"
import Root from "./date-picker-grid.svelte"
import Body from "./date-picker-grid-body.svelte"
import HeadRoot from "./date-picker-grid-head.svelte"
import Row from "./date-picker-grid-row.svelte"
import HeadCell from "./date-picker-head-cell.svelte"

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
