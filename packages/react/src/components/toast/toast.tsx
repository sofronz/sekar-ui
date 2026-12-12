"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: "default" | "success" | "danger";
  /** Durasi tampil (ms). Default 4000. */
  duration?: number;
}

interface ToastItem extends ToastOptions {
  id: number;
}

interface ToastContextValue {
  /** Tampilkan toast. */
  toast: (options: ToastOptions) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

/** Provider untuk sistem toast. Bungkus aplikasi sekali. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const idRef = React.useRef(0);

  const toast = React.useCallback((options: ToastOptions) => {
    const id = ++idRef.current;
    setItems((prev) => [...prev, { ...options, id }]);
    const duration = options.duration ?? 4000;
    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const dismiss = React.useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <Toaster items={items} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

/** Hook untuk memunculkan toast. Wajib di dalam <ToastProvider>. */
export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast harus dipakai di dalam <ToastProvider>");
  return ctx;
}

const variantBar: Record<NonNullable<ToastOptions["variant"]>, string> = {
  default: "bg-accent",
  success: "bg-success",
  danger: "bg-danger",
};

/** Container daftar toast (dipakai internal oleh ToastProvider). */
function Toaster({ items, onDismiss }: { items: ToastItem[]; onDismiss: (id: number) => void }) {
  return (
    <div
      data-slot="toaster"
      role="region"
      aria-label="Notifikasi"
      className="pointer-events-none fixed bottom-5 right-5 z-[var(--k-z-toast)] flex w-full max-w-sm flex-col gap-2"
    >
      {items.map((item) => (
        <div
          key={item.id}
          role="status"
          className="k-glass-strong pointer-events-auto flex items-start gap-3 rounded-lg p-4 shadow-e3 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-2"
        >
          <span className={cn("mt-1 h-2 w-2 shrink-0 rounded-full", variantBar[item.variant ?? "default"])} />
          <div className="flex-1">
            <p className="text-sm font-medium text-content">{item.title}</p>
            {item.description ? (
              <p className="mt-0.5 text-sm text-content-muted">{item.description}</p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={() => onDismiss(item.id)}
            className="rounded-sm text-content-muted opacity-70 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
