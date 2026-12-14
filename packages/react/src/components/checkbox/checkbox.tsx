"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

export interface CheckboxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "type"> {
  /** Nilai terkontrol. */
  checked?: boolean;
  /** Nilai awal saat tidak terkontrol. */
  defaultChecked?: boolean;
  /** Setengah terpilih (untuk "pilih semua"). */
  indeterminate?: boolean;
  /** Callback saat status berubah. */
  onCheckedChange?: (checked: boolean) => void;
}

/** Ikon centang inline. */
function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}

/**
 * Checkbox Sekar — kotak border ink dengan shadow pop, sudut 10px.
 *
 * Mendukung state `checked` / `indeterminate` dan memakai
 * `<button role="checkbox">` sehingga aksesibel lewat keyboard.
 */
export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    {
      className,
      checked: controlled,
      defaultChecked = false,
      indeterminate = false,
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
        role="checkbox"
        data-slot="checkbox"
        aria-checked={indeterminate ? "mixed" : isChecked}
        data-state={indeterminate ? "indeterminate" : isChecked ? "checked" : "unchecked"}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (indeterminate) {
            onCheckedChange?.(true);
            if (controlled === undefined) setUncontrolled(true);
            return;
          }
          const next = !isChecked;
          if (controlled === undefined) setUncontrolled(next);
          onCheckedChange?.(next);
        }}
        className={cn(
          "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-sm border-2 border-border-strong shadow-pop-sm transition-[background-color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:shadow-pop-lg disabled:cursor-not-allowed disabled:opacity-50",
          isChecked || indeterminate
            ? "bg-accent text-[color:var(--k-color-accent-text)]"
            : "bg-surface-alt text-transparent hover:-translate-y-0.5",
          className,
        )}
        {...props}
      >
        {indeterminate ? (
          <span aria-hidden className="h-0.5 w-2 bg-current" />
        ) : (
          <CheckIcon />
        )}
      </button>
    );
  },
);
Checkbox.displayName = "Checkbox";
