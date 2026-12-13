import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./TextInput.css";
import errorIcon from "./assets/error-icon.svg";

export type TextInputSize = "sm" | "md" | "lg";

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: TextInputSize;
  label?: string;
  helperText?: string;
  invalid?: boolean;
  loading?: boolean;
  icon?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { size = "md", label, helperText, invalid = false, loading = false, icon, className, id: idProp, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helpId = `${id}-help`;
  const classes = ["ds-textinput", `ds-textinput--${size}`, invalid && "ds-textinput--invalid", loading && "ds-textinput--loading", className].filter(Boolean).join(" ");
  const described = [describedBy, helperText ? helpId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={classes} data-testid="ds-textinput">
      {label && (
        <label className="ds-textinput__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="ds-textinput__field-wrapper">
        <input
          ref={ref}
          id={id}
          className="ds-textinput__field"
          aria-invalid={invalid || undefined}
          aria-describedby={described}
          disabled={loading || rest.disabled}
          {...rest}
        />
        {loading ? (
          <div className="ds-textinput__loading" aria-label="Loading">
            <span className="ds-textinput__loading-dot" />
            <span className="ds-textinput__loading-dot" />
            <span className="ds-textinput__loading-dot" />
          </div>
        ) : icon ? (
          <div className="ds-textinput__icon">{icon}</div>
        ) : null}
      </div>
      {helperText && (
        <span id={helpId} className={invalid ? "ds-textinput__help ds-textinput__help--invalid" : "ds-textinput__help"}>
          {invalid && <img src={errorIcon} alt="" className="ds-textinput__error-icon" width={16} height={16} />}
          {helperText}
        </span>
      )}
    </div>
  );
});
