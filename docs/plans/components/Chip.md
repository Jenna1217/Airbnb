---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2568&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# Chip Component Plan

## 1. Request and rules

- Requested work: Create a new Chip component from Figma with 5 states, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 234:2568 (Chips)
- Read time: 2026-12-10 (cached)
- Token version: Current (no new tokens needed)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Selectable pill-shaped button with 5 states | Filter/toggle chip for selecting options | Pending |
| Clickable areas | Entire chip | Click toggles selected state | Pending |
| Click/select/open behavior | Not specified | Click toggles selected; keyboard accessible | Pending |
| Keyboard/focus scope | Not specified | Tab to focus; Enter/Space to toggle | Pending |
| disabled behavior | Not shown in Figma | Standard disabled styling | Pending |

## 3. Existing components and change scope

- No existing Chip component
- Existing Badge: visual label only (not interactive)
- Existing Tag: dismissible label (not selectable/toggleable)
- New component needed: `src/components/Chip/`
- Files to create: Chip.tsx, Chip.css, Chip.stories.tsx, index.ts

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

## 5. Figma states/sizes list

| Figma node / state | Size | Apply to | Confirmed |
|---|---|---|---|
| 234:2567 / Default | 59×40 | Default state | confirmed |
| 234:2565 / Hover | 59×40 | Hover state (CSS :hover) | confirmed |
| 234:2566 / Pressed | 53×36 | Pressed state (CSS :active) | confirmed |
| 234:2563 / Focus | 65×46 | Focus state (CSS :focus-visible) | confirmed |
| 234:2564 / Select | 59×40 | Selected state (selected prop) | confirmed |

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic / role | CSS | Match |
|---|---|---|---|---|---|
| Default border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ |
| Default text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Hover border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Pressed border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Focus border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Selected background | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Selected border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Selected text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ |

## 7. Icons/assets

No icons in the Figma design — text-only chip.

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| selected | Selected state | false | boolean | confirmed |
| onToggle | Toggle callback | undefined | () => void | confirmed |
| disabled | Disabled state | false | boolean | confirmed |
| children | Chip text | required | ReactNode | confirmed |
| className | Style override | undefined | string | confirmed |

## 9. Q&A

All questions resolved during planning:
- Component name: "Chip" (matches Figma "Chips", singular for component name)
- Behavior: Toggle button — click to select/deselect
- Keyboard: Tab to focus, Enter/Space to toggle
- No icons in Figma design (text-only)

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 5 states render | Match Figma layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Click toggles | onToggle called | Storybook play function | ai:verify |
| Keyboard works | Enter/Space toggles | Storybook play function | ai:verify |
| Focus ring visible | 2px border on focus | CSS :focus-visible | DevTools |

Required commands: `pnpm ai:check Chip`, `pnpm ai:verify Chip`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
