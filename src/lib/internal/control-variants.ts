// Scoped to each choice so the existing checked, mixed and disabled rules
// continue to determine when (and where) to apply the selected palette.
export const choiceTone = {
  leaf: "",
  forest: "[--color-primary:var(--color-primary-900)] [--color-primary-foreground:var(--color-surface)] [--color-primary-pressed:var(--color-primary-800)]",
} as const

// Keep the native input `size` (character count) independent of visual sizing.
export const controlSize = {
  sm: "h-10 text-base font-medium",
  md: "h-12 typo-md",
  lg: "h-14 text-lg font-medium",
} as const

export const fieldStyle = {
  outline: "",
  filled: "bg-secondary [--color-field-accent:var(--color-secondary-accent)] [--color-surface-accent:var(--color-secondary-accent)]",
} as const

export const fieldVariants = { controlSize, variant: fieldStyle }
export const fieldDefaults = { controlSize: "md", variant: "outline" } as const

// Allow segmented fields to grow when dates wrap.
export const dateFieldSize = {
  sm: "min-h-10 text-base",
  md: "min-h-12 typo-md",
  lg: "min-h-14 text-lg",
} as const

// Textareas retain their native rows and resize affordance.
export const textareaSize = {
  sm: "min-h-20 px-3 py-2 text-base font-medium",
  md: "min-h-24 px-4 py-3 typo-md",
  lg: "min-h-28 px-5 py-4 text-lg font-medium",
} as const
