"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

interface TabsContextValue {
  /** Nilai tab aktif. */
  value: string;
  /** Ubah tab aktif. */
  setValue: (value: string) => void;
  /** Prefix id untuk aria-controls / aria-labelledby. */
  baseId: string;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext(): TabsContextValue {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error("Komponen Tabs harus dipakai di dalam <Tabs>");
  return ctx;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tab aktif (terkontrol). */
  value?: string;
  /** Tab awal saat tidak terkontrol. */
  defaultValue?: string;
  /** Callback saat tab berubah. */
  onValueChange?: (value: string) => void;
}

/**
 * Wadah tab Sekar (controlled / uncontrolled).
 *
 * Menyediakan konteks untuk `TabsList`, `TabsTrigger`, dan `TabsContent`
 * sehingga navigasi tab tetap aksesibel (role tablist/tab/tabpanel).
 */
export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ value: controlled, defaultValue = "", onValueChange, className, ...props }, ref) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
    const value = controlled ?? uncontrolled;
    const baseId = React.useId();

    const setValue = React.useCallback(
      (next: string) => {
        if (controlled === undefined) setUncontrolled(next);
        onValueChange?.(next);
      },
      [controlled, onValueChange],
    );

    const context = React.useMemo(
      () => ({ value, setValue, baseId }),
      [value, setValue, baseId],
    );

    return (
      <TabsContext.Provider value={context}>
        <div ref={ref} className={cn("flex flex-col gap-4", className)} {...props} />
      </TabsContext.Provider>
    );
  },
);
Tabs.displayName = "Tabs";

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Daftar trigger tab.
 *
 * Mendukung navigasi keyboard ArrowLeft / ArrowRight / Home / End.
 */
export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, onKeyDown, ...props }, ref) => (
    <div
      ref={ref}
      role="tablist"
      className={cn(
        "k-panel-alt inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-md p-1",
        className,
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
        if (!keys.includes(event.key)) return;
        const tabs = Array.from(
          event.currentTarget.querySelectorAll<HTMLButtonElement>(
            '[role="tab"]:not([disabled])',
          ),
        );
        if (tabs.length === 0) return;
        const current = tabs.findIndex((tab) => tab === document.activeElement);
        let next = current;
        if (event.key === "ArrowLeft") next = current <= 0 ? tabs.length - 1 : current - 1;
        if (event.key === "ArrowRight") next = current >= tabs.length - 1 ? 0 : current + 1;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        event.preventDefault();
        tabs[next]?.focus();
        tabs[next]?.click();
      }}
      {...props}
    />
  ),
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  /** Nilai tab untuk trigger ini. */
  value: string;
}

/** Tombol pemicu tab; tab aktif memakai aksen + border ink + shadow pop. */
export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, children, disabled, onClick, ...props }, ref) => {
    const ctx = useTabsContext();
    const active = ctx.value === value;
    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${ctx.baseId}-tab-${value}`}
        aria-selected={active}
        aria-controls={`${ctx.baseId}-panel-${value}`}
        tabIndex={active ? 0 : -1}
        disabled={disabled}
        data-state={active ? "active" : "inactive"}
        onClick={(event) => {
          onClick?.(event);
          ctx.setValue(value);
        }}
        className={cn(
          "flex h-8 items-center justify-center rounded-md border-2 px-3 font-display text-sm font-semibold transition-[background-color,border-color,color,box-shadow] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          active
            ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
            : "border-transparent text-content-muted hover:bg-surface-alt hover:text-content",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Nilai tab yang menampilkan konten ini. */
  value: string;
}

/** Panel konten tab; hanya dirender saat tab aktif. */
export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const ctx = useTabsContext();
    if (ctx.value !== value) return null;
    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${ctx.baseId}-panel-${value}`}
        aria-labelledby={`${ctx.baseId}-tab-${value}`}
        tabIndex={0}
        className={cn("focus-visible:outline-none", className)}
        {...props}
      />
    );
  },
);
TabsContent.displayName = "TabsContent";
