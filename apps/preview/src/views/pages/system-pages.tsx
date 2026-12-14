import * as React from "react";
import { Button, useToast } from "@sekar/react";
import { AlertCircle, Bell, Home, Refresh } from "@sekar/icons";
import { useLanguage } from "../../i18n";
import type { PagePreviewProps } from "./types";

/**
 * Kerangka halaman sistem (error / coming soon).
 *
 * Menampilkan kode besar, ikon, judul, deskripsi, dan slot aksi di tengah panel.
 */
function SystemPage({
  icon,
  code,
  title,
  description,
  actions,
}: {
  icon: React.ReactNode;
  code: string;
  title: string;
  description: string;
  actions: React.ReactNode;
}) {
  return (
    <div className="k-panel flex min-h-[420px] flex-col items-center justify-center gap-5 px-6 py-12 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-accent-strong shadow-pop-md">
        {icon}
      </span>
      <div className="flex flex-col items-center gap-1">
        <p className="font-display text-5xl font-bold tracking-tight text-content">{code}</p>
        <h2 className="font-display text-xl font-bold text-content">{title}</h2>
        <p className="max-w-md text-sm text-content-muted">{description}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">{actions}</div>
    </div>
  );
}

/** Halaman 404 — halaman tidak ditemukan. */
export function NotFoundPage({ onNavigate }: PagePreviewProps) {
  const { t } = useLanguage();
  return (
    <SystemPage
      icon={<AlertCircle className="h-7 w-7" />}
      code="404"
      title={t("error.404Title")}
      description={t("error.404Desc")}
      actions={
        <Button onClick={() => onNavigate("dashboard")}>
          <Home className="h-4 w-4" /> {t("error.backHome")}
        </Button>
      }
    />
  );
}

/** Halaman 500 — kesalahan server. */
export function ServerErrorPage({ onNavigate }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  return (
    <SystemPage
      icon={<AlertCircle className="h-7 w-7" />}
      code="500"
      title={t("error.500Title")}
      description={t("error.500Desc")}
      actions={
        <>
          <Button onClick={() => toast({ title: t("error.retrying") })}>
            <Refresh className="h-4 w-4" /> {t("error.retry")}
          </Button>
          <Button variant="outline" onClick={() => onNavigate("dashboard")}>
            {t("error.backHome")}
          </Button>
        </>
      }
    />
  );
}

/** Halaman 503 — layanan dalam pemeliharaan. */
export function MaintenancePage({ onNavigate }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  return (
    <SystemPage
      icon={<Refresh className="h-7 w-7" />}
      code="503"
      title={t("error.503Title")}
      description={t("error.503Desc")}
      actions={
        <>
          <Button onClick={() => toast({ title: t("error.retrying") })}>
            {t("error.retry")}
          </Button>
          <Button variant="outline" onClick={() => onNavigate("dashboard")}>
            <Home className="h-4 w-4" /> {t("error.backHome")}
          </Button>
        </>
      }
    />
  );
}

/** Halaman Coming Soon — fitur yang belum rilis. */
export function ComingSoonPage({ onNavigate }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  return (
    <SystemPage
      icon={<Bell className="h-7 w-7" />}
      code="SOON"
      title={t("comingSoon.title")}
      description={t("comingSoon.desc")}
      actions={
        <>
          <Button onClick={() => toast({ title: t("comingSoon.notified"), variant: "success" })}>
            <Bell className="h-4 w-4" /> {t("error.notify")}
          </Button>
          <Button variant="outline" onClick={() => onNavigate("dashboard")}>
            <Home className="h-4 w-4" /> {t("error.backHome")}
          </Button>
        </>
      }
    />
  );
}
