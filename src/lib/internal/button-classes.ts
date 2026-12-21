/**
 * Shared button styling. Every clickable "button-shaped" part in Bloom
 * (Button, AlertDialog.Action/Cancel, Popover.Trigger/Close, Stepper
 * triggers, picker Close buttons) builds from these so heights, press
 * feedback and disabled states never drift apart.
 */
export const buttonBase =
  "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 rounded-full text-center font-semibold transition-[color,background-color,box-shadow,translate,scale] duration-150 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-safe:active:scale-[0.97] active:duration-75 disabled:pointer-events-none disabled:bg-disabled disabled:text-disabled-foreground disabled:shadow-none disabled:inset-ring-0 data-[disabled]:pointer-events-none data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground [&_svg]:size-4 [&_svg]:shrink-0"

export const buttonIntent = {
  primary:
    "bg-primary-900 text-surface hover:bg-primary-800 motion-safe:hover:-translate-y-px hover:shadow-sm active:translate-y-0 active:bg-primary-950 active:shadow-none data-[state=open]:bg-primary-950",
  secondary:
    "bg-surface text-secondary-foreground inset-ring-2 inset-ring-control motion-safe:hover:-translate-y-px hover:bg-surface-accent hover:inset-ring-foreground hover:shadow-sm active:translate-y-0 active:bg-secondary active:shadow-none data-[state=open]:bg-surface-accent data-[state=open]:inset-ring-border-accent",
  destructive:
    "bg-destructive text-destructive-foreground shadow-xs inset-shadow-[0_1px_0_rgb(255_255_255/0.16)] motion-safe:hover:-translate-y-px hover:bg-destructive-accent hover:shadow-sm active:translate-y-0 active:shadow-none",
  ghost:
    "bg-transparent text-foreground hover:bg-muted-accent active:bg-secondary-accent data-[state=open]:bg-muted-accent",
} as const

export const buttonSize = {
  sm: "min-h-10 pointer-coarse:min-h-11 px-4 py-2 typo-sm",
  md: "min-h-12 px-5 py-2 typo-button",
  lg: "min-h-14 px-6 py-3 text-lg font-semibold",
  square: "size-12 p-0",
  squareSm: "size-10 pointer-coarse:size-11 p-0",
  fit: "min-h-8 pointer-coarse:min-h-11 px-3 typo-sm",
} as const
