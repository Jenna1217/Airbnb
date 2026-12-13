---
kind: page-update
page: StayDetails
revision: 1
status: review-required
source_ref: src/components/Navigation/Navigation.tsx
facts_complete: true
open_questions: 0
---

# StayDetails Page - Navigation Integration Plan

## 1. Request and rules

- Requested work: Replace custom header with Navigation component
- Component: Navigation (variant="stays")
- Source: src/components/Navigation/

## 2. Current state

- StayDetailsPage.tsx has a custom header section with:
  - Logo link
  - Search pill button (Anywhere / Any week / Add guests)
  - Right side (Become a Host, language, profile)

## 3. Changes

- Replace custom header with `<Navigation variant="stays" onSearch={handleSearch} />`
- Keep existing search panel functionality
- Navigation's search button triggers search panel toggle

## 4. Verification

- Navigation renders correctly at top of page
- Search button works
- All existing functionality preserved

## 5. Q&A

- No open questions
