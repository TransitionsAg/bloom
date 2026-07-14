import Root from "./calendar-root.svelte"
import { Grid } from "./grid/index.js"
import { Header } from "./header/index.js"
import { Select } from "./select/index.js"

const Calendar = Object.assign(Root, {
  Root,
  Grid,
  Header,
  Select,
})

export { Calendar }
