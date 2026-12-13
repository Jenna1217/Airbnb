import { forwardRef, useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";
import dotsIcon from "./assets/dots.svg";
import closeIcon from "./assets/close.svg";
import strikethroughIcon from "./assets/strikethrough.svg";
import dividerLgIcon from "./assets/divider-lg.svg";
import dividerXlIcon from "./assets/divider-xl.svg";
import datepickerFrameIcon from "./assets/datepicker-frame.svg";
import dotSepIcon from "./assets/dot-sep.svg";
import superhostIcon from "./assets/superhost.png";
import bookingProtectionIcon from "./assets/booking-protection.svg";

export type CardVariant = "default" | "sleep" | "reservation" | "confirmation" | "discount" | "map";

export interface PriceBreakdownItem {
  label: string;
  value: number;
  isDiscount?: boolean;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  onFavorite?: () => void;
  onReserve?: () => void;
  onClose?: () => void;
  pricePerNight?: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  priceBreakdown?: PriceBreakdownItem[];
  totalPrice?: number;
  onReserveClick?: () => void;
  onCheckInChange?: (value: string) => void;
  onCheckOutChange?: (value: string) => void;
  onGuestsChange?: (value: number) => void;
  children?: ReactNode;
}

function HeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" fill="#222222" fillOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
    </svg>
  );
}

function StarIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.955} viewBox="0 0 13.9913 13.3556" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" fill="#222222"/>
    </svg>
  );
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "default", onFavorite, onReserve, onClose, pricePerNight, originalPrice, rating, reviewCount, checkIn, checkOut, guests, priceBreakdown, totalPrice, onReserveClick, onCheckInChange, onCheckOutChange, onGuestsChange, className, children, ...rest },
  ref,
) {
  const classes = ["ds-card", `ds-card--${variant}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {variant === "default" && <DefaultCard onFavorite={onFavorite} children={children} />}
      {variant === "sleep" && <SleepCard onFavorite={onFavorite} />}
      {variant === "reservation" && <div className="ds-card__reservation-wrapper"><ReservationCard onFavorite={onFavorite} onReserve={onReserve || onReserveClick} pricePerNight={pricePerNight} originalPrice={originalPrice} rating={rating} reviewCount={reviewCount} checkIn={checkIn} checkOut={checkOut} guests={guests} priceBreakdown={priceBreakdown} totalPrice={totalPrice} onCheckInChange={onCheckInChange} onCheckOutChange={onCheckOutChange} onGuestsChange={onGuestsChange} /></div>}
      {variant === "confirmation" && <ConfirmationCard onFavorite={onFavorite} />}
      {variant === "discount" && <DiscountCard onFavorite={onFavorite} />}
      {variant === "map" && <MapCard onFavorite={onFavorite} onClose={onClose} />}
    </div>
  );
});

function DefaultCard({ onFavorite, children }: { onFavorite?: () => void; children?: ReactNode }) {
  return (
    <>
      <div className="ds-card__image">
        <img src={dotsIcon} alt="" className="ds-card__image-dots" />
      </div>
      <button className="ds-card__heart" onClick={onFavorite} aria-label="Add to favorites" data-testid="ds-card-heart">
        <HeartIcon />
      </button>
      <div className="ds-card__info">
        <div className="ds-card__info-text">
          <p className="ds-card__title">Groveland, California</p>
          <p className="ds-card__subtitle">Yosemite National Park</p>
          <p className="ds-card__subtitle">Oct 23 - 28</p>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price">
            <strong>$289</strong> night
          </span>
        </div>
      </div>
      <div className="ds-card__rating">
        <StarIcon />
        <span>4.91</span>
      </div>
      {children}
    </>
  );
}

function SleepCard({ onFavorite }: { onFavorite?: () => void }) {
  return (
    <>
      <div className="ds-card__image ds-card__image--sleep" />
      <button className="ds-card__heart" onClick={onFavorite} aria-label="Add to favorites" data-testid="ds-card-heart">
        <HeartIcon />
      </button>
      <div className="ds-card__sleep-info">
        <p className="ds-card__sleep-title">Bedroom 2</p>
        <p className="ds-card__sleep-subtitle">2 single beds</p>
      </div>
    </>
  );
}

function ReservationCard({
  onFavorite,
  onReserve,
  pricePerNight = 950,
  originalPrice,
  rating = 4.98,
  reviewCount = 487,
  checkIn = "Add date",
  checkOut = "Add date",
  guests = 2,
  priceBreakdown,
  totalPrice,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
}: {
  onFavorite?: () => void;
  onReserve?: () => void;
  pricePerNight?: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  priceBreakdown?: PriceBreakdownItem[];
  totalPrice?: number;
  onCheckInChange?: (value: string) => void;
  onCheckOutChange?: (value: string) => void;
  onGuestsChange?: (value: number) => void;
}) {
  const [guestPopoverOpen, setGuestPopoverOpen] = useState(false);
  const guestsFieldRef = useRef<HTMLDivElement>(null);

  const formatDate = (value: string) => {
    if (!value || value === "Add date") return "Add date";
    const date = new Date(value + "T00:00:00");
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  useEffect(() => {
    if (!guestPopoverOpen) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".ds-card__guests-popover") && !target.closest(".ds-card__guests-field")) {
        setGuestPopoverOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [guestPopoverOpen]);

  const defaultBreakdown: PriceBreakdownItem[] = priceBreakdown || [
    { label: "HK$950 × 5 nights", value: 4750 },
    { label: "Long stay discount", value: -250, isDiscount: true },
    { label: "Cleaning fee", value: 300 },
    { label: "Service fee", value: 95 },
  ];
  const calculatedTotal = totalPrice ?? defaultBreakdown.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="ds-card__reservation">
      {/* Price and Rating Header */}
      <div className="ds-card__reservation-header">
        <div className="ds-card__price-group">
          <span className="ds-card__price-value">HK${pricePerNight}</span>
          <span className="ds-card__price-night"> / night</span>
        </div>
        <div className="ds-card__rating-group">
          <svg className="ds-card__star-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          <span className="ds-card__rating-value">{rating}</span>
          <span className="ds-card__review-count">{reviewCount} reviews</span>
        </div>
      </div>

      {/* Booking Input Group */}
      <div className="ds-card__booking-group">
        <div className="ds-card__booking-field">
          <span className="ds-card__booking-label">CHECK-IN</span>
          <label className="ds-card__booking-value ds-card__date-label">
            {formatDate(checkIn)}
            <input
              className="ds-card__booking-input"
              type="date"
              value={checkIn === "Add date" ? "" : checkIn}
              onChange={(e) => onCheckInChange?.(e.target.value)}
              aria-label="Check-in date"
            />
          </label>
        </div>
        <div className="ds-card__booking-field ds-card__checkout-field">
          <span className="ds-card__booking-label">CHECK-OUT</span>
          <label className="ds-card__booking-value ds-card__date-label">
            {formatDate(checkOut)}
            <input
              className="ds-card__booking-input"
              type="date"
              value={checkOut === "Add date" ? "" : checkOut}
              onChange={(e) => onCheckOutChange?.(e.target.value)}
              min={checkIn === "Add date" ? undefined : checkIn}
              aria-label="Check-out date"
            />
          </label>
        </div>
        <div ref={guestsFieldRef} className="ds-card__booking-field ds-card__guests-field" onClick={() => setGuestPopoverOpen((v) => !v)}>
          <span className="ds-card__booking-label">GUESTS</span>
          <span className="ds-card__booking-value">{guests} guest{guests !== 1 ? "s" : ""}</span>
        </div>
      </div>
      {guestPopoverOpen && guestsFieldRef.current && createPortal(
        <div className="ds-card__guests-popover" style={{
          position: "fixed",
          top: guestsFieldRef.current.getBoundingClientRect().bottom + 8,
          left: guestsFieldRef.current.getBoundingClientRect().left,
          width: guestsFieldRef.current.getBoundingClientRect().width,
        }}>
          <div>
            <strong>Guests</strong>
            <small>Ages 2 or above</small>
          </div>
          <button type="button" aria-label="Remove guest" onClick={(e) => { e.stopPropagation(); onGuestsChange?.(Math.max(1, guests - 1)); }}>−</button>
          <span>{guests}</span>
          <button type="button" aria-label="Add guest" onClick={(e) => { e.stopPropagation(); onGuestsChange?.(Math.min(16, guests + 1)); }}>+</button>
        </div>,
        document.body
      )}

      {/* Reserve Section */}
      <div className="ds-card__reserve-section">
        <button className="ds-card__reserve-btn" type="button" onClick={onReserve} data-testid="ds-card-reserve">
          Reserve
        </button>
      </div>

      {/* Charge Note */}
      <p className="ds-card__charge-note">You won't be charged yet</p>

      {/* Price Breakdown */}
      <div className="ds-card__price-breakdown">
        {defaultBreakdown.map((item, i) => (
          <div key={i} className="ds-card__price-row">
            <span className="ds-card__price-label">{item.label}</span>
            <span className={`ds-card__price-amount${item.isDiscount ? " ds-card__discount-amount" : ""}`}>
              {item.value < 0 ? "−" : ""}HK${Math.abs(item.value).toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      {/* Total Row */}
      <div className="ds-card__total-row">
        <span className="ds-card__total-label">Total before taxes</span>
        <span className="ds-card__total-amount">HK${calculatedTotal.toLocaleString()}</span>
      </div>
    </div>
  );
}

function ConfirmationCard({ onFavorite }: { onFavorite?: () => void }) {
  return (
    <div className="ds-card__confirmation">
      <div className="ds-card__confirmation-image" />
      <div className="ds-card__confirmation-header">
        <p className="ds-card__confirmation-type">Entire cabin</p>
        <p className="ds-card__confirmation-title">Glacier Pines Cabin (New Hot Tub Installed!)</p>
        <div className="ds-card__confirmation-meta">
          <div className="ds-card__rating">
            <StarIcon />
            <span>4.66</span>
          </div>
          <span className="ds-card__subtitle">(110 reviews)</span>
          <img src={dotSepIcon} alt="" width={2} height={2} />
          <div className="ds-card__confirmation-superhost">
            <img src={superhostIcon} alt="" width={16} height={16} />
            <span className="ds-card__subtitle">Superhost</span>
          </div>
        </div>
        <p className="ds-card__confirmation-protection">
          Your booking is protected by{" "}
          <img src={bookingProtectionIcon} alt="Booking protection" height={14} />
        </p>
      </div>
      <img src={dividerXlIcon} alt="" className="ds-card__divider" />
      <div className="ds-card__confirmation-details">
        <p className="ds-card__confirmation-details-title">Price details</p>
        <div className="ds-card__reservation-row">
          <span className="ds-card__reservation-link">500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="ds-card__reservation-row">
          <span className="ds-card__reservation-link">Long stay discount</span>
          <span>$2,500</span>
        </div>
        <div className="ds-card__reservation-row">
          <span className="ds-card__reservation-link">Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="ds-card__reservation-row">
          <span className="ds-card__reservation-link">Service fee</span>
          <span>$0</span>
        </div>
        <img src={dividerXlIcon} alt="" className="ds-card__divider" />
        <div className="ds-card__reservation-row ds-card__reservation-row--total">
          <span>Total (USD)</span>
          <span>$2,400</span>
        </div>
      </div>
    </div>
  );
}

function DiscountCard({ onFavorite }: { onFavorite?: () => void }) {
  return (
    <>
      <div className="ds-card__image ds-card__image--discount" />
      <div className="ds-card__badge">
        <span className="ds-card__badge-text">Superhost</span>
      </div>
      <button className="ds-card__heart ds-card__heart--discount" onClick={onFavorite} aria-label="Add to favorites" data-testid="ds-card-heart">
        <HeartIcon />
      </button>
      <img src={dotsIcon} alt="" className="ds-card__image-dots ds-card__image-dots--discount" />
      <div className="ds-card__info ds-card__info--discount">
        <div className="ds-card__info-text">
          <p className="ds-card__title">Private room in San Francisco</p>
          <p className="ds-card__subtitle">Private Room & Balcony-Connected...</p>
          <p className="ds-card__subtitle">1 queen bed</p>
          <p className="ds-card__subtitle">Oct 23 - 28</p>
        </div>
        <div className="ds-card__price-row ds-card__price-row--discount">
          <div className="ds-card__price-old">
            <span>$289</span>
            <img src={strikethroughIcon} alt="" className="ds-card__price-strikethrough" />
          </div>
          <span className="ds-card__price">
            <strong>$289</strong> night
          </span>
          <img src={dotSepIcon} alt="" width={2} height={2} />
          <span className="ds-card__subtitle">$120 total</span>
        </div>
      </div>
      <div className="ds-card__rating ds-card__rating--discount">
        <StarIcon />
        <span>4.91</span>
        <span>(484)</span>
      </div>
    </>
  );
}

function MapCard({ onFavorite, onClose }: { onFavorite?: () => void; onClose?: () => void }) {
  return (
    <>
      <div className="ds-card__map-image" />
      <button className="ds-card__map-close" onClick={onClose} aria-label="Close" data-testid="ds-card-close">
        <img src={closeIcon} alt="" width={24} height={24} />
      </button>
      <button className="ds-card__heart ds-card__heart--map" onClick={onFavorite} aria-label="Add to favorites" data-testid="ds-card-heart">
        <HeartIcon />
      </button>
      <img src={dotsIcon} alt="" className="ds-card__image-dots ds-card__image-dots--map" />
      <div className="ds-card__map-panel">
        <div className="ds-card__map-info">
          <p className="ds-card__title">Groveland, California</p>
          <div className="ds-card__price-row">
            <span className="ds-card__price">
              <strong>$289</strong> night
            </span>
            <img src={dotSepIcon} alt="" width={2} height={2} />
            <span className="ds-card__subtitle">Apr 17-22</span>
          </div>
        </div>
        <div className="ds-card__rating">
          <StarIcon />
          <span>4.91</span>
        </div>
      </div>
    </>
  );
}