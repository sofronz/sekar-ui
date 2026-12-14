import * as React from "react";
import { cn } from "../../lib/cn";

export type AlertTone = "success" | "info" | "warning" | "danger";

export interface InformationAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Nada status. */
  tone?: AlertTone;
  /** Judul alert. */
  title: string;
  /** Isi penjelasan. */
  children?: React.ReactNode;
}

const TONE: Record<AlertTone, { glyph: string; ring: string; text: string; bg: string }> = {
  success: { glyph: "✓", ring: "border-success", text: "text-success-text", bg: "bg-success-soft" },
  info: { glyph: "i", ring: "border-info", text: "text-info-text", bg: "bg-info-soft" },
  warning: { glyph: "!", ring: "border-warning", text: "text-warning-text", bg: "bg-warning-soft" },
  danger: { glyph: "✕", ring: "border-danger", text: "text-danger-text", bg: "bg-danger-soft" },
};

/**
 * Alert informatif blok (ikon + judul + isi).
 *
 * Berbeda dengan `FeedbackBanner` (horizontal, satu baris), alert ini
 * untuk pesan yang butuh penjelasan lebih panjang.
 */
export const InformationAlert = React.forwardRef<HTMLDivElement, InformationAlertProps>(
  ({ className, tone = "info", title, children, ...props }, ref) => {
    const t = TONE[tone];
    return (
      <div
        ref={ref}
        data-slot="information-alert"
        role="note"
        className={cn("k-panel-alt flex gap-3 rounded-md border-l-4 p-4", t.ring, className)}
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
        <div className="min-w-0">
          <p className={cn("font-display text-sm font-bold", t.text)}>{title}</p>
          {children ? (
            <div className="mt-1 text-sm text-content-muted">{children}</div>
          ) : null}
        </div>
      </div>
    );
  },
);
InformationAlert.displayName = "InformationAlert";
