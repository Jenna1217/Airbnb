// ds-page-plan: docs/plans/pages/StayDetails.md b87539187ea9860222bc7a3da94d7060b1ba563a7b516fce11135b78383feec1
import { useState, useEffect } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Text } from "@/components/Text";
import { Navigation } from "@/components/Navigation";
import "./StayDetailsPage.css";

export default function StayDetailsPage() {
  const [saved, setSaved] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [guests, setGuests] = useState(2);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [reserved, setReserved] = useState(false);
  const [searchPanelOpen, setSearchPanelOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const toggleSearchPanel = () => {
    setSearchPanelOpen((v) => !v);
    setProfileMenuOpen(false);
  };
  const toggleProfileMenu = () => {
    setProfileMenuOpen((v) => !v);
    setSearchPanelOpen(false);
  };
  const updateDestination = () => {};
  const cycleWeekOption = () => {};
  const decreaseGuests = () => {};
  const increaseGuests = () => {};
  const submitSearch = () => {};
  const toggleSave = () => setSaved((v) => !v);
  const handleShare = () => {};
  const openPhoto1 = () => { setModalIndex(0); setModalOpen(true); };
  const openPhoto2 = () => { setModalIndex(1); setModalOpen(true); };
  const openPhoto3 = () => { setModalIndex(2); setModalOpen(true); };
  const openPhoto4 = () => { setModalIndex(3); setModalOpen(true); };
  const openPhoto5 = () => { setModalIndex(4); setModalOpen(true); };
  const openPhotoModalFirst = () => { setModalIndex(0); setModalOpen(true); };
  const prevPhoto = () => setModalIndex((i) => (i - 1 + 5) % 5);
  const nextPhoto = () => setModalIndex((i) => (i + 1) % 5);
  const closeModal = () => setModalOpen(false);
  const toggleAbout = () => setAboutExpanded((v) => !v);
  const setCheckin = () => {};
  const setCheckout = () => {};
  const cycleGuests = () => setGuests((g) => (g % 4) + 1);
  const handleReserve = () => setReserved(true);

  useEffect(() => {
    if (!modalOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
      if (e.key === "ArrowLeft") setModalIndex((i) => (i - 1 + 5) % 5);
      if (e.key === "ArrowRight") setModalIndex((i) => (i + 1) % 5);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [modalOpen]);

  // Close panels when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".page-StayDetails__search-panel") && !target.closest(".page-StayDetails__search-bar")) {
        setSearchPanelOpen(false);
      }
      if (!target.closest(".page-StayDetails__profile-menu") && !target.closest(".page-StayDetails__header-right button")) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);
  return (<main className="page-StayDetails"><header className="page-StayDetails__header"><Link href="/" className="page-StayDetails__logo" aria-label="Airbnb home"><img src="/assets/airbnb-logo.png" alt="Airbnb" /></Link><div className="page-StayDetails__search-bar"><button className="page-StayDetails__search-field" onClick={updateDestination}><span>Anywhere</span></button><span className="page-StayDetails__search-divider" /><button className="page-StayDetails__search-field" onClick={cycleWeekOption}><span>Any week</span></button><span className="page-StayDetails__search-divider" /><button className="page-StayDetails__search-field page-StayDetails__search-field--muted" onClick={toggleSearchPanel}><span>Add guests</span></button><button className="page-StayDetails__search-btn" onClick={submitSearch} aria-label="Search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg></button></div><div className="page-StayDetails__header-right"><span onClick={() => {}}>Become a Host</span><span className="page-StayDetails__globe-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg></span><button className="page-StayDetails__menu-profile-btn" onClick={toggleProfileMenu}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg><div className="page-StayDetails__profile-avatar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4" /><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" /></svg><span className="page-StayDetails__notification-dot" /></div></button></div></header><section className={`page-StayDetails__search-panel${searchPanelOpen ? " is-open" : ""}`} data-section="search-panel"><Button key="search-where" variant={"secondary"} onClick={updateDestination}>{"Where: destination input"}</Button><Button key="search-when" variant={"secondary"} onClick={cycleWeekOption}>{"Any week"}</Button><Button key="search-guests-minus" variant={"secondary"} onClick={decreaseGuests}>{"−"}</Button><Button key="search-guests-plus" variant={"secondary"} onClick={increaseGuests}>{"+"}</Button><Button key="search-submit" variant={"primary"} onClick={submitSearch}>{"Search"}</Button></section><section className={`page-StayDetails__profile-menu${profileMenuOpen ? " is-open" : ""}`} data-section="profile-menu"><Text key="menu-signup" as={"span"}>{"Sign up"}</Text><Text key="menu-login" as={"span"}>{"Log in"}</Text><Text key="menu-host" as={"span"}>{"Airbnb your home"}</Text><Text key="menu-help" as={"span"}>{"Help centre"}</Text></section><section className="page-StayDetails__listing-heading" data-section="listing-heading"><Text key="listing-title" as={"h1"}>{"Kalani's guesthouse TAHAA"}</Text><Text key="listing-location" as={"p"} variant={"body-sm"} tone={"secondary"}>{"Gangneung-si, South Korea · ★ 4.98 · Superhost"}</Text><div className="page-StayDetails__listing-actions"><Button key="save-btn" variant={"tertiary"} onClick={toggleSave}>{"♡ Save"}</Button><Button key="share-btn" variant={"tertiary"} onClick={handleShare}>{"↗ Share"}</Button></div></section><section className="page-StayDetails__gallery" data-section="gallery"><Button key="gallery-photo-1" variant={"tertiary"} onClick={openPhoto1}>{"Photo 1: Sunlit dining room with a bamboo plant"}</Button><Button key="gallery-photo-2" variant={"tertiary"} onClick={openPhoto2}>{"Photo 2: Bright entry hall with wood-framed windows"}</Button><Button key="gallery-photo-3" variant={"tertiary"} onClick={openPhoto3}>{"Photo 3: Dining table set for a celebration"}</Button><Button key="gallery-photo-4" variant={"tertiary"} onClick={openPhoto4}>{"Photo 4: Warm wooden dining room"}</Button><Button key="gallery-photo-5" variant={"tertiary"} onClick={openPhoto5}>{"Photo 5: Christmas tree beside a bright window"}</Button><Button key="show-all-photos" variant={"secondary"} onClick={openPhotoModalFirst}>{"Show all photos"}</Button></section><section className="page-StayDetails__photo-modal" data-section="photo-modal"><Text key="modal-photo" as={"span"}>{"Current photo"}</Text><Button key="modal-prev" variant={"secondary"} onClick={prevPhoto}>{"← Previous"}</Button><Button key="modal-next" variant={"secondary"} onClick={nextPhoto}>{"Next →"}</Button><Button key="modal-close" variant={"tertiary"} onClick={closeModal}>{"✕ Close"}</Button></section><section className="page-StayDetails__property-summary" data-section="property-summary"><Text key="property-type" as={"h2"}>{"Entire home in Gangneung-si, South Korea"}</Text><Text key="property-details" as={"p"}>{"4 guests · 2 bedrooms · 2 beds · 2 bathrooms"}</Text></section><section className="page-StayDetails__favourite-card" data-section="favourite-card"><Text key="favourite-badge" as={"span"}>{"✓"}</Text><Text key="favourite-title" as={"span"}>{"Guest favourite"}</Text><Text key="favourite-desc" as={"p"}>{"One of the most loved homes on Airbnb, according to guests"}</Text><Text key="review-score" as={"span"}>{"4.98 ★★★★★"}</Text><Text key="review-count" as={"span"}>{"487 reviews"}</Text></section><section className="page-StayDetails__host" data-section="host"><Text key="host-name" as={"h3"}>{"Hosted by Jiyoon"}</Text><Text key="host-info" as={"p"} tone={"secondary"}>{"Superhost · 5 years hosting"}</Text></section><section className="page-StayDetails__highlights" data-section="highlights"><Text key="highlight-1-title" as={"h3"}>{"Top 5% of homes"}</Text><Text key="highlight-1-desc" as={"p"} tone={"secondary"}>{"This home is highly ranked based on ratings, reviews and reliability."}</Text><Text key="highlight-2-title" as={"h3"}>{"Near Anmok Beach"}</Text><Text key="highlight-2-desc" as={"p"} tone={"secondary"}>{"Enjoy the coast and cafés just a short trip away."}</Text><Text key="highlight-3-title" as={"h3"}>{"Privacy from neighbours"}</Text><Text key="highlight-3-desc" as={"p"} tone={"secondary"}>{"A calm, private space for a relaxing stay."}</Text><Text key="highlight-4-title" as={"h3"}>{"Guests praise the cleanliness"}</Text><Text key="highlight-4-desc" as={"p"} tone={"secondary"}>{"Thoughtful details and a carefully maintained home."}</Text></section><section className="page-StayDetails__about" data-section="about"><Text key="about-title" as={"h2"}>{"About this place"}</Text><Text key="about-text" as={"p"}>{"A peaceful guesthouse designed for slow mornings and easy coastal escapes. Enjoy warm natural materials, a welcoming dining area and thoughtful details throughout the home. Perfect for a small group or family getaway."}</Text><Text key="about-extra" as={"p"}>{"Wake to soft coastal light, make breakfast together, and settle into a home designed for an unhurried stay near the sea."}</Text><Button key="show-more-btn" variant={"tertiary"} onClick={toggleAbout}>{"Show more"}</Button></section><section className="page-StayDetails__sleep" data-section="sleep"><Text key="sleep-title" as={"h2"}>{"Where you'll sleep"}</Text><Text key="bedroom-1" as={"p"}>{"Bedroom 1 — 1 queen bed"}</Text><Text key="bedroom-2" as={"p"}>{"Bedroom 2 — 1 double bed"}</Text></section><section className="page-StayDetails__reservation-card" data-section="reservation-card"><Card variant="reservation" pricePerNight={950} rating={4.98} reviewCount={487} checkIn={checkIn || "Add date"} checkOut={checkOut || "Add date"} guests={guests} priceBreakdown={[{label: "HK$950 × 5 nights", value: 4750}, {label: "Long stay discount", value: -250, isDiscount: true}, {label: "Cleaning fee", value: 300}, {label: "Service fee", value: 95}]} totalPrice={4895} onReserve={handleReserve} onCheckInChange={setCheckIn} onCheckOutChange={setCheckOut} onGuestsChange={setGuests} /><Link href="#" className="page-StayDetails__report-link"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg> Report this listing</Link></section><section className="page-StayDetails__footer" data-section="footer"><Text key="footer-title" as={"h3"}>{"Inspiration for future getaways"}</Text><Text key="footer-categories" as={"p"}>{"Popular · Arts & culture · Beach · Mountains · Outdoors · Things to do · Travel tips"}</Text><Text key="footer-legal" as={"p"}>{"© 2026 Airbnb, Inc. Privacy Terms Sitemap"}</Text></section></main>);
}