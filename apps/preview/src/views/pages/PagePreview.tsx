import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, ContentState } from "@sekar/react";
import { ChevronLeft } from "@sekar/icons";
import { useLanguage } from "../../i18n";
import { findPageExample } from "./registry";
import { APP_PAGE_PATH, type AppPageId } from "./types";

/**
 * Preview satu contoh halaman.
 *
 * Menampilkan header (nama, deskripsi, tombol kembali) lalu komponen
 * halaman contoh. `onSelectExample` dipakai untuk lompat antar halaman auth.
 */
export function PagePreview() {
  const { pageId = "" } = useParams<{ pageId?: string }>();
  const navigate = useNavigate();
  const { t, pick } = useLanguage();
  const example = findPageExample(pageId);

  const onBack = () => navigate("/pages");
  const onSelectExample = (id: string) => navigate(`/pages/${id}`);
  const onNavigate = (page: AppPageId) => navigate(APP_PAGE_PATH[page]);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pageId]);

  if (!example) {
    return (
      <ContentState
        state="error"
        title={t("pages.notFoundTitle")}
        description={t("pages.notFoundDesc")}
        action={
          <Button variant="outline" onClick={onBack}>
            {t("pages.back")}
          </Button>
        }
      />
    );
  }

  const Preview = example.preview;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <Button variant="ghost" size="sm" className="self-start" onClick={onBack}>
            <ChevronLeft className="h-4 w-4" /> {t("pages.back")}
          </Button>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {t(`pages.group.${example.group}` as "pages.group.Auth")}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-content">
              {pick(example.name)}
            </h1>
            <p className="text-sm text-content-muted">{pick(example.description)}</p>
          </div>
        </div>
      </div>

      {Preview ? (
        <Preview onSelectExample={onSelectExample} onNavigate={onNavigate} />
      ) : (
        <ContentState
          state="empty"
          title={t("pages.noPreviewTitle")}
          description={t("pages.noPreviewDesc")}
        />
      )}
    </div>
  );
}
