import Page from "./pagination-page.svelte"
import Pages from "./pagination-pages.svelte"
import Root from "./pagination-root.svelte"
import { Nav } from "./nav/index.js"

const Pagination = Object.assign(Root, {
  Root,
  Page,
  Pages,
  Nav,
})

export { Pagination }
