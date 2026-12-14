import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { cn } from "@sekar/react";
import { COMPONENT_DOCS, type ComponentDoc } from "./components/registry";
import { COMPONENT_USAGE } from "./components/usages";
import { useLanguage } from "../i18n";

/** Kelompokkan dokumen komponen dengan urutan grup sesuai registry. */
function groupDocs(docs: ComponentDoc[]): Array<{ group: string; docs: ComponentDoc[] }> {
  const map = new Map<string, ComponentDoc[]>();
  for (const doc of docs) {
    const list = map.get(doc.group);
    if (list) list.push(doc);
    else map.set(doc.group, [doc]);
  }
  return Array.from(map.entries()).map(([group, groupDocs]) => ({ group, docs: groupDocs }));
}

/**
 * Halaman preview seluruh komponen.
 *
 * Semua komponen ditampilkan sekaligus per grup, masing-masing dengan
 * preview interaktif dan bagian "Cara pakai" berisi contoh kode.
 * Param route `componentId` dipakai untuk scroll ke komponen tertentu.
 */
export function ComponentPage() {
  const { componentId } = useParams<{ componentId?: string }>();
  const navigate = useNavigate();
  const focusId = componentId ?? "";
  const { t, pick } = useLanguage();
  const groups = React.useMemo(() => groupDocs(COMPONENT_DOCS), []);

  React.useEffect(() => {
    if (!focusId) return;
    document
      .getElementById(`component-${focusId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [focusId]);

  const scrollTo = (id: string) => {
    navigate(`/components/${id}`, { replace: true });
    document
      .getElementById(`component-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          Design System v1
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-content">{t("components.title")}</h1>
        <p className="text-sm text-content-muted">
          {t("components.subtitle", { count: COMPONENT_DOCS.length })}
        </p>
      </div>

      {/* Daftar lompat cepat */}
      <div className="k-panel flex flex-col gap-3 p-4">
        {groups.map(({ group, docs }) => (
          <div key={group} className="flex flex-wrap items-center gap-1.5">
            <span className="w-20 shrink-0 font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {t(`group.${group}` as "group.Layout")}
            </span>
            {docs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => scrollTo(doc.id)}
                className={cn(
                  "rounded-md border-2 border-border bg-surface-alt px-2 py-1 font-display text-xs font-semibold text-content transition-colors hover:border-border-strong hover:bg-accent-soft focus-visible:outline-none",
                  focusId === doc.id && "border-border-strong bg-accent-soft shadow-pop-sm",
                )}
              >
                {doc.name}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Semua preview per grup */}
      {groups.map(({ group, docs }) => (
        <section key={group} className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-lg font-bold text-content">
              {t(`group.${group}` as "group.Layout")}
            </h2>
            <span className="text-xs text-content-muted">
              {t("components.count", { count: docs.length })}
            </span>
          </div>

          {docs.map((doc) => {
            const Demo = doc.demo;
            const usage = COMPONENT_USAGE[doc.id];
            return (
              <article
                key={doc.id}
                id={`component-${doc.id}`}
                className="flex scroll-mt-4 flex-col gap-3"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-content">{doc.name}</h3>
                  <p className="text-sm text-content-muted">{pick(doc.description)}</p>
                </div>

                <div className="k-panel p-6">
                  <Demo />
                </div>

                {usage ? (
                  <div className="k-panel-inset overflow-x-auto rounded-md p-4">
                    <p className="mb-2 font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
                      {t("components.usage")}
                    </p>
                    <pre className="whitespace-pre font-mono text-xs leading-relaxed text-content">
                      {usage}
                    </pre>
                  </div>
                ) : null}
              </article>
            );
          })}
        </section>
      ))}
    </div>
  );
}
