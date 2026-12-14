import * as React from "react";
import { cn } from "../../lib/cn";

export interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Halaman aktif (1-based). */
  page: number;
  /** Total halaman. */
  totalPages: number;
  /** Callback saat halaman berubah. */
  onPageChange: (page: number) => void;
  /** Jumlah tombol di sekitar halaman aktif. */
  siblings?: number;
}

/** Bangun daftar halaman + elipsis ("…") agar tetap ringkas. */
function buildPages(page: number, totalPages: number, siblings: number): Array<number | "…"> {
  const totalSlots = siblings * 2 + 5;
  if (totalPages <= totalSlots) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, totalPages);
  const items: Array<number | "…"> = [1];
  if (left > 2) items.push("…");
  for (let i = Math.max(left, 2); i <= Math.min(right, totalPages - 1); i += 1) items.push(i);
  if (right < totalPages - 1) items.push("…");
  items.push(totalPages);
  return items;
}

/**
 * Pagination bergaya panel pixel.
 *
 * Halaman aktif memakai violet + glow; tombol lain transparan dengan
 * hover permukaan sekunder.
 */
export const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
  ({ className, page, totalPages, onPageChange, siblings = 1, ...props }, ref) => {
    const pages = buildPages(page, totalPages, siblings);

    const itemClass = (active: boolean) =>
      cn(
        "flex h-8 min-w-8 items-center justify-center rounded-sm border px-2 font-display text-sm font-semibold transition-colors",
        active
          ? "border-accent-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
          : "border-transparent text-content-muted hover:border-border-strong hover:bg-surface-alt hover:text-content",
      );

    return (
      <div
        ref={ref}
        data-slot="pagination"
        className={cn("k-panel-alt inline-flex items-center gap-1 rounded-md p-1", className)}
        {...props}
      >
        <button
          type="button"
          onClick={() => onPageChange(Math.max(page - 1, 1))}
          disabled={page <= 1}
          aria-label="Halaman sebelumnya"
          className={itemClass(false)}
        >
          ‹
        </button>
        {pages.map((item, index) =>
          item === "…" ? (
            <span key={`e-${index}`} className="px-1 text-sm text-content-muted">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={item === page ? "page" : undefined}
              className={itemClass(item === page)}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(page + 1, totalPages))}
          disabled={page >= totalPages}
          aria-label="Halaman berikutnya"
          className={itemClass(false)}
        >
          ›
        </button>
      </div>
    );
  },
);
Pagination.displayName = "Pagination";
