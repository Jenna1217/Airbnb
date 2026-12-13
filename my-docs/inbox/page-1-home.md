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

- Home
  - Address: /
  - Tab title: Airbnb · Home (proposed)
  - For: discovering stays, browsing travel categories and destinations, and entering travel search preferences.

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

- Home: none
- Use the supplied homepage screenshot and React code as references. Do not use Figma MCP.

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

**Home**

1. Header: Airbnb logo (airbnb-logo.png); navigation "Home", "Stays", "Experiences", "Online Experiences"; "Become a Host", language icon, menu and profile with notification dot. Profile menu: "Log in", "Sign up", "Help Centre".
2. Hero: background c3f5a.png (modern seaside villa), dark overlay, heading "Find your next getaway", subtitle "Stays, experiences and more — all in one place." One search bar with "Search destinations", placeholder "Where do you want to go?", "Check in", "Check out", "Guests" (initially 1 guest), and search icon button. The screenshot has overlapping duplicate text/search elements; the code defines only one of each. Use the single clean version.
3. Categories: four icon cards with chevrons: "Stays" / "Homes, apartments and more"; "Experiences" / "Activities led by locals"; "Online Experiences" / "Learn, create and more"; "Unique stays" / "Treehouses, castles and more".
4. Stays: heading "Stays in your area", "See all stays" button, four property cards with photograph, heart, title, rating, location and nightly price.
5. Inspiration: heading "Inspiration for your next trip", "Explore more" button, four destination photo tiles with dark overlay, destination name and "See more →".
6. Footer: Airbnb logo, "Belong anywhere", Instagram, Facebook and X icons. Support: "Help Centre", "Safety information", "Cancellation options", "Our COVID-19 response". Company: "About us", "Careers", "Newsroom", "Investors". More: "Gift cards", "Airbnb your home", "Host an experience", "Travel credits". Newsletter: "Get the latest from Airbnb", "Discover new places, get travel inspiration and more.", "Your email address", "Subscribe". Legal: "© 2026 Airbnb, Inc. All rights reserved.", "Terms", "Privacy", "Sitemap", "◎ English (HK$)".

**Things the pages show** (stays, menu items, products…)

<!--
Write each item on one line. The AI uses only these and never makes up items.
Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

EXAMPLE
- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
-->

- Modern apartment in Central · ★ 4.9 (320) · Hong Kong · HK$712 / night · picture a6216.png
- Cozy studio in Sheung Wan · ★ 4.8 (210) · Hong Kong · HK$620 / night · picture 7ebe8.png
- Seaview villa in Sai Kung · ★ 4.9 (180) · Hong Kong · HK$1,280 / night · picture 1fe56.png
- Minimalist loft in Wan Chai · ★ 4.8 (95) · Hong Kong · HK$698 / night · picture a097f.png
- Hong Kong · picture ff322.png
- Japan · picture 13e76.png
- Thailand · picture 35520.png
- Europe · picture 9de75.png
- Logo: airbnb-logo.png
- Hero: c3f5a.png
- Header language: cf815.svg; menu: e7fbe.svg; profile: e3458.svg and e4780.svg
- Search destination: 87fb3.svg; calendar: 88c9b.svg; guest: 2772b.svg and a21d1.svg; search button: 235ec.svg and ecc52.svg
- Heart selected: 64502.svg; unselected: 19d8b.svg
- Destination overlay: 9dfbb.svg; footer divider: 82346.svg
- Asset filenames from the React code (original URL prefix /assets/; place images in my-assets/images if required by the project, and preserve filenames).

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

**Home**

- Header, logo: navigates to #top on the same page.
- Header, navigation: changes the active item; Stays, Experiences and Online Experiences scroll to the categories section. Home changes the active item only.
- Header, Become a Host: displays "Host onboarding is ready to begin." Demo only.
- Header, language: [NEEDS CLARIFICATION] no handler in code.
- Header, menu and profile: toggle the same profile menu.
- Profile menu, Log in: displays "Welcome back. Sign in is not required for this demo."
- Profile menu, Sign up: displays "Account creation is ready to begin."
- Profile menu, Help Centre: displays "Help Centre selected."
- Hero, destination: accepts typed text.
- Hero, dates: native date inputs; check-out minimum is the selected check-in date.
- Hero, Guests: toggles popover showing "Guests", "Ages 2 or above", minus and plus controls; range 1–16, default 1.
- Hero, Search: closes guest popover, displays "Showing stays for [number] guest(s) in [destination]." (defaults to anywhere), and scrolls to stays. Does not actually filter results or use dates in the search.
- Notification: click to dismiss.
- Categories, each card: displays "[category] selected." and scrolls to stays; no filtering.
- Stays, See all stays: displays "All nearby stays are now visible." No additional cards loaded.
- Stays, heart: toggles favourite state and icon independently for each card. Not persisted after reload.
- Stays, property card: display only in current code. [NEEDS CLARIFICATION] whether any card should link to /stay; the supplied stay details describe a different property, so do not silently link them.
- Inspiration, Explore more: displays "More destinations are coming soon."
- Inspiration, destination tile: fills the destination input, displays "[destination] added to your search." and scrolls to top.
- Footer, social buttons: [NEEDS CLARIFICATION] no destinations or handlers provided.
- Footer, Support, Company and More buttons: [NEEDS CLARIFICATION] no destinations or handlers provided.
- Footer, email input: accepts email with native email input validation.
- Footer, Subscribe: displays "Thanks — travel inspiration is headed to [email]." or "Enter your email address to subscribe." Demo only; no email is sent.
- Footer, legal text: display only in current code.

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

- Left and right page margin: [NEEDS CLARIFICATION] exact CSS not supplied.
- Space between sections: [NEEDS CLARIFICATION] exact CSS not supplied.
- Space between cards (gap): [NEEDS CLARIFICATION] exact CSS not supplied.
- Widest content: [NEEDS CLARIFICATION] exact CSS not supplied.
- Cards in one row: four category cards, four stay cards and four destination tiles on desktop, as shown in the screenshot. Tablet and mobile counts: [NEEDS CLARIFICATION].
- Other rules: white background, dark text, pink/red accent, rounded cards and search bar, image-led hero, horizontal desktop navigation, four-column content grids, multi-column footer. Preserve the screenshot hierarchy. Use existing UI Kit components where available: Navigation, Button, Card, TextInput, Dropdown, Chip, PropertyType, Review and Tile. Do not duplicate components or detach Figma instances. Reuse shared coded components and local assets. Use existing kit tokens for fonts, colours and spacing; exact token values are not provided. Use a single hero heading, subtitle and search bar rather than the overlapping duplicates in the screenshot.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.