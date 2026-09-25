---
name: bloom-styling
description: Use when styling Bloom components — writing or refactoring cva classes, Tailwind utilities, border/ring patterns, phosphor icons, date/time segment states, menu item layouts, or story cross-references between Bloom components.
---

# Bloom Component Styling Guidelines

Use this skill when styling Bloom Svelte components. Bloom wraps bits-ui primitives with `cva` class variance, Tailwind v4 utilities, and a local design token palette.

## Design Tokens

Defined in `src/lib/theme/theme.css`. All CSS variables under `@theme`:

| Token | Value | Usage |
|---|---|---|
| `--color-background` | `#f6f7f3` | Page background (warm, green-tinted) |
| `--color-foreground` | `#1d2119` | Text |
| `--color-surface` | `#ffffff` | Cards, popovers, dialogs, menus |
| `--color-surface-accent` | `#f1f3ec` | Hover wash on surfaces (menu items, ghost buttons) |
| `--color-secondary` | `#eceee7` | Tracks and interactive fills |
| `--color-muted` | `#f1f3ec` | Non-interactive fills, nested tiles |
| `--color-muted-foreground` | `#5f6559` | Captions, placeholders (≥5:1) |
| `--color-field` | `#f3f4ef` | Resting field fill (turns `surface` on focus) |
| `--color-border` | `#e1e4d9` | Container borders, separators |
| `--color-border-accent` | `#c9cebf` | Hover borders |
| `--color-control` | `#8e9483` | Unchecked checkbox/radio/switch outline (3.1:1) |
| `--color-primary` | `#74b24c` | The one action + checked controls |
| `--color-primary-foreground` | `#152511` | Ink on primary (6.3:1) |
| `--color-primary-accent` / `-pressed` | `#82bd5b` / `#6aa843` | Hover / pressed of green fills |
| `--color-primary-soft` / `-soft-accent` | `#e4f1d8` / `#d6eac4` | Selected states + hover |
| `--color-primary-ink` | `#3b6224` | Text on soft green, links |
| `--color-primary-50…950` | scale | Illustration and states |
| `--color-focus` | `#5a9138` | Focus outline + focused field border |
| `--color-highlight` | `#bb800a` | Rating stars, highlights (+ `-soft`, `-ink`) |
| `--color-destructive` | `#a91101` | Danger (+ `-accent`, `-soft`) |
| `--color-disabled*` | | Disabled fill / text / border |
| `--radius-leaf(-sm/-lg)` | `16px 4px` … | The leaf: chosen dates, step markers, marks |
| `--shadow-xs/sm/md/lg` | ink-tinted | resting / hover lift / tooltip / floating |
| `--ease-out-soft`, `--ease-spring` | curves | arrivals / touched controls |

### Background layers

The neutral stack, from page to elevated: `background` (page, `#fbfbfe`) → `surface` (cards, popups, panels — pure white, one visible step above the page in addition to their border) → `secondary`/`muted`/`field` (subtle gray fills sitting on either).

- `secondary` — fills on **interactive** elements: subtle buttons, close/trigger chips, meter and progress tracks.
- `muted` — **non-interactive** fills and hover washes: scroll thumbs, item hover, skeletons. Same base value as `secondary` (aliased), but its `-accent` hover is stronger.
- `field` — form inputs only; aliases `secondary`.
- The `-accent` suffix always means the **hover/active variant** of its base token (e.g. `bg-secondary hover:bg-secondary-accent`), never a standalone role.
- `disabled` / `disabled-foreground` / `disabled-border` are dedicated tokens distinct from the muted family — use them instead of dimming with opacity. **Never use `opacity-*` for disabled** (no `disabled:opacity-50`). Read-only is not disabled: keep full-contrast text.

### Green has two jobs

- Solid `bg-primary text-primary-foreground`: the one primary action per view, and *checked* controls (checkbox, radio, switch, chosen date, slider range, progress).
- *Selected* states (active tab, pressed toggle/toolbar item, current page, open menu/nav trigger, date range fill) use `bg-primary-soft text-primary-ink inset-ring-2 inset-ring-primary-200`, hover `bg-primary-soft-accent`.

## Typography

Always use `typo-*` component classes for typography scale and weight instead of composing raw Tailwind text/font utilities.

