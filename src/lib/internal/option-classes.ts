// Shared by value pickers and action menus. Keep selection separate from highlight.
export const optionTrigger =
  "inline-flex h-12 w-full min-w-0 cursor-pointer select-none items-center gap-3 rounded-lg border-2 border-control bg-surface px-4 text-left typo-md font-medium text-field-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out-soft motion-reduce:transition-none enabled:hover:border-foreground enabled:hover:data-[state=closed]:bg-surface-accent focus-visible:border-focus focus-visible:outline-2 focus-visible:outline-offset-2 data-[state=open]:focus-visible:-outline-offset-1 focus-visible:outline-focus data-[state=open]:border-focus data-[state=open]:bg-stage disabled:pointer-events-none disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-foreground enabled:data-[placeholder]:text-caption [&_svg]:shrink-0 [&>svg:last-child]:transition-transform [&>svg:last-child]:duration-150 [&>svg:last-child]:ease-out-soft motion-reduce:[&>svg:last-child]:transition-none motion-safe:enabled:hover:data-[state=closed]:[&>svg:last-child]:translate-y-0.5 data-[state=open]:[&>svg:last-child]:rotate-180"

export const optionPanel =
  "rounded-lg border border-border bg-surface text-foreground shadow-lg outline-none"

export const optionHeading = "px-4 pb-1 pt-2 typo-xs uppercase tracking-[0.06em] text-caption"

// Bits uses the same highlight for pointer hover and keyboard navigation.
// The leading mark identifies the active row independently of selection.
const optionHighlight =
  "relative mx-1 rounded-md outline-none data-[highlighted]:bg-surface-accent data-[highlighted]:text-foreground data-[highlighted]:before:absolute data-[highlighted]:before:start-1 data-[highlighted]:before:h-5 data-[highlighted]:before:w-[3px] data-[highlighted]:before:rounded-full data-[highlighted]:before:bg-current forced-colors:data-[highlighted]:outline-2 forced-colors:data-[highlighted]:-outline-offset-2 forced-colors:data-[highlighted]:outline-[Highlight]"

export const optionRow =
  `${optionHighlight} flex min-h-11 cursor-pointer select-none items-center gap-2.5 px-4 py-2 typo-label text-foreground font-medium transition-colors duration-100 ease-out-soft motion-reduce:transition-none data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0`

export const selectableRow =
  `${optionRow} data-[selected]:not-data-[disabled]:text-primary-ink data-[selected]:font-semibold`
