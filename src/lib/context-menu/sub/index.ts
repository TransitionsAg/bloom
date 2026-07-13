import ContentRoot from "./context-menu-sub-content.svelte"
import ContentStatic from "./context-menu-sub-content-static.svelte"
import Root from "./context-menu-sub-root.svelte"
import Trigger from "./context-menu-sub-trigger.svelte"

const Content = Object.assign(ContentRoot, {
  Root: ContentRoot,
  Static: ContentStatic,
})

export const Sub = Object.assign(Root, {
  Root,
  Trigger,
  Content,
})
