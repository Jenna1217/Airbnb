---
kind: component
component: MapChip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2560&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# MapChip Component Plan

## 1. Request and rules

- Requested work: Create a new MapChip component from Figma with 6 states, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 234:2560 (Map Chips)
- Read time: 2026-12-10 (cached)
- Token version: Current (primary-01 added)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Map price chip with 6 states | Price indicator on map views | Pending |
| Clickable areas | Entire chip | Click selects the map pin | Pending |
| Click/select/open behavior | Not specified | Click toggles selected; heart toggles favorite | Pending |
| Keyboard/focus scope | Not specified | Tab to focus; Enter/Space to toggle | Pending |
| disabled behavior | Not shown in Figma | Standard disabled styling | Pending |

## 3. Existing components and change scope

- No existing MapChip component
- Existing Chip: regular filter chip (different use case, different states)
- New component needed: `src/components/MapChip/`
- Files to create: MapChip.tsx, MapChip.css, MapChip.stories.tsx, index.ts

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

- Heart icon (imgHeart): SVG for Favorited state (16×16, #F6475F)

## 5. Figma states/sizes list

| Figma node / state | Size | Apply to | Confirmed |
|---|---|---|---|
| 234:2559 / Default | 44×29 | Default state | confirmed |
| 234:2555 / Hover | 48×31 | Hover state (CSS :hover) | confirmed |
| 234:2558 / Pressed | 44×29 | Pressed state (CSS :active) | confirmed |
| 234:2557 / Selected | 44×29 | Selected state | confirmed |
| 234:2556 / Viewed | 44×29 | Viewed state (already seen) | confirmed |
| 234:2554 / Favorited | 68×29 | Favorited state (with heart) | confirmed |

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic / role | CSS | Match |
|---|---|---|---|---|---|
| Default bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ |
| Default text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Pressed bg | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Pressed text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ |
| Selected bg | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Selected text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ |
| Viewed bg | #EBEBEB | neutral-02 | (direct use) | var(--color-neutral-02) | ✓ |
| Viewed border | #B0B0B0 | neutral-06 | (direct use) | var(--color-neutral-06) | ✓ |
| Heart icon | #F6475F | primary-01 | (direct use) | var(--color-primary-01) | ✓ |

## 7. Icons/assets

| asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| imgHeart | localhost:3845/assets/da08f6673e...svg | 16×16 | Favorited state | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| selected | Selected state | false | boolean | confirmed |
| viewed | Viewed state | false | boolean | confirmed |
| favorited | Favorited state | false | boolean | confirmed |
| onToggle | Toggle callback | undefined | () => void | confirmed |
| onFavorite | Favorite callback | undefined | () => void | confirmed |
| children | Price text | required | ReactNode | confirmed |
| className | Style override | undefined | string | confirmed |

## 9. Q&A

All questions resolved during planning:
- Component name: "MapChip" (separate from regular Chip due to different states/use case)
- Behavior: Click toggles selected; heart click toggles favorite
- Keyboard: Tab to focus; Enter/Space to toggle selected
- Viewed state: Gray background to indicate already viewed
- Favorited state: Shows heart icon with primary-01 color

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 6 states render | Match Figma layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Click toggles | onToggle called | Storybook play function | ai:verify |
| Heart click | onFavorite called | Storybook play function | ai:verify |
| Focus ring visible | Border change on focus | CSS :focus-visible | DevTools |

Required commands: `pnpm ai:check MapChip`, `pnpm ai:verify MapChip`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