Examples:
```
typo-sm text-foreground              // correct
text-sm font-semibold text-foreground // wrong

typo-xs uppercase tracking-wide text-muted-foreground // correct
text-xs font-semibold uppercase tracking-wide text-muted-foreground // wrong

typo-caption                         // correct for caption text
text-sm text-caption                 // wrong
```

Rules:
- Use `typo-h1`, `typo-h2`, `typo-h3`, `typo-h4`, `typo-p`, `typo-sm`, `typo-xs`, `typo-tiny`, or `typo-caption` wherever they match the intended type style.
- Keep color, alignment, leading, tracking, tabular number, and state utilities separate from the `typo-*` class.
- Do not write raw `text-* font-*` combinations when an existing `typo-*` class expresses the same type style.
- Typography must always use at least `font-medium` (500) — weight is an accessibility feature in Bloom. Body, field and caption text 500; form labels `typo-sm` (600); buttons 600; titles and headings 800; rich-text bold 800. Tight tracking only on headings.
- `typo-*` are `@utility` classes, so variants work (`[&_.tiptap_h1]:typo-h1`, `md:typo-h2`).
- Every field value is `typo-md`; every form label is `typo-sm`; menu/list items are `typo-label`.
- If a component needs a recurring type style with no matching `typo-*` class, add or request a new `typo-*` token instead of inlining the raw text/font utilities repeatedly.

## Border & Ring Patterns

### Outer borders: always `border-2`
Never use bare `border` (1px). Always specify width:
```
border-2 border-border        // correct
border border-border          // wrong — 1px
border-2 border-transparent   // correct for hover-sizing patterns
```

### Inner containment: `inset-ring-2 inset-ring-border`
Use for card containers that should feel contained rather than framed:
```
inset-ring-2 inset-ring-border bg-surface
```
Applies to: popover-content, tooltip-content, dialog-content, alert-dialog-content, select-content, combobox-content, command-root, tabs-list, tabs-content.

### Outer borders (border-2): exceptions
These keep `border-2 border-border` instead of inset-ring:
- **Scroll area root** — user expects a visible outer frame
- **Input fields** (select-trigger, combobox-input, date/time field inputs, pin-input) — interactive fields use outer borders
- **Menu content** (dropdown-menu, context-menu, menubar) — popup menus with shadow
- **Small controls** (checkbox, radio-group-item, switch-root, switch-thumb) — interactive buttons
- **Avatar root** — circular frame

## Menu Components

### Content (dropdown/context/menubar)
```
// No padding on content, items handle their own spacing
base: "z-50 overflow-hidden rounded-lg border-2 border-border bg-surface text-foreground outline-none"
```

### Items (Item, CheckboxItem, RadioItem, SubTrigger)
```
// No rounded corners — hover fills full width edge-to-edge
base: "relative flex min-h-9 w-full select-none items-center gap-2 px-4 py-2 text-sm font-medium ..."
```
Key rules:
- `w-full` — item spans full content width
- No `rounded` — highlighted background touches container edges
- `px-4` — consistent horizontal padding

### Group headings
```
// Same horizontal padding as items
base: "px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
```

### Separators
```
// 2px height (h-0.5), no margin — adjacent items connect directly
base: "h-0.5 bg-border"
```
No `my-*` or `-mx-*` margins.

### Checkbox item indicators (dropdown/context/menubar)
The wrapper components render the check indicator themselves — consumers and stories must NOT render manual checkmarks. The wrapper intercepts the `children` snippet, re-renders the consumer content, then appends an animated primary check:
```svelte
<DropdownMenu.CheckboxItem {...restProps} class={variants({ class: className })}>
  {#snippet children({ checked, indeterminate })}
    {@render childrenProp?.({ checked, indeterminate })}
    {#if checked || indeterminate}
      <span class="ml-auto inline-flex text-primary" transition:scale={{ duration: 150, start: 0.5 }}>
        {#if indeterminate}<Minus class="size-4" weight="bold" />{:else}<Check class="size-4" weight="bold" />{/if}
      </span>
    {/if}
  {/snippet}
</DropdownMenu.CheckboxItem>
```
Phosphor `Check`/`Minus` with `weight="bold"`, `text-primary`, `svelte/transition` `scale` for appear/disappear.

