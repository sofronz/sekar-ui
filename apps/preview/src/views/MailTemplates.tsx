import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, ContentState } from "@sekar/react";
import { ChevronLeft, Mail } from "@sekar/icons";
import { useLanguage } from "../i18n";
import { findMailTemplate, MAIL_TEMPLATES } from "./mail/registry";

/**
 * Halaman Mail Templates.
 *
 * Menampilkan galeri template email; memilih salah satu membuka preview
 * email lengkap dengan header From/Subject.
 */
export function MailTemplates() {
  const { templateId = "" } = useParams<{ templateId?: string }>();
  const navigate = useNavigate();
  const { t, pick } = useLanguage();
  const template = templateId ? findMailTemplate(templateId) : undefined;

  const onSelect = (id: string) => navigate(`/mail/${id}`);
  const onBack = () => navigate("/mail");

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [templateId]);

  if (templateId && !template) {
    return (
      <ContentState
        state="error"
        title={t("mail.notFoundTitle")}
        description={t("mail.notFoundDesc")}
        action={
          <Button variant="outline" onClick={onBack}>
            {t("mail.back")}
          </Button>
        }
      />
    );
  }

  if (template) {
    const Preview = template.preview;
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 pb-2 pt-1 sm:pt-2">
        <div className="flex flex-col gap-2">
          <Button variant="ghost" size="sm" className="self-start" onClick={onBack}>
            <ChevronLeft className="h-4 w-4" /> {t("mail.back")}
          </Button>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {t("mail.previewLabel")}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-content">
              {pick(template.name)}
            </h1>
            <p className="text-sm text-content-muted">{pick(template.description)}</p>
          </div>
        </div>

        <div className="k-panel-inset flex flex-col gap-1 rounded-md p-4 text-sm">
          <p>
            <span className="font-semibold text-content">{t("mail.from")}:</span>{" "}
            <span className="text-content-muted">Sekar &lt;hello@sekar.dev&gt;</span>
          </p>
          <p>
            <span className="font-semibold text-content">{t("mail.subject")}:</span>{" "}
            <span className="text-content-muted">{pick(template.subject)}</span>
          </p>
        </div>

        <div className="flex justify-center py-2">
          <Preview />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {t("mail.eyebrow")}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-content">{t("mail.title")}</h1>
        <p className="text-sm text-content-muted">
          {t("mail.subtitle", { count: MAIL_TEMPLATES.length })}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {MAIL_TEMPLATES.map((item) => (
          <Card key={item.id} className="flex flex-col">
            <CardHeader>
              <span className="mb-1 flex h-8 w-8 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-content">
                <Mail className="h-4 w-4" />
              </span>
              <CardTitle>{pick(item.name)}</CardTitle>
              <CardDescription>{pick(item.description)}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto flex flex-col gap-2 pt-0">
              <p className="truncate text-xs text-content-muted">{pick(item.subject)}</p>
              <Button size="sm" className="w-full" onClick={() => onSelect(item.id)}>
                {t("mail.view")}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
