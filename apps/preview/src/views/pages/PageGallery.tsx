import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@sekar/react";
import { AlertCircle, Lock, Sparkles } from "@sekar/icons";
import { useLanguage, type MessageKey } from "../../i18n";
import { PAGE_EXAMPLES, type PageExample, type PageGroup } from "./registry";

const GROUP_ORDER: PageGroup[] = ["Auth", "Error", "Other"];

const GROUP_ICON: Record<PageGroup, React.ComponentType<{ className?: string }>> = {
  Auth: Lock,
  Error: AlertCircle,
  Other: Sparkles,
};

/**
 * Galeri seluruh contoh halaman.
 *
 * Halaman dikelompokkan per kategori; memilih kartu membuka `PagePreview`.
 */
export function PageGallery() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const onSelect = (id: string) => navigate(`/pages/${id}`);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {t("pages.eyebrow")}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-content">{t("pages.title")}</h1>
        <p className="text-sm text-content-muted">
          {t("pages.subtitle", { count: PAGE_EXAMPLES.length })}
        </p>
      </div>

      {GROUP_ORDER.map((group) => {
        const items = PAGE_EXAMPLES.filter((example) => example.group === group);
        if (items.length === 0) return null;
        const Icon = GROUP_ICON[group];
        return (
          <section key={group} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-content">
                <Icon className="h-4 w-4" />
              </span>
              <h2 className="font-display text-lg font-bold text-content">
                {t(`pages.group.${group}` as MessageKey)}
              </h2>
              <span className="text-xs text-content-muted">
                {t("pages.count", { count: items.length })}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((example) => (
                <ExampleCard key={example.id} example={example} onSelect={onSelect} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/** Kartu satu contoh halaman. */
function ExampleCard({
  example,
  onSelect,
}: {
  example: PageExample;
  onSelect: (id: string) => void;
}) {
  const { t, pick } = useLanguage();

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{pick(example.name)}</CardTitle>
        <CardDescription>{pick(example.description)}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto pt-0">
        <Button size="sm" className="w-full" onClick={() => onSelect(example.id)}>
          {t("pages.view")}
        </Button>
      </CardContent>
    </Card>
  );
}