## Date/Time Segment Styling

### On the Input wrapper (parent)
All segment state styles live on the input via `[&_[data-segment]]:*` selectors:
```
[&_[data-segment]]:cursor-text
[&_[data-segment]]:rounded
[&_[data-segment]]:px-0.5
[&_[data-segment]]:transition-colors
[&_[data-segment]]:hover:bg-background
[&_[data-segment]]:focus:outline-none
[&_[data-segment]]:focus:bg-surface
[&_[data-segment]]:focus:text-foreground
[&_[data-segment]]:focus:ring-2
[&_[data-segment]]:focus:ring-primary
```

States:
- **Default**: transparent, shows through to `bg-field`
- **Hover**: `bg-background` (slightly brighter than field)
- **Focus**: `bg-surface` + `ring-2 ring-primary` + `outline-none` (suppress browser blue outline)

### On the Segment wrapper (child)
Only layout, sizing, and literal/disabled styles. NO state styles (no hover, no focus, no ring, no outline):
```
base: "inline-flex min-w-[2ch] rounded px-1 py-1 text-center tabular-nums text-foreground transition-colors
  aria-[valuetext=Empty]:text-caption
  data-[disabled]:text-disabled-foreground
  data-[invalid]:text-destructive
  data-[readonly]:text-caption
  data-[segment=literal]:min-w-0 data-[segment=literal]:px-0.5 data-[segment=literal]:text-caption"
```

## Input Field Consistency

All fields use `rounded-lg` and signal focus by swapping the border to primary (no outline):
- Plain inputs (input, textarea, combobox-input, select-trigger): `focus-visible:border-primary focus-visible:outline-none`
- Segment-based inputs (date/time/picker): `focus-within:border-primary focus-within:outline-none`
- Placeholder color is always `text-caption`

All date/time/picker inputs must match:
```
flex min-h-12 w-full select-none items-center rounded-lg
border-2 border-border bg-field px-3 py-2
text-sm font-medium text-field-foreground
transition-all hover:bg-field-accent
focus-within:border-primary focus-within:outline-none
data-[disabled]:border-disabled-border data-[disabled]:bg-disabled data-[disabled]:text-disabled-foreground
data-[invalid]:border-destructive data-[invalid]:focus-within:border-destructive
```

## Phosphor Icons

Always use `weight="bold"`:
```svelte
import { CaretLeft, CaretRight, Check, Star } from "phosphor-svelte"
```
```svelte
<CaretLeft class="size-4" weight="bold" />
<Check class="ml-auto size-4 text-primary" weight="bold" />
```

Available weights: `"thin"`, `"light"`, `"regular"`, `"bold"`, `"fill"`, `"duotone"`.

## Arrows (Popover/Tooltip)

bits-ui `<Arrow>` renders a positioned `<span>` and rotates it per side (`top`/`right`/`bottom`/`left`), but places it entirely *outside* the content edge — so the content's `border-2` line runs across the arrow's base, and stroking the default `<polygon>` outlines all three triangle sides. Both create visible seams. Instead, pass a custom svg as `children` with an **open path** (only the two slanted edges stroked) and shift it 2px toward the content so its fill covers the content border at the attachment point.

### Arrow wrapper pattern

```svelte
<script lang="ts" module>
  import { Popover } from "bits-ui"
  import { cva } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "text-surface [&>svg]:h-2 [&>svg]:w-4 [&>svg]:-translate-y-0.5 [&>svg]:overflow-visible",
  })

  export type Props = ComponentProps<typeof Popover.Arrow>
</script>

<script lang="ts">
  const { class: className, ...restProps }: Props = $props()
</script>

<Popover.Arrow {...restProps} class={variants({ class: className })}>
  <svg viewBox="0 0 16 8" preserveAspectRatio="none" fill="currentColor" data-arrow="">
    <path d="M0 0L8 7L16 0" stroke="var(--color-border)" stroke-width="2" vector-effect="non-scaling-stroke" />
  </svg>
</Popover.Arrow>
```

### Why this pattern

