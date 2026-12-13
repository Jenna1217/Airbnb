---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=235-2441&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# Navigation Component Plan

## 1. Request and rules

- Requested work: Build the Navigation component from Figma with 3 variants, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 235:2441 (Navigation)
- Read time: 2026-12-09T19:05 (cached)
- Token version: After token plan revision 3 approval

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Airbnb-style navigation/search bar with 3 variants | Header navigation with search functionality | Confirmed: "Navigation" |
| Clickable areas | Search dropdown, search button | Clicking search button triggers onSearch callback | Confirmed |
| Click/select/open behavior | Not specified in Figma | Search button click calls onSearch | Confirmed |
| Keyboard/focus scope | Not specified | Tab through interactive elements; native focus | Confirmed |
| disabled behavior | Not shown in Figma | No disabled state in source | N/A |

## 3. Existing components and change scope

- No existing Navigation component in the kit
- New component: `src/components/Navigation/`
- Files to create: Navigation.tsx, Navigation.css, Navigation.stories.tsx, index.ts

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (8:227) | unknown (raster image) | none | Main Navigation (8:297) | none — drawn inside this part as <img> from Figma asset | confirmed |

- Logo is rendered as `<img>` with the Figma asset URL
- Drop down (27:9260) and Login (8:194) are inner layers drawn inside this part, not nested parts

## 5. Figma states/sizes list

| Figma node / combination | Read basis | Event or persistent state | Apply to | Different from base | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 8:297 / Main Navigation | read | default | Full header (1440×81) | base | imgLogo, imgLine1, imgLine2, imgGroup2, imgFrame17, imgGroup3, imgEllipse8, imgGroup5, imgGroup6, imgEllipse11, imgEllipse12, imgLine8 | variant="main" | confirmed |
| 235:2440 / Stays Navigation | read | default | Compact search bar (352×48) | smaller, border #EBEBEB | imgLine1, imgLine2, imgGroup2 | variant="stays" | confirmed |
| 234:4360 / Expanded Stays Navigation | read | default | Expanded search (743×63) | wider, 4 fields, border #D3D3D3 | imgLine1, imgLine2, imgGroup2, imgLine11, imgGroup4 | variant="expanded-stays" | confirmed |

- Focus ring: Not specified in Figma — use native browser focus
- States not in Figma: hover, active, disabled (not implemented)

## 6. Color/alpha/token mapping

| Element / state | Figma value / variable | primitive | semantic / role | CSS computed | Match | Notes |
|---|---|---|---|---|---|---|
| Main Nav root border | #DDDDDD | neutral-03 | border | 1px solid var(--color-border) | ✓ | |
| Stays Nav root border | #EBEBEB | neutral-02 | (direct use) | 1px solid var(--color-neutral-02) | ✓ | User chose direct use |
| Expanded Nav root border | #D3D3D3 | neutral-04 | border-strong | 1px solid var(--color-border-strong) | ✓ | |
| Primary text (Anywhere, Any week, Where, Check-in, etc.) | #222222 | shade-02 | text | var(--color-text) | ✓ | |
| Secondary text (Add guests) | #5E5E5E | neutral-08 | text-secondary | var(--color-text-secondary) | ✓ | |
| Muted text (Add dates, Search destinations) | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ | |
| Background (all) | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | |
| Drop down border | #EBEBEB | neutral-02 | (direct use) | 1px solid var(--color-neutral-02) | ✓ | |

## 7. Icons/assets

| asset / Figma node | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| imgLogo | localhost:3845/assets/37640204d9db...png | 102×32 | Main Nav | confirmed |
| imgLine1 | localhost:3845/assets/5b09306cf0eb...svg | 24×1 (rotated 90°) | All variants (separator) | confirmed |
| imgLine2 | localhost:3845/assets/904f422b97a5...svg | 24×1 (rotated 90°) | Main, Stays (separator) | confirmed |
| imgGroup2 | localhost:3845/assets/ae77ff1a55e7...svg | 32×32 (Main/Stays) or 48×48 (Expanded) | All variants (search icon) | confirmed |
| imgLine11 | localhost:3845/assets/1716cc13db93...svg | 25×1 (rotated 90°) | Expanded only (separator) | confirmed |
| imgGroup4 | localhost:3845/assets/05887bed0051...svg | 48×48 | Expanded only (search button) | confirmed |
| imgFrame17, imgGroup3, imgEllipse8, imgGroup5, imgGroup6, imgEllipse11, imgEllipse12, imgLine8 | localhost:3845/assets/... | Various | Main Nav (Login area) | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| variant | Figma variant property | "main" | "main" / "stays" / "expanded-stays" | Renders different layout | N/A | confirmed |
| onSearch | Search button click | undefined | () => void | Enter key on focused button | confirmed |
| className | Style override | undefined | string | Applied to root | N/A | confirmed |

## 9. Q&A

| Q ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name | "Navigation" / "SearchBar" / "Header" | Navigation (chosen in chat) | resolved |
| Q-02 | Logo handling | <img> / text / skip | Use as <img> (chosen in chat) | resolved |
| Q-03 | Stays Nav border #EBEBEB | neutral-02 directly / reuse border / new role | Use neutral-02 directly (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 3 variants render | Match Figma sizes and layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Icons render correctly | SVG/raster assets display | Visual inspection | Storybook canvas |
| onSearch callback fires | Console log or action | Storybook play function | ai:verify |

Required commands: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Q-01 → A: Navigation (chosen in chat)
- Q-02 → A: Use as <img> (chosen in chat)
- Q-03 → A: Use neutral-02 directly (chosen in chat)
- All questions resolved, facts complete
