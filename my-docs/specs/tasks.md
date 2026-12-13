# Tasks

## Build the website

1. Generate specs from inbox files (constitution.md, spec.md, plan.md, tasks.md)
2. Create page plan for Home page (docs/plans/pages/Home.md)
3. Create page plan for StayDetails page (docs/plans/pages/StayDetails.md)
4. Get approval for page plans
5. Run `pnpm ds:page` to generate pages
6. Fill PAGE_SLOT data/events for each page
7. Run `pnpm ai:check-page` for each page
8. Run typecheck, guard and web build
9. Run `pnpm web:compare` if Figma screenshots exist
10. Start `pnpm web:dev` for browser review
