import Item from "./select-item.svelte"
import Portal from "./select-portal.svelte"
import Root from "./select-root.svelte"
import Trigger from "./select-trigger.svelte"
import Value from "./select-value.svelte"
import Viewport from "./select-viewport.svelte"
import { Content } from "./content/index.js"
import { Group } from "./group/index.js"
import { Scroll } from "./scroll/index.js"

const Select = Object.assign(Root, {
  Root,
  Value,
  Content,
  Item,
  Trigger,
  Portal,
  Viewport,
  Group,
  Scroll,
})

export { Select }
