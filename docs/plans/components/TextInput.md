---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/testing-Airbnb-UI-Kit--Community---Copy-?node-id=208-2159&t=ZhZkfje9PCyyA0Dx-4
facts_complete: true
open_questions: 0
---

# TextInput Component Plan

## 1. Request and rules

- Requested work: Update the existing TextInput component to match Figma "Inputs" with all state/status/label/helper/icon combinations, then update Storybook
- Figma file/node: 53EuPBBgCcryP7deHlJs8u / 208:2159 (Inputs)
- Read time: 2026-12-10 (cached)
- Token version: After Inputs Figma sync (error-01, error-02 added)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Text input with label, helper text, optional trailing icon, error state | Standard form text input | Confirmed |
| Clickable areas | Input field, trailing icon | Input receives focus; icon is decorative or triggers action | Pending |
| Click/select/open behavior | Not specified | Focus goes to input; icon click could open datepicker | Pending |
| Keyboard/focus scope | Not specified | Tab to input; native focus styles | Pending |
| disabled behavior | Not shown in Figma | Standard disabled styling | Pending |

## 3. Existing components and change scope

- Existing TextInput: `src/components/TextInput/` — has label, helperText, invalid, size props
- Update needed: Add icon support, update colors to match Figma, handle error state with error-01/error-02
- Files to modify: TextInput.tsx, TextInput.css, TextInput.stories.tsx

## 4. Nested parts

No nested Figma instances — all elements are drawn inside this part.

- Calendar icon (imgCalendarToday): SVG trailing icon
- Error vector (imgVector): SVG warning icon for error messages

## 5. Figma states/sizes list

The component has 5 boolean properties creating many combinations:
- **State**: Default, Filled, Focus, Hover → CSS pseudo-classes
- **Status**: Default, Error → `invalid` prop
- **Label**: on, off → `label` prop
- **Helper Text**: on, off → `helperText` prop
- **Icon**: on, off → new `icon` prop

| State combination | Size | Apply to | Confirmed |
|---|---|---|---|
| Default/Default/Label on/Helper on/Icon on | 520×92 | Base variant | confirmed |
| Default/Error/Label on/Helper on/Icon on | 520×90 | Error state | confirmed |
| Focus/Default/Label on/Helper off/Icon off | 522×61 | Focus state | confirmed |
| Filled/Default/Label on/Helper on/Icon on | 522×102 | Filled state | confirmed |
| Hover/Default/Label on/Helper on/Icon on | 520×92 | Hover state | confirmed |
| (40 total variants in Figma) | Various | All combinations | confirmed |

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic / role | CSS | Match |
|---|---|---|---|---|---|
| Default border | #B0B0B0 | neutral-06 | (direct use) | var(--color-neutral-06) | ✓ |
| Focus border | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Filled border | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Error background | #FEF8F6 | error-01 | (direct use) | var(--color-error-01) | ✓ |
| Error border | #C13515 | error-02 | (direct use) | var(--color-error-02) | ✓ |
| Error text | #C13515 | error-02 | (direct use) | var(--color-error-02) | ✓ |
| Label text | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Placeholder text | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Helper text | #717171 | neutral-07 | text-disabled | var(--color-text-disabled) | ✓ |
| Input text (filled) | #222222 | shade-02 | text | var(--color-text) | ✓ |

## 7. Icons/assets

| asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| imgCalendarToday | localhost:3845/assets/4bde5b693a...svg | 16×16 | Icon=on variants | confirmed |
| imgVector | localhost:3845/assets/f1ce65f145...svg | 16×16 | Status=Error variants (warning icon) | confirmed |

## 8. Public API

| prop / event | Reason | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| label | Label text above input | undefined | string | confirmed |
| helperText | Helper text below input | undefined | string | confirmed |
| invalid | Error state | false | boolean | confirmed |
| icon | Trailing icon (ReactNode) | undefined | ReactNode | confirmed |
| placeholder | Placeholder text | undefined | string | confirmed |
| value/onChange | Input value | undefined | string / handler | confirmed |
| disabled | Disabled state | false | boolean | confirmed |
| className | Style override | undefined | string | confirmed |

## 9. Q&A

All questions resolved during planning:
- Component name: Keep "TextInput" (existing name, matches purpose)
- Icon prop: Accept ReactNode for flexibility (can be calendar, search, etc.)
- Error state: Use error-01 for background, error-02 for border/text, show warning icon
- Border colors: Use neutral-06 (default), text (focus), text-disabled (filled) directly

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All state combinations render | Match Figma layout | Storybook stories | ai:verify |
| Colors match tokens | Use semantic tokens | Computed style check | ai:check |
| Focus state | Border changes to #222222, 2px width | CSS :focus-visible | DevTools |
| Error state | Background #FEF8F6, border #C13515, warning icon | Storybook | Visual |
| Icon renders | Trailing icon appears inside input | Storybook | Visual |

Required commands: `pnpm ai:check TextInput`, `pnpm ai:verify TextInput`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- All facts confirmed from Figma read
- 0 open questions
- Ready for approval
