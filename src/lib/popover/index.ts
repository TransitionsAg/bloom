import Arrow from "./popover-arrow.svelte"
import Close from "./popover-close.svelte"
import Overlay from "./popover-overlay.svelte"
import Portal from "./popover-portal.svelte"
import Root from "./popover-root.svelte"
import Trigger from "./popover-trigger.svelte"
import { Content } from "./content/index.js"

const Popover = Object.assign(Root, {
  Root,
  Arrow,
  Content,
  Trigger,
  Close,
  Portal,
  Overlay,
})

export { Popover }
