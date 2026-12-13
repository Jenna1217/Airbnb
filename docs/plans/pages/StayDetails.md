---
kind: page
site: StayDetails
revision: 9
status: approved
source_ref: my-docs/specs/plan.md; my-docs/inbox/page-2-detail.md
facts_complete: true
open_questions: 0
---

```page-spec
{
  "title": "Kalani's guesthouse TAHAA · Airbnb",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "82a841973d53f87ad36ecfb259035e3b2b3a15ce61620884a52cb72bdb111319"
    },
    "Button": {
      "codeHash": "c08f05ffb88e39fd5c8a4dc662abe12a530c0549c793f12aa23e825629c0d26a",
      "cssHash": "d0b00eb69004d8d44e1e4a9e4163b675aa6320c5791a55b4deb8b10556cdf233",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "82a841973d53f87ad36ecfb259035e3b2b3a15ce61620884a52cb72bdb111319"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "82a841973d53f87ad36ecfb259035e3b2b3a15ce61620884a52cb72bdb111319"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "docs/plans/pages/Airbnb.md (approved); my-docs/specs/plan.md",
      "responsive": "Desktop-first (1440px); see Airbnb.md plan for full details",
      "sections": [
        {
          "id": "home-placeholder",
          "items": [
            {"id": "home-note", "component": "Text", "props": {"as": "p"}, "children": ["Home page — see Airbnb.md plan and HomePage.tsx"], "states": ["default"]}
          ]
        }
      ],
      "layout": {"root": {}},
      "media": []
    },
    {
      "name": "StayDetails",
      "path": "/stay",
      "title": "Kalani's guesthouse TAHAA · Airbnb",
      "evidence": "my-docs/inbox/page-2-detail.md; my-docs/specs/plan.md",
      "responsive": "Desktop-first (1440px); two-column layout with reservation card on right; single column on mobile",
      "sections": [
        {
          "id": "header",
          "items": [
            {"id": "logo", "component": "Link", "props": {"variant": "default", "href": "/"}, "children": ["Airbnb logo"], "states": ["default"]},
            {"id": "search-pill", "component": "Button", "props": {"variant": "outline"}, "children": ["Anywhere | Any week | Add guests"], "bindings": {"onClick": {"name": "toggleSearchPanel", "purpose": "Open or close the search panel"}}, "states": ["default", "panel-open"]},
            {"id": "become-host", "component": "Text", "props": {"as": "span"}, "children": ["Become a Host"], "states": ["default"]},
            {"id": "language-btn", "component": "Text", "props": {"as": "span"}, "children": ["◎"], "states": ["default"]},
            {"id": "profile-btn", "component": "Button", "props": {"variant": "tertiary"}, "children": ["☰ 👤"], "bindings": {"onClick": {"name": "toggleProfileMenu", "purpose": "Toggle profile menu visibility"}}, "states": ["default", "menu-open"]}
          ]
        },
        {
          "id": "search-panel",
          "items": [
            {"id": "search-where", "component": "Button", "props": {"variant": "outline"}, "children": ["Where: destination input"], "bindings": {"onClick": {"name": "updateDestination", "purpose": "Accept and update destination text"}}, "states": ["default"]},
            {"id": "search-when", "component": "Button", "props": {"variant": "outline"}, "children": ["Any week"], "bindings": {"onClick": {"name": "cycleWeekOption", "purpose": "Select Any week, This week, Next week or This month"}}, "states": ["default"]},
            {"id": "search-guests-minus", "component": "Button", "props": {"variant": "outline"}, "children": ["−"], "bindings": {"onClick": {"name": "decreaseGuests", "purpose": "Decrease guest count, minimum 0"}}, "states": ["default"]},
            {"id": "search-guests-plus", "component": "Button", "props": {"variant": "outline"}, "children": ["+"], "bindings": {"onClick": {"name": "increaseGuests", "purpose": "Increase guest count"}}, "states": ["default"]},
            {"id": "search-submit", "component": "Button", "props": {"variant": "primary"}, "children": ["Search"], "bindings": {"onClick": {"name": "submitSearch", "purpose": "Close panel and display selected values in search pill"}}, "states": ["default"]}
          ]
        },
        {
          "id": "profile-menu",
          "items": [
            {"id": "menu-signup", "component": "Text", "props": {"as": "span"}, "children": ["Sign up"], "states": ["default"]},
            {"id": "menu-login", "component": "Text", "props": {"as": "span"}, "children": ["Log in"], "states": ["default"]},
            {"id": "menu-host", "component": "Text", "props": {"as": "span"}, "children": ["Airbnb your home"], "states": ["default"]},
            {"id": "menu-help", "component": "Text", "props": {"as": "span"}, "children": ["Help centre"], "states": ["default"]}
          ]
        },
        {
          "id": "listing-heading",
          "items": [
            {"id": "listing-title", "component": "Text", "props": {"as": "h1"}, "children": ["Kalani's guesthouse TAHAA"], "states": ["default"]},
            {"id": "listing-location", "component": "Text", "props": {"as": "p", "variant": "body-sm", "tone": "secondary"}, "children": ["Gangneung-si, South Korea · ★ 4.98 · Superhost"], "states": ["default"]},
            {"id": "save-btn", "component": "Button", "props": {"variant": "tertiary"}, "children": ["♡ Save"], "bindings": {"onClick": {"name": "toggleSave", "purpose": "Toggle between Save and Saved; change heart icon. State not persisted after reload."}}, "states": ["default", "saved"]},
            {"id": "share-btn", "component": "Button", "props": {"variant": "tertiary"}, "children": ["↗ Share"], "bindings": {"onClick": {"name": "handleShare", "purpose": "Open native sharing when supported; otherwise display share message with Copy link and Close controls"}}, "states": ["default"]}
          ]
        },
        {
          "id": "gallery",
          "items": [
            {"id": "gallery-photo-1", "component": "Button", "props": {"variant": "tertiary"}, "children": ["Photo 1: Sunlit dining room with a bamboo plant"], "bindings": {"onClick": {"name": "openPhoto1", "purpose": "Open selected photo in modal"}}, "states": ["default"]},
            {"id": "gallery-photo-2", "component": "Button", "props": {"variant": "tertiary"}, "children": ["Photo 2: Bright entry hall with wood-framed windows"], "bindings": {"onClick": {"name": "openPhoto2", "purpose": "Open selected photo in modal"}}, "states": ["default"]},
            {"id": "gallery-photo-3", "component": "Button", "props": {"variant": "tertiary"}, "children": ["Photo 3: Dining table set for a celebration"], "bindings": {"onClick": {"name": "openPhoto3", "purpose": "Open selected photo in modal"}}, "states": ["default"]},
            {"id": "gallery-photo-4", "component": "Button", "props": {"variant": "tertiary"}, "children": ["Photo 4: Warm wooden dining room"], "bindings": {"onClick": {"name": "openPhoto4", "purpose": "Open selected photo in modal"}}, "states": ["default"]},
            {"id": "gallery-photo-5", "component": "Button", "props": {"variant": "tertiary"}, "children": ["Photo 5: Christmas tree beside a bright window"], "bindings": {"onClick": {"name": "openPhoto5", "purpose": "Open selected photo in modal"}}, "states": ["default"]},
            {"id": "show-all-photos", "component": "Button", "props": {"variant": "outline"}, "children": ["Show all photos"], "bindings": {"onClick": {"name": "openPhotoModalFirst", "purpose": "Open first photo in modal"}}, "states": ["default"]}
          ]
        },
        {
          "id": "photo-modal",
          "items": [
            {"id": "modal-photo", "component": "Text", "props": {"as": "span"}, "children": ["Current photo"], "states": ["default"]},
            {"id": "modal-prev", "component": "Button", "props": {"variant": "outline"}, "children": ["← Previous"], "bindings": {"onClick": {"name": "prevPhoto", "purpose": "Cycle to previous photo; keyboard left arrow also works"}}, "states": ["default"]},
            {"id": "modal-next", "component": "Button", "props": {"variant": "outline"}, "children": ["Next →"], "bindings": {"onClick": {"name": "nextPhoto", "purpose": "Cycle to next photo; keyboard right arrow also works"}}, "states": ["default"]},
            {"id": "modal-close", "component": "Button", "props": {"variant": "tertiary"}, "children": ["✕ Close"], "bindings": {"onClick": {"name": "closeModal", "purpose": "Close modal; Escape key also works"}}, "states": ["default"]}
          ]
        },
        {
          "id": "property-summary",
          "items": [
            {"id": "property-type", "component": "Text", "props": {"as": "h2"}, "children": ["Entire home in Gangneung-si, South Korea"], "states": ["default"]},
            {"id": "property-details", "component": "Text", "props": {"as": "p"}, "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"], "states": ["default"]}
          ]
        },
        {
          "id": "favourite-card",
          "items": [
            {"id": "favourite-badge", "component": "Text", "props": {"as": "span"}, "children": ["✓"], "states": ["default"]},
            {"id": "favourite-title", "component": "Text", "props": {"as": "span"}, "children": ["Guest favourite"], "states": ["default"]},
            {"id": "favourite-desc", "component": "Text", "props": {"as": "p"}, "children": ["One of the most loved homes on Airbnb, according to guests"], "states": ["default"]},
            {"id": "review-score", "component": "Text", "props": {"as": "span"}, "children": ["4.98 ★★★★★"], "states": ["default"]},
            {"id": "review-count", "component": "Text", "props": {"as": "span"}, "children": ["487 reviews"], "states": ["default"]}
          ]
        },
        {
          "id": "host",
          "items": [
            {"id": "host-name", "component": "Text", "props": {"as": "h3"}, "children": ["Hosted by Jiyoon"], "states": ["default"]},
            {"id": "host-info", "component": "Text", "props": {"as": "p", "tone": "secondary"}, "children": ["Superhost · 5 years hosting"], "states": ["default"]}
          ]
        },
        {
          "id": "highlights",
          "items": [
            {"id": "highlight-1-title", "component": "Text", "props": {"as": "h3"}, "children": ["Top 5% of homes"], "states": ["default"]},
            {"id": "highlight-1-desc", "component": "Text", "props": {"as": "p", "tone": "secondary"}, "children": ["This home is highly ranked based on ratings, reviews and reliability."], "states": ["default"]},
            {"id": "highlight-2-title", "component": "Text", "props": {"as": "h3"}, "children": ["Near Anmok Beach"], "states": ["default"]},
            {"id": "highlight-2-desc", "component": "Text", "props": {"as": "p", "tone": "secondary"}, "children": ["Enjoy the coast and cafés just a short trip away."], "states": ["default"]},
            {"id": "highlight-3-title", "component": "Text", "props": {"as": "h3"}, "children": ["Privacy from neighbours"], "states": ["default"]},
            {"id": "highlight-3-desc", "component": "Text", "props": {"as": "p", "tone": "secondary"}, "children": ["A calm, private space for a relaxing stay."], "states": ["default"]},
            {"id": "highlight-4-title", "component": "Text", "props": {"as": "h3"}, "children": ["Guests praise the cleanliness"], "states": ["default"]},
            {"id": "highlight-4-desc", "component": "Text", "props": {"as": "p", "tone": "secondary"}, "children": ["Thoughtful details and a carefully maintained home."], "states": ["default"]}
          ]
        },
        {
          "id": "about",
          "items": [
            {"id": "about-title", "component": "Text", "props": {"as": "h2"}, "children": ["About this place"], "states": ["default"]},
            {"id": "about-text", "component": "Text", "props": {"as": "p"}, "children": ["A peaceful guesthouse designed for slow mornings and easy coastal escapes. Enjoy warm natural materials, a welcoming dining area and thoughtful details throughout the home. Perfect for a small group or family getaway."], "states": ["default"]},
            {"id": "about-extra", "component": "Text", "props": {"as": "p"}, "children": ["Wake to soft coastal light, make breakfast together, and settle into a home designed for an unhurried stay near the sea."], "states": ["hidden"]},
            {"id": "show-more-btn", "component": "Button", "props": {"variant": "tertiary"}, "children": ["Show more"], "bindings": {"onClick": {"name": "toggleAbout", "purpose": "Reveal or hide additional description text"}}, "states": ["default", "expanded"]}
          ]
        },
        {
          "id": "sleep",
          "items": [
            {"id": "sleep-title", "component": "Text", "props": {"as": "h2"}, "children": ["Where you'll sleep"], "states": ["default"]},
            {"id": "bedroom-1", "component": "Text", "props": {"as": "p"}, "children": ["Bedroom 1 — 1 queen bed"], "states": ["default"]},
            {"id": "bedroom-2", "component": "Text", "props": {"as": "p"}, "children": ["Bedroom 2 — 1 double bed"], "states": ["default"]}
          ]
        },
        {
          "id": "reservation-card",
          "items": [
            {"id": "price", "component": "Text", "props": {"as": "span"}, "children": ["HK$950 / night"], "states": ["default"]},
            {"id": "rating", "component": "Text", "props": {"as": "span"}, "children": ["★ 4.98 · 487 reviews"], "states": ["default"]},
            {"id": "checkin-label", "component": "Text", "props": {"as": "span"}, "children": ["CHECK-IN"], "states": ["default"]},
            {"id": "checkin", "component": "Button", "props": {"variant": "outline"}, "children": ["Date input"], "bindings": {"onClick": {"name": "setCheckin", "purpose": "Accept date selection; no validation or price recalculation"}}, "states": ["default"]},
            {"id": "checkout-label", "component": "Text", "props": {"as": "span"}, "children": ["CHECK-OUT"], "states": ["default"]},
            {"id": "checkout", "component": "Button", "props": {"variant": "outline"}, "children": ["Date input"], "bindings": {"onClick": {"name": "setCheckout", "purpose": "Accept date selection; no validation or price recalculation"}}, "states": ["default"]},
            {"id": "guests-label", "component": "Text", "props": {"as": "span"}, "children": ["GUESTS"], "states": ["default"]},
            {"id": "guests", "component": "Button", "props": {"variant": "outline"}, "children": ["2 guests"], "bindings": {"onClick": {"name": "cycleGuests", "purpose": "Select 1–4 guests; default 2"}}, "states": ["default"]},
            {"id": "reserve-btn", "component": "Button", "props": {"variant": "primary"}, "children": ["Reserve"], "bindings": {"onClick": {"name": "handleReserve", "purpose": "Change message to 'Your stay request has been saved'. Demo only; no real booking, payment or persistent storage."}}, "states": ["default", "reserved"]},
            {"id": "charge-note", "component": "Text", "props": {"as": "p"}, "children": ["You won't be charged yet"], "states": ["default"]},
            {"id": "cost-breakdown", "component": "Text", "props": {"as": "span"}, "children": ["HK$950 × 5 nights = HK$4,750; Long stay discount −HK$250; Cleaning fee HK$300; Service fee HK$95; Total before taxes HK$4,895"], "states": ["default"]},
            {"id": "report", "component": "Text", "props": {"as": "span", "tone": "secondary"}, "children": ["Report this listing"], "states": ["default"]}
          ]
        },
        {
          "id": "footer",
          "items": [
            {"id": "footer-title", "component": "Text", "props": {"as": "h3"}, "children": ["Inspiration for future getaways"], "states": ["default"]},
            {"id": "footer-categories", "component": "Text", "props": {"as": "p"}, "children": ["Popular · Arts & culture · Beach · Mountains · Outdoors · Things to do · Travel tips"], "states": ["default"]},
            {"id": "footer-legal", "component": "Text", "props": {"as": "p"}, "children": ["© 2026 Airbnb, Inc. Privacy Terms Sitemap"], "states": ["default"]}
          ]
        }
      ],
      "layout": {
        "root": {},
        "header": {"display": "flex", "justify-content": "space-between", "align-items": "center"},
        "gallery": {"display": "grid"},
        "sleep": {"display": "grid"}
      },
      "media": []
    }
  ]
}
```

