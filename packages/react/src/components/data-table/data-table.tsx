"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

export interface DataTableColumn<T> {
  /** Kunci unik kolom (dipakai untuk sorting & key). */
  key: string;
  /** Teks header kolom. */
  header: string;
  /** Ambil nilai untuk sorting/teks default. */
  accessor?: (row: T) => string | number;
  /** Render kustom sel. */
  render?: (row: T) => React.ReactNode;
  /** Bisa diurutkan? */
  sortable?: boolean;
  align?: "left" | "center" | "right";
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  className?: string;
  emptyMessage?: string;
}

const alignClass = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

function SortArrow({ dir }: { dir: "asc" | "desc" | null }) {
  return (
    <span className="text-content-muted" aria-hidden>
      {dir === "asc" ? "↑" : dir === "desc" ? "↓" : "↕"}
    </span>
  );
}

/**
 * Tabel data ringan dengan sorting client-side dan surface solid
 * (bukan glass) agar tetap performan untuk banyak baris.
 */
export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  className,
  emptyMessage = "Tidak ada data",
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ key: string; dir: "asc" | "desc" } | null>(null);

  const sorted = React.useMemo(() => {
    if (!sort) return data;
    const column = columns.find((c) => c.key === sort.key);
    const getValue = (row: T): string | number =>
      column?.accessor ? column.accessor(row) : (row[sort.key] as string | number);
    return [...data].sort((a, b) => {
      const av = getValue(a);
      const bv = getValue(b);
      if (av === bv) return 0;
      const result = av > bv ? 1 : -1;
      return sort.dir === "asc" ? result : -result;
    });
  }, [data, columns, sort]);

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return null;
    });
  };

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-border bg-surface shadow-e1", className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-xs uppercase tracking-wide text-content-muted">
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={column.sortable === false ? undefined : () => toggleSort(column.key)}
                className={cn(
                  "px-4 py-3 font-medium",
                  alignClass[column.align ?? "left"],
                  column.sortable !== false && "cursor-pointer select-none hover:text-content",
                )}
              >
                <span className="inline-flex items-center gap-1">
                  {column.header}
                  {column.sortable !== false && <SortArrow dir={sort?.key === column.key ? sort.dir : null} />}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-content-muted">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sorted.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-border transition-colors last:border-0 hover:bg-surface-glass"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn("px-4 py-3 text-content", alignClass[column.align ?? "left"])}
                  >
                    {column.render
                      ? column.render(row)
                      : String(column.accessor ? column.accessor(row) : (row[column.key] ?? ""))}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
