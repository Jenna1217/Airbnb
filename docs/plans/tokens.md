---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=235-2441&t=ZhZkfje9PCyyA0Dx-4
palette_hash: 7095a4042e6eb9fd82dfa0bd0351ef70fdcf8cda984e8930c4036355ba4d4411
content_hash: 1d2024503a3fe0db9614f6263f0934b6307d8fd26048a1d5d6da1389b13aed0d
open_questions: 0
---
# Color role proposal

Figma file / node / read time:
- File: 53EuPBBgCcryP7deHlJs8u (testing Airbnb UI Kit)
- Node: 235:2441 (Navigation)
- Read: 2026-12-09T19:05

## Available primitives (from Figma)

| Primitive | Value |
|---|---|
| shade-01 | #FFFFFF |
| shade-02 | #222222 |
| neutral-02 | #EBEBEB |
| neutral-03 | #DDDDDD |
| neutral-04 | #D3D3D3 |
| neutral-07 | #717171 |
| neutral-08 | #5E5E5E |
| primary-02 | #FF385C |

<!-- token-mappings:start -->
| Role | Primitive | Imported Figma node | Raw value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 235:2441 | #FFFFFF | Root background is white in all 3 variants |
| surface | shade-01 | 235:2441 | #FFFFFF | Drop-down card and inner surfaces are white |
| surface-raised | shade-01 | 235:2441 | #FFFFFF | Raised search bar / dropdown is white |
| border | neutral-03 | 235:2441 | #DDDDDD | Root border in Main Navigation variant |
| border-strong | neutral-04 | 235:2441 | #D3D3D3 | Border in Expanded Stays Navigation variant |
| text | shade-02 | 235:2441 | #222222 | Primary text — "Anywhere", "Any week" labels |
| text-secondary | neutral-08 | 235:2441 | #5E5E5E | Secondary text — "Add guests" placeholder |
| text-disabled | neutral-07 | 235:2441 | #717171 | Disabled / muted text — Expanded nav sub-labels |
| primary | primary-02 | 235:2441 | #FF385C | Airbnb brand / action color |
| primary-hover | primary-02 | 235:2441 | #FF385C | No darker shade in Figma — reuse primary (AI proposal) |
| primary-active | primary-02 | 235:2441 | #FF385C | No pressed shade in Figma — reuse primary (AI proposal) |
| on-primary | shade-01 | 235:2441 | #FFFFFF | White text on primary background |
| danger | primary-02 | 235:2441 | #FF385C | Same red for error/danger states |
| success | primary-02 | 235:2441 | #FF385C | No green in Figma — reuse primary (AI proposal) |
| warning | neutral-08 | 235:2441 | #5E5E5E | No amber in Figma — reuse dark neutral (AI proposal) |
| info | neutral-07 | 235:2441 | #717171 | No blue in Figma — reuse medium neutral (AI proposal) |
<!-- token-mappings:end -->

## Notes on imperfect mappings

The Figma file has only 8 colors. These roles reuse available primitives because no better match exists:
- **primary-hover / primary-active**: Same as primary (#FF385C) — no darker/pressed shade in Figma
- **success**: Reuses primary red — no green color in Figma
- **warning**: Uses neutral-08 (#5E5E5E) — no amber/yellow in Figma
- **info**: Uses neutral-07 (#717171) — no blue in Figma

Import additional colors from Figma later if available to improve these mappings.

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 6.48:1 | pass |
| text-secondary | surface | 6.48:1 | pass |
| text-secondary | surface-raised | 6.48:1 | pass |
| text-disabled | bg | 4.88:1 | disabled (exempt) |
| text-disabled | surface | 4.88:1 | disabled (exempt) |
| text-disabled | surface-raised | 4.88:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.52:1 | warning |
| on-primary | primary-active | 3.52:1 | warning |
| danger | bg | 3.52:1 | warning |
| danger | surface | 3.52:1 | warning |
| warning | bg | 6.48:1 | pass |
| warning | surface | 6.48:1 | pass |
| success | bg | 3.52:1 | warning |
| success | surface | 3.52:1 | warning |
| info | bg | 4.88:1 | pass |
| info | surface | 4.88:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Map the roles above to the recommended primitives? → A: Use these roles (chosen in chat) (AI proposal, chosen in chat)
- 5 roles (primary-hover, primary-active, success, warning, info) reuse available primitives because the Figma file has no matching colors.
