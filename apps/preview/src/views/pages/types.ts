import type { ComponentType } from "react";

/** ID halaman aplikasi yang bisa dipreview dari menu Pages. */
export type AppPageId =
  | "dashboard"
  | "transactions"
  | "users"
  | "analytics"
  | "settings";

/** Path route untuk halaman aplikasi (dipakai link dari contoh halaman). */
export const APP_PAGE_PATH: Record<AppPageId, string> = {
  dashboard: "/",
  transactions: "/transactions",
  users: "/users",
  analytics: "/analytics",
  settings: "/settings",
};

/** Props yang diterima setiap halaman contoh. */
export interface PagePreviewProps {
  /** Pindah ke halaman contoh lain (mis. dari Login ke Register). */
  onSelectExample: (id: string) => void;
  /** Pindah ke halaman aplikasi asli. */
  onNavigate: (page: AppPageId) => void;
}

/** Tipe komponen halaman contoh. */
export type PageExampleComponent = ComponentType<PagePreviewProps>;
