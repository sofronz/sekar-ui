"use client";

import * as React from "react";
import { cn } from "../../lib/cn";
import { Button } from "../button/button";
import { SearchField } from "../search-field/search-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select";
import { Pagination } from "../pagination/pagination";
import { Skeleton } from "../skeleton/skeleton";
import { Checkbox } from "../checkbox/checkbox";

export interface DataTableColumn<T> {
  /** Kunci unik kolom (dipakai untuk sorting & key). */
  key: string;
  /** Teks header kolom. */
  header: string;
  /** Ambil nilai untuk sorting/teks default. */
  accessor?: (row: T) => string | number;
  /** Render kustom sel. */
  render?: (row: T) => React.ReactNode;
  /** Bisa diurutkan? Default true. */
  sortable?: boolean;
  align?: "left" | "center" | "right";
  /** Sembunyikan kolom dari pencarian global. */
  searchable?: boolean;
  /** Lebar kolom (mis. "160px" atau "20%"). */
  width?: string | number;
}

/** Definisi filter berbasis nilai unik pada satu kolom. */
export interface DataTableFilter<T = Record<string, unknown>> {
  /** Kunci kolom yang difilter. */
  key: string;
  /** Label filter (nama kolom). */
  label: string;
  /**
   * Daftar opsi nilai. Jika tidak diisi, opsi diambil otomatis
   * dari nilai unik kolom pada data.
   */
  options?: string[];
  /**
   * Predikat kustom pengganti pencocokan kesamaan.
   * Berguna untuk filter berbasis rentang, awalan, atau parsing khusus.
   */
  match?: (row: T, value: string) => boolean;
}

/** Teks internal DataTable yang bisa dilokalkan. */
export interface DataTableLabels {
  /** Label opsi "semua" pada dropdown filter. */
  all?: (label: string) => string;
  /** aria-label trigger filter. */
  filterAria?: (label: string) => string;
  /** Teks tombol reset filter. */
  resetFilters?: string;
  /** aria-label kolom pencarian. */
  searchAria?: string;
  /** aria-label checkbox header. */
  selectAll?: string;
  /** aria-label checkbox baris. */
  selectRow?: string;
  /** Format ringkasan rentang data di footer. */
  showing?: (from: number, to: number, total: number) => string;
  /** Teks saat data kosong di footer. */
  zeroData?: string;
  /** Label sebelum dropdown jumlah baris. */
  rows?: string;
  /** aria-label dropdown jumlah baris. */
  pageSizeAria?: string;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  className?: string;
  emptyMessage?: string;
  /** Node kustom untuk state kosong (menggantikan `emptyMessage`). */
  emptyState?: React.ReactNode;
  /** Tampilkan pencarian global di toolbar. */
  searchable?: boolean;
  /** Placeholder pencarian. */
  searchPlaceholder?: string;
  /** Filter per kolom (dropdown) di toolbar. */
  filters?: DataTableFilter<T>[];
  /** Slot aksi tambahan di sisi kanan toolbar (mis. tombol tambah). */
  toolbarActions?: React.ReactNode;
  /** Tampilkan checkbox seleksi baris. */
  selectable?: boolean;
  /** Callback baris terpilih berubah. */
  onSelectionChange?: (rows: T[]) => void;
  /** Aktifkan paginasi client-side dengan ukuran halaman ini. */
  pageSize?: number;
  /** Opsi ukuran halaman yang bisa dipilih di footer. */
  pageSizeOptions?: number[];
  /** Urutan awal kolom. */
  defaultSort?: { key: string; dir: "asc" | "desc" };
  /** Callback saat baris diklik. */
  onRowClick?: (row: T) => void;
  /** Class tambahan per baris. */
  rowClassName?: (row: T) => string | undefined;
  /** Tampilkan skeleton saat data dimuat. */
  loading?: boolean;
  /** Jumlah baris skeleton saat loading (default: pageSize atau 3). */
  loadingRows?: number;
  /** Batasi tinggi area tabel (scroll vertikal di dalam panel). */
  maxHeight?: string | number;
  /** Buat header tetap terlihat saat tabel di-scroll. */
  stickyHeader?: boolean;
  /** Teks internal yang bisa dilokalkan (default: bahasa Indonesia). */
  labels?: DataTableLabels;
  /** Kunci unik baris untuk seleksi (default: index). */
  rowKey?: (row: T, index: number) => string;
}

