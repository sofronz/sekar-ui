import * as React from "react";
import { cn } from "../../lib/cn";

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {}

/**
 * Daftar deskripsi label–nilai.
 *
 * Memakai `<dl>` semantik; gunakan `DescriptionItem` untuk tiap baris.
 */
export const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(
  ({ className, ...props }, ref) => (
    <dl ref={ref} data-slot="description-list" className={cn("flex flex-col", className)} {...props} />
  ),
);
DescriptionList.displayName = "DescriptionList";

export interface DescriptionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Label / istilah di sisi kiri. */
  label: React.ReactNode;
}

/** Satu baris deskripsi: label muted di kiri, nilai tebal di kanan. */
export const DescriptionItem = React.forwardRef<HTMLDivElement, DescriptionItemProps>(
  ({ className, label, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="description-item"
      className={cn(
        "flex flex-wrap items-start justify-between gap-2 border-b border-border py-2.5 last:border-0 last:pb-0 first:pt-0",
        className,
      )}
      {...props}
    >
      <dt className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
        {label}
      </dt>
      <dd className="min-w-0 break-words text-right text-sm font-semibold text-content">
        {children}
      </dd>
    </div>
  ),
);
DescriptionItem.displayName = "DescriptionItem";
