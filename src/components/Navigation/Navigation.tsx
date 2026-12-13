import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";
import searchIcon from "./assets/search-icon.svg";
import searchIconLg from "./assets/search-icon-lg.svg";
import separator from "./assets/separator.svg";
import separator25 from "./assets/separator-25.svg";
import logo from "./assets/logo.png";

export type NavigationVariant = "main" | "stays" | "expanded-stays";

export interface NavigationProps extends HTMLAttributes<HTMLDivElement> {
  variant?: NavigationVariant;
  onSearch?: () => void;
}

export const Navigation = forwardRef<HTMLDivElement, NavigationProps>(function Navigation(
  { variant = "main", onSearch, className, ...rest },
  ref,
) {
  const classes = ["ds-navigation", `ds-navigation--${variant}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      {variant === "main" && <MainNavigation onSearch={onSearch} />}
      {variant === "stays" && <StaysNavigation onSearch={onSearch} />}
      {variant === "expanded-stays" && <ExpandedStaysNavigation onSearch={onSearch} />}
    </div>
  );
});

function MainNavigation({ onSearch }: { onSearch?: () => void }) {
  return (
    <>
      <div className="ds-navigation__logo">
        <img src={logo} alt="Logo" width={102} height={32} />
      </div>
      <div className="ds-navigation__dropdown">
        <div className="ds-navigation__dropdown-items">
          <span className="ds-navigation__label">Anywhere</span>
          <img src={separator} alt="" className="ds-navigation__separator" width={24} height={1} />
          <span className="ds-navigation__label">Any week</span>
          <img src={separator} alt="" className="ds-navigation__separator" width={24} height={1} />
          <span className="ds-navigation__label-secondary">Add guests</span>
        </div>
        <button className="ds-navigation__search-btn" onClick={onSearch} aria-label="Search">
          <img src={searchIcon} alt="" width={32} height={32} />
        </button>
      </div>
      <div className="ds-navigation__login">
        <span className="ds-navigation__host-link">Become a Host</span>
      </div>
    </>
  );
}

function StaysNavigation({ onSearch }: { onSearch?: () => void }) {
  return (
    <>
      <div className="ds-navigation__stays-items">
        <span className="ds-navigation__label">Anywhere</span>
        <img src={separator} alt="" className="ds-navigation__separator" width={24} height={1} />
        <span className="ds-navigation__label">Any week</span>
        <img src={separator} alt="" className="ds-navigation__separator" width={24} height={1} />
        <span className="ds-navigation__label-secondary">Add guests</span>
      </div>
      <button className="ds-navigation__search-btn" onClick={onSearch} aria-label="Search">
        <img src={searchIcon} alt="" width={32} height={32} />
      </button>
    </>
  );
}

function ExpandedStaysNavigation({ onSearch }: { onSearch?: () => void }) {
  return (
    <>
      <div className="ds-navigation__field ds-navigation__field--where">
        <span className="ds-navigation__field-label">Where</span>
        <span className="ds-navigation__field-placeholder">Search destinations</span>
      </div>
      <img src={separator25} alt="" className="ds-navigation__separator-v" width={1} height={25} />
      <div className="ds-navigation__field">
        <span className="ds-navigation__field-label">Check-in</span>
        <span className="ds-navigation__field-placeholder">Add dates</span>
      </div>
      <img src={separator25} alt="" className="ds-navigation__separator-v" width={1} height={25} />
      <div className="ds-navigation__field">
        <span className="ds-navigation__field-label">Check-out</span>
        <span className="ds-navigation__field-placeholder">Add dates</span>
      </div>
      <img src={separator25} alt="" className="ds-navigation__separator-v" width={1} height={25} />
      <div className="ds-navigation__field">
        <span className="ds-navigation__field-label">Who</span>
        <span className="ds-navigation__field-placeholder">Add guests</span>
      </div>
      <button className="ds-navigation__search-btn ds-navigation__search-btn--lg" onClick={onSearch} aria-label="Search">
        <img src={searchIconLg} alt="" width={48} height={48} />
      </button>
    </>
  );
}
