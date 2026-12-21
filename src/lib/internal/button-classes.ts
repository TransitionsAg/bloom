/**
 * Shared button styling. Every clickable "button-shaped" part in Bloom
 * (Button, AlertDialog.Action/Cancel, Popover.Trigger/Close, Stepper
 * triggers, picker Close buttons) builds from these so heights, press
 * feedback and disabled states never drift apart.
 */
export const buttonBase =
  "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[color,background-color,box-shadow,translate,scale] duration-150 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-safe:active:scale-[0.97] active:duration-75 disabled:pointer-events-none disabled:bg-disabled disabled:text-disabled-foreground disabled:shadow-none disabled:inset-ring-0 data-[disabled]:pointer-events-none data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0"

export const buttonIntent = {
  primary:
    "bg-foreground text-surface hover:bg-zinc-800 motion-safe:hover:-translate-y-px hover:shadow-sm active:translate-y-0 active:bg-primary-ink active:shadow-none data-[state=open]:bg-primary-ink",
  secondary:
    "bg-surface text-secondary-foreground inset-ring inset-ring-control motion-safe:hover:-translate-y-px hover:bg-stage hover:inset-ring-primary-ink hover:shadow-sm active:translate-y-0 active:bg-secondary active:shadow-none data-[state=open]:bg-surface-accent data-[state=open]:inset-ring-border-accent",
  destructive:
    "bg-destructive text-destructive-foreground shadow-xs inset-shadow-[0_1px_0_rgb(255_255_255/0.16)] motion-safe:hover:-translate-y-px hover:bg-destructive-accent hover:shadow-sm active:translate-y-0 active:shadow-none",
  ghost:
    "bg-transparent text-foreground hover:bg-muted-accent active:bg-secondary-accent data-[state=open]:bg-muted-accent",
} as const

export const buttonSize = {
  sm: "h-10 px-4 typo-sm",
  md: "h-12 px-5 typo-button",
  lg: "h-14 px-6 text-base font-semibold",
  square: "size-12 p-0",
  squareSm: "size-10 p-0",
  fit: "h-8 px-3 typo-sm",
} as const