# Stay Details Page Plan

## Page: StayDetails (/stay)

**Tab title:** Kalani's guesthouse TAHAA · Airbnb

### Sections (top to bottom)

1. **Header**
   - Airbnb logo → Link to / (Home page)
   - Search pill ("Anywhere | Any week | Add guests") → opens/closes search panel
   - "Become a Host" → display-only placeholder
   - Language icon (◎) → display-only placeholder
   - Profile button (☰ 👤) → toggles profile menu
   - Search panel: destination input, week selector (Any week / This week / Next week / This month), guest +/− buttons (min 0), Search button closes panel and shows selected values
   - Profile menu: "Sign up", "Log in", "Airbnb your home", "Help centre" → all display-only

2. **Listing heading**
   - h1: "Kalani's guesthouse TAHAA"
   - "Gangneung-si, South Korea · ★ 4.98 · Superhost"
   - "♡ Save" → toggles to "♥ Saved" (not persisted)
   - "↗ Share" → native sharing or share message with Copy link / Close

3. **Photo gallery** (1 large left + 4 grid right)
   - 5 photos (text placeholders — referenced image files not in project)
   - Each photo → opens in modal
   - "Show all photos" → opens first photo in modal
   - Photo modal: prev/next buttons + keyboard arrows, Close button + Escape key

