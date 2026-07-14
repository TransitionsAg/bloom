import Arrow from "./context-menu-arrow.svelte"
import Item from "./context-menu-item.svelte"
import Portal from "./context-menu-portal.svelte"
import Root from "./context-menu-root.svelte"
import Separator from "./context-menu-separator.svelte"
import Trigger from "./context-menu-trigger.svelte"
import { Checkbox } from "./checkbox/index.js"
import { Content } from "./content/index.js"
import { Group } from "./group/index.js"
import { Radio } from "./radio/index.js"
import { Sub } from "./sub/index.js"

const ContextMenu = Object.assign(Root, {
  Root,
  Trigger,
  Content,
  Arrow,
  Item,
  Separator,
  Portal,
  Sub,
  Group,
  Radio,
  Checkbox,
})

export { ContextMenu }
