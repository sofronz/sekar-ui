# PLAN — Halaman Transactions + Detail Transaksi

## 1. Ringkasan & Pendekatan Teknis

Mengganti halaman **Transactions** yang sekarang masih berisi daftar user (`Data.tsx`) dengan
halaman transaksi yang lengkap, memakai komponen `@sekar/react` yang sudah ada, plus tiga
komponen baru yang memang dibutuhkan:

- **Tabs** — memisahkan bagian detail transaksi (Overview / Items / Timeline).
- **DescriptionList** — baris label–nilai untuk metadata pembayaran/customer.
- **Timeline** — riwayat status transaksi (created → paid → fulfilled/refunded).

Alur halaman:
1. **List Transaksi** — ringkasan metrik, toolbar (cari, filter status/metode/channel, ekspor),
   DataTable dengan kolom customer, metode, nominal, status, tanggal, aksi; seleksi baris + aksi
   massal; paginasi + pilihan jumlah baris.
2. **Detail Transaksi** — dibuka dari klik baris / menu aksi. Menampilkan header (ID, status,
   tanggal), aksi (unduh invoice, refund/retry sesuai status, salin ID), kartu ringkasan nominal,
   data customer, detail pembayaran, item transaksi, dan timeline. Tombol kembali ke list.

State routing sederhana di dalam komponen (`selectedId`), karena preview belum memakai router.
Semua copy baru masuk i18n (`id`/`en`), styling hanya dari token/komponen.

## 2. Daftar File Terdampak

Baru:
- `packages/react/src/components/tabs/tabs.tsx`
  `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` (controlled/uncontrolled, aksesibel).
- `packages/react/src/components/description-list/description-list.tsx`
  `DescriptionList`, `DescriptionItem` (label + value, responsif, separator).
- `packages/react/src/components/timeline/timeline.tsx`
  `Timeline`, `TimelineItem` (dot tone, judul, deskripsi, waktu, garis penghubung).
- `apps/preview/src/data/transactions.ts`
  Tipe `Transaction`, `TransactionItem`, `TransactionEvent` + dataset ±20 transaksi
  (status Success/Pending/Failed/Refunded, metode, channel, item, timeline).
- `apps/preview/src/views/Transactions.tsx`
  Halaman list + state detail (render `TransactionDetail`).

Diubah:
- `packages/react/src/index.ts` — ekspor komponen baru.
- `apps/preview/src/views/components/registry.tsx` — demo Tabs, DescriptionList, Timeline.
- `apps/preview/src/views/components/usages.ts` — contoh "Cara pakai" tiga komponen baru.
- `apps/preview/src/i18n.tsx` — semua copy halaman transaksi + komponen baru.
- `apps/preview/src/App.tsx` — import `Transactions` menggantikan `Data`.
- `apps/preview/src/views/Data.tsx` — dihapus (isinya daftar user, sudah terwakili `Users.tsx`).

## 3. Langkah Eksekusi Detail (Bernomor)

1. **Tabs**: context `value`, `onValueChange`; `TabsList` panel alt, `TabsTrigger` aktif memakai
   aksen + border + shadow pop, `TabsContent` hanya render saat aktif. Dukung keyboard
   ArrowLeft/ArrowRight/Home/End di list.
2. **DescriptionList**: `<dl>` dengan `DescriptionItem` berisi `<dt>` + `<dd>`; layout dua kolom
   responsif dan opsi `divider`.
3. **Timeline**: list vertikal, tiap item punya dot ber-tone (`default/success/warning/danger`),
   garis vertikal, judul, waktu opsional, dan deskripsi.
4. **Data transaksi**: buat dataset realistis (ID, customer, email, amount, fee, method, channel,
   status, reference, createdAt, paidAt, items, events). Nominal numerik untuk sorting.
5. **Halaman list**:
   - Header + tombol ekspor.
   - 4 `MetricCard` ringkasan (revenue, success, pending, failed/refund).
   - `DataTable` dengan `searchable`, filter status/metode/channel, `selectable`,
     `pageSizeOptions`, aksi baris (lihat detail, refund/retry, salin ID), `onRowClick`.
   - Bulk action untuk baris terpilih (ekspor/menandai) memakai `toolbarActions`.
6. **Halaman detail**:
   - Tombol kembali + judul ID + `Badge` status + tanggal.
   - Aksi kontekstual (Refund untuk Success, Retry untuk Failed, Invoice selalu).
   - `Tabs`: Overview (ringkasan nominal, customer, pembayaran via `DescriptionList`),
     Items (tabel item), Timeline (`Timeline`).
   - Toast untuk aksi demo.
7. **Registry & usages**: tambah 3 dokumen komponen baru + demo interaktif, dan entri usage.
8. **i18n**: key untuk semua label/status/metode/timeline; pastikan `id` & `en` lengkap.
9. **App**: ganti `Data` dengan `Transactions`; hapus file `Data.tsx`.
10. **Validasi**: `bun run typecheck`, `bun run build`, cek alur list → detail → kembali di dua bahasa.

## 4. Analisis Risiko & Edge Case

- **Data besar**: masih client-side; cukup untuk preview. Struktur data dibuat agar mudah diganti
  server-side pagination nanti.
- **Nominal & sorting**: amount disimpan sebagai number dan diformat saat render, supaya sorting
  tidak memakai string "Rp ...".
- **Status aksi**: tombol Refund/Retry harus mengikuti status; jangan tampilkan refund untuk
  transaksi yang belum Success.
- **Detail tidak ditemukan**: bila `selectedId` tidak ada (mis. data berubah), tampilkan
  `ContentState` + tombol kembali.
- **Aksesibilitas Tabs**: role tablist/tab/tabpanel, `aria-selected`, `aria-controls`, fokus
  keyboard; jangan hanya mengandalkan klik.
- **Overflow tabel**: tabel item di detail bisa lebar; bungkus dengan container scroll (`overflow-x-auto`).
- **i18n**: semua teks visual lewat `t()`; hindari hardcode Indonesia di halaman baru.
- **Konsistensi visual**: tidak ada warna/shadow custom; gunakan `.k-panel*`, `Badge`, `Button`,
  dan token aksen.
