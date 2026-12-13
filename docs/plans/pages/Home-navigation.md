---
kind: page-update
page: Home
revision: 1
status: review-required
source_ref: src/components/Navigation/Navigation.tsx
facts_complete: true
open_questions: 0
---

# Home Page - Navigation Integration Plan

## 1. Request and rules

- Requested work: Replace custom header with Navigation component
- Component: Navigation (variant="main")
- Source: src/components/Navigation/

## 2. Current state

- HomePage.tsx has a custom `<header className="topbar">` with:
  - Logo link
  - Nav buttons (Home, Stays, Experiences, Online Experiences)
  - Header actions (Become a Host, language, menu, profile)

## 3. Changes

- Replace custom header with `<Navigation variant="main" onSearch={handleSearch} />`
- Keep existing search functionality (destination, dates, guests)
- Navigation's search button triggers scroll to stays section

## 4. Verification

- Navigation renders correctly at top of page
- Search button works
- All existing functionality preserved

## 5. Q&A

- No open questions
