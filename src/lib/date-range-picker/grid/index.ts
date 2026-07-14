import Cell from "./date-range-picker-cell.svelte"
import Day from "./date-range-picker-day.svelte"
import Root from "./date-range-picker-grid.svelte"
import Body from "./date-range-picker-grid-body.svelte"
import HeadRoot from "./date-range-picker-grid-head.svelte"
import Row from "./date-range-picker-grid-row.svelte"
import HeadCell from "./date-range-picker-head-cell.svelte"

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
