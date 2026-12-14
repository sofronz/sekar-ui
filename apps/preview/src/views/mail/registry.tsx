import type { ComponentType } from "react";
import type { Localized } from "../../i18n";
import {
  InvoiceEmail,
  PromoEmail,
  ResetPasswordEmail,
  ShippingEmail,
  WelcomeEmail,
} from "./templates";

/** Satu contoh template email. */
export interface MailTemplate {
  id: string;
  name: Localized;
  description: Localized;
  /** Subject email (ditampilkan di atas preview). */
  subject: Localized;
  preview: ComponentType;
}

/** Daftar template email demo. */
export const MAIL_TEMPLATES: MailTemplate[] = [
  {
    id: "welcome",
    name: { id: "Selamat Datang", en: "Welcome" },
    description: {
      id: "Email onboarding setelah akun baru aktif.",
      en: "Onboarding email after a new account is activated.",
    },
    subject: {
      id: "Selamat datang di Sekar 🎉",
      en: "Welcome to Sekar 🎉",
    },
    preview: WelcomeEmail,
  },
  {
    id: "reset-password",
    name: { id: "Reset Password", en: "Reset Password" },
    description: {
      id: "Email keamanan berisi tautan reset password.",
      en: "Security email containing a password reset link.",
    },
    subject: {
      id: "Reset password akun Sekar",
      en: "Reset your Sekar password",
    },
    preview: ResetPasswordEmail,
  },
  {
    id: "invoice",
    name: { id: "Invoice", en: "Invoice" },
    description: {
      id: "Bukti pembayaran dengan rincian item dan total.",
      en: "Payment receipt with item details and total.",
    },
    subject: {
      id: "Invoice #INV-2026-012 untuk pembayaranmu",
      en: "Invoice #INV-2026-012 for your payment",
    },
    preview: InvoiceEmail,
  },
  {
    id: "shipping",
    name: { id: "Pengiriman Pesanan", en: "Order Shipping" },
    description: {
      id: "Update status pengiriman beserta nomor resi.",
      en: "Shipping status update with tracking number.",
    },
    subject: {
      id: "Pesanan #TRX-78492 sedang dikirim",
      en: "Order #TRX-78492 is on its way",
    },
    preview: ShippingEmail,
  },
  {
    id: "promo",
    name: { id: "Promo / Newsletter", en: "Promo / Newsletter" },
    description: {
      id: "Email kampanye dengan kode promo dan produk pilihan.",
      en: "Campaign email with a promo code and featured products.",
    },
    subject: {
      id: "Promo akhir tahun: diskon 30%",
      en: "Year-end promo: 30% off",
    },
    preview: PromoEmail,
  },
];

/** Cari template email berdasarkan id. */
export function findMailTemplate(id: string): MailTemplate | undefined {
  return MAIL_TEMPLATES.find((template) => template.id === id);
}
