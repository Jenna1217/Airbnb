---
kind: component
component: PropertyType
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-3911&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# PropertyType Icons Update Plan

## 1. Request and rules

- Requested work: Add property type icons (house, apartment, guesthouse, hotel) to the existing PropertyType component
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 234:3911 (Property Type icons)
- Read time: 2026-12-10 (cached)
- Token version: Current (no new tokens needed)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Property type icon set | Icons for the PropertyType component | Confirmed |
| Clickable areas | N/A | Display only, passed as icon prop | Confirmed |

## 3. Existing components and change scope

- Existing PropertyType: `src/components/PropertyType/` — already has icon prop
- Update: Add icon exports for house, apartment, guesthouse, hotel
- Files to modify: index.ts (add icon exports), PropertyType.stories.tsx (show all icons)
- Files to add: apartment.svg, guesthouse.svg, hotel.svg in assets/

## 4. Icons to add

| Icon | Source | Size | Confirmed |
|---|---|---|---|
| house | localhost:3845/assets/60f0b7e9c7...svg | 32×30 | confirmed (already exists) |
| apartment | localhost:3845/assets/91f9a0f16a...svg | 32×32 | confirmed |
| guesthouse | localhost:3845/assets/ff55ba8f08...svg | 32×32 | confirmed |
| hotel | localhost:3845/assets/b326d06ec3...svg | 32×32 | confirmed |

## 5. Public API

No changes to PropertyType props. Adding icon component exports:
- `PropertyTypeHouseIcon`
- `PropertyTypeApartmentIcon`
- `PropertyTypeGuesthouseIcon`
- `PropertyTypeHotelIcon`

## 6. Q&A

All questions resolved:
- Icons are simple SVG components that can be passed to PropertyType's `icon` prop
- No color changes needed (all use #222222 / text color)

## 7. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 4 icons render | Match Figma | Storybook stories | ai:verify |
| Icons work with PropertyType | Display correctly | Storybook | Visual |

Required commands: `pnpm ai:check PropertyType`, `pnpm typecheck`

## 8. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
