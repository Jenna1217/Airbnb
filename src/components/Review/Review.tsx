import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Review.css";
import defaultAvatar from "./assets/avatar.svg";

export type ReviewVariant = "review" | "scale";

export interface Rating {
  label: string;
  score: number;
  maxScore?: number;
}

export interface ReviewProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ReviewVariant;
  name?: string;
  date?: string;
  text?: string;
  avatar?: string;
  ratings?: Rating[];
}

export const Review = forwardRef<HTMLDivElement, ReviewProps>(function Review(
  { variant = "review", name, date, text, avatar, ratings = [], className, ...rest },
  ref,
) {
  const classes = ["ds-review", `ds-review--${variant}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-review" {...rest}>
      {variant === "review" && (
        <>
          <div className="ds-review__header">
            <img
              src={avatar || defaultAvatar}
              alt={name ? `${name}'s avatar` : "User avatar"}
              className="ds-review__avatar"
              width={40}
              height={40}
            />
            <div className="ds-review__meta">
              {name && <p className="ds-review__name">{name}</p>}
              {date && <p className="ds-review__date">{date}</p>}
            </div>
          </div>
          {text && <p className="ds-review__text">{text}</p>}
        </>
      )}
      {variant === "scale" && (
        <div className="ds-review__ratings">
          {ratings.map((rating, i) => {
            const max = rating.maxScore ?? 5;
            const percent = (rating.score / max) * 100;
            return (
              <div key={i} className="ds-review__rating-row">
                <span className="ds-review__rating-label">{rating.label}</span>
                <div className="ds-review__rating-bar-group">
                  <div className="ds-review__rating-bar">
                    <div className="ds-review__rating-bar-bg" />
                    <div className="ds-review__rating-bar-fill" style={{ width: `${percent}%` }} />
                  </div>
                  <span className="ds-review__rating-score">{rating.score}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
});
