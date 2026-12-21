# Bloom interaction guide

Inventory: [Ark UI components](https://ark-ui.com/docs/components/accordion), excluding utilities. Bloom uses Svelte and Bits UI. These are **design counterparts**, not Ark imports or API equivalents.

## Review checklist

- Hover suggests the next action without changing the value. For example, the switch thumb stretches toward its destination; an empty checkbox gains a gray surface but no checkmark. Never require hover to discover or operate a control.
- Reserve Newsreader for headings and DM Sans for UI. Start at 500, use 600 for labels and actions, and 700+ for emphasis. MentorAg forest identifies primary actions. Hover shades the current background: neutral surfaces stay neutral, and selected controls retain their color. Reserve green for focus, active and committed states. Passive content stays still.
- Tab through the controls. Verify visible focus independent of selection, then activate with the keyboard. Check invalid, read-only and disabled states. Keep error text associated with the control.
- Test both directions, including interrupted transitions. Aim for 75–150 ms on press and hover, 150–240 ms for state changes. Verify reduced motion and forced colors separately.

Run `pnpm dev` for the interactive sample or `pnpm storybook` for the Ark UI counterparts below and the **Primitives** group. Add new counterparts to `arkComponents` in `.storybook/main.ts`.

## Bloom primitives

Button, Card, Label, Separator and Textarea supplement Ark UI. Compose a Card from `Card.Root`, `Card.Header`, `Card.Title`, `Card.Description`, `Card.Content` and `Card.Footer`. Card and Scroll Area share a neutral gray frame; reserve green for interactive states.

## Visual variants

Variants change classes only. Use the existing state props and bindings for behavior. The first value in each row is the default.

| Component or part | Visual prop | Values |
| --- | --- | --- |
| Input.Root, Textarea.Root, Select.Trigger, DropdownMenu.Trigger, Combobox.Input, DateField.Input, DatePicker.Field.Input | `variant` | `outline`, `filled` |
| Same fields | `controlSize` | `md`, `sm`, `lg` (48, 40, 56px for single-line controls) |
| Card.Root, ScrollArea.Root | `variant` | `default`, `flat`, `elevated`, `muted` |
| Checkbox.Root, RadioGroup.Item, Switch.Root | `tone` | `leaf`, `forest` |
| Tabs.List | `variant` | `segmented`, `underline` |
| Avatar.Root | `shape` | `circle`, `square` |
| Dialog.Content, Popover.Content, Popover.Content.Static | `size` | `md`, `sm`, `lg` |
| Button.Root | `intent` | `primary`, `secondary`, `ghost`, `destructive`, `destructive-ghost`, `link` |
| Button.Root | `size` | `md`, `sm`, `lg`, `square`, `square-sm`, `square-lg`, `fit` |

`controlSize` leaves the native input `size` attribute available. Use an accessible name on icon-only buttons. A custom DropdownMenu trigger rendered through `child` keeps its own styling.

## Run the interaction review

Start Storybook on localhost:6006. Run from the project environment with `agent-browser` on PATH. Use a persistent temporary directory outside the Nix shell for the report.

```nu
# Automated accessibility checks and screenshots only
nix develop -c env TMPDIR=/tmp node scripts/judge-components.mjs

# Optional: one low-thinking Pi visual judge per component (omit names for all)
nix develop -c env TMPDIR=/tmp node scripts/judge-components.mjs --judge checkbox select
```

The runner prints the directory containing `report.md`, screenshots and axe details. It scans each resting story, then samples one interaction sequence per family at 520 × 500. Avatar, Progress, Card, Label and Separator get a resting frame only. Hover and Tab may target different controls. Do not edit stories during a run: hot reload can invalidate screenshots.

The opt-in judges receive only the sample screenshots, story identifiers, rule IDs and rubric. Use non-sensitive fixtures. Four workers run at most; each judge uses low thinking and no tools. Inspect REVIEW and BLOCK findings against the images before making changes. Only scan findings or runner failures cause a nonzero exit. These checks do not cover timing, touch, zoom, forced colors or every possible state combination.

## Existing counterparts (27)

| Ark UI | Bloom source |
| --- | --- |
| Accordion | [Accordion](src/lib/accordion) |
| Avatar | [Avatar](src/lib/avatar) |
| Checkbox | [Checkbox](src/lib/checkbox) |
| Collapsible | [Collapsible](src/lib/collapsible) |
| Combobox | [Combobox](src/lib/combobox) |
| Date Input | [Date Field](src/lib/date-field) |
| Date Picker | [Date Picker](src/lib/date-picker) |
| Dialog | [Dialog](src/lib/dialog) |
| Field | [Input](src/lib/input) (native text input only) |
| Hover Card | [Link Preview](src/lib/link-preview) |
| Menu | [Dropdown Menu](src/lib/dropdown-menu) (dropdown) |
| Navigation Menu | [Navigation Menu](src/lib/navigation-menu) |
| Pagination | [Pagination](src/lib/pagination) |
| Pin Input | [Pin Input](src/lib/pin-input) |
| Popover | [Popover](src/lib/popover) |
| Progress Linear | [Progress](src/lib/progress) |
| Radio Group | [Radio Group](src/lib/radio-group) |
| Rating Group | [Rating Group](src/lib/rating-group) |
| Scroll Area | [Scroll Area](src/lib/scroll-area) |
| Select | [Select](src/lib/select) |
| Slider | [Slider](src/lib/slider) |
| Steps | [Stepper](src/lib/stepper) |
| Switch | [Switch](src/lib/switch) |
| Tabs | [Tabs](src/lib/tabs) |
| Toggle | [Toggle](src/lib/toggle) |
| Toggle Group | [Toggle Group](src/lib/toggle-group) |
| Tooltip | [Tooltip](src/lib/tooltip) |

## Proposed interactions (25, not implemented)

- **Angle Slider** — On the pale lime dial, hover previews the angle with a dashed zinc needle and degree label; the solid needle stays put until click. Show a focus-visible ring, mute disabled controls, and skip easing for reduced motion.
- **Carousel** — Pale lime stage, zinc controls. Hovering arrows previews the adjacent slide’s edge without changing the active indicator. Underline the current page; outline keyboard focus. Disable boundary arrows with dashed borders. Slide gently; cut with reduced motion.
- **Clipboard** — Hover reveals “Copy” beside the clipboard icon on pale lime. Only successful writes trigger a checkmark and announced “Copied” for two seconds. Use zinc ink, visible focus rings, muted disabled controls, and motion-safe fades.
- **Color Picker** — White popover, zinc labels, pale lime footer. Hover previews color in a separate swatch; checkmark marks committed color. Use outlined slider thumbs, high-contrast focus-visible rings, dashed disabled swatches. Fade previews briefly; respect reduced motion.
- **Drawer** — Slide a white drawer over a dimmed backdrop. Pair a Newsreader title with a visible close button. Keep action labels visible; checkmarks denote committed choices. Outline keyboard focus, label disabled reasons, maintain contrast, and skip motion when requested.
- **Editable** — Hover underlines the value and reveals a pencil. Click or Enter opens a white, zinc-outlined input with Save and Cancel. Escape reverts. Show a distinct focus ring; disabled values omit the pencil. Fade transitions respect reduced motion.
- **Fieldset** — Use a Newsreader legend above a white fieldset. Hovering an option previews a pale lime fill; reserve checkmarks for selection. Give controls zinc focus rings, label disabled groups “Unavailable,” and skip 120ms fades under reduced motion.
- **File Upload** — White dropzone, zinc text, discreet upload icon. Hover previews “Choose files”; drag-over reveals pale lime “Drop to add.” List filenames only after selection. Show focus rings, explicit errors, muted disabled controls. Respect reduced motion.
- **Floating Panel** — White panel, zinc hairline, Newsreader title, discreet Bloom mark. Hovering maximize previews pale-lime bounds; only activation resizes. Label restore explicitly. Use high-contrast focus-visible rings, visibly disabled controls, and 140ms transitions that respect reduced motion.
- **Image Cropper** — Pale-lime stage, zinc crop handles, white toolbar. Hovering Rotate overlays a dashed quarter-turn preview; clicking commits. Medium system labels, distinct focus rings, muted disabled icons, accessible contrast. Fade previews gently; honor reduced motion.
- **Listbox** — White listbox, zinc medium labels. Hover fades in pale lime and “Select” or “Deselect”; only selected options retain a checkmark. Outline keyboard focus distinctly. Disabled options stay legible and inert. Skip fades with reduced motion.
- **Marquee** — Scroll quietly across pale lime. Hovering the zinc pause control previews a slower pace; activation freezes movement and swaps Pause for Play. Use a visible focus ring, muted disabled controls, and start paused under reduced motion.
- **Number Input** — Use white fields, zinc numerals, and paired ± steppers. Hover previews the next value beside the unchanged input. Press commits. Outline keyboard focus; disable steppers at bounds. Fade previews briefly unless reduced motion is enabled.
- **Password Input** — White field, zinc label, understated eye button. Hover previews “Show password” without revealing; activation reveals and switches to “Hide password.” Lime focus halo with zinc outline. Disabled controls stay legible and inert. Fade tooltips unless reduced motion.
- **Progress Circular** — On pale lime, a zinc arc advances smoothly around a centered percentage. Indeterminate progress rotates; reduced motion shows a static broken ring labeled “Loading.” Completion replaces the percentage with a checkmark. Noninteractive; no hover or focus.
- **QR Code** — Keep the zinc-on-white QR code static and unobstructed. On hover or keyboard focus, reveal “Download PNG” beside the download icon on pale lime. Show a distinct focus ring. Dim disabled controls. Skip fades with reduced motion.
- **Segment Group** — On white, use medium system sans in zinc. Hover previews the target with a pale-lime fill; only the selected segment carries a checkmark. Show a dark focus-visible outline. Disabled segments stay legible and inert. Fade fills unless reduced motion is preferred.
- **Signature Pad** — Hover previews a pen nib over the pale-lime pad, never ink. Drawing commits zinc strokes. Offer a typed alternative. Show “Unsigned” or “Signed.” Disable Clear when empty. Use high-contrast focus-visible outlines, muted disabled labels, and brief fades respecting reduced motion.
- **Splitter** — Hover thickens the zinc divider and reveals directional arrows without moving panes. Drag or use arrow keys to resize. Show a distinct focus-visible outline. Disabled dividers replace arrows with a lock. Skip transitions under reduced motion.
- **Tags Input** — White field, zinc medium-weight tags. Hovering a tag’s × reveals “Remove [tag]” without striking through. Enter commits typed text. Backspace outlines the last tag before deletion. Visible focus rings, legible disabled states, subtle fades respecting reduced motion.
- **Timer** — White timer, zinc digits, Newsreader title. Hover reveals “Pause timer” on pale lime without stopping countdown. Paused state shows “Paused” and Resume. Use visible focus rings, legible disabled controls, reduced-motion-aware fades.
- **Toast** — White toast, zinc ink, status icon and Newsreader title. Hovering Undo reveals “Restore item” on pale lime; confirm restoration only after activation succeeds. Underline enabled actions, outline keyboard focus, pause dismissal on hover or focus, fade unless reduced motion.
- **Table of Contents** — Use medium zinc links on white. Mark the current section with a solid rule and aria-current. Hover previews the destination with a pale-lime underline. Show focus-visible outlines; mute and disable unavailable links. Respect reduced motion.
- **Tour** — Hovering Next previews the upcoming target with a dashed outline; the current step stays solid until activation. Show “2 of 5,” visible focus rings, and muted disabled controls. Fade between pale-lime spotlights; skip fades for reduced motion.
- **Tree View** — On white, hovering a branch reveals “Expand” or “Collapse” beside its chevron; only activation rotates it. Mark selection with a check and pale lime fill. Use zinc focus-visible outlines, legible disabled labels, and reduced-motion transitions.
