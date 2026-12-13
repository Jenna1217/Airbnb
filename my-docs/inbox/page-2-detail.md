# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
HOW TO USE THIS FILE
1. Put this file in my-docs/inbox/.
2. Write your answers after the colons ( : ) and on the empty lines. One thing per line.
3. Not sure? Leave it empty. The AI will ask you.
4. In the Qwen chat, ask: "Organize my documents into specs."

ANOTHER WAY: ONE FILE PER PAGE
You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.
- Write only the pages that are ready. Delete the empty blocks of the other pages
  (empty lines become questions, and the website waits until no questions are left).
  If the AI asks about other pages, choose "Leave it out for now".
- When the Figma of the next page is ready, copy this file, fill in only that page,
  put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."
  The AI reads only the new or changed files.
- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.
- Use a new page name and address. Don't use one you already have.

The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.
The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).
Don't write real names, phone numbers or passwords. Your site can become public.
-->

## 1. What pages are you building?

<!--
Make 3–4 pages. Change "Page 1" to the page name. Need a 4th page? Copy the 4 lines of a page.

EXAMPLE
- Home
  - Address: /
  - Tab title: Weekend Stays
  - For: showing stays you can book this weekend
- Stay details
  - Address: /stay
  - Tab title: Stay details · Weekend Stays
  - For: showing one stay with its price and rating
-->

- Stay details
  - Address: /stay
  - Tab title: Kalani's guesthouse TAHAA · Airbnb
  - For: Showing property photos, accommodation information, guest ratings, bedroom details and a demo reservation form.

## 2. Do you have a Figma link for each page?

<!--
Paste the link to the WHOLE PAGE FRAME, not to one part.
In Figma: select the page frame → right-click → Copy/Paste as → Copy link to selection.
No link for a page? Write: none

EXAMPLE
- Home: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- Stay details: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- About: none
-->

- Stay details: none

## 3. What sections does each page have?

<!--
Write the sections from top to bottom. Put the EXACT WORDS you want on the page in quotes.

EXAMPLE
Home
1. Header: logo text "Weekend Stays", links "Home" and "About"
2. Hero: big title "Find a quiet weekend", small text "Small stays, two hours from the city.", a search box, a "Dates" button
3. Stay list: 4 stay cards (picture, place, dates, price, rating, heart)
4. Footer: "© 2026 Weekend Stays"
-->

**Stay details**

1. Header: Airbnb logo, search bar with "Anywhere", "Any week", "Add guests", search icon, "Become a Host", language icon and profile menu.
2. Listing heading: "Kalani's guesthouse TAHAA", "Gangneung-si, South Korea · ★ 4.98 · Superhost", "Save" and "Share".
3. Photo gallery: one large image on the left and four smaller images in a 2 × 2 grid on the right, with "Show all photos".
4. Property summary: "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms".
5. Guest favourite: "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.98 ★★★★★", "487 reviews".
6. Host: "Hosted by Jiyoon", "Superhost · 5 years hosting".
7. Highlights: "Top 5% of homes" — "This home is highly ranked based on ratings, reviews and reliability."; "Near Anmok Beach" — "Enjoy the coast and cafés just a short trip away."; "Privacy from neighbours" — "A calm, private space for a relaxing stay."; "Guests praise the cleanliness" — "Thoughtful details and a carefully maintained home."
8. About this place: "A peaceful guesthouse designed for slow mornings and easy coastal escapes. Enjoy warm natural materials, a welcoming dining area and thoughtful details throughout the home. Perfect for a small group or family getaway." Include "Show more".
9. Where you'll sleep: two bedroom cards with photos, bedroom names and bed types.
10. Reservation card: right-hand column beside the listing content. "HK$950 / night", "★ 4.98", "487 reviews", "CHECK-IN", "CHECK-OUT", "GUESTS", "Reserve", "You won't be charged yet". Show the cost breakdown and "Report this listing" below the card.
11. Footer: "Inspiration for future getaways", "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips", "© 2026 Airbnb, Inc. Privacy Terms Sitemap".

**Things the pages show** (stays, menu items, products…)

<!--
Write each item on one line. The AI uses only these and never makes up items.
Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

EXAMPLE
- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
-->

