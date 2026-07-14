import Arrow from "./dropdown-menu-arrow.svelte"
import Item from "./dropdown-menu-item.svelte"
import Portal from "./dropdown-menu-portal.svelte"
import Root from "./dropdown-menu-root.svelte"
import Separator from "./dropdown-menu-separator.svelte"
import Trigger from "./dropdown-menu-trigger.svelte"
import { Checkbox } from "./checkbox/index.js"
import { Content } from "./content/index.js"
import { Group } from "./group/index.js"
import { Radio } from "./radio/index.js"
import { Sub } from "./sub/index.js"

const DropdownMenu = Object.assign(Root, {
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

export { DropdownMenu }
