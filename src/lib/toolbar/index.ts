import Button from "./toolbar-button.svelte"
import Link from "./toolbar-link.svelte"
import Root from "./toolbar-root.svelte"
import Separator from "./toolbar-separator.svelte"
import { Group } from "./group/index.js"

const Toolbar = Object.assign(Root, {
  Root,
  Button,
  Link,
  Separator,
  Group,
})

export { Toolbar }
