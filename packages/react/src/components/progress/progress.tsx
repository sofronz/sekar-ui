import * as React from "react";
import { cn } from "../../lib/cn";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Nilai saat ini. */
  value: number;
  /** Nilai maksimum. Default 100. */
  max?: number;
  /** Tampilkan label persentase di kanan. */
  showValue?: boolean;
}

/**
 * Progress bar bergaya HUD: track gelap, isi violet dengan glow tipis.
 *
 * Nilai dijepit ke rentang 0..max agar tidak pernah overflow.
 */
export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max = 100, showValue = false, ...props }, ref) => {
    const safeMax = max <= 0 ? 100 : max;
    const clamped = Math.min(Math.max(value, 0), safeMax);
    const percent = Math.round((clamped / safeMax) * 100);

    return (
      <div ref={ref} data-slot="progress" className={cn("w-full", className)} {...props}>
        <div className="flex items-center gap-3">
          <div
            role="progressbar"
            aria-valuenow={clamped}
            aria-valuemin={0}
            aria-valuemax={safeMax}
            className="h-2 flex-1 overflow-hidden rounded-full border-2 border-border bg-surface-alt shadow-pop-sm"
          >
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${percent}%` }}
            />
          </div>
          {showValue ? (
            <span className="k-tabular text-[11px] font-semibold text-content-muted">{percent}%</span>
          ) : null}
        </div>
      </div>
    );
  },
);
Progress.displayName = "Progress";
