# Bloom design improvements

**Status: Archived proposal, written before 0.3.0.** The measurements and suggestions below describe the previous design. See [INTERACTIONS.md](INTERACTIONS.md) for the current component inventory, visual variants and review process.

## Design direction

Refine Bloom rather than redesign it. Make containers quieter, make interactive elements easier to identify, and give headings, labels and supporting text a clearer hierarchy.

Preserve the botanical green palette, warm neutrals, asymmetric leaf motif and restrained visual style. Keep the Svelte and Bits UI architecture and preserve existing component APIs wherever possible. Use Avatar, Aspect Ratio and Command as visual references; they need little change.

## 1. Foundations

### Color and surfaces

Test these candidates in `src/lib/theme/theme.css`. Verify contrast in context before adopting them, especially for field boundaries, disabled text and focus states.

| Token | Current | Proposed |
| --- | --- | --- |
| `--color-background` | `#f6f7f3` | Keep |
| `--color-surface` | `#ffffff` | Keep |
| `--color-primary` | `#74b24c` | Keep |
| `--color-foreground` | `#1d2119` | Keep |
| `--color-field` | `#f3f4ef` | `#ffffff` |
| `--color-border` | `#e1e4d9` | `#e5e8df` |
| `--color-field-border` | Shared border | `#a8b09f` (new token) |
| `--color-disabled-foreground` | `#9ba095` | `#7c8475` |

Consolidate spacing, radius and shadow tokens. Use whitespace instead of nested outlines where grouping is already clear. Reserve stronger shadows for elevated surfaces such as menus and dialogs.

### Typography

Keep Roboto for the first pass to isolate the effects of spacing, weight and color. Introduce semantic typography tokens, reduce unnecessary medium-weight text and improve line height for descriptions and long-form content.

| Role | Candidate size |
| --- | --- |
| Page heading | 30–36px |
| Section heading | 22–24px |
| Card heading | 18–20px |
| Body | 15–16px |
| Label | 14px |
| Caption | 13px |

Compare Roboto, Inter and DM Sans in a separate Storybook story before deciding whether to change the typeface.

### Motion

Keep the existing easing curves. Try the following durations and verify reduced-motion behavior across all animated components.

| Interaction | Duration |
| --- | ---: |
| Hover | 120ms |
| Press | 80ms |
| Selection | 160ms |
| Dropdown | 180ms |
| Dialog | 220ms |
| Accordion | 240ms |

## 2. Component refinements

| Component | Proposed changes |
| --- | --- |
| Button | Add ghost and outline variants, a loading state and clearer pressed feedback. |
| Input / Textarea | Use white fields with a distinct outline. Follow Date Field and Time Field with a visible label, error icon and actionable message rather than a red border alone. |
| Select / Combobox | Match input styling and distinguish selected options from keyboard-highlighted options. |
| Card | Offer flat, outlined and elevated variants to avoid unnecessary nested borders. |
| Accordion / Collapsible | Reduce container decoration and clarify the hierarchy of expanded content. |
| Checkbox / Radio Group | Strengthen unchecked visibility and simplify surrounding containers. |
| Switch | Improve off-state contrast and distinguish off from disabled. |
| Calendar / Range Calendar | Keep leaf-shaped selection, clarify range endpoints and adapt month layouts to available space. |
| Date / Time fields and pickers | Unify widths, spacing and validation. Keep triggers inside field boundaries. |
| Dialog / Alert Dialog | Soften backdrop blur slightly and standardize action placement. |
| Dropdown Menu / Context Menu | Refine elevation, item spacing and keyboard highlights. |
| Tabs | Add an underline variant for page-level navigation. |
| Stepper | Use checkmarks for completed steps and clarify connector states. |
| Progress / Meter | Increase track contrast and standardize labels. |
| Slider | Improve thumb visibility and touch interaction. |
| Rating Group | Increase empty-star contrast. |
| Pagination | Adapt the number of visible pages to available space. |
| Tooltip | Standardize appearance and positioning across components. |
| Toolbar / Toggle / Toggle Group | Reduce container decoration and clarify active states. |
| RichTextInput / NotionInput | Improve editorial typography and make it clearer how to start editing an empty document. |

## 3. Responsive behavior and accessibility

The Storybook review covered 167 stories across 47 component families, with selected mobile checks. At a 320px viewport, these stories produced horizontal overflow. Measurements include story layout, so check wrapper padding as well as component sizing.

| Story | Measured content width | Proposed response |
| --- | ---: | --- |
| PIN Input / Grouped | 372px | Adapt cell widths and gaps. |
| Pagination / Default | 368px | Show fewer page numbers. |
| Navigation Menu / Default | 353px | Provide a compact mobile navigation pattern. |
| Calendar / Multiple Months | 352px | Show one month when space is insufficient. |
| Tabs / Vertical | 339px | Switch to a horizontal layout on narrow screens. |
| Date Range Picker / Default | 336px | Stack range fields as needed and reserve space for the trigger. |

At 375px, the open date range picker trigger also extended beyond the field. Recheck both open and closed states. Test time ranges with seconds, long labels and populated values.

For each changed component, verify keyboard navigation, visible focus, comfortable touch targets, text and control contrast, and reduced motion where applicable. Check that errors explain how to correct the value without relying on color alone.

## 4. Storybook and product examples

Group stories by purpose and replace generic billing, sprint and workspace examples with realistic Transitions.ag tasks. Use complete screens to evaluate hierarchy and spacing across components.

- **Foundations:** Colors, typography, spacing, radii, elevation and motion.
- **Components:** Actions, forms, data display, navigation, overlays, feedback and layout.
- **Patterns:** Form validation, settings, empty states, loading states and confirmation flows.
- **Examples:** Farm dashboard, field details, transition plan, practice logging, grower onboarding and assessment results.

Use the leaf motif selectively in empty states, loading indicators, success confirmations and onboarding rather than adding decoration to every control.

## 5. Possible additions (separate scope)

Consider Badge, Alert / Banner, Toast, Skeleton, Spinner, Empty State, Form Field, Data Table, Breadcrumb, Drawer and File Upload after the refinement pass. Prioritize components needed by the product examples.

## Implementation order

1. Refine foundation tokens, typography, spacing and elevation.
2. Apply them to buttons, inputs, cards and selection controls.
3. **Review checkpoint:** Compare before-and-after stories on desktop and mobile. Agree on the direction before continuing.
4. Extend the approved changes to calendars, menus, dialogs, navigation and remaining components.
5. Resolve responsive and accessibility issues, including the overflow cases above.
6. Reorganize Storybook and add realistic compositions.
7. Run visual regression and interaction tests across the library.
