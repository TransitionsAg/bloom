import Arrow from "./tooltip-arrow.svelte"
import Portal from "./tooltip-portal.svelte"
import Provider from "./tooltip-provider.svelte"
import Root from "./tooltip-root.svelte"
import Trigger from "./tooltip-trigger.svelte"
import { Content } from "./content/index.js"

const Tooltip = Object.assign(Root, {
  Root,
  Arrow,
  Content,
  Trigger,
  Provider,
  Portal,
})

export { Tooltip }
