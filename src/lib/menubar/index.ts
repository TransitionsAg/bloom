import Arrow from "./menubar-arrow.svelte"
import Item from "./menubar-item.svelte"
import Menu from "./menubar-menu.svelte"
import Portal from "./menubar-portal.svelte"
import Root from "./menubar-root.svelte"
import Separator from "./menubar-separator.svelte"
import Trigger from "./menubar-trigger.svelte"
import { Checkbox } from "./checkbox/index.js"
import { Content } from "./content/index.js"
import { Group } from "./group/index.js"
import { Radio } from "./radio/index.js"
import { Sub } from "./sub/index.js"

const Menubar = Object.assign(Root, {
  Root,
  Menu,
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

export { Menubar }
