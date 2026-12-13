---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=238-2153&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# Button Component Plan

## 1. Request and rules

- Requested work: Update Button component to match Figma design for all 4 variants (primary, secondary, outline, tertiary)
- Figma files/nodes:
  - Primary: 238:2153
  - Secondary: 238:2188
  - Outline: 238:2256
  - Tertiary: 238:2309
- Read time: 2026-12-11 (cached)
- Token version: Current (gradient tokens added)
- Constraint: Only update variant="primary" styling; keep other variants, props, and stories as they are

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Button with 4 variants and multiple states | Standard action button | Confirmed |
| Clickable areas | Entire button | Click triggers onClick | Confirmed |
| Click/select/open behavior | Not specified | Standard button click | Confirmed |
| Keyboard/focus scope | Not specified | Tab to focus; Enter/Space to click | Confirmed |
| disabled behavior | Disabled state shown | Standard disabled styling | Confirmed |

## 3. Existing components and change scope

- Existing Button: `src/components/Button/` — has primary/secondary/outline/tertiary variants
- Update needed: Update primary variant styling to match Figma (gradients, states, loading)
- Files to modify: Button.tsx, Button.css, Button.stories.tsx

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

- Loading ellipses (imgEllipses): SVG loading indicator (36×8)

## 5. Figma states/sizes list

### Primary Button (12 variants)
| State | Size | Dimensions | Apply to | Confirmed |
|---|---|---|---|---|
| Default | Full Width | 520×47 | Default state | confirmed |
| Default | Small | 91×48 | Small size | confirmed |
| Hover | Full Width | 520×47 | Hover state (CSS :hover) | confirmed |
| Hover | Small | 91×48 | Hover state (CSS :hover) | confirmed |
| Pressed | Full Width | 488×47 | Pressed state (CSS :active) | confirmed |
| Pressed | Small | 91×48 | Pressed state (CSS :active) | confirmed |
| Focus | Full Width | 528×55 | Focus state (CSS :focus-visible) | confirmed |
| Focus | Small | 99×56 | Focus state (CSS :focus-visible) | confirmed |
| Disabled | Full Width | 520×47 | Disabled state | confirmed |
| Disabled | Small | 91×48 | Disabled state | confirmed |
| Loading | Full Width | 520×47 | Loading state | confirmed |
| Loading | Small | 84×48 | Loading state | confirmed |

### Secondary, Outline, Tertiary Buttons
- Same state structure as Primary (Default, Hover, Pressed, Focus, Disabled, Loading)
- Same size structure (Full Width, Small)
- Colors differ per variant (see color mapping below)

## 6. Color/alpha/token mapping

### Primary Button
| Element / state | Figma value | primitive | CSS | Match |
|---|---|---|---|---|
| Default bg (Full Width) | gradient | — | var(--gradient-primary-buttons-5) | ✓ |
| Default bg (Small) | gradient | — | var(--gradient-primary-buttons-6) | ✓ |
| Hover bg (Full Width) | gradient | — | var(--gradient-primary-buttons-1) | ✓ |
| Hover bg (Small) | gradient | — | var(--gradient-primary-buttons-2) | ✓ |
| Pressed bg (Full Width) | gradient | — | var(--gradient-primary-buttons-3) | ✓ |
| Pressed bg (Small) | gradient | — | var(--gradient-primary-buttons-4) | ✓ |
| Focus bg | #222222 | shade-02 | var(--color-text) | ✓ |
| Focus border | #D3D3D3 | neutral-04 | var(--color-border-strong) | ✓ |
| Disabled bg | #DDDDDD | neutral-03 | var(--color-border) | ✓ |
| Loading bg | #DDDDDD | neutral-03 | var(--color-border) | ✓ |
| Text | #FFFFFF | shade-01 | var(--color-on-primary) | ✓ |

### Secondary Button
| Element / state | Figma value | primitive | CSS | Match |
|---|---|---|---|---|
| Default bg | #FFFFFF | shade-01 | var(--color-bg) | ✓ |
| Default border | #DDDDDD | neutral-03 | var(--color-border) | ✓ |
| Hover bg | #F7F7F7 | neutral-01 | var(--color-neutral-01) | ✓ |
| Text | #222222 | shade-02 | var(--color-text) | ✓ |

### Outline Button
| Element / state | Figma value | primitive | CSS | Match |
|---|---|---|---|---|
| Default bg | transparent | — | transparent | ✓ |
| Default border | #222222 | shade-02 | var(--color-text) | ✓ |
| Hover bg | #2222220D | shade-02 5% | var(--color-shade-02---5%) | ✓ |
| Text | #222222 | shade-02 | var(--color-text) | ✓ |

### Tertiary Button
| Element / state | Figma value | primitive | CSS | Match |
|---|---|---|---|---|
| Default bg | transparent | — | transparent | ✓ |
| Hover bg | #2222220D | shade-02 5% | var(--color-shade-02---5%) | ✓ |
| Text | link color | link | var(--color-link) | ✓ |

## 7. Icons/assets

| asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| imgEllipses | localhost:3845/assets/5c2779ecc0...svg | 36×8 | Loading state | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| variant | Button style | "primary" | "primary" / "secondary" / "outline" / "tertiary" | confirmed |
| size | Button size | "m" | "l" / "m" / "s" | confirmed |
| loading | Loading state | false | boolean | confirmed (new) |
| hasIcon | Has icon | false | boolean | confirmed |
| disabled | Disabled state | false | boolean | confirmed |
| onClick | Click handler | undefined | () => void | confirmed |
| children | Button content | required | ReactNode | confirmed |
| className | Style override | undefined | string | confirmed |

## 9. Q&A

All questions resolved during planning:
- Loading state: Show ellipses animation, disable button
- Gradient backgrounds: Use var(--gradient-primary-buttons-*) tokens
- Size mapping: "l" = Full Width, "s" = Small, "m" = default
- Focus state: 2px border with gradient background
- Other variants: Keep existing styling, update colors to match Figma

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 4 variants render | Match Figma layout | Storybook stories | ai:verify |
| Gradient backgrounds | Use gradient tokens | CSS inspection | DevTools |
| Loading state | Ellipses animation shows | Storybook | Visual |
| Focus state | Border changes | CSS :focus-visible | DevTools |
| All states work | Hover, pressed, disabled | Storybook | Visual |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
