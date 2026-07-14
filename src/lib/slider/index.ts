import Range from "./slider-range.svelte"
import Root from "./slider-root.svelte"
import { Thumb } from "./thumb/index.js"
import { Tick } from "./tick/index.js"

const Slider = Object.assign(Root, {
  Root,
  Range,
  Thumb,
  Tick,
})

export { Slider }
