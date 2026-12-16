"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

export interface SpinnerProps extends React.SVGProps<SVGSVGElement> {
  /** Spinner side length in px. Default: 16. */
  size?: number;
  /** `aria-label` status for screen readers. Default: `"Loading"`. */
  label?: string;
  /** Active arc color: `"accent"` (Sekar purple) or `"current"` (follows `color`). Default: `"accent"`. */
  tone?: "accent" | "current";
}

/**
 * Sekar-style loading indicator: a chunky ink-outlined ring with a purple
 * accent arc and a small pixel block spinning at the arc's tip.
 *
 * Uses `animate-spin` and respects `prefers-reduced-motion` via
 * `motion-reduce:animate-none`.
 */
export const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, size = 16, label = "Loading", tone = "accent", ...props }, ref) => {
    const arcColor = tone === "current" ? "stroke-current" : "stroke-accent";
    const pixelFill = tone === "current" ? "fill-current" : "fill-accent";
    return (
      <svg
        ref={ref}
        data-slot="spinner"
        role="status"
        aria-label={label}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={cn("shrink-0 animate-spin motion-reduce:animate-none", className)}
        {...props}
      >
        {/* Track: cincin ink tipis */}
        <circle
          cx="12"
          cy="12"
          r="9"
          className="stroke-border opacity-20"
          strokeWidth="3.5"
        />
        {/* Outline ink untuk busur */}
        <circle
          cx="12"
          cy="12"
          r="9"
          className="stroke-border"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="36 21"
          transform="rotate(-90 12 12)"
        />
        {/* Busur aktif */}
        <circle
          cx="12"
          cy="12"
          r="9"
          className={arcColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="36 21"
          transform="rotate(-90 12 12)"
        />
        {/* Blok pixel di ujung busur */}
        <rect
          x="10.5"
          y="1"
          width="3"
          height="3"
          rx="0.5"
          className={cn("stroke-border", pixelFill)}
          strokeWidth="1.5"
        />
      </svg>
    );
  },
);
Spinner.displayName = "Spinner";
