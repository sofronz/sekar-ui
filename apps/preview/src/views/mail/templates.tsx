import * as React from "react";
import {
  Badge,
  Button,
  DescriptionItem,
  DescriptionList,
  Separator,
  Timeline,
  TimelineItem,
} from "@sekar/react";
import { CheckCircle, Download, Lock, Package, SekarLogo } from "@sekar/icons";
import { useLanguage } from "../../i18n";

/**
 * Bingkai email bersama: header brand, area konten, dan footer.
 *
 * Dipakai semua template agar tampilan preview konsisten. Ini preview visual,
 * bukan HTML email production (tanpa inline style/table layout).
 */
function EmailLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-lg border-2 border-border bg-surface shadow-pop-md">
      <div className="flex items-center gap-2 border-b-2 border-border bg-accent px-6 py-4 text-[color:var(--k-color-accent-text)]">
        <SekarLogo className="h-5 w-5" />
        <span className="font-display text-sm font-bold uppercase tracking-wider">SEKAR</span>
      </div>

      <div className="px-6 py-6">{children}</div>

      <div className="border-t border-border px-6 py-5 text-center text-xs text-content-muted">
        <p>{t("mail.footerNote")}</p>
        <p className="mt-1">{t("mail.footerAddress")}</p>
        <p className="mt-2">
          <span className="font-display font-semibold text-accent-strong">
            {t("mail.unsubscribe")}
          </span>
        </p>
      </div>
    </div>
  );
}

/** Judul + paragraf pembuka yang dipakai banyak template. */
function Intro({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="font-display text-xl font-bold leading-snug text-content">{title}</h1>
      <p className="text-sm leading-relaxed text-content-muted">{body}</p>
    </div>
  );
}

/** Template email selamat datang / onboarding. */
export function WelcomeEmail() {
  const { t } = useLanguage();
  const steps = [
    { title: t("mail.welcome.step1Title"), desc: t("mail.welcome.step1Desc") },
    { title: t("mail.welcome.step2Title"), desc: t("mail.welcome.step2Desc") },
    { title: t("mail.welcome.step3Title"), desc: t("mail.welcome.step3Desc") },
  ];

  return (
    <EmailLayout>
      <div className="flex flex-col gap-5">
        <Intro title={t("mail.welcome.title")} body={t("mail.welcome.body")} />

        <Button className="w-full">{t("mail.welcome.cta")}</Button>

        <Separator />

        <div className="flex flex-col gap-3">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border-2 border-border-strong bg-accent-soft font-display text-xs font-bold text-content">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-content">{step.title}</p>
                <p className="text-xs leading-relaxed text-content-muted">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs leading-relaxed text-content-muted">{t("mail.welcome.help")}</p>
      </div>
    </EmailLayout>
  );
}

/** Template email reset password. */
export function ResetPasswordEmail() {
  const { t } = useLanguage();
  return (
    <EmailLayout>
      <div className="flex flex-col gap-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-accent-strong shadow-pop-sm">
          <Lock className="h-5 w-5" />
        </span>

        <Intro title={t("mail.reset.title")} body={t("mail.reset.body")} />

        <Button className="w-full">{t("mail.reset.cta")}</Button>

        <p className="text-xs text-content-muted">{t("mail.reset.expiry")}</p>

        <div className="k-panel-inset rounded-md p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {t("mail.reset.fallback")}
          </p>
          <p className="mt-1 break-all font-mono text-xs text-content">
            https://app.sekar.dev/reset/abc123
          </p>
        </div>

        <p className="text-xs leading-relaxed text-content-muted">{t("mail.reset.security")}</p>
      </div>
    </EmailLayout>
  );
}