1. **Custom svg via `children`** — replaces bits-ui's default closed `<polygon>` (which would stroke the base line across the joint) with an open `M0 0L8 7L16 0` path: `fill` still closes the shape for the surface-colored triangle, but only the two slanted edges get the border stroke
2. **`[&>svg]:-translate-y-0.5`** — pulls the svg 2px toward the content in the span's local coordinates. bits-ui rotates the span per side, so local "up" always points into the content on all four sides; the shift makes the triangle's fill cover the content's 2px border at the attachment point, merging the two shapes
3. **`text-surface`** — sets `color: var(--color-surface)` which `currentColor` inherits, so the fill matches the content background
4. **`[&>svg]:overflow-visible`** — the tip's stroke joint extends ~1px past the viewBox; without this it gets clipped flat
5. **Size via Tailwind, not props** — `[&>svg]:h-2 [&>svg]:w-4` (16×8) sizes the svg from CSS; `preserveAspectRatio="none"` lets it scale freely and `vector-effect="non-scaling-stroke"` keeps the stroke at exactly 2px. Never pass `width`/`height` HTML props — sizing belongs in cva. The `-translate-y-0.5` must stay 2px (= content border width) regardless of arrow size
6. **`data-arrow=""`** — kept on the custom svg for selector parity with bits-ui's default markup

### Content pairing

The paired Content must have **outer border** (not inset ring) and **`overflow-visible`** so the arrow can extend beyond content bounds:

```
base: "overflow-visible rounded-lg border-2 border-border bg-surface ..."
```

This creates one continuous outline: the content border runs to the arrow, angles up the slanted strokes to the tip, and back down — the arrow's fill hides the border segment beneath it, so there is no seam. Note: `combobox-content` still uses `overflow-hidden` + inset ring (its height is capped by the floating middleware), so `Combobox.Arrow` cannot render there.

## Variants Pattern (cva)

Import `cva` from `../internal/cva.js` (not from `"cva"`): it is the same API, with tailwind-merge applied so a consumer `class` wins over a base utility for the same property. Button-shaped parts build from `internal/button-classes.ts` (`buttonBase`, `buttonIntent`, `buttonSize`) so heights (40/48/56), press feedback and disabled styles never drift.

```svelte
<script lang="ts" module>
  import { ComponentName } from "bits-ui"
  import { cva, type VariantProps } from "cva"
  import type { ComponentProps } from "svelte"

  export const variants = cva({
    base: "...",
    variants: {
      variant: {
        default: "bg-surface inset-ring-2 inset-ring-border",
        transparent: "bg-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  })

  export type Props = ComponentProps<typeof ComponentName.Root> & VariantProps<typeof variants>
</script>

<script lang="ts">
  const { variant, class: className, ...restProps }: Props = $props()
</script>

<ComponentName.Root {...restProps} data-variant={variant ?? "default"} class={variants({ variant, class: className })} />
```

## Transparent Variant

For accordion/collapsible transparent mode:
- Root: `bg-transparent` — no background, no border, no ring
- Separator: visible via `border-b border-border` on items or `border-t` on content
- Trigger: keep hover state visible

## Motion

- Accordion/collapsible triggers hover with an inset pill (`before:inset-x-2 before:inset-y-1.5 before:rounded-lg before:bg-surface-accent`) so the item borders stay visible; the item border turns `border-accent` while its trigger is hovered; panel content keeps `pt-1 pb-6`.

- Floating content (menus, popovers, tooltips, select/combobox/picker content) uses `in:pop out:pop={{ duration: 120, distance: 4 }}` from `internal/motion.ts` (reads `data-side`, grows out of the trigger) and sets `origin-(--bits-floating-transform-origin)`. Default `collisionPadding = 8`.
- Dialog content uses `in:rise out:rise`; overlays `softFade`.
- Buttons: `hover:-translate-y-px hover:shadow-sm active:scale-[0.97]`; group items `active:scale-[0.94]`.
- Touched controls use `ease-spring` (checkbox, radio dot `animate-bloom-in`, switch thumb, stars); arrivals `ease-out-soft`.
- Fields: `focus-visible:border-focus focus-visible:bg-surface focus-visible:ring-4 focus-visible:ring-primary/20`.
- `prefers-reduced-motion` collapses all of it (theme.css).

## Seamless Grouped Items

