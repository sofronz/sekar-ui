import type { Localized } from "../../i18n";
import {
  ForgotPasswordPage,
  LoginPage,
  RegisterPage,
  ResetPasswordPage,
  VerifyEmailPage,
} from "./auth-pages";
import {
  ComingSoonPage,
  MaintenancePage,
  NotFoundPage,
  ServerErrorPage,
} from "./system-pages";
import type { PageExampleComponent } from "./types";

/** Kelompok contoh halaman di menu Pages. */
export type PageGroup = "Auth" | "Error" | "Other";

/** Satu contoh halaman yang bisa dipreview. */
export interface PageExample {
  /** Slug unik. */
  id: string;
  /** Nama tampilan. */
  name: Localized;
  /** Kelompok halaman. */
  group: PageGroup;
  /** Deskripsi singkat. */
  description: Localized;
  /** Komponen preview halaman. */
  preview: PageExampleComponent;
}

/** Daftar seluruh contoh halaman. */
export const PAGE_EXAMPLES: PageExample[] = [
  // Auth
  {
    id: "login",
    name: { id: "Login", en: "Login" },
    group: "Auth",
    description: {
      id: "Form masuk dengan email dan password.",
      en: "Sign-in form with email and password.",
    },
    preview: LoginPage,
  },
  {
    id: "register",
    name: { id: "Register", en: "Register" },
    group: "Auth",
    description: {
      id: "Form pendaftaran akun baru.",
      en: "New account registration form.",
    },
    preview: RegisterPage,
  },
  {
    id: "forgot-password",
    name: { id: "Forgot Password", en: "Forgot Password" },
    group: "Auth",
    description: {
      id: "Permintaan tautan reset password.",
      en: "Request a password reset link.",
    },
    preview: ForgotPasswordPage,
  },
  {
    id: "reset-password",
    name: { id: "Reset Password", en: "Reset Password" },
    group: "Auth",
    description: {
      id: "Form password baru setelah reset.",
      en: "New password form after reset.",
    },
    preview: ResetPasswordPage,
  },
  {
    id: "verify-email",
    name: { id: "Verify Email", en: "Verify Email" },
    group: "Auth",
    description: {
      id: "Verifikasi email dengan kode OTP.",
      en: "Email verification with an OTP code.",
    },
    preview: VerifyEmailPage,
  },

  // Error / system
  {
    id: "404",
    name: { id: "404 Not Found", en: "404 Not Found" },
    group: "Error",
    description: {
      id: "Halaman tidak ditemukan.",
      en: "Page not found.",
    },
    preview: NotFoundPage,
  },
  {
    id: "500",
    name: { id: "500 Server Error", en: "500 Server Error" },
    group: "Error",
    description: {
      id: "Kesalahan server internal.",
      en: "Internal server error.",
    },
    preview: ServerErrorPage,
  },
  {
    id: "503",
    name: { id: "503 Maintenance", en: "503 Maintenance" },
    group: "Error",
    description: {
      id: "Layanan sedang dalam pemeliharaan.",
      en: "Service under maintenance.",
    },
    preview: MaintenancePage,
  },

  // Other
  {
    id: "coming-soon",
    name: { id: "Coming Soon", en: "Coming Soon" },
    group: "Other",
    description: {
      id: "Placeholder untuk fitur yang belum rilis.",
      en: "Placeholder for unreleased features.",
    },
    preview: ComingSoonPage,
  },
];

/** Cari satu contoh halaman berdasarkan id. */
export function findPageExample(id: string): PageExample | undefined {
  return PAGE_EXAMPLES.find((example) => example.id === id);
}
