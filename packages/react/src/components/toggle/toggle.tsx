import * as React from "react";
import { cn } from "../../lib/cn";

export interface ToggleProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Nilai terkontrol. */
  pressed?: boolean;
  /** Nilai awal saat tidak terkontrol. */
  defaultPressed?: boolean;
  /** Callback saat status berubah. */
  onPressedChange?: (pressed: boolean) => void;
}

/** Tombol toggle (on/off) bergaya glass. Mendukung mode terkontrol & tak terkontrol. */
export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    { className, pressed: controlled, defaultPressed = false, onPressedChange, onClick, ...props },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultPressed);
    const isPressed = controlled ?? uncontrolled;

    return (
      <button
        ref={ref}
        type="button"
        data-slot="toggle"
        aria-pressed={isPressed}
        data-state={isPressed ? "on" : "off"}
        onClick={(event) => {
          onClick?.(event);
          const next = !isPressed;
          if (controlled === undefined) setUncontrolled(next);
          onPressedChange?.(next);
        }}
        className={cn(
          "inline-flex h-10 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
          isPressed
            ? "k-glass-strong text-content shadow-e1"
            : "bg-transparent text-content-muted hover:bg-surface-glass",
          className,
        )}
        {...props}
      />
    );
  },
);
Toggle.displayName = "Toggle";