const alignClass = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

const ALL = "__all__";

function SortArrow({ dir }: { dir: "asc" | "desc" | null }) {
  return (
    <span
      className={dir ? "text-accent-strong" : "text-content-muted"}
      aria-hidden
    >
      {dir === "asc" ? "▲" : dir === "desc" ? "▼" : "↕"}
    </span>
  );
}

/** Ambil nilai mentah sel untuk sorting/filtering/pencarian. */
function cellValue<T extends Record<string, unknown>>(
  row: T,
  column?: DataTableColumn<T>,
  key?: string,
): string | number {
  if (column?.accessor) return column.accessor(row);
  const value = row[key ?? column?.key ?? ""];
  if (typeof value === "number" || typeof value === "string") return value;
  return String(value ?? "");
}

/** Bandingkan dua nilai sel; angka dibanding numerik, sisanya localeCompare. */
function compareValues(a: string | number, b: string | number): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}

/**
 * Tabel data Sekar dengan fitur umum.
 *
 * Mendukung sorting client-side, pencarian global, filter per kolom
 * (opsi manual atau otomatis dari data, plus predicate kustom), seleksi
 * baris, paginasi client-side dengan pilihan ukuran halaman, sticky header,
 * klik baris, state kosong kustom, dan state loading (skeleton).
 */
