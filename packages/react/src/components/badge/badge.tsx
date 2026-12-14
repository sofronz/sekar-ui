import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

/**
 * Badge Sekar (v2) — pill kecil dengan border berwarna.
 *
 * Varian status memakai tint `*-soft` + border solid + teks `*-text`
 * supaya kontras tetap aman di dark theme.
 */
export const badgeVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full border-[3px] border-border-strong font-semibold leading-none shadow-pop-md",
  {
    variants: {
      variant: {
        neutral: "border-border-strong bg-surface-alt text-content",
        accent: "border-border-strong bg-accent text-[color:var(--k-color-accent-text)]",
        success: "",
        warning: "",
        danger: "",
        error: "",
        info: "",
        pending: "",
      },
      size: {
        sm: "px-2 py-1 text-[11px]",
        md: "px-2.5 py-1.5 text-xs",
      },
    },
    defaultVariants: { variant: "neutral", size: "md" },
  },
);

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

/** Peta varian status → warna tint/border/teks dari token. */
const statusStyle: Partial<Record<BadgeVariant, React.CSSProperties>> = {
  success: {
    backgroundColor: "var(--k-color-success-soft)",
    color: "var(--k-color-success-text)",
  },
  warning: {
    backgroundColor: "var(--k-color-warning-soft)",
    color: "var(--k-color-warning-text)",
  },
  pending: {
    backgroundColor: "var(--k-color-warning-soft)",
    color: "var(--k-color-warning-text)",
  },
  info: {
    backgroundColor: "var(--k-color-info-soft)",
    color: "var(--k-color-info-text)",
  },
  error: {
    backgroundColor: "var(--k-color-error-soft)",
    color: "var(--k-color-error-text)",
  },
  danger: {
    backgroundColor: "var(--k-color-danger-soft)",
    color: "var(--k-color-danger-text)",
  },
};

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/** Badge dengan satu bahasa visual: border ink 3px, radius 10px, shadow pop. */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "neutral", size, style, children, ...props }, ref) => (
    <span
      ref={ref}
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      style={{ ...statusStyle[variant ?? "neutral"], ...style }}
      {...props}
    >
      {children}
    </span>
  ),
);
Badge.displayName = "Badge";
