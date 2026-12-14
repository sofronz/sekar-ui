import * as React from "react";
import { cn } from "../../lib/cn";

export interface ToggleButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Nilai terkontrol. */
  pressed?: boolean;
  /** Nilai awal saat tidak terkontrol. */
  defaultPressed?: boolean;
  /** Callback saat status berubah. */
  onPressedChange?: (pressed: boolean) => void;
}

/**
 * Tombol toggle (on/off) bergaya panel. Mendukung mode terkontrol & tak terkontrol.
 *
 * Catatan: ini BUKAN saklar. Untuk kontrol on/off sesuai Figma `Switch`,
 * gunakan komponen `Switch`.
 */
export const ToggleButton = React.forwardRef<HTMLButtonElement, ToggleButtonProps>(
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
        data-slot="toggle-button"
        aria-pressed={isPressed}
        data-state={isPressed ? "on" : "off"}
        onClick={(event) => {
          onClick?.(event);
          const next = !isPressed;
          if (controlled === undefined) setUncontrolled(next);
          onPressedChange?.(next);
        }}
        className={cn(
          "inline-flex h-9 items-center justify-center rounded-md border-2 px-3.5 font-display text-sm font-semibold leading-none transition-[transform,box-shadow,background-color,border-color] duration-150 focus-visible:outline-none focus-visible:shadow-pop-sm",
          isPressed
            ? "border-border-strong bg-accent-soft text-content shadow-pop-sm"
            : "border-transparent bg-transparent text-content-muted hover:bg-surface-alt",
          className,
        )}
        {...props}
      />
    );
  },
);
ToggleButton.displayName = "ToggleButton";

/**
 * @deprecated Gunakan `ToggleButton` (tombol) atau `Switch` (saklar).
 * Alias dipertahankan agar pemakaian lama tidak langsung pecah.
 */
export const Toggle = ToggleButton;
