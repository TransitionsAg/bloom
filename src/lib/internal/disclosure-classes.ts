import { cva } from "./cva.js"

// A Collapsible is visually a single Accordion row. Only the height
// animations depend on which Bits UI primitive measures the content.
export const disclosureRoot = cva({
  base: "relative flex w-full flex-col overflow-hidden rounded-xl text-foreground data-[orientation=horizontal]:flex-row data-[disabled]:text-disabled-foreground",
  variants: {
    variant: {
      default:
        "bg-surface shadow-xs inset-ring-2 inset-ring-border data-[disabled]:inset-ring-disabled-border",
      transparent: "bg-transparent",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export const disclosureTrigger = cva({
  base: "flex w-full cursor-pointer select-none items-center justify-between gap-4 px-6 py-5 text-left typo-button text-foreground relative isolate before:pointer-events-none before:absolute before:inset-x-2 before:inset-y-1.5 before:-z-10 before:rounded-lg before:bg-surface-accent before:opacity-0 motion-safe:before:transition-opacity before:duration-150 enabled:hover:before:opacity-100 rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus data-[disabled]:pointer-events-none data-[disabled]:text-disabled-foreground data-[disabled]:before:hidden data-[disabled]:[&_svg]:text-disabled-foreground disabled:pointer-events-none disabled:text-disabled-foreground disabled:before:hidden [[data-variant=transparent]_&]:px-3 [[data-variant=transparent]_&]:before:inset-x-0 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground motion-safe:[&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-out-soft enabled:hover:[&_svg]:text-foreground motion-safe:enabled:data-[state=closed]:hover:[&_svg]:translate-y-0.5 motion-safe:enabled:data-[state=open]:hover:[&_svg]:-translate-y-0.5 data-[state=open]:[&_svg]:rotate-180 enabled:data-[state=open]:[&_svg]:text-primary-ink disabled:[&_svg]:text-disabled-foreground",
})

export const disclosureContent = "overflow-hidden typo-md text-muted-foreground data-[disabled]:text-disabled-foreground"
export const disclosureBody = "px-6 pb-6 pt-1 [[data-variant=transparent]_&]:px-3"
