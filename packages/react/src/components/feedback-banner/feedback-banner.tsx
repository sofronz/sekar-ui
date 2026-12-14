import * as React from "react";
import { cn } from "../../lib/cn";

export type BannerTone = "success" | "info" | "warning" | "danger";

export interface FeedbackBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Nada status; menentukan warna garis kiri & ikon. */
  tone?: BannerTone;
  /** Judul singkat. */
  title: string;
  /** Keterangan tambahan. */
  description?: string;
  /** Slot aksi di kanan. */
  action?: React.ReactNode;
  /** Bila diisi, tampilkan tombol tutup. */
  onClose?: () => void;
}

const TONE: Record<BannerTone, { glyph: string; border: string; text: string; bg: string }> = {
  success: { glyph: "✓", border: "border-l-success", text: "text-success-text", bg: "bg-success-soft" },
  info: { glyph: "i", border: "border-l-info", text: "text-info-text", bg: "bg-info-soft" },
  warning: { glyph: "!", border: "border-l-warning", text: "text-warning-text", bg: "bg-warning-soft" },
  danger: { glyph: "✕", border: "border-l-danger", text: "text-danger-text", bg: "bg-danger-soft" },
};

/**
 * Banner feedback horizontal (mis. "transaksi berhasil").
 *
 * Memakai panel opak dengan garis kiri tebal berwarna status — bahasa
 * visual yang sama dengan toast, tapi inline di dalam halaman.
 */
export const FeedbackBanner = React.forwardRef<HTMLDivElement, FeedbackBannerProps>(
  ({ className, tone = "info", title, description, action, onClose, ...props }, ref) => {
    const t = TONE[tone];
    return (
      <div
        ref={ref}
        data-slot="feedback-banner"
        role="status"
        className={cn(
          "k-panel flex items-center gap-3 rounded-md border-l-4 p-3",
          t.border,
          className,
        )}
        {...props}
      >
        <span
          aria-hidden
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-xs font-bold",
            t.bg,
            t.text,
          )}
        >
          {t.glyph}
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("font-display text-sm font-bold", t.text)}>{title}</p>
          {description ? <p className="text-sm text-content-muted">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup banner"
            className="shrink-0 rounded-sm text-content-muted transition hover:text-content focus-visible:outline-none focus-visible:shadow-pop-sm"
          >
            ✕
          </button>
        ) : null}
      </div>
    );
  },
);
FeedbackBanner.displayName = "FeedbackBanner";
