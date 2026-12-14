import * as React from "react";
import { cn } from "../../lib/cn";

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "type"> {
  /** Nilai terkontrol. */
  checked?: boolean;
  /** Nilai awal saat tidak terkontrol. */
  defaultChecked?: boolean;
  /** Callback saat status berubah. */
  onCheckedChange?: (checked: boolean) => void;
}

/**
 * Saklar on/off Sekar (v2 · chunky pixel switch).
 *
 * Ukuran 54×28px, border 2px, thumb 18px. Saat aktif memakai violet +
 * glow. Mendukung keyboard karena memakai `<button role="switch">`.
 */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      checked: controlled,
      defaultChecked = false,
      onCheckedChange,
      onClick,
      disabled,
      ...props
    },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
    const isChecked = controlled ?? uncontrolled;

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        data-slot="switch"
        aria-checked={isChecked}
        data-state={isChecked ? "on" : "off"}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          const next = !isChecked;
          if (controlled === undefined) setUncontrolled(next);
          onCheckedChange?.(next);
        }}
        className={cn(
          "relative inline-flex h-7 w-[54px] shrink-0 items-center rounded-full border-2 border-border-strong p-[3px] shadow-pop-sm transition-[background-color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:shadow-pop-lg disabled:cursor-not-allowed disabled:opacity-50",
          isChecked ? "bg-accent" : "bg-surface-alt",
          className,
        )}
        {...props}
      >
        <span
          aria-hidden
          className={cn(
            "pointer-events-none block h-[18px] w-[18px] rounded-full transition-transform duration-150",
            isChecked ? "translate-x-[26px]" : "translate-x-0",
          )}
          style={{ backgroundColor: "var(--k-color-switch-thumb)", borderColor: "var(--k-color-border-strong)", borderWidth: 2 }}
        />
      </button>
    );
  },
);
Switch.displayName = "Switch";
