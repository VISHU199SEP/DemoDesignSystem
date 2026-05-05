import * as React from "react";
import "./MainButton.css";

export type MainButtonState = "default" | "hover" | "selected" | "pressed";

export interface MainButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  label?: string;
  state?: MainButtonState;
}

export const MainButton = React.forwardRef<HTMLButtonElement, MainButtonProps>(
  ({ label = "Button Text", state = "default", className, ...rest }, ref) => {
    const classes = ["ds-main-button", className].filter(Boolean).join(" ");
    return (
      <button
        ref={ref}
        type="button"
        className={classes}
        data-state={state}
        data-node-id="23:2"
        {...rest}
      >
        {label}
      </button>
    );
  }
);

MainButton.displayName = "MainButton";

export default MainButton;