4. **Property summary**
   - "Entire home in Gangneung-si, South Korea"
   - "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"

5. **Guest favourite**
   - "Guest favourite" / "One of the most loved homes on Airbnb, according to guests"
   - "4.98 ★★★★★" / "487 reviews"

6. **Host**
   - "Hosted by Jiyoon" / "Superhost · 5 years hosting"

7. **Highlights** (4 items)
   - "Top 5% of homes" — description
   - "Near Anmok Beach" — description
   - "Privacy from neighbours" — description
   - "Guests praise the cleanliness" — description

8. **About this place**
   - Description text
   - "Show more" → reveals extra text; "Show less" hides it

9. **Where you'll sleep**
   - 2 bedroom cards (24px gap): "Bedroom 1 — 1 queen bed", "Bedroom 2 — 1 double bed"

10. **Reservation card** (right column on desktop)
    - "HK$950 / night" · "★ 4.98 · 487 reviews"
    - CHECK-IN / CHECK-OUT date inputs (no validation)
    - GUESTS selector (1–4, default 2)
    - "Reserve" → "Your stay request has been saved" (demo)
    - "You won't be charged yet"
    - Cost breakdown: HK$950 × 5 nights = HK$4,750; discount −HK$250; cleaning HK$300; service HK$95; total HK$4,895
    - "Report this listing" → display-only

