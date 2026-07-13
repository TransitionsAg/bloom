import Root from "./range-calendar-root.svelte"
import { Grid } from "./grid/index.js"
import { Header } from "./header/index.js"
import { Select } from "./select/index.js"

const RangeCalendar = Object.assign(Root, {
  Root,
  Grid,
  Header,
  Select,
})

export { RangeCalendar }
