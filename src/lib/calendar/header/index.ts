import Root from "./calendar-header.svelte"
import Heading from "./calendar-heading.svelte"
import Next from "./calendar-next-button.svelte"
import Prev from "./calendar-prev-button.svelte"

export const Header = Object.assign(Root, {
  Root,
  Heading,
  Prev,
  Next,
})
