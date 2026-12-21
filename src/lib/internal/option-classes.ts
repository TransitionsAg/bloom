// Bits uses the same highlight for pointer hover and keyboard navigation.
// The leading mark identifies the active row independently of selection.
export const optionHighlight =
  "relative mx-1 rounded-md outline-none data-[highlighted]:bg-primary-soft data-[highlighted]:text-primary-ink data-[highlighted]:before:absolute data-[highlighted]:before:start-1 data-[highlighted]:before:h-5 data-[highlighted]:before:w-[3px] data-[highlighted]:before:rounded-full data-[highlighted]:before:bg-current forced-colors:data-[highlighted]:outline-2 forced-colors:data-[highlighted]:-outline-offset-2 forced-colors:data-[highlighted]:outline-[Highlight]"
