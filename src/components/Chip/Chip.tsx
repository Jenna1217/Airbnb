import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  selected?: boolean;
  onToggle?: () => void;
  children?: ReactNode;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, onToggle, disabled = false, className, children, ...rest },
  ref,
) {
  const classes = ["ds-chip", selected && "ds-chip--selected", disabled && "ds-chip--disabled", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      aria-pressed={selected}
      disabled={disabled}
      onClick={() => !disabled && onToggle?.()}
      data-testid="ds-chip"
      {...rest}
    >
      {children}
    </button>
  );
});
