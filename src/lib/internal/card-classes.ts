// Scrollable cards keep padding inside the viewport, not on the outer frame.
export const cardSurface = "rounded-xl bg-surface text-foreground"
export const cardVariants = {
  default: "shadow-[0_1px_2px_rgb(0_0_0/0.06)] inset-ring-2 inset-ring-neutral-200",
  flat: "inset-ring-2 inset-ring-neutral-200",
  elevated: "shadow-md",
  muted: "bg-secondary",
} as const
