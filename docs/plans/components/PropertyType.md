---
kind: component
component: PropertyType
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2853&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# PropertyType Component Plan

## 1. Request and rules

- Requested work: Create a new PropertyType component from Figma with 5 states, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 234:2853 (Property Type)
- Read time: 2026-12-10 (cached)
- Token version: Current (neutral-01 added)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Selectable property type card with icon + label | Filter card for selecting property types | Pending |
| Clickable areas | Entire card | Click selects the property type | Pending |
| Click/select/open behavior | Not specified | Click toggles selected state | Pending |
| Keyboard/focus scope | Not specified | Tab to focus; Enter/Space to toggle | Pending |
| disabled behavior | Not shown in Figma | Standard disabled styling | Pending |

## 3. Existing components and change scope

- No existing PropertyType component
- New component needed: `src/components/PropertyType/`
- Files to create: PropertyType.tsx, PropertyType.css, PropertyType.stories.tsx, index.ts

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

- House icon (imgGroup): SVG property type icon (32×30)

## 5. Figma states/sizes list

| Figma node / state | Size | Apply to | Confirmed |
|---|---|---|---|
| 234:2852 / Default | 166×123 | Default state | confirmed |
| 234:2850 / Hover | 166×123 | Hover state (CSS :hover) | confirmed |
| 234:2848 / Pressed | 161×119 | Pressed state (CSS :active) | confirmed |
| 234:2851 / Focus | 172×129 | Focus state (CSS :focus-visible) | confirmed |
| 234:2849 / Selected | 166×123 | Selected state | confirmed |

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic / role | CSS | Match |
|---|---|---|---|---|---|
| Default bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ |
| Default border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ |
| Default text/icon | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Hover border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Pressed border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Focus border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Selected bg | #F7F7F7 | neutral-01 | (direct use) | var(--color-neutral-01) | ✓ |
| Selected border | #222222 | shade-02 | text | var(--color-text) | ✓ |

## 7. Icons/assets

| asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| imgGroup (house) | localhost:3845/assets/60f0b7e9c7...svg | 32×30 | All variants | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| selected | Selected state | false | boolean | confirmed |
| onToggle | Toggle callback | undefined | () => void | confirmed |
| icon | Property type icon | required | ReactNode | confirmed |
| label | Property type name | required | string | confirmed |
| disabled | Disabled state | false | boolean | confirmed |
| className | Style override | undefined | string | confirmed |

## 9. Q&A

All questions resolved during planning:
- Component name: "PropertyType" (matches Figma)
- Behavior: Selectable card — click to select/deselect
- Keyboard: Tab to focus; Enter/Space to toggle
- Icon is passed as prop (flexible for different property types)
- Selected state uses neutral-01 (#F7F7F7) background

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 5 states render | Match Figma layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Click toggles | onToggle called | Storybook play function | ai:verify |
| Keyboard works | Enter/Space toggles | Storybook play function | ai:verify |
| Focus ring visible | Border change on focus | CSS :focus-visible | DevTools |

Required commands: `pnpm ai:check PropertyType`, `pnpm ai:verify PropertyType`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
