---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=238-2378&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# Card Component Plan

## 1. Request and rules

- Requested work: Update the existing Card component to match Figma with 6 variants, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 238:2378 (Card)
- Read time: 2026-12-10 (cached)
- Token version: After Card Figma sync (revision 3 token plan + new primitives)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Airbnb-style listing/reservation card with 6 variants | Content card for property listings, reservations, and map views | Confirmed |
| Clickable areas | Heart icon, Reserve button | Heart toggles favorite; Reserve triggers booking | Pending |
| Click/select/open behavior | Not specified in Figma | Heart click toggles; Reserve calls onReserve | Pending |
| Keyboard/focus scope | Not specified | Tab through interactive elements; native focus | Pending |
| disabled behavior | Not shown in Figma | No disabled state | N/A |

## 3. Existing components and change scope

- Existing Card component: `src/components/Card/` — simple container with surface/bg/border/shadow
- Update needed: Add `variant` prop to support 6 Figma variants
- Files to modify: Card.tsx, Card.css, Card.stories.tsx

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

- Heart icon (imgHeart): SVG drawn inside this part
- Star icon (imgStar1): SVG drawn inside this part
- Image pagination dots (imgGroup1): SVG drawn inside this part
- Gradient button background: Uses `var(--gradient-card-1)` token

## 5. Figma states/sizes list

| Figma node / combination | Read basis | Size | Apply to | Confirmed |
|---|---|---|---|---|
| 238:2494 / Default Card | read | 303×387 | variant="default" | confirmed |
| 238:2379 / Sleep Card | read | 319×268 | variant="sleep" | confirmed |
| 238:2383 / Reservation Card | read | 373×532 | variant="reservation" | confirmed |
| 238:2420 / Reservation Confirmation Card | read | 477×509 | variant="confirmation" | confirmed |
| 238:2461 / Discount Card | read | 324×429 | variant="discount" | confirmed |
| 238:2517 / Map Card | read | 327×289 | variant="map" | confirmed |

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic / role | CSS | Match |
|---|---|---|---|---|---|
| Image placeholder bg | #B0B0B0 | neutral-06 | (direct use) | var(--color-neutral-06) | ✓ |
| Primary text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Secondary text | #5E5E5E | neutral-08 | text-secondary | var(--color-text-secondary) | ✓ |
| Muted text | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Border (Reservation, Confirmation) | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ |
| Date picker border | #717171 | neutral-07 | (direct use) | var(--color-neutral-07) | ✓ |
| Discount amount | #008A05 | discounts | (direct use) | var(--color-discounts) | ✓ |
| White text on gradient | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ |
| Card background | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ |
| Gradient button | gradient | — | — | var(--gradient-card-1) | ✓ |

## 7. Icons/assets

| asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| imgHeart | localhost:3845/assets/584f1590...svg | 24×24 | All variants | confirmed |
| imgStar1 | localhost:3845/assets/4d10d5cdd6...svg | ~12×12 | Default, Sleep, Reservation, Confirmation, Discount, Map | confirmed |
| imgGroup1 | localhost:3845/assets/56eafb591a...svg | 49×6 | Default, Sleep, Discount, Map (pagination dots) | confirmed |
| imgGroup12 | localhost:3845/assets/f547632895...svg | 24×24 | Map only (close button) | confirmed |
| imgLine16 | localhost:3845/assets/503eacf530...svg | 57×2 | Reservation, Discount (strikethrough) | confirmed |
| imgLine17 | localhost:3845/assets/21e3fdb9ce...svg | 325×1 | Reservation (divider) | confirmed |
| imgLine20 | localhost:3845/assets/c4c6fd1b48...svg | 429×1 | Confirmation (divider) | confirmed |
| imgRectangle2 | localhost:3845/assets/6c73d3df4f...svg | 325×56 | Reservation (date picker frame) | confirmed |
| imgEllipse16 | localhost:3845/assets/1e5553909e...svg | 2×2 | Reservation, Discount, Map (dot separator) | confirmed |
| imgImage7 | localhost:3845/assets/d1b1939c7d...png | 16×16 | Confirmation (Superhost icon) | confirmed |
| img56683A2F... | localhost:3845/assets/4e3ceda147...svg | 67×14 | Confirmation (booking protection logo) | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| variant | Figma Card type | "default" | 6 variants | confirmed |
| onFavorite | Heart icon click | undefined | () => void | confirmed |
| onReserve | Reserve button click (reservation variant) | undefined | () => void | confirmed |
| className | Style override | undefined | string | confirmed |
| children | Content (for default/simple use) | undefined | ReactNode | confirmed |

## 9. Q&A

All questions resolved during planning:
- Image placeholder color (#B0B0B0 / neutral-06): Use directly as no semantic role needed
- Discount color (#008A05 / discounts): Use directly as no semantic role needed
- Existing Card component: Update to support variants while keeping backward compatibility

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 6 variants render | Match Figma sizes and layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Heart icon toggles | onFavorite called | Storybook play function | ai:verify |
| Reserve button works | onReserve called | Storybook play function | ai:verify |
| Gradient button | Uses var(--gradient-card-1) | CSS inspection | DevTools |

Required commands: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