export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  className,
  emptyMessage = "Tidak ada data",
  emptyState,
  searchable = false,
  searchPlaceholder = "Cari…",
  filters,
  toolbarActions,
  selectable = false,
  onSelectionChange,
  pageSize,
  pageSizeOptions,
  defaultSort,
  onRowClick,
  rowClassName,
  loading = false,
  loadingRows,
  maxHeight,
  stickyHeader = false,
  labels,
  rowKey,
}: DataTableProps<T>) {
  const labelAll = labels?.all ?? ((label: string) => `Semua ${label}`);
  const labelFilterAria = labels?.filterAria ?? ((label: string) => `Filter ${label}`);
  const labelShowing =
    labels?.showing ??
    ((from: number, to: number, total: number) =>
      `Menampilkan ${from}–${to} dari ${total} data`);
  const [sort, setSort] = React.useState<{ key: string; dir: "asc" | "desc" } | null>(
    defaultSort ?? null,
  );
  const [query, setQuery] = React.useState("");
  const [filterValues, setFilterValues] = React.useState<Record<string, string>>({});
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());

  const pageSizeOptionsKey = pageSizeOptions?.join(",");
  const [chosenPageSize, setChosenPageSize] = React.useState<number>(
    pageSize ?? pageSizeOptions?.[0] ?? 0,
  );
  React.useEffect(() => {
    setChosenPageSize(pageSize ?? pageSizeOptions?.[0] ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageSize, pageSizeOptionsKey]);

  const activePageSize = pageSizeOptions?.length ? chosenPageSize : (pageSize ?? 0);

  /** Baris dengan kunci unik. */
  const entries = React.useMemo(
    () => data.map((row, index) => ({ row, key: rowKey ? rowKey(row, index) : String(index) })),
    [data, rowKey],
  );

  /** Lengkapi opsi filter yang tidak diisi manual dari nilai unik data. */
  const resolvedFilters = React.useMemo(() => {
    if (!filters) return undefined;
    return filters.map((filter) => {
      if (filter.options) return { ...filter, options: filter.options };
      const column = columns.find((c) => c.key === filter.key);
      const unique = Array.from(
        new Set(
          entries
            .map((entry) => String(cellValue(entry.row, column, filter.key)))
            .filter((value) => value !== ""),
        ),
      ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      return { ...filter, options: unique };
    });
  }, [filters, entries, columns]);

  /** Terapkan pencarian + filter kolom. */
  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter(({ row }) => {
      if (q && searchable) {
        const match = columns.some((column) => {
          if (column.searchable === false) return false;
          return String(cellValue(row, column)).toLowerCase().includes(q);
        });
        if (!match) return false;
      }
      if (resolvedFilters) {
        for (const filter of resolvedFilters) {
          const selectedValue = filterValues[filter.key];
          if (!selectedValue || selectedValue === ALL) continue;
          if (filter.match) {
            if (!filter.match(row, selectedValue)) return false;
          } else {
            const column = columns.find((c) => c.key === filter.key);
            if (String(cellValue(row, column, filter.key)) !== selectedValue) return false;
          }
        }
      }
      return true;
    });
  }, [entries, query, searchable, resolvedFilters, filterValues, columns]);

  /** Terapkan sorting. */
  const sorted = React.useMemo(() => {
    if (!sort) return filtered;
    const column = columns.find((c) => c.key === sort.key);
    return [...filtered].sort((a, b) => {
      const result = compareValues(
        cellValue(a.row, column, sort.key),
        cellValue(b.row, column, sort.key),
      );
      return sort.dir === "asc" ? result : -result;
    });
  }, [filtered, sort, columns]);

  const totalPages = activePageSize
    ? Math.max(1, Math.ceil(sorted.length / activePageSize))
    : 1;
  const currentPage = Math.min(page, totalPages);

  /** Potong sesuai halaman. */
  const paged = React.useMemo(() => {
    if (!activePageSize) return sorted;
    const start = (currentPage - 1) * activePageSize;
    return sorted.slice(start, start + activePageSize);
  }, [sorted, activePageSize, currentPage]);

  // Reset ke halaman 1 saat filter, pencarian, urutan, atau ukuran halaman berubah.
  React.useEffect(() => {
    setPage(1);
  }, [query, filterValues, sort, chosenPageSize]);

  // Beri tahu parent saat seleksi (atau data) berubah.
  const onSelectionRef = React.useRef(onSelectionChange);
  React.useEffect(() => {
    onSelectionRef.current = onSelectionChange;
  });
  // Simpan signature terakhir agar tidak memanggil parent berulang ketika
  // `entries` berubah identitas (mis. prop `rowKey` berupa inline function).
  const lastSelectionSignatureRef = React.useRef<string | null>(null);
  React.useEffect(() => {
    if (!onSelectionRef.current) return;
    const selectedEntries = entries.filter((entry) => selected.has(entry.key));
    const signature = selectedEntries
      .map((entry) => entry.key)
      .sort()
      .join("\u0000");
    if (lastSelectionSignatureRef.current === signature) return;
    lastSelectionSignatureRef.current = signature;
    onSelectionRef.current(selectedEntries.map((entry) => entry.row));
  }, [selected, entries]);

  const pageKeys = paged.map((entry) => entry.key);
  const selectedOnPage = pageKeys.filter((key) => selected.has(key));
  const allOnPageSelected = pageKeys.length > 0 && selectedOnPage.length === pageKeys.length;
  const someOnPageSelected = selectedOnPage.length > 0 && !allOnPageSelected;

  const toggleAllOnPage = () => {
    setSelected((current) => {
      const next = new Set(current);
      if (allOnPageSelected) {
        pageKeys.forEach((key) => next.delete(key));
      } else {
        pageKeys.forEach((key) => next.add(key));
      }
      return next;
    });
  };

  const toggleRow = (key: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return null;
    });
  };

  const hasActiveFilter =
    query.trim() !== "" ||
    Object.entries(filterValues).some(([, value]) => value && value !== ALL);

  const resetFilters = () => {
    setQuery("");
    setFilterValues({});
  };

  const hasToolbar = searchable || (resolvedFilters && resolvedFilters.length > 0) || toolbarActions;
  const colSpan = columns.length + (selectable ? 1 : 0);

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {hasToolbar ? (
        <div className="flex flex-wrap items-center gap-2">
          {searchable ? (
            <SearchField
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              containerClassName="w-64"
              aria-label={labels?.searchAria ?? "Cari di tabel"}
            />
          ) : null}
          {resolvedFilters?.map((filter) => (
            <Select
              key={filter.key}
              value={filterValues[filter.key] ?? ALL}
              onValueChange={(value) =>
                setFilterValues((current) => ({ ...current, [filter.key]: value }))
              }
            >
              <SelectTrigger className="w-44" aria-label={labelFilterAria(filter.label)}>
                <SelectValue placeholder={filter.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{labelAll(filter.label)}</SelectItem>
                {filter.options.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
          {hasActiveFilter ? (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              {labels?.resetFilters ?? "Reset filter"}
            </Button>
          ) : null}
          {toolbarActions ? <div className="ml-auto flex items-center gap-2">{toolbarActions}</div> : null}
        </div>
      ) : null}

      <div
        className={cn(
          "k-panel rounded-lg",
          maxHeight ? "overflow-auto" : "overflow-hidden",
        )}
        style={maxHeight !== undefined ? { maxHeight } : undefined}
      >
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-border bg-surface-alt text-[11px] uppercase tracking-wider text-content-muted">
              {selectable ? (
                <th className="w-10 px-3 py-3">
                  <Checkbox
                    checked={allOnPageSelected}
                    indeterminate={someOnPageSelected}
                    onCheckedChange={toggleAllOnPage}
                    aria-label={labels?.selectAll ?? "Pilih semua baris di halaman ini"}
                  />
                </th>
              ) : null}
              {columns.map((column) => (
                <th
                  key={column.key}
                  aria-sort={
                    sort?.key === column.key
                      ? sort.dir === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                  style={column.width !== undefined ? { width: column.width } : undefined}
                  onClick={column.sortable === false ? undefined : () => toggleSort(column.key)}
                  className={cn(
                    "px-4 py-3 font-semibold",
                    alignClass[column.align ?? "left"],
                    stickyHeader && "sticky top-0 z-10 bg-surface-alt",
                    column.sortable !== false &&
                      "cursor-pointer select-none hover:text-content",
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {column.header}
                    {column.sortable !== false && (
                      <SortArrow dir={sort?.key === column.key ? sort.dir : null} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: loadingRows ?? (pageSize || 3) }, (_, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  {selectable ? (
                    <td className="px-3 py-3">
                      <Skeleton className="h-4 w-4" />
                    </td>
                  ) : null}
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3">
                      <Skeleton className="h-4 w-full" />
                    </td>
                  ))}
                </tr>
              ))
            ) : paged.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="px-4 py-10 text-center text-content-muted">
                  {emptyState ?? emptyMessage}
                </td>
              </tr>
            ) : (
              paged.map(({ row, key }) => (
                <tr
                  key={key}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    "border-b border-border transition-colors last:border-0 hover:bg-surface-alt",
                    onRowClick && "cursor-pointer",
                    rowClassName?.(row),
                  )}
                >
                  {selectable ? (
                    <td
                      className="px-3 py-3"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Checkbox
                        checked={selected.has(key)}
                        onCheckedChange={() => toggleRow(key)}
                        aria-label={labels?.selectRow ?? "Pilih baris"}
                      />
                    </td>
                  ) : null}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        "px-4 py-3 font-display text-sm text-content",
                        alignClass[column.align ?? "left"],
                      )}
                    >
                      {column.render
                        ? column.render(row)
                        : String(cellValue(row, column))}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {activePageSize && !loading ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-sm text-content-muted">
            <span>
              {sorted.length === 0
                ? (labels?.zeroData ?? "0 data")
                : labelShowing(
                    (currentPage - 1) * activePageSize + 1,
                    Math.min(currentPage * activePageSize, sorted.length),
                    sorted.length,
                  )}
            </span>
            {pageSizeOptions?.length ? (
              <label className="flex items-center gap-2">
                <span>{labels?.rows ?? "Baris"}</span>
                <Select
                  value={String(activePageSize)}
                  onValueChange={(value) => setChosenPageSize(Number(value))}
                >
                  <SelectTrigger
                    className="h-8 w-20"
                    aria-label={labels?.pageSizeAria ?? "Jumlah baris per halaman"}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {pageSizeOptions.map((option) => (
                      <SelectItem key={option} value={String(option)}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
            ) : null}
          </div>
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
            className="self-end"
          />
        </div>
      ) : null}
    </div>
  );
}