- Kalani's guesthouse TAHAA · Gangneung-si, South Korea · HK$950/night · rating 4.98 · 487 reviews · 4 guests · 2 bedrooms · 2 beds · 2 bathrooms.
- Gallery photo 1: 29f90.png · Sunlit dining room with a bamboo plant.
- Gallery photo 2: 9f828.png · Bright entry hall with wood-framed windows.
- Gallery photo 3: 9917f.png · Dining table set for a celebration.
- Gallery photo 4: 389f5.png · Warm wooden dining room.
- Gallery photo 5: a585f.png · Christmas tree beside a bright window.
- Bedroom 1 · 1 queen bed · c84dd.png.
- Bedroom 2 · 1 double bed · 82c8d.png.
- Host avatar: ca59a.svg.
- Logo: airbnb-logo.png.
- Reservation example: HK$950 × 5 nights = HK$4,750; long stay discount −HK$250; cleaning fee HK$300; service fee HK$95; total before taxes HK$4,895.
- Use the existing asset filenames. Source code references /assets; for the assignment's image import workflow, place the corresponding image files in my-assets/images.

## 4. What does each section do?

<!--
For each thing people can click or type in, write what happens: "section, thing: what it does".
"Nothing, just shows it" is a fine answer. Going to another page is a LINK, not a button.
A demo action only shows a message. Nothing is really booked or sent.

EXAMPLE
Home
- Header, "About" link: goes to /about
- Hero, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."
- Hero, "Dates" button: (left empty on purpose → the AI asks about it)
- Stay list, a stay card: goes to /stay
- Stay list, heart: turns full or empty when clicked. Not saved after the page reloads.
Stay details
- Book, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
-->

**Stay details**

- Header, Airbnb logo: [NEEDS CLARIFICATION] Link to / (homepage) or keep the current placeholder?
- Header, search pill: opens or closes the search panel.
- Search panel, Where: accepts and updates destination text.
- Search panel, When: selects Any week, This week, Next week or This month.
- Search panel, Guests: plus and minus buttons update the guest count, with a minimum of zero.
- Search panel, Search: closes the panel and displays the selected values in the search pill. No actual search results are generated.
- Header, profile button: opens or closes the profile menu.
- Header, Become a Host and language icon: [NEEDS CLARIFICATION] Keep as display-only placeholders or implement separate interactions?
- Profile menu, Sign up, Log in, Airbnb your home and Help centre: [NEEDS CLARIFICATION] Keep as display-only placeholders or add destinations? No handlers exist in the supplied code.
- Listing heading, Save: toggles between Save and Saved and changes the heart icon. State is not saved after reload.
- Listing heading, Share: opens native sharing when supported; otherwise displays a share message with Copy link and Close controls.
- Gallery, individual photo: opens the selected photo in a modal.
- Gallery, Show all photos: opens the first photo in the modal.
- Photo modal, previous and next: cycles through the five photos; keyboard left/right arrows also work.
- Photo modal, Close or Escape: closes the modal.
- Property summary, Guest favourite, Host and Highlights: display information only.
- About this place, Show more: reveals "Wake to soft coastal light, make breakfast together, and settle into a home designed for an unhurried stay near the sea." Show less hides it.
- Bedroom cards: display information only.
- Reservation card, Check-in and Check-out: accept date selections. The supplied code does not validate the date range or recalculate the price.
- Reservation card, Guests: selects 1–4 guests; default is 2 guests.
- Reservation card, Reserve: changes the message to "Your stay request has been saved" in local state. Demo only; no real booking, payment or persistent storage.
- Reservation card, cost breakdown: displays the fixed five-night example; not dynamically calculated from dates or guests.
- Report this listing: [NEEDS CLARIFICATION] Keep as a display-only placeholder or implement a demo report action?
- Footer: displays category and legal text only; no links or tabs are implemented in the supplied code.

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

<!--
Write only the rules you care about. Leave the rest empty: the AI follows your Figma design.
The kit uses spaces in multiples of 4px (like 24px, 64px, 80px). If a value doesn't fit, the AI asks you first.

EXAMPLE
- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone
-->

- Left and right page margin: [NEEDS CLARIFICATION] Exact CSS or Figma measurement required.
- Space between sections: [NEEDS CLARIFICATION] Exact CSS or Figma measurement required.
- Space between cards (gap): [NEEDS CLARIFICATION] Exact CSS or Figma measurement required.
- Widest content: [NEEDS CLARIFICATION] Exact CSS or Figma measurement required.
- Cards in one row: two bedroom cards on desktop; mobile and tablet behavior not verified.
- Other rules: Follow the supplied screenshot. Use a white background, Airbnb-style pink/red primary action, dark headings, muted secondary text, rounded image corners, subtle dividers and a bordered reservation card. Use a five-photo gallery with one large left image and four smaller right images. Keep the main listing information on the left and reservation card on the right on desktop. Reuse existing UI Kit components where available: Navigation, Button, Card, TextInput, Dropdown and Review. Use the original UI Kit tokens for colours and fonts; exact values are not supplied. Do not invent spacing values or responsive breakpoints without confirmation. Do not use Figma MCP.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.