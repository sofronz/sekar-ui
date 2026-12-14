"use client";

import * as React from "react";
import { cn } from "../../lib/cn";
import { useOutsideClose } from "../../lib/use-outside";

export interface DateInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "value" | "defaultValue" | "onChange"
  > {
  /** Nilai tanggal ISO `yyyy-mm-dd` (terkontrol). */
  value?: string;
  /** Nilai awal saat tidak terkontrol. */
  defaultValue?: string;
  /** Callback saat tanggal dipilih (ISO `yyyy-mm-dd`). */
  onChange?: (value: string) => void;
}

/**
 * Input tanggal dengan kalender custom bertema.
 *
 * Nilai memakai format ISO `yyyy-mm-dd` agar mudah dikirim ke API,
 * sementara tampilan memakai `dd / mm / yyyy`.
 */
export const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      className,
      id,
      value: controlled,
      defaultValue,
      onChange,
      disabled,
      placeholder = "Pilih tanggal",
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "");
    const value = controlled ?? uncontrolled;

    const [open, setOpen] = React.useState(false);
    // Posisi popover: geser ke kiri / ke atas bila ruang di kanan/bawah kurang.
    const [alignEnd, setAlignEnd] = React.useState(false);
    const [dropUp, setDropUp] = React.useState(false);
    const [view, setView] = React.useState(() => {
      const parsed = parseISO(value);
      return new Date(parsed?.getFullYear() ?? TODAY.getFullYear(), parsed?.getMonth() ?? TODAY.getMonth(), 1);
    });

    const close = React.useCallback(() => setOpen(false), []);
    const rootRef = useOutsideClose(open, close);

    // Saat dibuka: arahkan kalender ke bulan terpilih, lalu hitung posisi popover.
    React.useEffect(() => {
      if (!open) return;
      const parsed = parseISO(value);
      setView(
        new Date(
          parsed?.getFullYear() ?? TODAY.getFullYear(),
          parsed?.getMonth() ?? TODAY.getMonth(),
          1,
        ),
      );
      const rect = rootRef.current?.getBoundingClientRect();
      if (rect) {
        const popoverWidth = 272;
        const popoverHeight = 340;
        setAlignEnd(rect.left + popoverWidth > window.innerWidth - 8);
        setDropUp(rect.bottom + popoverHeight > window.innerHeight - 8 && rect.top > popoverHeight);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    const display = formatDate(value);

    const commit = (iso: string) => {
      if (controlled === undefined) setUncontrolled(iso);
      onChange?.(iso);
      setOpen(false);
    };

    const shiftMonth = (delta: number) => {
      setView((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1));
    };

    const cells = buildMonth(view);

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
          <CalendarIcon />
        </div>

        {open ? (
          <div
            role="dialog"
            aria-label="Pilih tanggal"
            className={cn(
              "k-panel absolute z-[var(--k-z-overlay)] w-64 rounded-md p-2",
              alignEnd ? "right-0" : "left-0",
              dropUp ? "bottom-full mb-1" : "top-full mt-1",
            )}
          >
            <div className="flex items-center justify-between px-1 pb-2">
              <NavButton label="Bulan sebelumnya" onClick={() => shiftMonth(-1)} dir="left" />
              <span className="font-display text-sm font-bold text-content">
                {MONTHS[view.getMonth()]} {view.getFullYear()}
              </span>
              <NavButton label="Bulan berikutnya" onClick={() => shiftMonth(1)} dir="right" />
            </div>

            <div className="grid grid-cols-7 gap-0.5 pb-1">
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="text-center font-display text-[10px] font-semibold uppercase tracking-wide text-content-muted"
                >
                  {day}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-0.5">
              {cells.map((cell) => {
                const iso = toISO(cell.date);
                const selected = iso === value;
                const isToday = iso === TODAY_ISO;
                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => commit(iso)}
                    aria-current={selected ? "date" : undefined}
                    className={cn(
                      "flex h-8 items-center justify-center rounded-sm border-2 font-display text-xs font-semibold transition-colors",
                      selected
                        ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                        : "border-transparent text-content hover:border-border-strong hover:bg-surface-alt",
                      !cell.inMonth && "text-content-muted opacity-45",
                      isToday && !selected && "border-border-strong",
                    )}
                  >
                    {cell.date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    );
  },
);
DateInput.displayName = "DateInput";

/* ============================ Helper internal ============================ */

const TODAY = new Date();
const TODAY_ISO = toISO(TODAY);

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const WEEKDAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

/** Ubah `Date` menjadi ISO `yyyy-mm-dd` (zona lokal). */
function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parse ISO `yyyy-mm-dd` menjadi `Date` lokal, atau null. */
function parseISO(value?: string): Date | null {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Format tampilan `dd / mm / yyyy`. */
function formatDate(value?: string): string {
  const date = parseISO(value);
  if (!date) return "";
  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${d} / ${m} / ${date.getFullYear()}`;
}

/** Susun 42 sel (6 minggu) untuk bulan yang sedang ditampilkan. */
function buildMonth(view: Date): { date: Date; inMonth: boolean }[] {
  const year = view.getFullYear();
  const month = view.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const start = new Date(year, month, 1 - firstWeekday);
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    return { date, inMonth: date.getMonth() === month };
  });
}

/** Tombol navigasi bulan (chevron). */
function NavButton({
  label,
  onClick,
  dir,
}: {
  label: string;
  onClick: () => void;
  dir: "left" | "right";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-7 w-7 items-center justify-center rounded-sm border-2 border-transparent text-content-muted transition-colors hover:border-border-strong hover:bg-surface-alt hover:text-content"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={dir === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
      </svg>
    </button>
  );
}

/** Ikon kalender inline di input. */
function CalendarIcon() {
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
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </svg>
  );
}
