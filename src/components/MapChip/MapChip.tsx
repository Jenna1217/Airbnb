import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./MapChip.css";
import heartIcon from "./assets/heart.svg";

export interface MapChipProps extends HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  viewed?: boolean;
  favorited?: boolean;
  onToggle?: () => void;
  onFavorite?: () => void;
  children?: ReactNode;
}

export const MapChip = forwardRef<HTMLDivElement, MapChipProps>(function MapChip(
  { selected = false, viewed = false, favorited = false, onToggle, onFavorite, className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-map-chip",
    selected && "ds-map-chip--selected",
    viewed && "ds-map-chip--viewed",
    favorited && "ds-map-chip--favorited",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle?.();
        }
      }}
      data-testid="ds-map-chip"
      {...rest}
    >
      <span className="ds-map-chip__text">{children}</span>
      {favorited && (
        <button
          type="button"
          className="ds-map-chip__heart"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.();
          }}
          aria-label="Remove from favorites"
          data-testid="ds-map-chip-heart"
        >
          <img src={heartIcon} alt="" width={16} height={16} />
        </button>
      )}
    </div>
  );
});
