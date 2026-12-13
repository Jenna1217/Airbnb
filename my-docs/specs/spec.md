# Spec: Airbnb Travel Website

## User stories

### Story 1 — Browse stays (Priority: P1)

As a traveler, I want to see available stays in my area so that I can find accommodation.

Why P1: Core functionality of the website.

Acceptance scenarios:

1. Given the Home page loads, When I scroll to the Stays section, Then I see four property cards with photograph, heart, title, rating, location and nightly price.

### Story 2 — Search for stays (Priority: P1)

As a traveler, I want to enter search preferences so that I can find relevant stays.

Why P1: Primary user interaction.

Acceptance scenarios:

1. Given the Hero search bar, When I enter a destination and click Search, Then I see a notification "Showing stays for [number] guest(s) in [destination]." and the page scrolls to stays.

### Story 3 — View stay details (Priority: P1)

As a traveler, I want to view detailed information about a stay so that I can make a booking decision.

Why P1: Essential for conversion.

Acceptance scenarios:

1. Given a property card on the Home page, When I click it, Then I navigate to the Stay details page (if implemented).

### Story 4 — Save favorites (Priority: P2)

As a traveler, I want to save stays to my favorites so that I can review them later.

Why P2: Enhances user experience.

Acceptance scenarios:

1. Given a stay card, When I click the heart icon, Then the heart toggles between selected and unselected state. State is not persisted after reload.

### Story 5 — Browse categories (Priority: P2)

As a traveler, I want to browse different types of stays and experiences so that I can find what interests me.

Why P2: Discovery feature.

Acceptance scenarios:

1. Given the Categories section, When I click a category card, Then I see a notification "[category] selected." and the page scrolls to stays.

### Story 6 — Get travel inspiration (Priority: P2)

As a traveler, I want to see destination inspiration so that I can plan future trips.

Why P2: Engagement feature.

Acceptance scenarios:

1. Given the Inspiration section, When I click a destination tile, Then the destination is added to the search input and I see a notification "[destination] added to your search."

## Edge cases

- No search results: Search displays notification but does not filter results (demo only)
- Empty destination: Search defaults to "anywhere"
- Guest count: Minimum 1, maximum 16
- Date validation: Check-out minimum is the selected check-in date (native browser validation)
- Favorites not persisted: State resets on page reload

## Functional requirements

- FR-001: The site MUST display a Home page with header, hero, categories, stays, inspiration and footer sections
- FR-002: The site MUST display a Stay details page with photo gallery, listing info, host details, highlights, about, bedrooms and reservation card
- FR-003: Users MUST be able to toggle favorite state on stay cards (demo only, not persisted)
- FR-004: Users MUST be able to enter search preferences (destination, dates, guests) and see a demo notification
- FR-005: Users MUST be able to browse categories and see demo notifications
- FR-006: Users MUST be able to click destination tiles to fill the search input
- FR-007: The site MUST use demo messages for all interactive elements (no real booking, payment, or authentication)
- FR-008: The site MUST preserve the screenshot hierarchy and layout

## Key entities

- Stay: title, meta (rating, review count, location), price, image
- Destination: name, image
- Category: icon, title, detail text
- Listing: name, location, rating, superhost status, guest count, bedroom count, bed count, bathroom count, price per night, photos, host info, highlights, description, bedrooms

## Success criteria

- SC-001: Home page displays all six sections (header, hero, categories, stays, inspiration, footer) with correct copy
- SC-002: Stay details page displays all eleven sections with correct copy
- SC-003: All interactive elements show demo notifications or toggle states as specified
- SC-004: Property cards display correct images, titles, ratings, locations and prices
- SC-005: Search form accepts destination, dates and guests and shows notification on submit

## Clarifications

### Session 2026-12-10

- Q: Header language button handler → A: Display-only placeholder (no handler in code)
- Q: Property card link to /stay → A: Display-only in current code; do not silently link to /stay as the supplied stay details describe a different property
- Q: Footer social buttons handlers → A: Display-only placeholders (no destinations or handlers provided)
- Q: Footer Support/Company/More buttons handlers → A: Display-only placeholders (no destinations or handlers provided)
- Q: Left and right page margin → A: 80px desktop / 24px mobile
- Q: Space between sections → A: 48px
- Q: Space between cards (gap) → A: 24px
- Q: Widest content → A: 1120px
- Q: Tablet and mobile card counts → A: Not specified; follow kit defaults
- Q: Header logo link → A: Link to / (Home page)
- Q: Become a Host and language icon → A: Display-only placeholders
- Q: Profile menu items (Sign up, Log in, Airbnb your home, Help centre) → A: Display-only placeholders
- Q: Report this listing → A: Display-only placeholder
