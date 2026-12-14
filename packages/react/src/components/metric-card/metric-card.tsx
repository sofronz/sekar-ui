import * as React from "react";
import { cn } from "../../lib/cn";
import { Badge } from "../badge/badge";

export interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Label metrik (mis. "Total Revenue"). */
  label: string;
  /** Nilai utama yang sudah diformat (mis. "Rp 125.400.000"). */
  value: string;
  /** Teks perubahan (mis. "12.5%"). */
  trend?: string;
  /** Arah tren; menentukan warna pill. */
  trendDirection?: "up" | "down";
  /** Ikon di kiri atas. */
  icon?: React.ReactNode;
  /** Slot sparkline/chart kecil di kanan bawah. */
  sparkline?: React.ReactNode;
}

/**
 * Kartu metrik gaya HUD (v2).
 *
 * Angka memakai font metric (Fredoka) agar terasa seperti display besar,
 * label kecil uppercase, dan pill tren berwarna sesuai arah.
 */
export const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  (
    { className, label, value, trend, trendDirection = "up", icon, sparkline, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="metric-card"
      className={cn("k-panel rounded-lg p-4", className)}
      {...props}
    >
      <div className="flex items-center gap-3">
        {icon ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border-2 border-border bg-surface-alt text-accent-strong">
            {icon}
          </span>
        ) : null}
        <span className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {label}
        </span>
      </div>

      <p className="k-metric mt-3 text-content">{value}</p>

      <div className="mt-3 flex items-end justify-between gap-2">
        {trend ? (
          <Badge
            variant={trendDirection === "up" ? "success" : "danger"}
            size="sm"
            className="gap-1"
          >
            <span aria-hidden>{trendDirection === "up" ? "▲" : "▼"}</span>
            {trend}
          </Badge>
        ) : (
          <span />
        )}
        {sparkline ? <span className="h-8 w-20 shrink-0">{sparkline}</span> : null}
      </div>
    </div>
  ),
);
MetricCard.displayName = "MetricCard";
