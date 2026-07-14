import Empty from "./command-empty.svelte"
import Input from "./command-input.svelte"
import Item from "./command-item.svelte"
import Link from "./command-link-item.svelte"
import List from "./command-list.svelte"
import Loading from "./command-loading.svelte"
import Root from "./command-root.svelte"
import Separator from "./command-separator.svelte"
import Viewport from "./command-viewport.svelte"
import { Group } from "./group/index.js"

const Command = Object.assign(Root, {
  Root,
  Empty,
  Input,
  Item,
  Link,
  List,
  Viewport,
  Loading,
  Separator,
  Group,
})

export { Command }
