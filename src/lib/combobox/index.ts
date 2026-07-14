import Arrow from "./combobox-arrow.svelte"
import Input from "./combobox-input.svelte"
import Item from "./combobox-item.svelte"
import Portal from "./combobox-portal.svelte"
import Root from "./combobox-root.svelte"
import Separator from "./combobox-separator.svelte"
import Trigger from "./combobox-trigger.svelte"
import Viewport from "./combobox-viewport.svelte"
import { Content } from "./content/index.js"
import { Group } from "./group/index.js"
import { Scroll } from "./scroll/index.js"

const Combobox = Object.assign(Root, {
  Root,
  Input,
  Separator,
  Arrow,
  Trigger,
  Portal,
  Content,
  Item,
  Viewport,
  Group,
  Scroll,
})

export { Combobox }
