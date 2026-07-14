import ContentRoot from "./dropdown-menu-sub-content.svelte"
import ContentStatic from "./dropdown-menu-sub-content-static.svelte"
import Root from "./dropdown-menu-sub-root.svelte"
import Trigger from "./dropdown-menu-sub-trigger.svelte"

const Content = Object.assign(ContentRoot, {
  Root: ContentRoot,
  Static: ContentStatic,
})

export const Sub = Object.assign(Root, {
  Root,
  Trigger,
  Content,
})