11. **Footer**
    - "Inspiration for future getaways"
    - Category links (display-only)
    - "© 2026 Airbnb, Inc. Privacy Terms Sitemap"

### Layout
- Max width: 1120px
- Page margin: 80px desktop / 24px mobile
- Section gap: 48px
- Card gap: 24px
- Two-column: listing content left + reservation card right (desktop)
- Single column on mobile (≤768px)
- Gallery: one large left + 2×2 grid right
- White background, Airbnb-style pink/red primary, dark headings, muted secondary text

### Components used
- **Text** (starter) — all headings, paragraphs, labels
- **Button** (starter) — Save, Share, Reserve, Show more, search panel controls, photo modal
- **Link** (starter) — logo link to /

### What is left out
- No images (referenced files 29f90.png, 9f828.png, etc. are not in the project)
- No Figma design (no link provided)
- Profile menu items, Become a Host, language icon, Report listing are display-only
- Reservation cost breakdown is static (not dynamic)
- No responsive verification for tablet

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Sections and copy | my-docs/inbox/page-2-detail.md sections 3–4 | All 11 sections with exact words from document | CONFIRMED |
| Components | Catalog: Text (starter), Button (starter), Link (starter) | Used only supported starter parts | CONFIRMED |
| Layout | 80px margin, 48px section gap, 1120px max, 24px card gap | Two-column desktop, single mobile | Student confirmed values |
| Interactions | my-docs/inbox/page-2-detail.md section 4 | Save toggle, share, photo modal, show more, reserve demo | CONFIRMED |
| Images | Referenced files not in project | Text placeholders for all photos | No images available |

| Question ID | Decision needed | Student answer | Status |
|---|---|---|---|
| Q-01 | Page margin | 80px desktop / 24px mobile | answered |
| Q-02 | Section gap | 48px | answered |
| Q-03 | Max content width | 1120px | answered |
| Q-04 | Logo link | Link to / (Home page) | answered |
| Q-05 | Card gap | 24px | answered |
| Q-06 | Become a Host / language icon | Display-only placeholders | answered |
| Q-07 | Profile menu items | Display-only placeholders | answered |
| Q-08 | Report this listing | Display-only placeholder | answered |
