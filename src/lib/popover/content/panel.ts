// Keep the panel and arrow stroke aligned on all four sides.
export const popoverSize = {
  sm: "min-w-0 w-64 p-3",
  md: "p-4",
  lg: "w-[32rem] p-6",
} as const

export const popoverPanel =
  "max-h-[var(--bits-popover-content-available-height)] min-w-[min(18rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] rounded-lg border-2 border-[var(--popover-border)] [--popover-border:var(--color-zinc-300)] bg-surface text-foreground shadow-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
