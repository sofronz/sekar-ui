import * as React from "react";
import { cn } from "../../lib/cn";

export interface SearchFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Teks shortcut di kanan (mis. "⌘K"). */
  shortcut?: string;
  /** Class tambahan untuk wrapper. */
  containerClassName?: string;
}

/** Ikon kaca pembesar inline (tanpa dependency). */
function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0 text-accent-strong"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

/**
 * Search field Sekar (v2).
 *
 * Panel opak + border 2px, ikon aksen di kiri, opsional shortcut di kanan.
 */
export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  ({ className, containerClassName, shortcut, ...props }, ref) => (
    <div
      data-slot="search-field"
      className={cn(
        "k-panel-alt flex h-10 items-center gap-2 rounded-md px-3 transition-[box-shadow,border-color] duration-150 focus-within:border-accent-strong focus-within:shadow-pop-lg",
        containerClassName,
      )}
    >
      <SearchIcon />
      <input
        ref={ref}
        type="search"
        data-slot="search-field-input"
        className={cn(
          "min-w-0 flex-1 bg-transparent font-display text-sm text-content outline-none placeholder:text-content-muted [&::-webkit-search-cancel-button]:appearance-none",
          className,
        )}
        {...props}
      />
      {shortcut ? (
        <kbd className="hidden shrink-0 rounded-xs border-2 border-border-strong px-1.5 py-0.5 text-[10px] leading-none text-content-muted sm:inline">
          {shortcut}
        </kbd>
      ) : null}
    </div>
  ),
);
SearchField.displayName = "SearchField";