Pattern for lists of selectable items inside a bordered container (pagination pages, tabs, toggle groups, toolbar). **Updated:** the container is `rounded-lg bg-surface p-1 gap-1 shadow-xs inset-ring-2 inset-ring-border`; items are `h-8 rounded-md`, transparent until hovered (`hover:bg-surface-accent`), soft green when selected. Tabs add a sliding indicator measured from the active trigger. The flush/inherit-radius notes below are kept for history but no longer apply to these four.

### Container

Owns the background, border, and rounded corners. Items sit directly against container edges — no `p-*` or `gap-*`:
```
base: "inline-flex items-center rounded-lg inset-ring-2 inset-ring-border bg-surface"
```

### Items

Transparent, borderless, not rounded — edge-to-edge, zero gaps. Hover gets a visible background distinguishable from the container:
```
base: "inline-flex ... cursor-pointer ... transition-all
  hover:bg-muted-accent
  data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary-accent"
```
Key rules:
- No default `bg-*` — transparent so the container background shows through
- No `rounded` — flush against siblings so hover/selected zones connect seamlessly
- No `border` or `inset-ring` — container provides the outer border
- Hover background must contrast with the container (e.g. `hover:bg-muted-accent` over `bg-secondary`)

### Edge items

Use a `<style>` block with `border-radius: inherit` so edges always match the container's rounding — no hardcoded pixel values that drift out of sync.

When the container is a **plain element** (directly in the template), scope the parent with Svelte's `div`:
```svelte
<div ...>
  {@render children?.()}
</div>

<style>
  div > :global(:first-child) {
    border-top-left-radius: inherit;
    border-bottom-left-radius: inherit;
  }
  div > :global(:last-child) {
    border-top-right-radius: inherit;
    border-bottom-right-radius: inherit;
  }
</style>
```

When the container is a **bits-ui component** (renders its own element), use a `data-bloom-*` attribute on the component and target it with `:global()`:
```svelte
<Component.List data-bloom-foo-list {...restProps} ... />

<style>
  :global([data-bloom-foo-list]) > :global(:first-child) {
    border-top-left-radius: inherit;
    border-bottom-left-radius: inherit;
  }
  :global([data-bloom-foo-list]) > :global(:last-child) {
    border-top-right-radius: inherit;
    border-bottom-right-radius: inherit;
  }
</style>
```

For **vertical orientation**, override to round top/bottom edges instead:
```css
:global([data-bloom-foo-list][data-orientation="vertical"]) > :global(:first-child) {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
  border-bottom-left-radius: 0;
}
:global([data-bloom-foo-list][data-orientation="vertical"]) > :global(:last-child) {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
  border-top-right-radius: 0;
}
```

## Slider

Thumb must NOT use `transition-all` — causes positional lag. Transition only `box-shadow, scale, border-color`:
```
base: "... border-[3px] border-primary bg-surface shadow-md transition-[box-shadow,scale,border-color] ease-spring hover:ring-8 hover:ring-primary/15 data-active:scale-110 ..."
```

## Toolbar

- Root: no padding
- Selected items: no border/ring visible

## Calendar / Range Calendar

- Root: `inset-ring-2 inset-ring-border`
- Sub-elements (month-select, year-select, next-button, prev-button): `border-2 border-border`
- Days: `border-2 border-transparent` (base), `border-2 border-border` (hover)
- Range days: zero gap between highlighted dates via `gap-0` grid + `w-full` highlighted days

## Rating Group

- Stars: phosphor `Star` with `weight="bold"` default, `weight="fill"` active
- Color: `text-border-accent` default, `text-highlight` active/hover/partial (never Tailwind palette colours); stars `animate-bloom-in` when they become active; a half star layers a clipped `fill` star over the `bold` outline

## Story Cross-Referencing

Stories should use other Bloom components where appropriate:
- Use `<Button.Root>` instead of raw `<button>` elements
- Use `<Select>` inside dialogs, etc.
- Import from `"../index.ts"`

## Group Wrapping

bits-ui `GroupHeading` must be inside a `Group`:
```svelte
<ContextMenu.Group>
  <ContextMenu.GroupHeading>Layout</ContextMenu.GroupHeading>
  <ContextMenu.RadioGroup>
    ...
  </ContextMenu.RadioGroup>
</ContextMenu.Group>
```

## Non-Visual Primitives

Do NOT add `cva`/class to `Portal`, `Root`, `Sub` wrappers — they're structural primitives with no visual output.
