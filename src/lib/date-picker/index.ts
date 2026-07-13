import Arrow from "./date-picker-arrow.svelte"
import Calendar from "./date-picker-calendar.svelte"
import Close from "./date-picker-close.svelte"
import Portal from "./date-picker-portal.svelte"
import Root from "./date-picker-root.svelte"
import Trigger from "./date-picker-trigger.svelte"
import { Content } from "./content/index.js"
import { Field } from "./field/index.js"
import { Grid } from "./grid/index.js"
import { Header } from "./header/index.js"
import { Select } from "./select/index.js"

const DatePicker = Object.assign(Root, {
  Root,
  Calendar,
  Content,
  Arrow,
  Trigger,
  Close,
  Portal,
  Grid,
  Header,
  Select,
  Field,
})

export { DatePicker }
