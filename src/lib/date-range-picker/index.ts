import Arrow from "./date-range-picker-arrow.svelte"
import Calendar from "./date-range-picker-calendar.svelte"
import Close from "./date-range-picker-close.svelte"
import Content from "./date-range-picker-content.svelte"
import Root from "./date-range-picker-root.svelte"
import Trigger from "./date-range-picker-trigger.svelte"
import { Field } from "./field/index.js"
import { Grid } from "./grid/index.js"
import { Header } from "./header/index.js"
import { Select } from "./select/index.js"

const DateRangePicker = Object.assign(Root, {
  Root,
  Calendar,
  Content,
  Arrow,
  Trigger,
  Close,
  Grid,
  Header,
  Select,
  Field,
})

export { DateRangePicker }
