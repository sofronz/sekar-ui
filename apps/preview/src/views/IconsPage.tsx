import * as React from "react";
import * as Icons from "@sekar/icons";
import { useLanguage } from "../i18n";

type IconComponent = React.ComponentType<{ className?: string }>;

/** Ambil semua komponen ikon dari namespace `@sekar/icons`. */
const ICON_ENTRIES = Object.entries(Icons).filter(
  ([, value]) => typeof value === "function",
) as Array<[string, IconComponent]>;

/**
 * Halaman daftar ikon Sekar.
 *
 * Menampilkan seluruh ikon dari `@sekar/icons` dalam grid panel, memakai
 * gaya boxy-pop yang sama dengan komponen lain (tile lavender, border ink,
 * shadow pop).
 */
export function IconsPage() {
  const { t } = useLanguage();
  const [query, setQuery] = React.useState("");

  const filtered = ICON_ENTRIES.filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">{t("icons.title")}</h1>
          <p className="text-sm text-content-muted">
            {t("icons.subtitle", { count: ICON_ENTRIES.length })}
          </p>
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("icons.searchPlaceholder")}
          aria-label={t("icons.searchAria")}
          className="k-panel-alt h-10 w-56 rounded-md px-3 font-display text-sm text-content placeholder:text-content-muted focus-visible:border-accent-strong focus-visible:shadow-pop-lg focus-visible:outline-none"
        />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-3">
        {filtered.map(([name, Icon]) => (
          <div
            key={name}
            className="k-panel flex flex-col items-center gap-2 px-3 py-4"
            title={name}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-border-strong bg-surface-alt text-content shadow-pop-sm">
              <Icon className="h-6 w-6" />
            </span>
            <span className="truncate font-display text-[11px] font-semibold text-content-muted">
              {name}
            </span>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-content-muted">{t("icons.empty")}</p>
      ) : null}
    </div>
  );
}
