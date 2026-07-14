import Arrow from "./link-preview-arrow.svelte"
import Portal from "./link-preview-portal.svelte"
import Root from "./link-preview-root.svelte"
import Trigger from "./link-preview-trigger.svelte"
import { Content } from "./content/index.js"

const LinkPreview = Object.assign(Root, {
  Root,
  Arrow,
  Content,
  Trigger,
  Portal,
})

export { LinkPreview }
