// ds-page-plan: docs/plans/pages/StayDetails.md b87539187ea9860222bc7a3da94d7060b1ba563a7b516fce11135b78383feec1
import { useState, useMemo, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Link } from "@/components/Link";
import { Text } from "@/components/Text";
import { Tile } from "@/components/Tile";
import "./HomePage.css";

export default function HomePage() {
  const assets = "/assets";

  const stays = [
    { title: "Modern apartment in Central", meta: "★ 4.9 (320) · Hong Kong", price: "HK$712 / night", image: `${assets}/stay-central.png` },
    { title: "Cozy studio in Sheung Wan", meta: "★ 4.8 (210) · Hong Kong", price: "HK$620 / night", image: `${assets}/stay-sheung-wan.jpg` },
    { title: "Seaview villa in Sai Kung", meta: "★ 4.9 (180) · Hong Kong", price: "HK$1,280 / night", image: `${assets}/stay-sai-kung.jpg` },
    { title: "Minimalist loft in Wan Chai", meta: "★ 4.8 (95) · Hong Kong", price: "HK$698 / night", image: `${assets}/stay-wan-chai.png` },
  ];

  const destinations = [
    { name: "Hong Kong", image: `${assets}/destination-hong-kong.png` },
    { name: "Japan", image: `${assets}/destination-japan.jpg` },
    { name: "Thailand", image: `${assets}/destination-thailand.jpg` },
    { name: "Europe", image: `${assets}/destination-europe.jpg` },
  ];

  const categories = [
    { icon: "⌂", title: "Stays", detail: "Homes, apartments and more" },
    { icon: "♧", title: "Experiences", detail: "Activities led by locals" },
    { icon: "♨", title: "Online Experiences", detail: "Learn, create and more" },
    { icon: "♧", title: "Unique stays", detail: "Treehouses, castles and more" },
  ];

  const footerColumns = [
    { title: "Support", links: ["Help Centre", "Safety information", "Cancellation options", "Our COVID-19 response"] },
    { title: "Company", links: ["About us", "Careers", "Newsroom", "Investors"] },
    { title: "More", links: ["Gift cards", "Airbnb your home", "Host an experience", "Travel credits"] },
  ];

  const icons = {
    search: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    calendar: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>,
    guest: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    globe: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    menu: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
    user: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    heart: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
    heartFilled: <svg width="24" height="24" viewBox="0 0 24 24" fill="#ff385c" stroke="#ff385c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
    chevron: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>,
    stays: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    experiences: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>,
    online: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>,
    unique: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
    instagram: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    facebook: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    twitter: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>,
  };

  const Icon = ({ name, className = "" }: { name: string; className?: string }) => (
    <span className={className} aria-hidden="true">{icons[name as keyof typeof icons] || null}</span>
  );

  const [activeNav, setActiveNav] = useState("Home");
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [guestOpen, setGuestOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");

  const searchSummary = useMemo(() => {
    const place = destination.trim() || "anywhere";
    return `${guests} guest${guests === 1 ? "" : "s"} in ${place}`;
  }, [destination, guests]);

  const runSearch = (event: FormEvent) => {
    event.preventDefault();
    setGuestOpen(false);
    setNotice(`Showing stays for ${searchSummary}.`);
    document.querySelector("#stays")?.scrollIntoView({ behavior: "smooth" });
  };

  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    setNotice(email ? `Thanks — travel inspiration is headed to ${email}.` : "Enter your email address to subscribe.");
  };

  const toggleFavorite = (index: number) => {
    setFavorites((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Airbnb home">
          <img src={`${assets}/airbnb-logo.png`} alt="Airbnb" />
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {["Home", "Stays", "Experiences", "Online Experiences"].map((item) => (
            <button
              className={activeNav === item ? "active" : ""}
              key={item}
              onClick={() => {
                setActiveNav(item);
                if (item !== "Home") document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="host-link" onClick={() => setNotice("Host onboarding is ready to begin.")}>
            Become a Host
          </button>
          <button className="icon-button" aria-label="Choose language">
            <Icon name="globe" />
          </button>
          <button className="icon-button" aria-label="Open menu" onClick={() => setMenuOpen((value) => !value)}>
            <Icon name="menu" />
          </button>
          <button className="profile-button" aria-label="Profile" onClick={() => setMenuOpen((value) => !value)}>
            <Icon name="user" />
            <span className="profile-dot" />
          </button>
          {menuOpen && (
            <div className="profile-menu">
              <button onClick={() => setNotice("Welcome back. Sign in is not required for this demo.")}>Log in</button>
              <button onClick={() => setNotice("Account creation is ready to begin.")}>Sign up</button>
              <button onClick={() => setNotice("Help Centre selected.")}>Help Centre</button>
            </div>
          )}
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-image" src={`${assets}/hero-villa.png`} alt="Modern seaside villa with palm trees" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <h1 id="hero-title">Find your next<br />getaway</h1>
            <p>Stays, experiences and more — all in one place.</p>
          </div>

          <form className="search-panel" onSubmit={runSearch}>
            <label className="search-field destination-field">
              <Icon name="search" className="field-icon" />
              <span>
                <span className="field-title">Search destinations</span>
                <input
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder="Where do you want to go?"
                  aria-label="Destination"
                />
              </span>
            </label>
            <div className="field-divider" />
            <label className="search-field compact-field">
              <Icon name="calendar" className="field-icon" />
              <span>
                <span className="field-title">Check in</span>
                <input type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} aria-label="Check in" />
              </span>
            </label>
            <div className="field-divider" />
            <label className="search-field compact-field">
              <Icon name="calendar" className="field-icon" />
              <span>
                <span className="field-title">Check out</span>
                <input type="date" min={checkIn} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} aria-label="Check out" />
              </span>
            </label>
            <div className="field-divider" />
            <div className="guest-wrap">
              <button className="search-field guest-field" type="button" onClick={() => setGuestOpen((value) => !value)}>
                <Icon name="guest" className="field-icon" />
                <span>
                  <span className="field-title">Guests</span>
                  <span className="field-value">{guests} guest{guests === 1 ? "" : "s"}</span>
                </span>
              </button>
              {guestOpen && (
                <div className="guest-popover">
                  <div>
                    <strong>Guests</strong>
                    <small>Ages 2 or above</small>
                  </div>
                  <button type="button" aria-label="Remove guest" onClick={() => setGuests((value) => Math.max(1, value - 1))}>−</button>
                  <span>{guests}</span>
                  <button type="button" aria-label="Add guest" onClick={() => setGuests((value) => Math.min(16, value + 1))}>+</button>
                </div>
              )}
            </div>
            <button className="search-submit" aria-label="Search">
              <Icon name="search" className="search-glass-icon" />
            </button>
          </form>
        </section>

        {notice && (
          <button className="notice" onClick={() => setNotice("")} aria-label="Dismiss notification">
            {notice}<span>×</span>
          </button>
        )}

        <section className="content-section category-grid" id="categories" aria-label="Browse categories">
          {categories.map((category) => (
            <button className="category-card" key={category.title} onClick={() => {
              setNotice(`${category.title} selected.`);
              document.querySelector("#stays")?.scrollIntoView({ behavior: "smooth" });
            }}>
              <span className="category-icon">{category.icon}</span>
              <span className="category-copy">
                <strong>{category.title}</strong>
                <small>{category.detail}</small>
              </span>
              <span className="chevron">›</span>
            </button>
          ))}
        </section>

        <section className="content-section" id="stays">
          <div className="section-heading">
            <h2>Stays in your area</h2>
            <button onClick={() => setNotice("All nearby stays are now visible.")}>See all stays</button>
          </div>
          <div className="stay-grid">
            {stays.map((stay, index) => (
              <Link key={stay.title} href="/stay" className="stay-card-link">
                <article className="stay-card">
                  <div className="stay-image-wrap">
                    <img src={stay.image} alt={stay.title} />
                    <button
                      className={`heart-button ${favorites.includes(index) ? "selected" : ""}`}
                      aria-label={`${favorites.includes(index) ? "Remove" : "Add"} ${stay.title} ${favorites.includes(index) ? "from" : "to"} favorites`}
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(index); }}
                    >
                      <Icon name={favorites.includes(index) ? "64502.svg" : "19d8b.svg"} />
                    </button>
                  </div>
                  <h3>{stay.title}</h3>
                  <p>{stay.meta}</p>
                  <strong>{stay.price}</strong>
                </article>
              </Link>
            ))}
          </div>
        </section>

        <section className="content-section inspiration" id="inspiration">
          <div className="section-heading">
            <h2>Inspiration for your next trip</h2>
            <button onClick={() => setNotice("More destinations are coming soon.")}>Explore more</button>
          </div>
          <div className="destination-grid">
            {destinations.map((destinationItem) => (
              <button className="destination-card" key={destinationItem.name} onClick={() => {
                setDestination(destinationItem.name);
                setNotice(`${destinationItem.name} added to your search.`);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}>
                <img src={destinationItem.image} alt={destinationItem.name} />
                <Icon name="9dfbb.svg" className="destination-overlay" />
                <span>
                  <strong>{destinationItem.name}</strong>
                  <small>See more →</small>
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <Icon name="82346.svg" className="footer-rule" />
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={`${assets}/airbnb-logo.png`} alt="Airbnb" />
            <p>Belong anywhere</p>
            <div className="socials">
              <button aria-label="Instagram">◎</button>
              <button aria-label="Facebook">f</button>
              <button aria-label="X">𝕏</button>
            </div>
          </div>
          {footerColumns.map((column) => (
            <div className="footer-column" key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => <button key={link}>{link}</button>)}
            </div>
          ))}
          <div className="newsletter">
            <h3>Get the latest from Airbnb</h3>
            <p>Discover new places, get travel inspiration and more.</p>
            <form onSubmit={subscribe}>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" aria-label="Email address" />
              <button>Subscribe</button>
            </form>
          </div>
        </div>
        <Icon name="82346.svg" className="footer-rule" />
        <div className="legal">
          <span>© 2026 Airbnb, Inc. All rights reserved.</span>
          <span>Terms&nbsp; Privacy&nbsp; Sitemap&nbsp; ◎ English (HK$)</span>
        </div>
      </footer>
    </div>
  );
}