/** Template email invoice / receipt. */
export function InvoiceEmail() {
  const { t } = useLanguage();
  const items = [
    { name: "Diamond ML 86", qty: 1, price: "Rp 25.000" },
    { name: "Botak Coin 100", qty: 1, price: "Rp 15.000" },
  ];

  return (
    <EmailLayout>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <Intro title={t("mail.invoice.title")} body={t("mail.invoice.body")} />
          <Badge variant="success" size="sm">
            {t("mail.invoice.paid")}
          </Badge>
        </div>

        <DescriptionList>
          <DescriptionItem label={t("mail.invoice.number")}>#INV-2026-012</DescriptionItem>
          <DescriptionItem label={t("mail.invoice.date")}>01 Des 2026</DescriptionItem>
          <DescriptionItem label={t("mail.invoice.method")}>QRIS</DescriptionItem>
        </DescriptionList>

        <div className="k-panel-inset overflow-hidden rounded-md">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-border text-[10px] uppercase tracking-wider text-content-muted">
                <th className="px-3 py-2 text-left font-semibold">{t("mail.invoice.item")}</th>
                <th className="px-3 py-2 text-right font-semibold">{t("mail.invoice.qty")}</th>
                <th className="px-3 py-2 text-right font-semibold">{t("mail.invoice.price")}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.name} className="border-b border-border last:border-0">
                  <td className="px-3 py-2 text-sm text-content">{item.name}</td>
                  <td className="px-3 py-2 text-right text-sm text-content">{item.qty}</td>
                  <td className="px-3 py-2 text-right text-sm text-content">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <DescriptionList>
          <DescriptionItem label={t("mail.invoice.subtotal")}>Rp 40.000</DescriptionItem>
          <DescriptionItem label={t("mail.invoice.fee")}>Rp 800</DescriptionItem>
          <DescriptionItem label={t("mail.invoice.total")}>Rp 40.800</DescriptionItem>
        </DescriptionList>

        <Button variant="outline" className="w-full">
          <Download className="h-4 w-4" /> {t("mail.invoice.cta")}
        </Button>

        <p className="text-xs leading-relaxed text-content-muted">{t("mail.invoice.help")}</p>
      </div>
    </EmailLayout>
  );
}

/** Template email status pengiriman pesanan. */
export function ShippingEmail() {
  const { t } = useLanguage();
  return (
    <EmailLayout>
      <div className="flex flex-col gap-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-accent-strong shadow-pop-sm">
          <Package className="h-5 w-5" />
        </span>

        <Intro title={t("mail.shipping.title")} body={t("mail.shipping.body")} />

        <DescriptionList>
          <DescriptionItem label={t("mail.shipping.order")}>#TRX-78492</DescriptionItem>
          <DescriptionItem label={t("mail.shipping.tracking")}>JNE-8823194021</DescriptionItem>
          <DescriptionItem label={t("mail.shipping.courier")}>JNE Reguler</DescriptionItem>
          <DescriptionItem label={t("mail.shipping.address")}>
            Ayu Lestari · Jl. Malioboro 12, Yogyakarta
          </DescriptionItem>
        </DescriptionList>

        <Timeline>
          <TimelineItem
            title={t("mail.shipping.step1")}
            time="09:12"
            tone="success"
          />
          <TimelineItem
            title={t("mail.shipping.step2")}
            time="11:40"
            tone="success"
          />
          <TimelineItem
            title={t("mail.shipping.step3")}
            time="14:05"
            tone="success"
          />
          <TimelineItem title={t("mail.shipping.step4")} time="—" />
        </Timeline>

        <Button className="w-full">
          <CheckCircle className="h-4 w-4" /> {t("mail.shipping.cta")}
        </Button>
      </div>
    </EmailLayout>
  );
}

/** Template email promo / newsletter. */
export function PromoEmail() {
  const { t } = useLanguage();
  const products = [
    { name: "Diamond ML 86", price: "Rp 25.000" },
    { name: "Steam Wallet 60K", price: "Rp 60.000" },
  ];

  return (
    <EmailLayout>
      <div className="flex flex-col gap-5">
        <div className="k-panel-alt flex flex-col items-center gap-2 rounded-md border-2 border-border-strong px-4 py-6 text-center">
          <span className="font-display text-4xl font-bold text-content">30%</span>
          <p className="font-display text-sm font-bold uppercase tracking-wider text-content">
            {t("mail.promo.discount")}
          </p>
          <p className="text-xs text-content-muted">{t("mail.promo.period")}</p>
        </div>

        <Intro title={t("mail.promo.title")} body={t("mail.promo.body")} />

        <div className="flex items-center justify-between gap-3 rounded-md border-2 border-dashed border-border-strong bg-surface-alt px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-content-muted">
              {t("mail.promo.codeLabel")}
            </p>
            <p className="font-display text-lg font-bold tracking-wider text-content">SEKAR30</p>
          </div>
          <Badge variant="accent">{t("mail.promo.copy")}</Badge>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {products.map((product) => (
            <div key={product.name} className="k-panel-inset rounded-md p-3">
              <p className="font-display text-sm font-semibold text-content">{product.name}</p>
              <p className="text-xs text-content-muted">{product.price}</p>
            </div>
          ))}
        </div>

        <Button className="w-full">{t("mail.promo.cta")}</Button>

        <p className="text-center text-xs text-content-muted">{t("mail.promo.note")}</p>
      </div>
    </EmailLayout>
  );
}
