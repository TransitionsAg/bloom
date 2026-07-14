import ContentRoot from "./menubar-sub-content.svelte"
import ContentStatic from "./menubar-sub-content-static.svelte"
import Root from "./menubar-sub-root.svelte"
import Trigger from "./menubar-sub-trigger.svelte"

const Content = Object.assign(ContentRoot, {
  Root: ContentRoot,
  Static: ContentStatic,
})

export const Sub = Object.assign(Root, {
  Root,
  Trigger,
  Content,
})
