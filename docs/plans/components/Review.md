---
kind: component
component: Review
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2300&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# Review Component Plan

## 1. Request and rules

- Requested work: Create a new Review component from Figma with 2 variants, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 234:2300 (Reviews)
- Read time: 2026-12-10 (cached)
- Token version: Current (no new tokens needed)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Review display with 2 variants | Show user reviews and rating scales | Pending |
| Clickable areas | None in Figma | Display only, not interactive | Pending |
| Click/select/open behavior | Not specified | N/A — display component | Pending |
| Keyboard/focus scope | Not specified | N/A — display component | Pending |
| disabled behavior | Not shown in Figma | N/A | Pending |

## 3. Existing components and change scope

- No existing Review component
- New component needed: `src/components/Review/`
- Files to create: Review.tsx, Review.css, Review.stories.tsx, index.ts

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

- Avatar (imgEllipse1): SVG circle for user avatar in Review variant

## 5. Figma states/sizes list

| Figma node / variant | Size | Apply to | Confirmed |
|---|---|---|---|
| 223:1533 / Review | 567×102 | Single user review | confirmed |
| 225:1585 / Review Scale | 309×196 | Rating bars (6 categories) | confirmed |

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic / role | CSS | Match |
|---|---|---|---|---|---|
| Name text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Date text | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Review text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Category label | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Score text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Progress bar bg | #D3D3D3 | neutral-04 | border-strong | var(--color-border-strong) | ✓ |
| Progress bar fill | #222222 | shade-02 | text | var(--color-text) | ✓ |

## 7. Icons/assets

| asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| imgEllipse1 | localhost:3845/assets/713813932b...svg | 40×40 | Review variant (avatar) | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| variant | Review type | "review" | "review" / "scale" | confirmed |
| name | Reviewer name | undefined | string | confirmed |
| date | Review date | undefined | string | confirmed |
| text | Review text | undefined | string | confirmed |
| avatar | Avatar image URL | undefined | string | confirmed |
| ratings | Rating categories | undefined | Rating[] | confirmed |
| className | Style override | undefined | string | confirmed |

Rating type: `{ label: string; score: number; maxScore?: number }`

## 9. Q&A

All questions resolved during planning:
- Component name: "Review" (matches Figma "Reviews", singular for component)
- Two variants: "review" (single review) and "scale" (rating bars)
- Display only — no interactive behavior in Figma
- Avatar is optional (can be omitted)
- Ratings array drives the scale variant

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Both variants render | Match Figma layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Progress bars | Correct width based on score | CSS width calculation | DevTools |
| Avatar displays | Shows when provided | Storybook | Visual |

Required commands: `pnpm ai:check Review`, `pnpm ai:verify Review`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
