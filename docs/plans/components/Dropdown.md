---
kind: component
component: Dropdown
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=233-1865&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# Dropdown Component Plan

## 1. Request and rules

- Requested work: Update the existing Dropdown component to match Figma "Drop Down" design with all state/label/icon combinations, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 233:1865 (Drop Down)
- Read time: 2026-12-10 (cached)
- Token version: Current (no new tokens needed)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Select dropdown with label, optional icon, loading state | Form select input for picking one option | Confirmed |
| Clickable areas | Trigger button, options | Click trigger to open/close; click option to select | Confirmed (existing) |
| Click/select/open behavior | Not specified in Figma | Click opens dropdown; select closes it | Confirmed (existing) |
| Keyboard/focus scope | Not specified | Arrow keys navigate; Enter/Space selects; Escape closes | Confirmed (existing) |
| disabled behavior | Not shown in Figma | Standard disabled styling | Confirmed (existing) |

## 3. Existing components and change scope

- Existing Dropdown: `src/components/Dropdown/` — full-featured select with keyboard nav, ARIA, type/size/disabled/invalid
- Update needed: Match Figma visual styling, add loading state, update colors
- Files to modify: Dropdown.tsx, Dropdown.css, Dropdown.stories.tsx

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

- Chevron icon (imgIcon): SVG chevron down (16×16)
- CC icon (imgCcIcon): SVG credit card icon (42×31) — variant for payment dropdowns
- Loading ellipses (imgEllipses): SVG loading indicator (36×8)

## 5. Figma states/sizes list

The component has 3 properties:
- **State**: Default, Hover, Focus, Loading → CSS pseudo-classes + loading prop
- **Label**: on, off → `label` prop
- **Icon**: on, off → always shows chevron; CC icon is a variant

| State combination | Size | Apply to | Confirmed |
|---|---|---|---|
| Default/Label off/Icon off | 520×51 | Base variant | confirmed |
| Default/Label off/Icon on | 520×61 | With chevron | confirmed |
| Default/Label on/Icon off | 520×69 | With label | confirmed |
| Hover/Label off/Icon off | 520×51 | Hover state | confirmed |
| Focus/Label off/Icon off | 520×51 | Focus state | confirmed |
| Loading/Label off/Icon off | 520×51 | Loading state | confirmed |
| (12 total variants in Figma) | Various | All combinations | confirmed |

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic / role | CSS | Match |
|---|---|---|---|---|---|
| Default border | #B0B0B0 | neutral-06 | (direct use) | var(--color-neutral-06) | ✓ |
| Focus border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Selected text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Placeholder text | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Label text | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Card icon border | #B0B0B0 | neutral-06 | (direct use) | var(--color-neutral-06) | ✓ |

## 7. Icons/assets

| asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| imgIcon (chevron) | localhost:3845/assets/0f1fdf7ff9...svg | 16×16 | All variants (trailing icon) | confirmed |
| imgCcIcon | localhost:3845/assets/f207f08c79...svg | 42×31 | Icon=On variants (payment) | confirmed |
| imgEllipses | localhost:3845/assets/af11833f71...svg | 36×8 | Loading state | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| label | Label text above dropdown | undefined | string | confirmed |
| items | Dropdown options | [] | DropdownOption[] | confirmed (existing) |
| value | Selected value | undefined | string | confirmed (existing) |
| defaultValue | Initial value | undefined | string | confirmed (existing) |
| placeholder | Placeholder text | "Select..." | string | confirmed (existing) |
| helperText | Helper text below | undefined | string | confirmed (existing) |
| disabled | Disabled state | false | boolean | confirmed (existing) |
| invalid | Error state | false | boolean | confirmed (existing) |
| loading | Loading state | false | boolean | confirmed (new) |
| onValueChange | Selection callback | undefined | (value: string) => void | confirmed (existing) |
| className | Style override | undefined | string | confirmed |

## 9. Q&A

All questions resolved during planning:
- Component name: Keep "Dropdown" (existing name, matches purpose)
- Loading state: Show ellipses animation instead of chevron when loading=true
- CC icon: Optional variant for payment-related dropdowns (can be passed as custom icon)
- Border colors: Use neutral-06 (default), text (focus) to match Figma

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All state combinations render | Match Figma layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Focus state | Border changes to #222222 | CSS :focus-visible | DevTools |
| Loading state | Ellipses animation shows | Storybook | Visual |
| Keyboard navigation | Arrow keys, Enter, Escape work | Storybook play | ai:verify |

Required commands: `pnpm ai:check Dropdown`, `pnpm ai:verify Dropdown`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
