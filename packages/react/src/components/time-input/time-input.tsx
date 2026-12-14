"use client";

import * as React from "react";
import { cn } from "../../lib/cn";
import { useOutsideClose } from "../../lib/use-outside";

export interface TimeInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "value" | "defaultValue" | "onChange"
  > {
  /** Nilai waktu `HH:mm` (terkontrol). */
  value?: string;
  /** Nilai awal saat tidak terkontrol. */
  defaultValue?: string;
  /** Callback saat waktu dipilih (`HH:mm`). */
  onChange?: (value: string) => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

/** Pecah nilai `HH:mm` menjadi jam & menit (fallback "00"). */
function splitTime(value?: string): { hour: string; minute: string } {
  const [hh = "00", mm = "00"] = (value ?? "").split(":");
  return {
    hour: HOURS.includes(hh) ? hh : "00",
    minute: MINUTES.includes(mm) ? mm : "00",
  };
}

/**
 * Input waktu dengan picker custom bertema.
 *
 * Menampilkan kolom jam (00–23) dan menit (00–59) di panel yang bergaya
 * sama dengan komponen lain. Nilai `HH:mm`.
 */
export const TimeInput = React.forwardRef<HTMLInputElement, TimeInputProps>(
  (
    {
      className,
      id,
      value: controlled,
      defaultValue,
      onChange,
      disabled,
      placeholder = "Pilih waktu",
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "");
    const value = controlled ?? uncontrolled;
    const { hour, minute } = value ? splitTime(value) : { hour: "", minute: "" };

    const [open, setOpen] = React.useState(false);
    const close = React.useCallback(() => setOpen(false), []);
    const rootRef = useOutsideClose(open, close);

    const commit = (nextHour: string, nextMinute: string) => {
      const next = `${nextHour}:${nextMinute}`;
      if (controlled === undefined) setUncontrolled(next);
      onChange?.(next);
    };

    const display = value ? splitTime(value).hour + ":" + splitTime(value).minute : "";

    return (
      <div ref={rootRef} className={cn("relative", className)}>
        <div
          className={cn(
            "k-panel-alt flex h-10 items-center gap-2 rounded-md px-3 transition-[box-shadow,border-color] duration-150 focus-within:border-accent-strong focus-within:shadow-pop-lg",
            disabled && "pointer-events-none opacity-50",
          )}
        >
          <input
            ref={ref}
            id={id}
            readOnly
            disabled={disabled}
            placeholder={placeholder}
            value={display}
            aria-label={ariaLabel}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setOpen((current) => !current);
              }
            }}
            className={cn(
              "min-w-0 flex-1 cursor-pointer bg-transparent font-display text-sm outline-none placeholder:text-content-muted",
              display ? "text-content" : "text-content-muted",
            )}
            {...props}
          />
          <ClockIcon />
        </div>

        {open ? (
          <div
            role="dialog"
            aria-label="Pilih waktu"
            className="k-panel absolute right-0 top-full z-[var(--k-z-overlay)] mt-1 flex gap-1 rounded-md p-2"
          >
            <div className="flex max-h-56 w-16 flex-col gap-0.5 overflow-y-auto pr-1">
              <span className="px-2 pb-1 font-display text-[10px] font-semibold uppercase tracking-wide text-content-muted">
                Jam
              </span>
              {HOURS.map((h) => (
                <TimeOption
                  key={h}
                  selected={h === hour}
                  onClick={() => commit(h, minute || "00")}
                >
                  {h}
                </TimeOption>
              ))}
            </div>
            <div className="flex max-h-56 w-16 flex-col gap-0.5 overflow-y-auto pl-1">
              <span className="px-2 pb-1 font-display text-[10px] font-semibold uppercase tracking-wide text-content-muted">
                Menit
              </span>
              {MINUTES.map((m) => (
                <TimeOption
                  key={m}
                  selected={m === minute}
                  onClick={() => commit(hour || "00", m)}
                >
                  {m}
                </TimeOption>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  },
);
TimeInput.displayName = "TimeInput";

/** Satu opsi jam/menit di dalam picker. */
function TimeOption({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex h-8 shrink-0 items-center justify-center rounded-sm border-2 font-display text-xs font-semibold transition-colors",
        selected
          ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
          : "border-transparent text-content hover:border-border-strong hover:bg-surface-alt",
      )}
    >
      {children}
    </button>
  );
}

/** Ikon jam inline. */
function ClockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0 text-content-muted"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}
