# Plan

## Design system (Storybook)

### Brand

- Figma file: none (using screenshot and React code as references)
- Mood words: welcoming, modern, travel-focused

### Token intent

- Main action: pink/red (Airbnb-style primary action color)
- Text: dark headings, muted secondary text
- Notes from the documents: Use existing kit tokens for fonts, colours and spacing; exact token values are not provided. Do not invent spacing values or responsive breakpoints without confirmation.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Header navigation | FR-001 |
| Button | All buttons (Search, Subscribe, See all stays, Explore more, etc.) | FR-001, FR-004, FR-005, FR-006 |
| Card | Stay cards, category cards, destination tiles | FR-001, FR-002, FR-005, FR-006 |
| TextInput | Search destination input, email input | FR-004, FR-007 |
| Dropdown | Guest selector popover | FR-004 |
| Review | Rating display on stay cards | FR-001 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Airbnb · Home (proposed) | discovering stays, browsing travel categories and destinations, and entering travel search preferences | Story 1, 2, 4, 5, 6 / FR-001, FR-003, FR-004, FR-005, FR-006 |
| StayDetails | /stay | Kalani's guesthouse TAHAA · Airbnb | Showing property photos, accommodation information, guest ratings, bedroom details and a demo reservation form | Story 3 / FR-002 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation, Button | Airbnb logo; "Home", "Stays", "Experiences", "Online Experiences"; "Become a Host"; language icon; menu and profile with notification dot. Profile menu: "Log in", "Sign up", "Help Centre". |
| Hero | TextInput, Button | Background image; heading "Find your next getaway"; subtitle "Stays, experiences and more — all in one place."; search bar with "Search destinations", placeholder "Where do you want to go?", "Check in", "Check out", "Guests" (initially 1 guest), search icon button. |
| Categories | Card | "Stays" / "Homes, apartments and more"; "Experiences" / "Activities led by locals"; "Online Experiences" / "Learn, create and more"; "Unique stays" / "Treehouses, castles and more". |
| Stays | Card, Review | Heading "Stays in your area"; "See all stays" button; four property cards with photograph, heart, title, rating, location and nightly price. |
| Inspiration | Card, Button | Heading "Inspiration for your next trip"; "Explore more" button; four destination photo tiles with dark overlay, destination name and "See more →". |
| Footer | Button, TextInput | Airbnb logo; "Belong anywhere"; social icons; Support/Company/More columns; Newsletter: "Get the latest from Airbnb", "Discover new places, get travel inspiration and more.", "Your email address", "Subscribe"; Legal: "© 2026 Airbnb, Inc. All rights reserved.", "Terms", "Privacy", "Sitemap", "◎ English (HK$)". |

#### StayDetails (/stay)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation | Same as Home page header |
| Listing heading | Button | "Kalani's guesthouse TAHAA"; "Gangneung-si, South Korea · ★ 4.98 · Superhost"; "Save" and "Share" buttons. |
| Photo gallery | Card | One large image on the left and four smaller images in a 2×2 grid on the right; "Show all photos" button. |
| Property summary | - | "Entire home in Gangneung-si, South Korea"; "4 guests · 2 bedrooms · 2 beds · 2 bathrooms". |
| Guest favourite | - | "Guest favourite"; "One of the most loved homes on Airbnb, according to guests"; "4.98 ★★★★★"; "487 reviews". |
| Host | - | "Hosted by Jiyoon"; "Superhost · 5 years hosting". |
| Highlights | - | "Top 5% of homes" — "This home is highly ranked based on ratings, reviews and reliability."; "Near Anmok Beach" — "Enjoy the coast and cafés just a short trip away."; "Privacy from neighbours" — "A calm, private space for a relaxing stay."; "Guests praise the cleanliness" — "Thoughtful details and a carefully maintained home." |
| About this place | Button | "A peaceful guesthouse designed for slow mornings and easy coastal escapes. Enjoy warm natural materials, a welcoming dining area and thoughtful details throughout the home. Perfect for a small group or family getaway." "Show more" button reveals additional text. |
| Where you'll sleep | Card | Two bedroom cards with photos, bedroom names and bed types. |
| Reservation card | Button, TextInput | Right-hand column; "HK$950 / night"; "★ 4.98"; "487 reviews"; "CHECK-IN", "CHECK-OUT", "GUESTS"; "Reserve" button; "You won't be charged yet"; cost breakdown; "Report this listing". |
| Footer | Button, TextInput | Same as Home page footer |

### Data and actions

- Header, logo: links to / (Home page)
- Header, navigation: changes active item; Stays/Experiences/Online Experiences scroll to categories; Home changes active item only
- Header, Become a Host (Stay details): display-only placeholder
- Header, language: display-only placeholder
- Header, menu and profile: toggle profile menu (Stay details: display-only placeholders for menu items)
- Profile menu, Log in (Stay details): display-only placeholder
- Profile menu, Sign up (Stay details): display-only placeholder
- Profile menu, Help Centre (Stay details): display-only placeholder
- Hero, destination: accepts typed text
- Hero, dates: native date inputs; check-out minimum is selected check-in date
- Hero, Guests: toggles popover with minus/plus controls; range 1–16, default 1
- Hero, Search: closes guest popover, displays "Showing stays for [number] guest(s) in [destination].", scrolls to stays; does not filter results
- Notification: click to dismiss
- Categories, each card: displays "[category] selected.", scrolls to stays; no filtering
- Stays, See all stays: displays "All nearby stays are now visible."
- Stays, heart: toggles favorite state and icon; not persisted after reload
- Stays, property card: display only (do not link to /stay)
- Inspiration, Explore more: displays "More destinations are coming soon."
- Inspiration, destination tile: fills destination input, displays "[destination] added to your search.", scrolls to top
- Footer, social buttons: display-only placeholders
- Footer, Support/Company/More buttons: display-only placeholders
- Footer, email input: accepts email with native validation
- Footer, Subscribe: displays "Thanks — travel inspiration is headed to [email]." or "Enter your email address to subscribe." (demo)
- Footer, legal text: display only
- Listing heading, Save: toggles between Save/Saved and heart icon; not persisted
- Listing heading, Share: opens native sharing or displays share message with Copy link/Close
- Gallery, individual photo: opens photo in modal
- Gallery, Show all photos: opens first photo in modal
- Photo modal, previous/next: cycles through photos; keyboard left/right arrows work
- Photo modal, Close/Escape: closes modal
- About this place, Show more: reveals additional text; Show less hides it
- Reservation card, Check-in/Check-out: accept date selections; no validation or price recalculation
- Reservation card, Guests: selects 1–4 guests; default 2
- Reservation card, Reserve: changes message to "Your stay request has been saved" (demo)
- Reservation card, cost breakdown: displays fixed five-night example; not dynamic
- Report this listing: display-only placeholder
